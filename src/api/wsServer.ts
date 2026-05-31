// ============================================================
// WebSocket Server — real-time messaging, presence, voice signaling
// ============================================================

import { WebSocketServer, WebSocket, type RawData } from "ws";
import { server } from "./server.js";
import { validateInitData, upsertUser } from "../services/authService.js";
import {
  getSession,
  isParticipant,
  storeMessage,
  joinSession,
  leaveSession,
} from "../services/sessionService.js";
import { v4 as uuidv4 } from "uuid";
import type { WsClientMessage, WsServerMessage, DbUser } from "../types.js";
import { config } from "../config.js";
import {
  decodeWsJsonPayload,
  wsAuthError,
  wsPreAuthResponse,
  wsSessionError,
} from "./protocolEnvelopes.js";
import { validateWsClientMessage } from "./wsPayloadValidation.js";
import {
  MAX_SDP_CHARS,
  isValidRtcMediaFlag,
  isValidRtcTargetUserId,
  sanitizeCandidate as sanitizeRtcCandidate,
  sanitizeSdp as sanitizeRtcSdp,
} from "./signalingSanitizer.js";
import {
  getAppAccountBoundIdentityDeviceForUserClaim,
  toIdentityDevicePublicRecord,
} from "../services/identityDeviceService.js";
import { authenticateDeviceLifecycleAppRequest } from "../services/deviceLifecycleAppAuth.js";
import { createRuntimeDeviceLifecycleAppAuthTokenResolver } from "../services/deviceLifecycleAppTokenResolver.js";
import { getAppAccountDisplayName } from "../services/appAccountService.js";
import {
  deliverDeviceLifecycleKeyRotationFanout,
  type DeviceLifecycleKeyRotationFanoutDeliveryResult,
  type DeviceLifecycleKeyRotationFanoutResult,
} from "../services/deviceLifecycleKeyRotationFanout.js";
import {
  setDeviceLifecycleFanoutBroadcast,
} from "./deviceLifecycleFanoutBridge.js";
import { sendPushToUsers } from "../services/fcmSender.js";

function metadataLog(message: string): void {
  if (config.metadataLogs) console.log(message);
}

// ── Connection tracking ─────────────────────────────────────

interface WsClient {
  ws: WebSocket;
  userId: number;
  tgId?: number;               // Telegram bridge clients only
  displayName: string;
  sessionIds: Set<string>;
  lastPing: number;
  /** Voice state: which session is this client in voice for? */
  voiceSessionId: string | null;
  /** Voice media flags — only meaningful while voiceSessionId is set. */
  voiceMuted: boolean;
  voiceVideo: boolean;
}

// Voice presence is DERIVED from live WS connections — never stored
// separately. A client is "in voice" iff its WsClient.voiceSessionId is set
// AND its socket is in `clients`. This makes orphaned/phantom peers
// impossible: when a socket dies, the presence dies with it. (A Redis-backed
// store was tried earlier but survived server restarts as stale ghosts.)

const clients = new Map<WebSocket, WsClient>();
const userConnections = new Map<number, Set<WebSocket>>(); // userId → Set<WebSocket>

/**
 * True if the user has at least one live WebSocket connection. Used to decide
 * whether to send a push notification (only push to OFFLINE participants — an
 * online client already receives the realtime relay).
 */
export function isUserOnline(userId: number): boolean {
  const conns = userConnections.get(userId);
  return !!conns && conns.size > 0;
}

// App-owned device-token resolver for native clients (no Telegram dependency).
const appDeviceTokenResolver = createRuntimeDeviceLifecycleAppAuthTokenResolver();

const MAX_WS_PAYLOAD_BYTES = 128 * 1024;
const MAX_WS_MESSAGES_PER_WINDOW = 200;
const WS_RATE_WINDOW_MS = 10_000;

/** Live voice peers in a session, deduplicated by userId. */
function liveVoicePeers(sessionId: string): Map<number, WsClient> {
  const byUser = new Map<number, WsClient>();
  for (const client of clients.values()) {
    if (client.voiceSessionId === sessionId) {
      // If a user has multiple tabs in voice, the last one wins — fine,
      // they share the same userId and media flags converge.
      byUser.set(client.userId, client);
    }
  }
  return byUser;
}

function clientHasSessionOrVoice(client: WsClient | undefined, sessionId: string): client is WsClient {
  return !!client && (client.sessionIds.has(sessionId) || client.voiceSessionId === sessionId);
}

type RtcRelayClientMessage = Extract<WsClientMessage, { type: "rtc_offer" | "rtc_answer" | "rtc_ice" }>;
type RtcRelayStatusReason = Extract<WsServerMessage, { type: "rtc_relay_status" }>["reason"];

function sendRtcRelayStatus(
  client: WsClient,
  msg: RtcRelayClientMessage,
  targetUserId: number,
  delivered: number,
  reason: RtcRelayStatusReason,
): void {
  send(client.ws, {
    type: "rtc_relay_status",
    session_id: msg.session_id,
    rtc_type: msg.type,
    target_user_id: targetUserId,
    delivered,
    reason,
  });
}

// ── SDP Sanitization — strip private IPs (OPSEC) ───────────

/**
 * SDP Sanitization — strip private IP from host candidates only.
 * srflx (server-reflexive) and relay candidates are ALWAYS preserved
 * even if they contain private IPs in raddr (related address).
 */
/**
 * ICE candidate sanitization — only drop host candidates with private IPs.
 * srflx and relay candidates always pass through.
 */
function rawDataByteLength(raw: RawData): number {
  if (typeof raw === "string") return Buffer.byteLength(raw);
  if (Buffer.isBuffer(raw)) return raw.length;
  if (raw instanceof ArrayBuffer) return raw.byteLength;
  return raw.reduce((sum, chunk) => sum + chunk.length, 0);
}

// ── WebSocket Server ────────────────────────────────────────

const wss = new WebSocketServer({
  server,
  path: "/ws",
  maxPayload: MAX_WS_PAYLOAD_BYTES,
  perMessageDeflate: false,
});

wss.on("connection", (ws) => {
  let rateWindowStart = Date.now();
  let rateCount = 0;
  let authTimeout: NodeJS.Timeout | null = setTimeout(() => {
    send(ws, wsAuthError("auth_timeout"));
    ws.close(4001, "auth_timeout");
  }, 10_000);

  ws.on("message", async (raw) => {
    try {
      const now = Date.now();
      if (now - rateWindowStart > WS_RATE_WINDOW_MS) {
        rateWindowStart = now;
        rateCount = 0;
      }
      rateCount += 1;
      if (rateCount > MAX_WS_MESSAGES_PER_WINDOW) {
        send(ws, wsSessionError("rate_limited"));
        ws.close(4008, "rate_limited");
        return;
      }

      if (rawDataByteLength(raw) > MAX_WS_PAYLOAD_BYTES) {
        send(ws, wsSessionError("payload_too_large"));
        ws.close(4009, "payload_too_large");
        return;
      }

      const decoded = decodeWsJsonPayload(raw.toString());
      if (!decoded.ok) {
        send(ws, wsSessionError(decoded.error));
        return;
      }

      const client = clients.get(ws);
      const preAuthResponse = client ? null : wsPreAuthResponse(decoded.msg);
      if (preAuthResponse) {
        send(ws, preAuthResponse);
        return;
      }

      const validation = validateWsClientMessage(decoded.msg);
      if (!validation.ok) {
        send(ws, wsSessionError(validation.error));
        return;
      }

      const msg = validation.msg;

      // ── Auth (must be first message) ──────────────────
      // Accepts EITHER an app-owned device token (native clients) OR Telegram
      // initData (Mini App bridge). Resolves both to the internal user id.
      if (msg.type === "auth") {
        if (client) return; // Already authed

        let resolved: { userId: number; displayName: string; tgId?: number } | null = null;

        if (typeof msg.token === "string" && msg.token.length > 0) {
          const result = await authenticateDeviceLifecycleAppRequest(
            { headers: { authorization: `Phantom-App-Device-V1 ${msg.token}` } },
            appDeviceTokenResolver,
          );
          if (result.ok) {
            const displayName = await getAppAccountDisplayName(result.user.accountId);
            resolved = { userId: result.user.userId, displayName: displayName || "Phantom user" };
          }
        } else if (typeof msg.init_data === "string" && msg.init_data.length > 0) {
          const tgUser = validateInitData(msg.init_data);
          if (tgUser) {
            const dbUser = await upsertUser(tgUser);
            resolved = {
              userId: dbUser.id,
              displayName: tgUser.firstName || tgUser.username || "Anon",
              tgId: tgUser.userId,
            };
          }
        }

        if (!resolved) {
          send(ws, wsAuthError("invalid_init_data"));
          ws.close(4002, "auth_failed");
          return;
        }

        const newClient: WsClient = {
          ws,
          userId: resolved.userId,
          tgId: resolved.tgId,
          displayName: resolved.displayName,
          sessionIds: new Set(),
          lastPing: Date.now(),
          voiceSessionId: null,
          voiceMuted: false,
          voiceVideo: false,
        };

        clients.set(ws, newClient);

        // Track multiple connections per user
        if (!userConnections.has(resolved.userId)) {
          userConnections.set(resolved.userId, new Set());
        }
        userConnections.get(resolved.userId)!.add(ws);

        if (authTimeout) {
          clearTimeout(authTimeout);
          authTimeout = null;
        }

        send(ws, {
          type: "auth_ok",
          user: {
            id: resolved.userId,
            ...(resolved.tgId !== undefined ? { tg_id: resolved.tgId } : {}),
            display_name: resolved.displayName,
          },
        });
        return;
      }

      if (!client) return;
      client.lastPing = Date.now();

      switch (msg.type) {
        case "ping":
          send(ws, { type: "pong" });
          break;

        case "join_session":
          await handleJoinSession(client, msg.session_id);
          break;

        case "leave_session":
          await handleLeaveSession(client, msg.session_id);
          break;

        case "message":
          await handleMessage(client, msg.session_id, msg.payload);
          break;

        case "typing":
          handleTyping(client, msg.session_id);
          break;

        // ── E2E Key Exchange ────────────────────────
        case "key_exchange":
          await handleKeyExchange(client, msg.session_id, msg.public_key, msg.identity_device);
          break;

        // ── Sender Keys (group E2E) ────────────────
        case "sender_key":
          handleSenderKey(client, msg);
          break;

        // ── Voice Room ──────────────────────────────
        case "voice_join":
          handleVoiceJoin(client, msg.session_id);
          break;

        case "voice_leave":
          handleVoiceLeave(client, msg.session_id);
          break;

        case "speaking_state":
          handleSpeakingState(client, msg.session_id, (msg as any).speaking);
          break;

        // ── WebRTC signaling ──────────────────────────
        case "rtc_offer":
        case "rtc_answer":
        case "rtc_ice":
        case "rtc_media_state":
          handleRtcSignaling(client, msg);
          break;

        default:
          console.warn("[WS] Unknown message type from authenticated client");
      }
    } catch (err) {
      console.error("[WS MESSAGE ERROR]", err);
    }
  });

  ws.on("close", () => {
    if (authTimeout) clearTimeout(authTimeout);
    const client = clients.get(ws);
    if (!client) return;

    // Leave voice if active
    if (client.voiceSessionId) {
      handleVoiceLeave(client, client.voiceSessionId);
    }

    // Notify sessions about departure (presence offline)
    for (const sessionId of client.sessionIds) {
      broadcastToSession(sessionId, {
        type: "presence",
        session_id: sessionId,
        user_id: client.userId,
        display_name: client.displayName,
        online: false,
      }, ws);
    }

    // Track multi-tab: keep Redis membership while other sockets of the
    // same user are still connected.
    const conns = userConnections.get(client.userId);
    if (conns) {
      conns.delete(ws);
      if (conns.size === 0) userConnections.delete(client.userId);
    }
    const lastConnectionForUser = !userConnections.has(client.userId);
    clients.delete(ws);

    if (lastConnectionForUser && client.sessionIds.size > 0) {
      // Fire-and-forget Redis cleanup. leaveSession() auto-destroys empty
      // sessions and removes the user from the participant list.
      const userId = client.userId;
      const sessionIds = [...client.sessionIds];
      (async () => {
        for (const sid of sessionIds) {
          try {
            await leaveSession(sid, userId);
            // If session was destroyed by leaveSession (last participant),
            // tell any other clients still subscribed to it.
            const stillExists = await getSession(sid);
            if (!stillExists) {
              broadcastToSession(sid, {
                type: "session_destroyed",
                session_id: sid,
                reason: "all_left",
              });
              disconnectSession(sid);
            } else {
              broadcastToSession(sid, {
                type: "participant_left",
                session_id: sid,
                user_id: userId,
              });
            }
          } catch (err) {
            console.error("[WS close] leaveSession failed:", err);
          }
        }
      })();
    }
  });

  ws.on("error", (err) => {
    console.error("[WS ERROR]", err.message);
  });
});

// ── Handlers ────────────────────────────────────────────────

async function handleJoinSession(client: WsClient, sessionId: string): Promise<void> {
  const session = await getSession(sessionId);
  if (!session) {
    send(client.ws, { type: "session_error", error: "session_not_found" });
    return;
  }

  if (!isParticipant(session, client.userId)) {
    send(client.ws, { type: "session_error", error: "not_participant" });
    return;
  }

  client.sessionIds.add(sessionId);

  // Send session state to joining client
  send(client.ws, { type: "session_joined", session_id: sessionId, session });

  // Notify others
  broadcastToSession(sessionId, {
    type: "presence",
    session_id: sessionId,
    user_id: client.userId,
    display_name: client.displayName,
    online: true,
  }, client.ws);
}

async function handleLeaveSession(client: WsClient, sessionId: string): Promise<void> {
  // Auto-leave voice if leaving session
  if (client.voiceSessionId === sessionId) {
    handleVoiceLeave(client, sessionId);
  }

  client.sessionIds.delete(sessionId);

  broadcastToSession(sessionId, {
    type: "presence",
    session_id: sessionId,
    user_id: client.userId,
    display_name: client.displayName,
    online: false,
  }, client.ws);
}

async function handleMessage(
  client: WsClient,
  sessionId: string,
  payload: { id: string; ciphertext: string; nonce: string; sender_key_epoch?: number; reply_to?: string }
): Promise<void> {
  if (!client.sessionIds.has(sessionId)) return;

  // Validate payload
  if (!payload.id || !payload.ciphertext || !payload.nonce) return;
  if (payload.ciphertext.length > 65536) return; // Max ~48KB plaintext after encryption

  // Store in Redis (encrypted — server can't read)
  await storeMessage(sessionId, {
    id: payload.id,
    from_user_id: client.userId,
    from_display_name: client.displayName,
    ciphertext: payload.ciphertext,
    nonce: payload.nonce,
    sender_key_epoch: payload.sender_key_epoch,
    reply_to: payload.reply_to,
  });

  // Relay to all participants (including sender for confirmation)
  broadcastToSession(sessionId, {
    type: "message",
    session_id: sessionId,
    message: {
      id: payload.id,
      session_id: sessionId,
      from_user_id: client.userId,
      from_display_name: client.displayName,
      ciphertext: payload.ciphertext,
      nonce: payload.nonce,
      sender_key_epoch: payload.sender_key_epoch,
      reply_to: payload.reply_to,
      timestamp: Date.now(),
    },
  });

  // Contentless push to OFFLINE participants only. Fire-and-forget: never
  // block or throw out of the relay path. sendPushToUsers is a silent no-op
  // until FCM is configured.
  try {
    const session = await getSession(sessionId);
    if (session) {
      const offlineIds = session.participants
        .map((p) => p.user_id)
        .filter((uid) => uid !== client.userId && !isUserOnline(uid));
      if (offlineIds.length > 0) {
        sendPushToUsers(offlineIds, {
          body: "New message",
          kind: "message",
          sessionId,
        }).catch(() => { /* best-effort */ });
      }
    }
  } catch {
    // Push lookup failure must not affect the message relay.
  }
}

function handleTyping(client: WsClient, sessionId: string): void {
  if (!client.sessionIds.has(sessionId)) return;

  broadcastToSession(sessionId, {
    type: "typing",
    session_id: sessionId,
    user_id: client.userId,
    display_name: client.displayName,
  }, client.ws); // Don't send back to sender
}

/**
 * E2E Key Exchange relay.
 * Server ONLY relays public keys — never stores, logs, or inspects them.
 */
async function handleKeyExchange(
  client: WsClient,
  sessionId: string,
  publicKey: string,
  identityDeviceClaim?: Extract<WsClientMessage, { type: "key_exchange" }>["identity_device"],
): Promise<void> {
  if (!client.sessionIds.has(sessionId)) return;
  if (!publicKey || typeof publicKey !== "string" || publicKey.length > 200) return;

  const identityDevice = identityDeviceClaim
    ? await getAppAccountBoundIdentityDeviceForUserClaim(client.userId, identityDeviceClaim)
    : null;
  if (identityDeviceClaim && !identityDevice) {
    send(client.ws, wsSessionError("identity_device_not_found"));
    return;
  }

  broadcastToSession(sessionId, {
    type: "key_exchanged",
    session_id: sessionId,
    user_id: client.userId,
    display_name: client.displayName,
    public_key: publicKey,
    ...(identityDevice ? { identity_device: toIdentityDevicePublicRecord(identityDevice) } : {}),
  }, client.ws);

  metadataLog(`[WS] key_exchange user=${client.userId} session=${sessionId}`);
}

/**
 * Sender Keys distribution.
 * Server relays an ECDH-wrapped sender key to a single recipient. The key is
 * already encrypted on the sender's device — server only sees ciphertext.
 */
function handleSenderKey(
  client: WsClient,
  msg: Extract<WsClientMessage, { type: "sender_key" }>
): void {
  if (!client.sessionIds.has(msg.session_id)) return;
  if (typeof msg.target_user_id !== "number") return;
  if (typeof msg.wrapped_key !== "string" || msg.wrapped_key.length > 1024) return;
  if (typeof msg.iv !== "string" || msg.iv.length > 64) return;
  if (
    msg.sender_key_epoch !== undefined
    && (
      typeof msg.sender_key_epoch !== "number"
      || !Number.isSafeInteger(msg.sender_key_epoch)
      || msg.sender_key_epoch < 0
    )
  ) return;

  const targetConns = userConnections.get(msg.target_user_id);
  if (!targetConns) return;

  for (const targetWs of targetConns) {
    const targetClient = clients.get(targetWs);
    if (!targetClient?.sessionIds.has(msg.session_id)) continue;
    send(targetWs, {
      type: "sender_key",
      session_id: msg.session_id,
      from_user_id: client.userId,
      wrapped_key: msg.wrapped_key,
      iv: msg.iv,
      sender_key_epoch: msg.sender_key_epoch,
    });
  }
}

// ── Voice Room Handlers ─────────────────────────────────────

function handleVoiceJoin(client: WsClient, sessionId: string): void {
  if (!client.sessionIds.has(sessionId)) return;

  // Leave previous voice room if any
  if (client.voiceSessionId && client.voiceSessionId !== sessionId) {
    handleVoiceLeave(client, client.voiceSessionId);
  }

  // Presence = the live socket itself. No external store, no ghosts.
  client.voiceSessionId = sessionId;
  client.voiceMuted = false;
  client.voiceVideo = false;

  // Existing voice peers = other live clients already in this voice room.
  const peers: import("../types.js").VoicePeerSnapshot[] = [];
  for (const [uid, peerClient] of liveVoicePeers(sessionId)) {
    if (uid === client.userId) continue;
    peers.push({
      user_id: uid,
      display_name: peerClient.displayName,
      muted: peerClient.voiceMuted,
      video_enabled: peerClient.voiceVideo,
    });
  }

  send(client.ws, {
    type: "voice_joined",
    session_id: sessionId,
    user_id: client.userId,
    peers,
  });

  // Skip ALL of the joiner's own sockets — multi-tab safe.
  broadcastToSessionExceptUser(sessionId, {
    type: "voice_peer_joined",
    session_id: sessionId,
    user_id: client.userId,
    display_name: client.displayName,
  }, client.userId);

  metadataLog(`[VOICE] join user=${client.userId} session=${sessionId} peers=${peers.length}`);

  // "Incoming call" push to the OTHER session participants who are not already
  // in this voice room. Fire-and-forget; silent no-op until FCM is configured.
  const callerId = client.userId;
  const inVoice = new Set(liveVoicePeers(sessionId).keys());
  void (async () => {
    try {
      const session = await getSession(sessionId);
      if (!session) return;
      const targetIds = session.participants
        .map((p) => p.user_id)
        .filter((uid) => uid !== callerId && !inVoice.has(uid));
      if (targetIds.length > 0) {
        await sendPushToUsers(targetIds, {
          body: "Incoming call",
          kind: "call",
          sessionId,
        });
      }
    } catch {
      // Push must not affect voice signaling.
    }
  })();
}

function handleVoiceLeave(client: WsClient, sessionId: string): void {
  if (client.voiceSessionId !== sessionId) return;

  client.voiceSessionId = null;
  client.voiceMuted = false;
  client.voiceVideo = false;

  // Notify everyone EXCEPT the leaver's own sockets.
  broadcastToSessionExceptUser(sessionId, {
    type: "voice_peer_left",
    session_id: sessionId,
    user_id: client.userId,
  }, client.userId);

  metadataLog(`[VOICE] leave user=${client.userId} session=${sessionId}`);
}

function handleSpeakingState(client: WsClient, sessionId: string, speaking: boolean): void {
  if (client.voiceSessionId !== sessionId) return;

  broadcastToSession(sessionId, {
    type: "speaking_state",
    session_id: sessionId,
    user_id: client.userId,
    speaking: !!speaking,
  }, client.ws);
}

// ── WebRTC Signaling ────────────────────────────────────────

function handleRtcSignaling(client: WsClient, msg: WsClientMessage): void {
  if (msg.type !== "rtc_offer" && msg.type !== "rtc_answer" && msg.type !== "rtc_ice" && msg.type !== "rtc_media_state") return;
  if (!client.sessionIds.has(msg.session_id)) return;

  if (msg.type === "rtc_media_state") {
    if (!isValidRtcMediaFlag(msg.audio) || !isValidRtcMediaFlag(msg.video)) return;

    // Update the live client's media flags (in-memory, no store)
    if (client.voiceSessionId === msg.session_id) {
      client.voiceMuted = !msg.audio;
      client.voiceVideo = msg.video;
    }

    // Broadcast media state to all
    broadcastToSession(msg.session_id, {
      type: "rtc_media_state",
      session_id: msg.session_id,
      user_id: client.userId,
      audio: msg.audio,
      video: msg.video,
    }, client.ws);
    return;
  }

  // Send to specific target user
  if (!isValidRtcTargetUserId((msg as any).target_user_id)) return;

  const targetUserId = (msg as any).target_user_id;
  const targetConns = userConnections.get(targetUserId);
  if (!targetConns) {
    metadataLog(`[RTC] target_not_connected target=${targetUserId} from=${client.userId}`);
    sendRtcRelayStatus(client, msg, targetUserId, 0, "target_not_connected");
    return;
  }

  // Build relay message with SDP sanitization
  let relayMsg: any;
  if (msg.type === "rtc_ice") {
    const sanitized = sanitizeRtcCandidate((msg as any).candidate);
    if (!sanitized) {
      sendRtcRelayStatus(client, msg, targetUserId, 0, "candidate_dropped");
      return; // Drop private IP candidate
    }
    relayMsg = {
      type: "rtc_ice",
      session_id: msg.session_id,
      from_user_id: client.userId,
      candidate: sanitized,
    };
  } else {
    // rtc_offer or rtc_answer — sanitize SDP
    const rawSdp = (msg as any).sdp || "";
    if (typeof rawSdp !== "string" || rawSdp.length > MAX_SDP_CHARS) {
      sendRtcRelayStatus(client, msg, targetUserId, 0, "invalid_sdp");
      return;
    }
    const sanitizedSdp = sanitizeRtcSdp(rawSdp);

    relayMsg = {
      type: msg.type,
      session_id: msg.session_id,
      from_user_id: client.userId,
      sdp: sanitizedSdp,
    };
  }

  let delivered = 0;
  for (const targetWs of targetConns) {
    const targetClient = clients.get(targetWs);
    if (clientHasSessionOrVoice(targetClient, msg.session_id)) {
      send(targetWs, relayMsg);
      delivered += 1;
    }
  }
  sendRtcRelayStatus(
    client,
    msg,
    targetUserId,
    delivered,
    delivered > 0 ? "delivered" : "target_not_in_session",
  );
}

// ── Utilities ───────────────────────────────────────────────

function send(ws: WebSocket, msg: WsServerMessage): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(msg));
  }
}

/** Broadcast to all participants in a session */
export function broadcastToSession(sessionId: string, msg: WsServerMessage, exclude?: WebSocket): void {
  for (const [ws, client] of clients) {
    if (client.sessionIds.has(sessionId) && ws !== exclude) {
      send(ws, msg);
    }
  }
}

export function broadcastDeviceLifecycleKeyRotationFanout(
  fanout: DeviceLifecycleKeyRotationFanoutResult,
): Promise<DeviceLifecycleKeyRotationFanoutDeliveryResult> {
  return deliverDeviceLifecycleKeyRotationFanout(fanout, (sessionId, event) => {
    broadcastToSession(sessionId, event);
  });
}

setDeviceLifecycleFanoutBroadcast((sessionId, event) => {
  broadcastToSession(sessionId, event);
});

/**
 * Broadcast to a session but skip EVERY socket belonging to one user id.
 * Used for voice_peer_joined/_left so a user with multiple tabs never
 * receives an event about themselves (which would spawn a phantom peer).
 */
function broadcastToSessionExceptUser(
  sessionId: string,
  msg: WsServerMessage,
  excludeUserId: number,
): void {
  for (const [ws, client] of clients) {
    if (client.sessionIds.has(sessionId) && client.userId !== excludeUserId) {
      send(ws, msg);
    }
  }
}

/** Force disconnect all clients in a session (used during destroy) */
export function disconnectSession(sessionId: string): void {
  for (const [ws, client] of clients) {
    if (client.sessionIds.has(sessionId)) {
      if (client.voiceSessionId === sessionId) {
        client.voiceSessionId = null;
      }
      send(ws, { type: "session_destroyed", session_id: sessionId, reason: "destroyed" });
      client.sessionIds.delete(sessionId);
    }
  }
  // Voice presence is derived from live clients — nothing else to clean up.
}

// ── Heartbeat — clean up dead connections ───────────────────

const HEARTBEAT_INTERVAL = 30_000;
const HEARTBEAT_TIMEOUT = 90_000;

setInterval(() => {
  const now = Date.now();
  for (const [ws, client] of clients) {
    if (now - client.lastPing > HEARTBEAT_TIMEOUT) {
      console.log("[WS] Heartbeat timeout");
      metadataLog(`[WS] heartbeat_timeout user=${client.userId}`);
      // Terminating the socket fires "close" → presence is released
      // automatically since it lives on the WsClient itself.
      ws.terminate();
    }
  }
}, HEARTBEAT_INTERVAL);

// No separate voice-room cleanup needed: voice presence is derived from
// live `clients` and disappears the moment a socket closes.

console.log("🔌 WebSocket server attached to HTTP server on /ws");

export { wss };
