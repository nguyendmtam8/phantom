// ============================================================
// Session Service — ephemeral session lifecycle in Redis
// ============================================================

import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { redis } from "../models/redis.js";
import { config } from "../config.js";
import type { Session, SessionParticipant, SessionSecurityMode } from "../types.js";
import { generateAttachmentId, isValidAttachmentId } from "./attachmentIds.js";

const SESSION_PREFIX = "session:";
const USER_SESSIONS_PREFIX = "user_sessions:";

function metadataLog(message: string): void {
  if (config.metadataLogs) console.log(message);
}

/** Generate a short invite code */
function generateInviteCode(): string {
  return crypto.randomBytes(12).toString("base64url");
}

/** Generate a session ID */
function generateSessionId(): string {
  return `sess_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
}

function normalizeSecurityMode(value: unknown): SessionSecurityMode {
  return value === "verified_required" ? "verified_required" : "standard";
}

// ── CRUD ────────────────────────────────────────────────────

/**
 * Create a new session. `tg_id` is optional: Telegram bridge clients pass their
 * Telegram id, native app-owned clients omit it (identity is `creator_id`).
 */
export async function createSession(
  creatorId: number,
  creatorDisplayName: string,
  options: {
    type?: Session["type"];
    ttl_sec?: number;
    max_participants?: number;
    security_mode?: SessionSecurityMode;
    tg_id?: number;
  } = {}
): Promise<Session> {
  const now = Math.floor(Date.now() / 1000);
  const ttl = Math.min(options.ttl_sec || config.sessionDefaultTtlSec, config.sessionMaxTtlSec);

  const creator: SessionParticipant = {
    user_id: creatorId,
    display_name: creatorDisplayName,
    joined_at: now,
  };
  if (typeof options.tg_id === "number") creator.tg_id = options.tg_id;

  const session: Session = {
    id: generateSessionId(),
    creator_id: creatorId,
    ...(typeof options.tg_id === "number" ? { creator_tg_id: options.tg_id } : {}),
    invite_code: generateInviteCode(),
    participants: [creator],
    type: options.type || "chat",
    max_participants: Math.min(options.max_participants || 2, config.sessionMaxParticipants),
    ttl_sec: ttl,
    created_at: now,
    expires_at: now + ttl,
    status: "active",
    security_mode: normalizeSecurityMode(options.security_mode),
  };

  const key = SESSION_PREFIX + session.id;
  const inviteKey = `invite:${session.invite_code}`;

  const pipeline = redis.pipeline();
  pipeline.set(key, JSON.stringify(session), "EX", ttl);
  pipeline.set(inviteKey, session.id, "EX", ttl);
  // Track user's active sessions
  pipeline.sadd(USER_SESSIONS_PREFIX + creatorId, session.id);
  pipeline.expire(USER_SESSIONS_PREFIX + creatorId, ttl);
  await pipeline.exec();

  metadataLog(`[SESSION] created id=${session.id} creator=${creatorId} ttl=${ttl}s`);
  return session;
}

/** Get session by ID */
export async function getSession(sessionId: string): Promise<Session | null> {
  const raw = await redis.get(SESSION_PREFIX + sessionId);
  if (!raw) return null;
  return JSON.parse(raw) as Session;
}

/** Get session by invite code */
export async function getSessionByInvite(inviteCode: string): Promise<Session | null> {
  const sessionId = await redis.get(`invite:${inviteCode}`);
  if (!sessionId) return null;
  return getSession(sessionId);
}

/** Join a session. `tgId` is optional (Telegram bridge clients only). */
export async function joinSession(
  sessionId: string,
  userId: number,
  displayName: string,
  tgId?: number
): Promise<{ ok: true; session: Session } | { ok: false; error: string }> {
  const key = SESSION_PREFIX + sessionId;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    await redis.watch(key);
    const [raw, ttl] = await Promise.all([
      redis.get(key),
      redis.ttl(key),
    ]);

    if (!raw) {
      await redis.unwatch();
      return { ok: false, error: "session_not_found" };
    }
    if (ttl <= 0) {
      await redis.unwatch();
      return { ok: false, error: "session_expired" };
    }

    const session = JSON.parse(raw) as Session;
    if (session.status !== "active") {
      await redis.unwatch();
      return { ok: false, error: "session_destroyed" };
    }

    if (session.participants.some((p) => p.user_id === userId)) {
      await redis.unwatch();
      return { ok: true, session };
    }

    if (session.participants.length >= session.max_participants) {
      await redis.unwatch();
      return { ok: false, error: "session_full" };
    }

    const now = Math.floor(Date.now() / 1000);
    const participant: SessionParticipant = {
      user_id: userId,
      display_name: displayName,
      joined_at: now,
    };
    if (typeof tgId === "number") participant.tg_id = tgId;
    session.participants.push(participant);

    const result = await redis.multi()
      .set(key, JSON.stringify(session), "EX", ttl)
      .sadd(USER_SESSIONS_PREFIX + userId, sessionId)
      .expire(USER_SESSIONS_PREFIX + userId, ttl)
      .exec();

    if (result) {
      metadataLog(`[SESSION] participant joined session=${sessionId} user=${userId}`);
      return { ok: true, session };
    }
  }

  return { ok: false, error: "join_conflict" };
}

/** Leave a session (without destroying it) */
export async function leaveSession(sessionId: string, userId: number): Promise<boolean> {
  const session = await getSession(sessionId);
  if (!session) return false;

  session.participants = session.participants.filter((p) => p.user_id !== userId);

  const ttl = await redis.ttl(SESSION_PREFIX + sessionId);
  if (ttl <= 0) return false;

  const pipeline = redis.pipeline();
  pipeline.set(SESSION_PREFIX + sessionId, JSON.stringify(session), "EX", ttl);
  pipeline.srem(USER_SESSIONS_PREFIX + userId, sessionId);
  await pipeline.exec();

  // Auto-destroy if empty
  if (session.participants.length === 0) {
    await destroySession(sessionId, "all_left");
  }

  return true;
}

/** Get all active sessions for a user */
export async function getUserSessions(userId: number): Promise<Session[]> {
  const sessionIds = await redis.smembers(USER_SESSIONS_PREFIX + userId);
  if (sessionIds.length === 0) return [];

  const sessions: Session[] = [];
  for (const id of sessionIds) {
    const session = await getSession(id);
    if (session && session.status === "active") {
      sessions.push(session);
    } else {
      // Clean up stale reference
      await redis.srem(USER_SESSIONS_PREFIX + userId, id);
    }
  }
  return sessions;
}

// ── DESTROY ─────────────────────────────────────────────────

/** Destroy a session — guaranteed data wipe */
export async function destroySession(sessionId: string, reason: string = "manual"): Promise<boolean> {
  const session = await getSession(sessionId);
  if (!session) return false;

  metadataLog(`[SESSION] destroying session=${sessionId} reason=${reason}`);

  // Mark as destroying
  session.status = "destroying";
  await redis.set(SESSION_PREFIX + sessionId, JSON.stringify(session), "EX", 5);

  // Collect base keys
  const keysToDelete: string[] = [
    SESSION_PREFIX + sessionId,
    `invite:${session.invite_code}`,
    `session:${sessionId}:messages`,
    `session:${sessionId}:keys`,
  ];

  // Also wipe every attachment blob for this session
  const attachmentIds = await redis.smembers(`session:${sessionId}:attachments`);
  for (const attId of attachmentIds) {
    keysToDelete.push(`session:${sessionId}:att:${attId}`);
  }
  keysToDelete.push(`session:${sessionId}:attachments`);
  // Voice presence
  keysToDelete.push(`voice_peers:${sessionId}`);

  const pipeline = redis.pipeline();
  for (const p of session.participants) {
    pipeline.srem(USER_SESSIONS_PREFIX + p.user_id, sessionId);
  }
  pipeline.unlink(...keysToDelete);
  await pipeline.exec();

  console.log("[SESSION] destroyed");
  metadataLog(`[SESSION] destroyed session=${sessionId} keys=${keysToDelete.length} attachments=${attachmentIds.length}`);
  return true;
}

/** Check if user can manage session (creator only) */
export function canManageSession(session: Session, userId: number): boolean {
  return session.creator_id === userId;
}

/** Check if user is participant */
export function isParticipant(session: Session, userId: number): boolean {
  return session.participants.some((p) => p.user_id === userId);
}

// ── MESSAGES (ephemeral, Redis only) ────────────────────────

const MAX_MESSAGES_PER_SESSION = 500;

/** Store encrypted message in session */
export async function storeMessage(
  sessionId: string,
  message: { id: string; from_user_id: number; from_display_name: string; ciphertext: string; nonce: string; sender_key_epoch?: number; reply_to?: string }
): Promise<boolean> {
  const ttl = await redis.ttl(SESSION_PREFIX + sessionId);
  if (ttl <= 0) return false;

  const msgKey = `session:${sessionId}:messages`;
  const entry = JSON.stringify({
    ...message,
    timestamp: Date.now(),
  });

  const pipeline = redis.pipeline();
  pipeline.rpush(msgKey, entry);
  pipeline.ltrim(msgKey, -MAX_MESSAGES_PER_SESSION, -1); // Keep last N
  pipeline.expire(msgKey, ttl);
  await pipeline.exec();

  return true;
}

/** Get message history for a session (all encrypted) */
export async function getMessages(sessionId: string): Promise<unknown[]> {
  const raw = await redis.lrange(`session:${sessionId}:messages`, 0, -1);
  return raw.map((r: string) => JSON.parse(r));
}

// ── ATTACHMENTS (encrypted blobs in Redis, ephemeral) ───────
//
// SECURITY MODEL: the server stores ONLY ciphertext + IV. All metadata
// (filename, mime, duration, size, kind) lives inside the encrypted
// MessageBody on the client. This prevents server-side traffic analysis
// like "this attachment is a 8.2-second voice message".

const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024; // 8 MB ciphertext
const MAX_ATTACHMENTS_PER_SESSION = 50;

/**
 * Store an encrypted attachment. Server sees ciphertext + iv only.
 */
export async function storeAttachment(
  sessionId: string,
  ciphertext: string,
  iv: string,
  requestedAttachmentId?: string,
): Promise<{ id: string } | { error: string }> {
  if (!ciphertext || typeof ciphertext !== "string") return { error: "bad_ciphertext" };
  if (ciphertext.length > MAX_ATTACHMENT_BYTES) return { error: "too_large" };
  if (!iv || typeof iv !== "string" || iv.length > 64) return { error: "bad_iv" };
  if (requestedAttachmentId !== undefined && !isValidAttachmentId(requestedAttachmentId)) {
    return { error: "bad_attachment_id" };
  }

  const sessionTtl = await redis.ttl(SESSION_PREFIX + sessionId);
  if (sessionTtl <= 0) return { error: "session_expired" };

  const indexKey = `session:${sessionId}:attachments`;
  const count = await redis.scard(indexKey);
  if (count >= MAX_ATTACHMENTS_PER_SESSION) return { error: "limit_reached" };

  const maxAttempts = requestedAttachmentId ? 1 : 3;

  // Only the encrypted payload — no metadata at all
  const payload = JSON.stringify({ ciphertext, iv });

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const attachmentId = requestedAttachmentId ?? generateAttachmentId();
    const blobKey = `session:${sessionId}:att:${attachmentId}`;
    const stored = await redis.set(blobKey, payload, "EX", sessionTtl, "NX");
    if (stored !== "OK") continue;

    const pipeline = redis.pipeline();
    pipeline.sadd(indexKey, attachmentId);
    pipeline.expire(indexKey, sessionTtl);
    await pipeline.exec();

    return { id: attachmentId };
  }

  return { error: "attachment_exists" };
}

export async function getAttachment(
  sessionId: string,
  attachmentId: string,
): Promise<{ ciphertext: string; iv: string } | null> {
  if (!isValidAttachmentId(attachmentId)) return null;
  const raw = await redis.get(`session:${sessionId}:att:${attachmentId}`);
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw);
    if (typeof obj?.ciphertext === "string" && typeof obj?.iv === "string") {
      return { ciphertext: obj.ciphertext, iv: obj.iv };
    }
    return null;
  } catch {
    return null;
  }
}

// ── KEY EXCHANGE ────────────────────────────────────────────

/** Store E2E session key for a participant */
export async function storeSessionKey(sessionId: string, userId: number, encryptedKey: string): Promise<void> {
  const ttl = await redis.ttl(SESSION_PREFIX + sessionId);
  if (ttl <= 0) return;
  await redis.hset(`session:${sessionId}:keys`, String(userId), encryptedKey);
  await redis.expire(`session:${sessionId}:keys`, ttl);
}

/** Get E2E session key for a participant */
export async function getSessionKey(sessionId: string, userId: number): Promise<string | null> {
  return redis.hget(`session:${sessionId}:keys`, String(userId));
}

/** Get all session keys (for key exchange) */
export async function getAllSessionKeys(sessionId: string): Promise<Record<string, string>> {
  return redis.hgetall(`session:${sessionId}:keys`);
}
