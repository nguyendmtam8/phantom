import { useState, useEffect, useRef, useCallback } from "react";
import { api, type Session, type MessageBody, type AttachmentMeta, type IdentityDevicePublicRecord } from "../api";
import { ws } from "../ws";
import { SessionCrypto, computeFingerprint, importPublicKey } from "../crypto";
import { VoiceRoom } from "./VoiceRoom";
import { SessionInfo } from "./SessionInfo";
import { VoiceRecorder } from "../voiceRecorder";
import { AttachmentBubble } from "./AttachmentBubble";
import { stripImageMetadata } from "../sanitize";
import { prefetchTurnCredentials, clearTurnCache } from "../turnCache";
import {
  generateAttachmentId,
  parseMessagePlaintext,
  serializeAttachmentCiphertextAad,
  serializeMessageCiphertextAad,
  serializeMessagePlaintext,
} from "../messageEnvelope";
import {
  assessPeerPublicKey,
  assessPersistedPeerFingerprint,
  loadPeerKeyTrustRecord,
  rememberPeerFingerprint,
} from "../keyChangeWarning";
import {
  evaluateIdentitySessionSendPolicy,
  normalizeIdentityDevicePublicRecord,
} from "../identitySessionPolicy";
import {
  deviceKeyRotationRequiredDedupKey,
  normalizeDeviceKeyRotationRequiredMessage,
} from "../deviceKeyRotationFanout";
import {
  activeDeviceLifecycleContactWarnings,
  evaluateDeviceLifecycleContactWarningPeerBlock,
  loadDeviceLifecycleContactWarningInbox,
  summarizeDeviceLifecycleContactWarningInbox,
  type DeviceLifecycleContactWarningInboxItem,
  type DeviceLifecycleContactWarningInboxSummary,
} from "../deviceLifecycleContactWarningInbox";
import {
  applyDeviceLifecycleContactWarningAction,
  planDeviceLifecycleContactWarningAction,
  type DeviceLifecycleContactWarningActionPlan,
} from "../deviceLifecycleContactWarningActions";
import type { IdentitySendPolicyIssue } from "../identitySendPolicy";
import {
  IconArrowLeft, IconPhone, IconAttach, IconSend, IconMic, IconCheckDouble,
  IconLock, IconKey, IconClock, IconWarning, IconChat, IconClose,
} from "./icons";
import { useT, type TKey } from "../i18n";

interface Props {
  sessionId: string;
  onDestroyed: () => void;
  onBack: () => void;
  onInfo?: () => void;
  identityTrustRefreshToken?: number;
}

interface ChatAttachment {
  id: string;
  iv: string;
  meta: AttachmentMeta;
  aad_v?: 1;
  sender_key_epoch?: number;
}

interface ChatMessage {
  id: string;
  session_id: string;
  from_user_id: number;
  from_display_name: string;
  ciphertext: string;
  nonce: string;
  sender_key_epoch?: number;
  timestamp: number;
  reply_to?: string;
  // Decrypted locally (never sent to server)
  _decrypted?: string;       // text body (after JSON.parse)
  _attachment?: ChatAttachment;
  _decryptFailed?: boolean;
}

interface KeyChangeWarning {
  userId: number;
  displayName: string;
  previousFingerprint?: string;
  newFingerprint?: string;
  persisted?: boolean;
}

const MAX_FILE_SIZE = 6 * 1024 * 1024; // 6 MB plaintext (ciphertext ≤ 8 MB)

// Forward-secrecy parameters for Sender Keys.
// Rotation gives the property that compromising the *current* sender key
// does not reveal messages from previous epochs.
const ROTATE_EVERY_N_MESSAGES = 50;
const ROTATE_EVERY_MS = 10 * 60 * 1000; // 10 minutes

type E2EStatus = "initializing" | "key_exchange" | "active" | "failed";

function identityIssueKey(issue: IdentitySendPolicyIssue, index: number): string {
  return [
    issue.reason,
    issue.peer?.accountId ?? "no_account",
    issue.peer?.deviceId ?? "no_device",
    index,
  ].join(":");
}

function identityIssueReasonKey(reason: IdentitySendPolicyIssue["reason"]): TKey {
  switch (reason) {
    case "changed_identity": return "session.identity_blocker_changed";
    case "invalid_identity": return "session.identity_blocker_invalid";
    case "missing_identity": return "session.identity_blocker_missing";
    case "unverified_identity": return "session.identity_blocker_unverified";
    case "no_peer_identity": return "session.identity_blocker_no_peer";
  }
}

function identityIssuePeerLabel(issue: IdentitySendPolicyIssue, fallback: string): string {
  return issue.peer?.displayName || issue.peer?.accountId || fallback;
}

function compactIdentityDeviceId(issue: IdentitySendPolicyIssue): string | null {
  const deviceId = issue.peer?.deviceId;
  if (!deviceId || deviceId === "missing_device") return null;
  return deviceId.length <= 18 ? deviceId : `${deviceId.slice(0, 8)}...${deviceId.slice(-6)}`;
}

function lifecycleWarningTitleKey(
  item: DeviceLifecycleContactWarningInboxItem,
): TKey {
  switch (item.warning.warning) {
    case "new_device_linked": return "session.lifecycle_warning_new_device";
    case "device_revoked": return "session.lifecycle_warning_device_revoked";
    case "device_lost": return "session.lifecycle_warning_device_lost";
    case "account_reset": return "session.lifecycle_warning_account_reset";
    case "account_reset_required": return "session.lifecycle_warning_account_reset_required";
  }
}

function lifecycleWarningDetailKey(
  item: DeviceLifecycleContactWarningInboxItem,
): TKey {
  switch (item.ui.action) {
    case "verify_new_device": return "session.lifecycle_warning_detail_verify_new_device";
    case "stop_using_revoked_device": return "session.lifecycle_warning_detail_revoked_device";
    case "review_lost_device": return "session.lifecycle_warning_detail_lost_device";
    case "reverify_account": return "session.lifecycle_warning_detail_reverify_account";
  }
}

function lifecycleWarningActionKey(
  item: DeviceLifecycleContactWarningInboxItem,
): TKey {
  switch (item.ui.action) {
    case "verify_new_device": return "session.lifecycle_warning_action_verify_new_device";
    case "stop_using_revoked_device": return "session.lifecycle_warning_action_revoked_device";
    case "review_lost_device": return "session.lifecycle_warning_action_lost_device";
    case "reverify_account": return "session.lifecycle_warning_action_reverify_account";
  }
}

function lifecycleWarningConfirmKey(
  plan: DeviceLifecycleContactWarningActionPlan,
): TKey | null {
  if (plan.kind !== "remove_local_trust") return null;
  return plan.confirmation === "revoked_device"
    ? "session.lifecycle_warning_confirm_revoked_device"
    : "session.lifecycle_warning_confirm_lost_device";
}

async function fingerprintPublicKeyB64(publicKey: string): Promise<string | undefined> {
  try {
    const peerPub = await importPublicKey(publicKey);
    return await computeFingerprint(peerPub);
  } catch (err) {
    console.error("[E2E] Peer fingerprint compute failed:", err);
    return undefined;
  }
}

function getBrowserLocalStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function SessionView({
  sessionId,
  onDestroyed,
  onBack,
  onInfo,
  identityTrustRefreshToken = 0,
}: Props) {
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState<string | null>(null);
  const [e2eStatus, setE2eStatus] = useState<E2EStatus>("initializing");
  const [fingerprint, setFingerprint] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);
  const [callChatOpen, setCallChatOpen] = useState(false);
  const [callChatSeenCount, setCallChatSeenCount] = useState(0);
  const [peerEverJoined, setPeerEverJoined] = useState(false);
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [sendError, setSendError] = useState<string | null>(null);
  const [identitySendBlockers, setIdentitySendBlockers] = useState<IdentitySendPolicyIssue[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const [peerFingerprints, setPeerFingerprints] = useState<Record<number, string>>({});
  const [keyChangeWarnings, setKeyChangeWarnings] = useState<Record<number, KeyChangeWarning>>({});
  const [lifecycleContactWarnings, setLifecycleContactWarnings] = useState<DeviceLifecycleContactWarningInboxItem[]>([]);
  const [lifecycleContactWarningSummary, setLifecycleContactWarningSummary] =
    useState<DeviceLifecycleContactWarningInboxSummary | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeout = useRef<number | null>(null);
  // myUserId is STATE, not ref — every "exclude self from participants"
  // filter depends on it, and a stale 0 caused the user-visible bug where
  // a freshly opened session showed "YOU" + your own nickname twice.
  const t = useT();
  const [myUserIdState, setMyUserIdState] = useState<number>(() => ws.user?.id ?? 0);
  const myUserId = useRef<number>(myUserIdState);
  myUserId.current = myUserIdState; // keep ref mirror for non-render usages
  const cryptoRef = useRef<SessionCrypto>(new SessionCrypto());
  const peerPublicKeysRef = useRef<Map<number, string>>(new Map());
  const peerIdentityDevicesRef = useRef<Map<number, IdentityDevicePublicRecord>>(new Map());
  const localIdentityDeviceRef = useRef<IdentityDevicePublicRecord | null>(null);
  const handledKeyRotationEventsRef = useRef<Set<string>>(new Set());

  const setComposerError = useCallback((message: string | null) => {
    setSendError(message);
    setIdentitySendBlockers([]);
  }, []);

  const setIdentityComposerError = useCallback((message: string, issues: IdentitySendPolicyIssue[]) => {
    setSendError(message);
    setIdentitySendBlockers(issues);
  }, []);

  const sendKeyExchangeWithIdentity = useCallback((publicKey: string) => {
    const identityDevice = localIdentityDeviceRef.current;
    ws.sendKeyExchange(
      sessionId,
      publicKey,
      identityDevice
        ? { account_id: identityDevice.account_id, device_id: identityDevice.device_id }
        : undefined,
    );
  }, [sessionId]);

  const refreshLifecycleContactWarnings = useCallback((accountId?: string) => {
    const targetAccountId = accountId || localIdentityDeviceRef.current?.account_id;
    const storage = getBrowserLocalStorage();
    if (!storage || !targetAccountId) {
      setLifecycleContactWarnings([]);
      setLifecycleContactWarningSummary(null);
      return;
    }
    const inbox = loadDeviceLifecycleContactWarningInbox(storage, targetAccountId);
    setLifecycleContactWarnings(activeDeviceLifecycleContactWarnings(inbox));
    setLifecycleContactWarningSummary(summarizeDeviceLifecycleContactWarningInbox(inbox));
  }, []);

  const handleLifecycleContactWarningAction = useCallback((item: DeviceLifecycleContactWarningInboxItem) => {
    const accountId = localIdentityDeviceRef.current?.account_id;
    const storage = getBrowserLocalStorage();
    if (!storage || !accountId) {
      setComposerError(t("session.lifecycle_warning_resolution_failed"));
      return;
    }

    const plan = planDeviceLifecycleContactWarningAction(item);
    const confirmKey = lifecycleWarningConfirmKey(plan);
    if (confirmKey && !window.confirm(t(confirmKey, { device: item.target_device_id }))) {
      refreshLifecycleContactWarnings(accountId);
      return;
    }

    const result = applyDeviceLifecycleContactWarningAction(storage, accountId, item, {
      confirmed: plan.kind === "remove_local_trust",
    });
    if (result.status === "blocked") {
      setComposerError(t("session.lifecycle_warning_resolution_failed"));
      refreshLifecycleContactWarnings(accountId);
      return;
    }

    refreshLifecycleContactWarnings(accountId);
    if (result.status === "verification_required") {
      if (onInfo) {
        onInfo();
      } else {
        setShowInfo(true);
      }
      return;
    }
    setComposerError(null);
  }, [onInfo, refreshLifecycleContactWarnings, setComposerError, t]);

  // ── Auth: get our user ID ──────────────────────────────────
  useEffect(() => {
    if (myUserIdState) return; // already known from ws.user cache
    let alive = true;
    ws.whenAuthenticated().then((u) => {
      if (alive) setMyUserIdState(u.id);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sendKeyExchangeWithIdentity, sessionId]);

  // ── TURN credentials prefetch ──────────────────────────────
  // Warm the HMAC TURN cache before the user clicks "Join voice" so the
  // ICE gathering phase doesn't block on a 200-500ms /api/turn-credentials
  // round-trip when seconds matter most.
  useEffect(() => {
    prefetchTurnCredentials();
    return () => clearTurnCache();
  }, [sessionId]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!voiceActive) {
      setCallChatOpen(false);
      setCallChatSeenCount(messages.length);
    }
  }, [messages.length, voiceActive]);

  useEffect(() => {
    if (callChatOpen) {
      setCallChatSeenCount(messages.length);
    }
  }, [callChatOpen, messages.length]);

  // ── Initialize session + crypto ────────────────────────────
  useEffect(() => {
    let mounted = true;
    const sessionCrypto = cryptoRef.current;
    peerPublicKeysRef.current.clear();
    peerIdentityDevicesRef.current.clear();
    localIdentityDeviceRef.current = null;
    handledKeyRotationEventsRef.current.clear();
    setPeerEverJoined(false);
    setKeyChangeWarnings({});
    setLifecycleContactWarnings([]);
    setLifecycleContactWarningSummary(null);

    const init = async () => {
      try {
        // 1. Load session data
        const res = await api.getSession(sessionId);
        if (!mounted) return;
        setSession(res.session);
        setPeerEverJoined(
          res.session.participants.some((participant) => participant.user_id !== myUserId.current),
        );
        const identityDevicesPromise = api.listIdentityDevices().catch(() => ({ devices: [] }));

        // 2. Load existing messages (will decrypt after key exchange)
        const msgRes = await api.getMessages(sessionId);
        if (!mounted) return;
        const identityDevices = await identityDevicesPromise;
        if (!mounted) return;
        localIdentityDeviceRef.current = identityDevices.devices[0] ?? null;
        refreshLifecycleContactWarnings(localIdentityDeviceRef.current?.account_id);

        // Pre-mark history as "waiting for key" so the placeholder is shown
        // before the key exchange completes; redecryptMessages() will retry.
        const initial = (msgRes.messages as ChatMessage[]).map((m) => ({
          ...m,
          _decrypted: "[waiting for key exchange]",
          _decryptFailed: true,
        }));
        setMessages(initial);

        // 3. Join WS room
        ws.joinSession(sessionId);

        // 4. Initialize E2E: generate keypair
        setE2eStatus("key_exchange");
        const publicKey = await sessionCrypto.init();
        if (!mounted) return;
        setFingerprint(sessionCrypto.fingerprint);

        // 5. Send our public key to session
        // Small delay to ensure WS join is processed
        setTimeout(() => {
          if (mounted) {
            sendKeyExchangeWithIdentity(publicKey);
          }
        }, 500);

      } catch (err) {
        console.error("[SessionView] Init failed:", err);
        if (mounted) setE2eStatus("failed");
      }
    };

    init();

    return () => {
      mounted = false;
      ws.leaveSession(sessionId);
      sessionCrypto.destroy();
    };
  }, [sessionId, refreshLifecycleContactWarnings]);

  useEffect(() => {
    refreshLifecycleContactWarnings(localIdentityDeviceRef.current?.account_id);
  }, [identityTrustRefreshToken, refreshLifecycleContactWarnings]);

  // ── Decrypt messages after key exchange ────────────────────
  // Returns the message unchanged if already successfully decrypted.
  // Re-attempts decryption for messages previously marked _decryptFailed.
  //
  // Plaintext is versioned JSON: { v: 1, kind: "message", body, attachment? }.
  // Old-style messages (raw text) are accepted as a fallback for one
  // version of forward compat.
  const decryptMessage = useCallback(async (msg: ChatMessage): Promise<ChatMessage> => {
    if (msg._decrypted !== undefined && !msg._decryptFailed) return msg;

    let plaintext: string | null = null;
    const messageAad = serializeMessageCiphertextAad({
      sessionId: msg.session_id || sessionId,
      messageId: msg.id,
      senderUserId: msg.from_user_id,
      senderKeyEpoch: msg.sender_key_epoch,
    });
    try {
      if (msg.from_user_id === myUserId.current) {
        if (msg.sender_key_epoch !== undefined) {
          plaintext = await cryptoRef.current.decryptOwn(
            msg.ciphertext, msg.nonce, messageAad, msg.sender_key_epoch,
          );
        } else {
          try {
            plaintext = await cryptoRef.current.decryptOwn(msg.ciphertext, msg.nonce, messageAad);
          } catch {
            plaintext = await cryptoRef.current.decryptOwn(msg.ciphertext, msg.nonce);
          }
        }
      } else if (cryptoRef.current.hasPeerSenderKey(msg.from_user_id, msg.sender_key_epoch)) {
        if (msg.sender_key_epoch !== undefined) {
          plaintext = await cryptoRef.current.decryptFrom(
            msg.ciphertext, msg.nonce, msg.from_user_id, messageAad, msg.sender_key_epoch,
          );
        } else {
          try {
            plaintext = await cryptoRef.current.decryptFrom(
              msg.ciphertext, msg.nonce, msg.from_user_id, messageAad,
            );
          } catch {
            plaintext = await cryptoRef.current.decryptFrom(
              msg.ciphertext, msg.nonce, msg.from_user_id,
            );
          }
        }
      }
    } catch {
      return { ...msg, _decrypted: "[decryption failed]", _decryptFailed: true };
    }

    if (plaintext === null) {
      return { ...msg, _decrypted: "[waiting for key exchange]", _decryptFailed: true };
    }
    const { body, attachment } = parseMessagePlaintext(plaintext);
    return { ...msg, _decrypted: body, _attachment: attachment, _decryptFailed: false };
  }, []);

  // ── Re-decrypt all messages when keys arrive ───────────────
  const redecryptMessages = useCallback(async () => {
    // Snapshot current messages; rebuild from the snapshot, then merge with
    // anything that arrived in the meantime to avoid clobbering new state.
    const snapshot = await new Promise<ChatMessage[]>((resolve) => {
      setMessages((prev) => {
        resolve(prev);
        return prev;
      });
    });
    const reattempted = await Promise.all(snapshot.map((m) => decryptMessage(m)));
    setMessages((current) => {
      // Rebuild by id, preferring the freshly decrypted version
      const byId = new Map(current.map((m) => [m.id, m]));
      for (const m of reattempted) byId.set(m.id, m);
      // Preserve original ordering from `current`
      return current.map((m) => byId.get(m.id)!);
    });
  }, [decryptMessage]);

  // ── Sender-key rotation (forward secrecy) ────────────────
  // Counter of messages sent under the current epoch. When it crosses
  // ROTATE_EVERY_N_MESSAGES we rotate. A 10-minute interval covers idle.
  const messagesSinceRotateRef = useRef(0);

  const rotateAndDistribute = useCallback(async () => {
    if (!cryptoRef.current.isReady) return;
    try {
      const wraps = await cryptoRef.current.rotateSenderKey();
      // Re-deliver to every known peer
      for (const [peerId, payload] of wraps) {
        ws.sendSenderKey(sessionId, peerId, payload);
      }
      messagesSinceRotateRef.current = 0;
    } catch (err) {
      console.error("[E2E] Sender-key rotation failed:", err);
    }
  }, [sessionId]);

  // Periodic rotation while the session is mounted
  useEffect(() => {
    const id = window.setInterval(() => {
      // Only rotate if we've actually communicated since the last one
      if (messagesSinceRotateRef.current > 0) {
        void rotateAndDistribute();
      }
    }, ROTATE_EVERY_MS);
    return () => clearInterval(id);
  }, [rotateAndDistribute]);

  // ── WS event handlers ─────────────────────────────────────
  useEffect(() => {
    const unsubs: Array<() => void> = [];

    // Key exchanged — peer sent their public key
    unsubs.push(ws.on("key_exchanged", async (msg: any) => {
      if (msg.session_id !== sessionId) return;
      if (msg.user_id === myUserId.current && myUserId.current > 0) return;
      let acceptedKey: { userId: number; publicKey: string; previousPublicKey?: string } | null = null;
      try {
        if (!Number.isSafeInteger(msg.user_id) || msg.user_id <= 0) {
          throw new Error("Invalid peer user id");
        }
        const previousPublicKey = peerPublicKeysRef.current.get(msg.user_id);
        const keyAssessment = assessPeerPublicKey(previousPublicKey, msg.public_key);
        if (keyAssessment.status === "invalid") {
          throw new Error("Invalid peer public key");
        }
        const incomingFingerprint = await fingerprintPublicKeyB64(keyAssessment.publicKey);
        if (keyAssessment.status === "changed") {
          const displayName =
            typeof msg.display_name === "string" && msg.display_name.trim()
              ? msg.display_name.trim()
              : `User ${msg.user_id}`;
          const previousFingerprint =
            peerFingerprints[msg.user_id]
            || await fingerprintPublicKeyB64(keyAssessment.previousPublicKey);
          setKeyChangeWarnings(prev => ({
            ...prev,
            [msg.user_id]: {
              userId: msg.user_id,
              displayName,
              previousFingerprint,
              newFingerprint: incomingFingerprint,
            },
          }));
          console.warn(`[E2E] Blocked changed public key for user ${msg.user_id}`);
          return;
        }
        if (incomingFingerprint && Number.isSafeInteger(myUserId.current) && myUserId.current > 0) {
          const storage = getBrowserLocalStorage();
          const trustRecord = storage
            ? loadPeerKeyTrustRecord(storage, myUserId.current, msg.user_id, sessionId)
            : null;
          const persistedAssessment = assessPersistedPeerFingerprint(trustRecord, incomingFingerprint);
          if (persistedAssessment.status === "changed") {
            const displayName =
              typeof msg.display_name === "string" && msg.display_name.trim()
                ? msg.display_name.trim()
                : `User ${msg.user_id}`;
            setKeyChangeWarnings(prev => ({
              ...prev,
              [msg.user_id]: {
                userId: msg.user_id,
                displayName,
                previousFingerprint: persistedAssessment.previousFingerprint,
                newFingerprint: persistedAssessment.fingerprint,
                persisted: true,
              },
            }));
            console.warn(`[E2E] Blocked changed persisted public-key fingerprint for user ${msg.user_id}`);
            return;
          }
        }

        peerPublicKeysRef.current.set(msg.user_id, keyAssessment.publicKey);
        acceptedKey = {
          userId: msg.user_id,
          publicKey: keyAssessment.publicKey,
          previousPublicKey,
        };

        // 1. Derive ECDH wrap key with this peer
        await cryptoRef.current.addPeer(msg.user_id, keyAssessment.publicKey);
        setE2eStatus("active");
        const identityDevice = normalizeIdentityDevicePublicRecord(msg.identity_device);
        if (identityDevice) {
          peerIdentityDevicesRef.current.set(msg.user_id, identityDevice);
        } else {
          peerIdentityDevicesRef.current.delete(msg.user_id);
        }
        console.log(`[E2E] Wrap key established with user ${msg.user_id}`);

        // 2. Compute peer fingerprint for verification UI
        const fp = incomingFingerprint || await fingerprintPublicKeyB64(keyAssessment.publicKey);
        if (fp) {
          setPeerFingerprints(prev => ({ ...prev, [msg.user_id]: fp }));
          const storage = getBrowserLocalStorage();
          if (storage && Number.isSafeInteger(myUserId.current) && myUserId.current > 0) {
            rememberPeerFingerprint(storage, {
              ownerUserId: myUserId.current,
              peerUserId: msg.user_id,
              fingerprint: fp,
              sessionId,
            });
          }
          setKeyChangeWarnings(prev => {
            if (!prev[msg.user_id]) return prev;
            const next = { ...prev };
            delete next[msg.user_id];
            return next;
          });
        }

        // 3. Send our sender key (group E2E) to this peer
        try {
          const wrapped = await cryptoRef.current.wrapSenderKeyFor(msg.user_id);
          ws.sendSenderKey(sessionId, msg.user_id, wrapped);
        } catch (err) {
          console.error("[E2E] Wrap sender key failed:", err);
        }

        // 4. Re-decrypt existing messages with new key
        redecryptMessages();
      } catch (err) {
        if (acceptedKey && peerPublicKeysRef.current.get(acceptedKey.userId) === acceptedKey.publicKey) {
          if (acceptedKey.previousPublicKey) {
            peerPublicKeysRef.current.set(acceptedKey.userId, acceptedKey.previousPublicKey);
          } else {
            peerPublicKeysRef.current.delete(acceptedKey.userId);
          }
        }
        console.error("[E2E] Key exchange failed:", err);
        setE2eStatus("failed");
      }
    }));

    // Sender key received from a peer (group E2E)
    unsubs.push(ws.on("sender_key", async (msg: any) => {
      if (msg.session_id !== sessionId) return;
      try {
        await cryptoRef.current.unwrapSenderKeyFrom(
          msg.from_user_id, msg.wrapped_key, msg.iv, msg.sender_key_epoch
        );
        console.log(`[E2E] Sender key from user ${msg.from_user_id} unwrapped`);
        redecryptMessages();
      } catch (err) {
        console.error(`[E2E] Unwrap sender key from ${msg.from_user_id} failed:`, err);
      }
    }));

    // Incoming message
    unsubs.push(ws.on("message", async (msg: any) => {
      if (msg.session_id !== sessionId) return;
      const decrypted = await decryptMessage(msg.message);
      setMessages(prev => [...prev, decrypted]);
    }));

    // Typing
    unsubs.push(ws.on("typing", (msg: any) => {
      if (msg.session_id !== sessionId) return;
      if (msg.user_id === myUserId.current) return;
      setTyping(msg.display_name);
      if (typingTimeout.current) clearTimeout(typingTimeout.current);
      typingTimeout.current = window.setTimeout(() => setTyping(null), 3000);
    }));

    // Participant joined — send them our key
    // When a peer leaves, rotate our sender key so future messages can't
    // be decrypted using the key the departing peer still holds.
    unsubs.push(ws.on("participant_left", (msg: any) => {
      if (msg.session_id !== sessionId) return;
      setSession(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          participants: prev.participants.filter(p => p.user_id !== msg.user_id),
        };
      });
      void rotateAndDistribute();
    }));

    unsubs.push(ws.on("participant_joined", (msg: any) => {
      if (msg.session_id !== sessionId) return;
      if (msg.participant?.user_id !== myUserId.current) {
        setPeerEverJoined(true);
      }
      setSession(prev => {
        if (!prev) return prev;
        // Idempotent: ignore if this user_id is already a participant.
        if (prev.participants.some(p => p.user_id === msg.participant.user_id)) {
          return prev;
        }
        return { ...prev, participants: [...prev.participants, msg.participant] };
      });
      // Re-send our public key so the new participant gets it
      if (cryptoRef.current.publicKeyB64) {
        sendKeyExchangeWithIdentity(cryptoRef.current.publicKeyB64);
      }
    }));

    // Presence
    unsubs.push(ws.on("presence", (msg: any) => {
      if (msg.session_id !== sessionId) return;
      if (msg.online && cryptoRef.current.publicKeyB64) {
        // Someone came online — re-send our key
        sendKeyExchangeWithIdentity(cryptoRef.current.publicKeyB64);
      }
    }));

    unsubs.push(ws.on("device_key_rotation_required", (msg: any) => {
      const event = normalizeDeviceKeyRotationRequiredMessage(msg);
      if (!event || event.session_id !== sessionId) return;

      const key = deviceKeyRotationRequiredDedupKey(event);
      if (handledKeyRotationEventsRef.current.has(key)) return;
      handledKeyRotationEventsRef.current.add(key);

      void rotateAndDistribute();
    }));

    // Session destroyed
    unsubs.push(ws.on("session_destroyed", (msg: any) => {
      if (msg.session_id !== sessionId) return;
      cryptoRef.current.destroy();
      onDestroyed();
    }));

    return () => unsubs.forEach(u => u());
  }, [
    sessionId,
    onDestroyed,
    decryptMessage,
    redecryptMessages,
    rotateAndDistribute,
    peerFingerprints,
    sendKeyExchangeWithIdentity,
  ]);

  // ── Auto-scroll ────────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Send message (encrypted) ──────────────────────────────
  // SECURITY: refuse to send anything until E2E is fully ready.
  // A base64 fallback would leak plaintext to the server.
  const lifecycleContactWarningsBlockSend = useCallback((): boolean => {
    if (!session || lifecycleContactWarnings.length === 0) return false;
    for (const participant of session.participants) {
      if (participant.user_id === myUserId.current) continue;
      const identityDevice = peerIdentityDevicesRef.current.get(participant.user_id);
      if (!identityDevice) continue;
      const block = evaluateDeviceLifecycleContactWarningPeerBlock(lifecycleContactWarnings, {
        account_id: identityDevice.account_id,
        device_id: identityDevice.device_id,
      });
      if (block.blocked) {
        setComposerError(t("session.send_error_lifecycle_warning"));
        return true;
      }
    }
    return false;
  }, [lifecycleContactWarnings, session, setComposerError, t]);

  const checkIdentitySendPolicy = useCallback(async (): Promise<boolean> => {
    const mode = session?.security_mode === "verified_required" ? "verified_required" : "standard";
    const storage = getBrowserLocalStorage();
    const localIdentityDevice = localIdentityDeviceRef.current;
    if (!session) return true;
    if (!storage || !localIdentityDevice) {
      if (mode === "verified_required") {
        setComposerError(t("session.send_error_identity_required"));
        return false;
      }
      return true;
    }

    const decision = await evaluateIdentitySessionSendPolicy(storage, {
      mode,
      ownerAccountId: localIdentityDevice.account_id,
      peers: session.participants
        .filter(participant => participant.user_id !== myUserId.current)
        .map(participant => ({
          userId: participant.user_id,
          displayName: participant.display_name,
          identityDevice: peerIdentityDevicesRef.current.get(participant.user_id) ?? null,
        })),
    });

    if (!decision.allowed) {
      setIdentityComposerError(
        mode === "verified_required"
          ? t("session.send_error_identity_required")
          : t("session.send_error_identity_changed"),
        decision.blockingIssues,
      );
      return false;
    }
    setIdentitySendBlockers([]);
    return true;
  }, [session, setComposerError, setIdentityComposerError, t]);

  const sendEncryptedMessage = useCallback(
    async (payload: MessageBody): Promise<boolean> => {
      if (!cryptoRef.current.isReady) {
        setComposerError(t("session.send_error_e2e"));
        return false;
      }
      if (!Number.isSafeInteger(myUserId.current) || myUserId.current <= 0) {
        setComposerError(t("session.send_error_e2e"));
        return false;
      }
      if (!(await checkIdentitySendPolicy())) {
        return false;
      }
      if (lifecycleContactWarningsBlockSend()) {
        return false;
      }
      const msgId = crypto.randomUUID?.() || `msg_${Date.now()}`;
      try {
        const senderKeyEpoch = cryptoRef.current.currentSenderKeyEpoch;
        const messageAad = serializeMessageCiphertextAad({
          sessionId,
          messageId: msgId,
          senderUserId: myUserId.current,
          senderKeyEpoch,
        });
        const encrypted = await cryptoRef.current.encryptBroadcast(
          serializeMessagePlaintext(payload),
          messageAad,
        );
        if (!encrypted) {
          setComposerError(t("session.send_error_encryption"));
          return false;
        }
        ws.sendMessage(sessionId, {
          id: msgId,
          ciphertext: encrypted.ciphertext,
          nonce: encrypted.iv,
          sender_key_epoch: senderKeyEpoch,
        });
        setComposerError(null);

        // Count toward the rotation threshold. Schedule via microtask so we
        // never block the send path on the rotation crypto work.
        messagesSinceRotateRef.current += 1;
        if (messagesSinceRotateRef.current >= ROTATE_EVERY_N_MESSAGES) {
          void rotateAndDistribute();
        }
        return true;
      } catch (err) {
        console.error("[E2E] Encryption failed:", err);
        setComposerError(t("session.send_error_encryption"));
        return false;
      }
    },
    [checkIdentitySendPolicy, lifecycleContactWarningsBlockSend, rotateAndDistribute, sessionId, setComposerError, t]
  );

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;
    const ok = await sendEncryptedMessage({ body: text });
    if (ok) setInput("");
  };

  // ── Upload an encrypted attachment, then send the message ────
  const uploadAndSend = useCallback(
    async (bytes: ArrayBuffer, meta: AttachmentMeta, body = "") => {
      if (!cryptoRef.current.isReady) {
        setComposerError(t("session.send_error_e2e"));
        return;
      }
      if (bytes.byteLength > MAX_FILE_SIZE) {
        setComposerError(t("session.send_error_file_large", { mb: Math.round(MAX_FILE_SIZE / 1024 / 1024) }));
        return;
      }
      if (!Number.isSafeInteger(myUserId.current) || myUserId.current <= 0) {
        setComposerError(t("session.send_error_e2e"));
        return;
      }
      if (!(await checkIdentitySendPolicy())) {
        return;
      }
      if (lifecycleContactWarningsBlockSend()) {
        return;
      }
      try {
        const attachmentId = generateAttachmentId();
        const attachmentSenderKeyEpoch = cryptoRef.current.currentSenderKeyEpoch;
        const attachmentAad = serializeAttachmentCiphertextAad({
          sessionId,
          attachmentId,
          senderUserId: myUserId.current,
          senderKeyEpoch: attachmentSenderKeyEpoch,
        });
        const enc = await cryptoRef.current.encryptBytesBroadcast(bytes, attachmentAad);
        if (!enc) throw new Error("encrypt failed");
        // Server gets only ciphertext + iv — no meta leak via Redis
        const up = await api.uploadAttachment(sessionId, {
          id: attachmentId,
          ciphertext: enc.ciphertext,
          iv: enc.iv,
        });
        if (up.id !== attachmentId) throw new Error("attachment id mismatch");
        // Meta travels inside the E2E-encrypted MessageBody only
        await sendEncryptedMessage({
          body,
          attachment: {
            id: attachmentId,
            iv: enc.iv,
            meta,
            aad_v: 1,
            sender_key_epoch: attachmentSenderKeyEpoch,
          },
        });
      } catch (err) {
        console.error("[Attachment] upload failed:", err);
        setComposerError(t("session.send_error_attach_upload"));
      }
    },
    [checkIdentitySendPolicy, lifecycleContactWarningsBlockSend, sendEncryptedMessage, sessionId, setComposerError, t]
  );

  // ── Voice recorder ───────────────────────────────────────────
  const recorderRef = useRef<VoiceRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSecs, setRecordSecs] = useState(0);
  const recordTickRef = useRef<number | null>(null);

  const startRecording = useCallback(async () => {
    if (recorderRef.current?.recording) return;
    if (!cryptoRef.current.isReady) {
      setComposerError(t("session.send_error_e2e"));
      return;
    }
    try {
      recorderRef.current = new VoiceRecorder();
      await recorderRef.current.start();
      setIsRecording(true);
      setRecordSecs(0);
      recordTickRef.current = window.setInterval(() => {
        setRecordSecs(Math.floor((recorderRef.current?.elapsedMs ?? 0) / 1000));
      }, 250);
    } catch (err) {
      console.error("[Voice] start failed:", err);
      setComposerError(t("session.send_error_mic"));
      recorderRef.current = null;
      setIsRecording(false);
    }
  }, [setComposerError, t]);

  const stopRecordingAndSend = useCallback(async () => {
    const rec = recorderRef.current;
    if (!rec) return;
    if (recordTickRef.current) {
      clearInterval(recordTickRef.current);
      recordTickRef.current = null;
    }
    setIsRecording(false);
    try {
      const result = await rec.stop();
      if (result.duration_ms < 350) return; // too short — discard
      await uploadAndSend(result.bytes, {
        kind: "voice",
        mime: result.mime || "audio/webm",
        size: result.bytes.byteLength,
        duration_ms: result.duration_ms,
        name: "voice.webm",
      });
    } catch (err) {
      console.error("[Voice] stop failed:", err);
    } finally {
      recorderRef.current = null;
      setRecordSecs(0);
    }
  }, [uploadAndSend]);

  const cancelRecording = useCallback(() => {
    recorderRef.current?.cancel();
    recorderRef.current = null;
    if (recordTickRef.current) {
      clearInterval(recordTickRef.current);
      recordTickRef.current = null;
    }
    setIsRecording(false);
    setRecordSecs(0);
  }, []);

  // Cleanup recorder on unmount
  useEffect(() => () => cancelRecording(), [cancelRecording]);

  // ── File picker ──────────────────────────────────────────────
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFilePick = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = ""; // allow reselecting the same file later
      if (!file) return;
      if (file.size > MAX_FILE_SIZE) {
        setComposerError(t("session.send_error_file_large", { mb: Math.round(MAX_FILE_SIZE / 1024 / 1024) }));
        return;
      }
      try {
        const isImage = file.type.startsWith("image/");
        const kind: AttachmentMeta["kind"] = isImage ? "image" : "file";

        if (isImage) {
          // Re-encode through Canvas → strips EXIF/GPS/timestamps/IPTC/XMP/ICC.
          // The peer receives ONLY raw pixel data. Critical for not leaking
          // GPS location embedded by mobile cameras inside our E2E channel.
          try {
            const sanitized = await stripImageMetadata(file, file.type);
            await uploadAndSend(sanitized.bytes, {
              kind: "image",
              mime: sanitized.mime,
              size: sanitized.bytes.byteLength,
              // Drop original filename — it can leak phone model / time
              // ("IMG_20260521_103045.jpg"). Replace with a neutral name.
              name: sanitized.mime === "image/png" ? "image.png" : "image.jpg",
            });
            return;
          } catch (err) {
            // If re-encoding fails (corrupt source, no canvas, etc.) refuse
            // to send rather than upload the original with EXIF.
            console.error("[Attachment] image sanitize failed:", err);
            setComposerError(t("session.send_error_image_sanitize"));
            return;
          }
        }

        const bytes = await file.arrayBuffer();
        await uploadAndSend(bytes, {
          kind,
          mime: file.type || "application/octet-stream",
          size: file.size,
          name: file.name.slice(0, 200),
        });
      } catch (err) {
        console.error("[Attachment] read failed:", err);
        setComposerError(t("session.send_error_file_read"));
      }
    },
    [setComposerError, t, uploadAndSend]
  );

  const handleTyping = () => {
    ws.sendTyping(sessionId);
  };

  // ── Display helpers ────────────────────────────────────────

  const getMessageText = (msg: ChatMessage): string => {
    if (msg._decrypted !== undefined) return msg._decrypted;
    return "[encrypted]";
  };

  const formatTime = (ts: number): string => {
    const d = new Date(ts);
    return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  };

  const formatDuration = (ms: number): string => {
    const total = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const formatTimer = (expiresAt: number): string => {
    const diff = expiresAt - nowSec;
    if (diff <= 0) return "00:00:00";
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // ── E2E Status label ──────────────────────────────────────

  const e2eLabel = (): { text: string; color: string } => {
    switch (e2eStatus) {
      case "initializing": return { text: t("e2e.initializing"), color: "var(--text-muted)" };
      case "key_exchange": return { text: t("e2e.key_exchange"), color: "var(--accent)" };
      case "active": return { text: t("e2e.active"), color: "var(--purple)" };
      case "failed": return { text: t("e2e.failed"), color: "var(--danger)" };
    }
  };

  // ── Render ─────────────────────────────────────────────────

  if (!session) {
    return (
      <div className="empty-state">
        <div className="icon">...</div>
        <div className="title">LOADING SESSION...</div>
      </div>
    );
  }

  // Defense-in-depth: dedup by user_id in case any code path appends twice.
  // Render order is preserved (first occurrence wins).
  const uniqParticipants = (() => {
    const seen = new Set<number>();
    const out: typeof session.participants = [];
    for (const p of session.participants) {
      if (!seen.has(p.user_id)) {
        seen.add(p.user_id);
        out.push(p);
      }
    }
    return out;
  })();
  const otherParticipants = uniqParticipants.filter(
    p => p.user_id !== myUserIdState
  );
  const participantName = otherParticipants[0]?.display_name || t("session.waiting_for_peer");
  const e2e = e2eLabel();
  const keyWarnings = Object.values(keyChangeWarnings);
  const secondsRemaining = session.expires_at - nowSec;
  const isSessionExpired = secondsRemaining <= 0;
  const canUseComposer = e2eStatus === "active" && !isSessionExpired;
  const sessionNotice = (() => {
    if (isSessionExpired) {
      return { tone: "danger", text: t("session.notice.expired") };
    }
    if (secondsRemaining <= 120) {
      return { tone: "warning", text: t("session.notice.expiring", { time: formatTimer(session.expires_at) }) };
    }
    if (otherParticipants.length === 0) {
      return {
        tone: peerEverJoined ? "warning" : "muted",
        text: peerEverJoined ? t("session.notice.peer_left") : t("session.notice.waiting_peer"),
      };
    }
    if (e2eStatus !== "active") {
      return { tone: "muted", text: t("session.notice.e2e_pending") };
    }
    return { tone: "ok", text: t("session.notice.ready") };
  })();
  const callChatUnreadCount = voiceActive && !callChatOpen
    ? Math.max(0, messages.length - callChatSeenCount)
    : 0;

  const messagesPane = (
    <>
      <div className="chat-messages">
        <div className="system-message">
          {t("session.session_created", { min: Math.floor((session.expires_at - session.created_at) / 60) })}
        </div>

        {e2eStatus === "active" && fingerprint && (
          <div className="system-message" style={{ color: "var(--purple)" }}>
            {t("session.your_fingerprint", { fp: fingerprint })}
          </div>
        )}

        {messages.length === 0 && (
          <div className="system-message" style={{ padding: "40px 0" }}>
            {t("session.messages_destroyed_notice")}
          </div>
        )}

        {messages.map(msg => (
          <div
            key={msg.id}
            className={`chat-message ${msg.from_user_id === myUserId.current ? "mine" : "theirs"}`}
          >
            {msg.from_user_id !== myUserId.current && (
              <div className="sender">{msg.from_display_name}</div>
            )}
            {msg._attachment && (
              <AttachmentBubble
                attachment={msg._attachment}
                sessionId={sessionId}
                fromUserId={msg.from_user_id}
                isMine={msg.from_user_id === myUserId.current}
                cryptoRef={cryptoRef}
              />
            )}
            {(msg._decrypted || !msg._attachment) && (
              <div style={msg._decryptFailed ? { opacity: 0.5, fontStyle: "italic" } : {}}>
                {getMessageText(msg)}
              </div>
            )}
            <div className="time">
              {formatTime(msg.timestamp)}
              {msg.from_user_id === myUserId.current && (
                <span className="checks"><IconCheckDouble size={11} /></span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="typing-indicator">
        {typing && (
          <>
            <span className="typing-dots">
              <span /><span /><span />
            </span>
            {t("session.is_typing", { name: typing.toUpperCase() })}
          </>
        )}
      </div>
    </>
  );

  const composerBlock = (
    <>
      {identitySendBlockers.length > 0 && (
        <div className="identity-send-blocker" role="alert">
          <div className="identity-send-blocker-title">
            <IconLock size={13} />
            <span>{t("session.identity_blockers_title")}</span>
          </div>
          <div className="identity-send-blocker-list">
            {identitySendBlockers.map((issue, index) => {
              const deviceId = compactIdentityDeviceId(issue);
              return (
                <div className="identity-send-blocker-row" key={identityIssueKey(issue, index)}>
                  <div className="identity-send-blocker-main">
                    <span className="identity-send-blocker-peer">
                      {identityIssuePeerLabel(issue, t("session.identity_blocker_unknown_peer"))}
                    </span>
                    <span className="identity-send-blocker-reason">
                      {t(identityIssueReasonKey(issue.reason))}
                    </span>
                  </div>
                  {deviceId && (
                    <span className="identity-send-blocker-device">
                      {t("session.identity_blocker_device", { device: deviceId })}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            className="identity-send-blocker-action"
            onClick={() => setShowInfo(true)}
          >
            {t("session.identity_blockers_review")}
          </button>
        </div>
      )}
      {sendError && (
        <div className="composer-error">
          {sendError}
        </div>
      )}
      {isRecording && (
        <div className="recording-banner">
          <span className="recording-dot" />
          {t("session.recording_banner", { time: formatDuration(recordSecs * 1000) })}
          <button className="recording-cancel" onClick={cancelRecording}>
            {t("session.recording_cancel")}
          </button>
          <button className="recording-send" onClick={stopRecordingAndSend}>
            {t("session.recording_send")}
          </button>
        </div>
      )}

      <div className="chat-composer">
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFilePick}
        />
        <button
          className="chat-attach-btn"
          onClick={() => fileInputRef.current?.click()}
          disabled={!canUseComposer}
          title={t("session.attach_title")}
          aria-label={t("session.attach_title")}
        >
          <IconAttach size={18} />
        </button>
        <input
          className="chat-input"
          placeholder={
            isRecording
              ? t("session.recording_placeholder")
              : canUseComposer
              ? t("session.message_placeholder")
              : isSessionExpired
              ? t("session.expired_placeholder")
              : t("session.waiting_e2e_placeholder")
          }
          value={input}
          disabled={!canUseComposer || isRecording}
          onChange={e => {
            setInput(e.target.value);
            handleTyping();
          }}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        {input.trim() ? (
          <button
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!input.trim() || !canUseComposer}
            aria-label={t("session.send_title")}
          >
            <IconSend size={18} />
          </button>
        ) : (
          <button
            className={`chat-mic-btn${isRecording ? " active" : ""}`}
            onMouseDown={startRecording}
            onMouseUp={stopRecordingAndSend}
            onMouseLeave={() => isRecording && cancelRecording()}
            onTouchStart={(e) => { e.preventDefault(); startRecording(); }}
            onTouchEnd={(e) => { e.preventDefault(); stopRecordingAndSend(); }}
            onTouchCancel={cancelRecording}
            disabled={!canUseComposer}
            title={t("session.mic_title")}
            aria-label={t("session.mic_title")}
          >
            <IconMic size={18} />
          </button>
        )}
      </div>
    </>
  );

  return (
    <div
      className={`chat-container${voiceActive ? " chat-container-call-mode" : ""}`}
      style={{ height: "calc(100dvh - 56px)" }}
    >
      {/* Top Bar */}
      <div className="chat-top-bar">
        <button className="chat-back-btn" aria-label={t("common.back")} onClick={onBack}>
          <IconArrowLeft size={18} />
        </button>
        <div className="chat-participant" onClick={() => setShowInfo(true)} style={{ cursor: "pointer" }}>
          <div className="chat-participant-name">{participantName.toUpperCase()}</div>
          <div className="chat-participant-status">
            {otherParticipants.length > 0 && <span className="online-dot" />}
            {otherParticipants.length > 0 ? t("session.online") : t("session.waiting_for_peer")}
          </div>
        </div>
        <div className="chat-actions">
          {voiceActive && (
            <button
              type="button"
              className={`chat-action-btn call-chat-toggle${callChatUnreadCount > 0 ? " has-unread" : ""}`}
              onClick={() => setCallChatOpen(true)}
              title={t("session.open_call_chat")}
              aria-label={t("session.open_call_chat")}
            >
              <IconChat size={16} />
              {callChatUnreadCount > 0 && (
                <span className="call-chat-unread">{Math.min(callChatUnreadCount, 9)}</span>
              )}
            </button>
          )}
          {!voiceActive && (
            <button
              className="chat-voice-btn"
              onClick={() => setVoiceActive(true)}
              disabled={myUserIdState <= 0}
              title="Join voice"
              style={{ marginRight: 8 }}
            >
              <IconPhone size={12} /> {t("session.join_voice")}
            </button>
          )}
          <div className="timer-badge">
            <span className="pulse-dot" style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)" }} />
            {formatTimer(session.expires_at)}
          </div>
        </div>
      </div>

      {/* E2E Status Banner */}
      <div className="e2e-banner" style={{ color: e2e.color, display: "flex", alignItems: "center", gap: 6 }}>
        {e2eStatus === "active" && <IconLock size={12} />}
        {e2eStatus === "key_exchange" && <IconKey size={12} />}
        {(e2eStatus === "initializing" || e2eStatus === "failed") && <IconClock size={12} />}
        <span>{e2e.text}</span>
      </div>

      <div className={`session-state-banner ${sessionNotice.tone}`}>
        {sessionNotice.tone === "danger" || sessionNotice.tone === "warning"
          ? <IconWarning size={12} />
          : sessionNotice.tone === "ok"
          ? <IconLock size={12} />
          : <IconClock size={12} />}
        <span>{sessionNotice.text}</span>
      </div>

      {keyWarnings.map((warning) => (
        <div key={warning.userId} className="key-change-banner" role="alert">
          <IconKey size={13} />
          <div className="key-change-copy">
            <span>{t("session.key_changed_warning", { name: warning.displayName })}</span>
            {(warning.previousFingerprint || warning.newFingerprint) && (
              <span className="key-change-fingerprints">
                {t("session.key_changed_fingerprints", {
                  old: warning.previousFingerprint || "?",
                  next: warning.newFingerprint || "?",
                })}
              </span>
            )}
          </div>
          <button
            type="button"
            className="key-change-action"
            onClick={() => setShowInfo(true)}
          >
            {t("session.key_changed_review")}
          </button>
        </div>
      ))}

      {lifecycleContactWarnings.length > 0 && (
        <div
          className={`lifecycle-warning-panel severity-${lifecycleContactWarningSummary?.highest_severity || "notice"}`}
          role="alert"
        >
          <div className="lifecycle-warning-heading">
            <IconWarning size={14} />
            <div className="lifecycle-warning-heading-copy">
              <span>{t("session.lifecycle_warnings_title")}</span>
              <span>
                {t("session.lifecycle_warnings_summary", {
                  unresolved: lifecycleContactWarningSummary?.unresolved_count ?? lifecycleContactWarnings.length,
                  unseen: lifecycleContactWarningSummary?.unseen_count ?? 0,
                })}
              </span>
            </div>
          </div>
          <div className="lifecycle-warning-list">
            {lifecycleContactWarnings.map((item) => (
              <div className="lifecycle-warning-row" key={`${item.event_hash}:${item.target_device_id}:${item.warning.warning}`}>
                <div className="lifecycle-warning-main">
                  <span className="lifecycle-warning-title">
                    {t(lifecycleWarningTitleKey(item))}
                  </span>
                  <span className="lifecycle-warning-detail">
                    {t(lifecycleWarningDetailKey(item), { device: item.target_device_id })}
                  </span>
                </div>
                <button
                  type="button"
                  className="lifecycle-warning-action"
                  onClick={() => handleLifecycleContactWarningAction(item)}
                >
                  {t(lifecycleWarningActionKey(item))}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!voiceActive && messagesPane}

      {/* Voice Room (embedded).
          CRITICAL: only mount once myUserId is known. A myUserId of 0
          breaks the polite/impolite peer rule (both sides think they are
          polite → glare deadlock → no audio/video). */}
      {voiceActive && myUserIdState > 0 && (
        <div className="call-stage">
          <VoiceRoom
            sessionId={sessionId}
            myUserId={myUserIdState}
            onLeave={() => setVoiceActive(false)}
            onOpenChat={() => setCallChatOpen(true)}
          />
        </div>
      )}

      {!voiceActive && (
        <>
      {/* Composer */}
      {identitySendBlockers.length > 0 && (
        <div className="identity-send-blocker" role="alert">
          <div className="identity-send-blocker-title">
            <IconLock size={13} />
            <span>{t("session.identity_blockers_title")}</span>
          </div>
          <div className="identity-send-blocker-list">
            {identitySendBlockers.map((issue, index) => {
              const deviceId = compactIdentityDeviceId(issue);
              return (
                <div className="identity-send-blocker-row" key={identityIssueKey(issue, index)}>
                  <div className="identity-send-blocker-main">
                    <span className="identity-send-blocker-peer">
                      {identityIssuePeerLabel(issue, t("session.identity_blocker_unknown_peer"))}
                    </span>
                    <span className="identity-send-blocker-reason">
                      {t(identityIssueReasonKey(issue.reason))}
                    </span>
                  </div>
                  {deviceId && (
                    <span className="identity-send-blocker-device">
                      {t("session.identity_blocker_device", { device: deviceId })}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            className="identity-send-blocker-action"
            onClick={() => setShowInfo(true)}
          >
            {t("session.identity_blockers_review")}
          </button>
        </div>
      )}
      {sendError && (
        <div
          className="composer-error"
          style={{
            color: "var(--danger)",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            padding: "6px 12px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {sendError}
        </div>
      )}
      {/* Recording banner */}
      {isRecording && (
        <div className="recording-banner">
          <span className="recording-dot" />
          {t("session.recording_banner", { time: formatDuration(recordSecs * 1000) })}
          <button className="recording-cancel" onClick={cancelRecording}>
            {t("session.recording_cancel")}
          </button>
          <button className="recording-send" onClick={stopRecordingAndSend}>
            {t("session.recording_send")}
          </button>
        </div>
      )}

      <div className="chat-composer">
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFilePick}
        />
        <button
          className="chat-attach-btn"
          onClick={() => fileInputRef.current?.click()}
          disabled={!canUseComposer}
          title={t("session.attach_title")}
          aria-label={t("session.attach_title")}
        >
          <IconAttach size={18} />
        </button>
        <input
          className="chat-input"
          placeholder={
            isRecording
              ? t("session.recording_placeholder")
              : canUseComposer
              ? t("session.message_placeholder")
              : isSessionExpired
              ? t("session.expired_placeholder")
              : t("session.waiting_e2e_placeholder")
          }
          value={input}
          disabled={!canUseComposer || isRecording}
          onChange={e => {
            setInput(e.target.value);
            handleTyping();
          }}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        {input.trim() ? (
          <button
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!input.trim() || !canUseComposer}
            aria-label={t("session.send_title")}
          >
            <IconSend size={18} />
          </button>
        ) : (
          <button
            className={`chat-mic-btn${isRecording ? " active" : ""}`}
            onMouseDown={startRecording}
            onMouseUp={stopRecordingAndSend}
            onMouseLeave={() => isRecording && cancelRecording()}
            onTouchStart={(e) => { e.preventDefault(); startRecording(); }}
            onTouchEnd={(e) => { e.preventDefault(); stopRecordingAndSend(); }}
            onTouchCancel={cancelRecording}
            disabled={!canUseComposer}
            title={t("session.mic_title")}
            aria-label={t("session.mic_title")}
          >
            <IconMic size={18} />
          </button>
        )}
      </div>
        </>
      )}

      {voiceActive && callChatOpen && (
        <div className="call-chat-overlay" role="dialog" aria-modal="true" aria-label={t("session.call_chat_title")}>
          <button
            type="button"
            className="call-chat-backdrop"
            aria-label={t("session.close_call_chat")}
            onClick={() => setCallChatOpen(false)}
          />
          <div className="call-chat-sheet">
            <div className="call-chat-header">
              <div>
                <div className="call-chat-title">{t("session.call_chat_title")}</div>
                <div className="call-chat-subtitle">{participantName.toUpperCase()}</div>
              </div>
              <button
                type="button"
                className="call-chat-close"
                onClick={() => setCallChatOpen(false)}
                aria-label={t("session.close_call_chat")}
              >
                <IconClose size={18} />
              </button>
            </div>
            <div className="call-chat-body">
              {messagesPane}
              {composerBlock}
            </div>
          </div>
        </div>
      )}

      {/* Session Info overlay */}
      {showInfo && (
        <div
          className="session-info-overlay"
          onClick={() => setShowInfo(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--bg)",
            zIndex: 90,
            overflowY: "auto",
            padding: "16px",
          }}
        >
          <div onClick={e => e.stopPropagation()}>
            <SessionInfo
              session={{ ...session, participants: uniqParticipants }}
              onBack={() => setShowInfo(false)}
              onDestroy={() => {
                setShowInfo(false);
                onDestroyed();
              }}
              myFingerprint={fingerprint}
              peerFingerprints={peerFingerprints}
              myUserId={myUserIdState}
            />
          </div>
        </div>
      )}
    </div>
  );
}
