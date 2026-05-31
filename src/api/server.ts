// ============================================================
// API Server — Express + REST routes
// ============================================================

import express from "express";
import path from "path";
import crypto from "crypto";
import { pool } from "../models/db.js";
import { config } from "../config.js";
import rateLimit from "express-rate-limit";
import { requireAnyAuth } from "../services/authService.js";
import { deleteUserAccount } from "../services/accountDeletionService.js";
import { upsertPushToken } from "../services/pushTokenService.js";
import {
  IdentityDeviceConflictError,
  listIdentityDevicesForUser,
  registerIdentityDeviceForUser,
  revokeIdentityDeviceForUser,
  toIdentityDevicePublicRecord,
} from "../services/identityDeviceService.js";
import {
  IdentityDeviceValidationError,
  normalizeLegacyUserPublicKey,
} from "../services/identityDeviceValidation.js";
import {
  createSession,
  getSession,
  getSessionByInvite,
  joinSession,
  leaveSession,
  getUserSessions,
  destroySession,
  canManageSession,
  isParticipant,
  getMessages,
  storeSessionKey,
  getSessionKey,
  getAllSessionKeys,
  storeAttachment,
  getAttachment,
} from "../services/sessionService.js";
import { createDeviceLifecycleRuntimeEventRouter } from "./deviceLifecycleRuntimeWiring.js";
import { broadcastDeviceLifecycleKeyRotationEvent } from "./deviceLifecycleFanoutBridge.js";
import {
  createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter,
} from "./deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js";
import { createNativeAuthRouter } from "./nativeAuthRoutes.js";

const app = express();
app.set("trust proxy", 1);

const PROJECT_ROOT = process.cwd();
const STATIC_ROOT = path.join(PROJECT_ROOT, "static");

// ── Security headers ───────────────────────────────────────
// Lightweight set (no helmet dep): CSP allows the Telegram WebApp
// SDK script + same-origin WS, blocks everything else.
const CSP_DIRECTIVES = [
  "default-src 'self'",
  // React + Vite + Telegram SDK. 'unsafe-inline' is required for inline
  // styles we use heavily in components; consider migrating to CSS classes
  // and removing this in a future hardening pass.
  "script-src 'self' https://telegram.org",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  // WebRTC / WebSocket — same origin (wss:) and STUN/TURN endpoints
  "connect-src 'self' ws: wss: https:",
  "worker-src 'self' blob:",
  "frame-ancestors https://web.telegram.org https://*.telegram.org 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

app.use((_req, res, next) => {
  res.setHeader("Content-Security-Policy", CSP_DIRECTIVES);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(self), microphone=(self), geolocation=()");
  // The TG mini-app is loaded inside web.telegram.org — keep frames allowed there.
  // X-Frame-Options is intentionally omitted: SAMEORIGIN conflicts with
  // Telegram WebApp framing. CSP frame-ancestors is the authoritative policy.
  // HSTS only on https (nginx terminates TLS; honor X-Forwarded-Proto)
  res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  next();
});

// Default JSON limit (text messages, key exchange). Attachment endpoints
// override this locally with a larger limit to accept ciphertext blobs.
app.use(express.json({ limit: "256kb" }));

const attachmentJson = express.json({ limit: "12mb" });

// ── Rate Limiting ───────────────────────────────────────────

const apiLimiter = rateLimit({
  windowMs: 60_000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === "/api/health",
  message: { ok: false, error: "rate_limited", retry_after_sec: 60 },
});
app.use("/api/", apiLimiter);

const sessionCreateLimiter = rateLimit({
  windowMs: 60_000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "rate_limited", retry_after_sec: 60 },
});

// ── Health + Warrant Canary ────────────────────────────────
//
// The canary statement is included on every /api/health response. If the
// operator is ever served a national-security letter or gag order, the
// statement is REMOVED rather than altered (which would itself be a lie
// the operator cannot legally be compelled to issue). Clients periodically
// hit /api/health, so its absence is a visible signal.
//
// Update the date manually as part of a release. If you cannot update it,
// do nothing — the canary expires on its own.

app.use(createDeviceLifecycleRuntimeEventRouter({
  broadcast: broadcastDeviceLifecycleKeyRotationEvent,
}));

// Reviewed challenge_submit_public/disabled mount: native token-bootstrap
// paths are visible, but valid requests still return bootstrap_not_enabled.
app.use(createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter());

// App-owned native auth (Telegram-independent): challenge / register / login.
// Mints opaque Phantom-App-Device-V1 tokens used by the unified requireAnyAuth.
app.use(createNativeAuthRouter());

const CANARY = {
  statement:
    "Phantom has NOT received any government warrants, national security " +
    "letters, gag orders, requests to weaken cryptography, or requests to " +
    "log/identify users as of the date below.",
  // Bump on each release/rotation. If you can't update this honestly, leave
  // it stale — clients can warn that the canary is overdue.
  asOf: "2026-05-21",
  expectedNextUpdate: "2026-08-21",
};

app.get("/api/health", async (_req, res) => {
  try {
    const dbCheck = await pool.query("SELECT 1").then(() => true).catch(() => false);
    const { redis } = await import("../models/redis.js");
    const redisCheck = await redis.ping().then((r: string) => r === "PONG").catch(() => false);

    res.json({
      ok: dbCheck && redisCheck,
      service: "phantom",
      timestamp: new Date().toISOString(),
      checks: { db: dbCheck, redis: redisCheck },
      canary: CANARY,
    });
  } catch {
    res.status(500).json({ ok: false, error: "health_check_failed" });
  }
});

// ── TURN Credentials (HMAC) ────────────────────────────────

app.get("/api/turn-credentials", requireAnyAuth, (req, res) => {
  const auth = req.authUser!;
  const ttl = 900; // 15 minutes
  const expiry = Math.floor(Date.now() / 1000) + ttl;
  const username = `${expiry}:phantom:${auth.userId}`;
  const password = crypto
    .createHmac("sha1", config.turnSharedSecret)
    .update(username)
    .digest("base64");

  const turnUrls: string[] = [
    `turn:${config.turnServerHost}:${config.turnPort}?transport=udp`,
    `turn:${config.turnServerHost}:${config.turnPort}?transport=tcp`,
  ];

  // TURNS-over-TLS — mandatory for iOS Safari / restrictive LTE carriers.
  // Only emit `turns:` when the host is a domain name (a TLS cert can't be
  // bound to a bare IP), otherwise iOS will fail handshake.
  const isDomain = !!config.turnsServerHost
    && !/^[\d.]+$/.test(config.turnsServerHost)
    && !/:/.test(config.turnsServerHost);
  if (isDomain) {
    turnUrls.push(`turns:${config.turnsServerHost}:${config.turnsPort}?transport=tcp`);
  }

  res.json({
    ok: true,
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      {
        urls: turnUrls,
        username,
        credential: password,
      },
    ],
    ttl,
  });
});

// ── Sessions ────────────────────────────────────────────────

// Create session
app.post("/api/sessions", sessionCreateLimiter, requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const { type, ttl_sec, max_participants, security_mode } = req.body || {};

    const session = await createSession(
      auth.userId,
      auth.displayName,
      { type, ttl_sec, max_participants, security_mode, tg_id: auth.tgId }
    );

    res.json({ ok: true, session });
  } catch (err) {
    console.error("[CREATE SESSION ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// List my active sessions
app.get("/api/sessions", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const sessions = await getUserSessions(auth.userId);
    res.json({ ok: true, sessions });
  } catch (err) {
    console.error("[LIST SESSIONS ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Get session by ID
app.get("/api/sessions/:id", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const session = await getSession(req.params.id as string);

    if (!session) {
      res.status(404).json({ ok: false, error: "session_not_found" });
      return;
    }
    if (!isParticipant(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_participant" });
      return;
    }

    res.json({ ok: true, session });
  } catch (err) {
    console.error("[GET SESSION ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Join by invite code
app.post("/api/sessions/join/:inviteCode", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;

    const session = await getSessionByInvite(req.params.inviteCode as string);
    if (!session) {
      res.status(404).json({ ok: false, error: "invite_invalid" });
      return;
    }

    const result = await joinSession(
      session.id,
      auth.userId,
      auth.displayName,
      auth.tgId
    );

    if (!result.ok) {
      const status = result.error === "session_full" || result.error === "join_conflict" ? 409 : 404;
      res.status(status).json({ ok: false, error: result.error });
      return;
    }

    res.json({ ok: true, session: result.session });
  } catch (err) {
    console.error("[JOIN SESSION ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Leave session
app.post("/api/sessions/:id/leave", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    await leaveSession(req.params.id as string, auth.userId);
    res.json({ ok: true });
  } catch (err) {
    console.error("[LEAVE SESSION ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Destroy session (creator only)
app.delete("/api/sessions/:id", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const session = await getSession(req.params.id as string);

    if (!session) {
      res.status(404).json({ ok: false, error: "session_not_found" });
      return;
    }
    if (!canManageSession(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_creator" });
      return;
    }

    // Notify all WebSocket clients before destroying
    const { broadcastToSession } = await import("../api/wsServer.js");
    broadcastToSession(session.id, {
      type: "session_destroyed",
      session_id: session.id,
      reason: "creator_closed",
    });

    await destroySession(session.id, "creator_closed");
    res.json({ ok: true });
  } catch (err) {
    console.error("[DESTROY SESSION ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Get message history (encrypted)
app.get("/api/sessions/:id/messages", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const session = await getSession(req.params.id as string);

    if (!session || !isParticipant(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_participant" });
      return;
    }

    const messages = await getMessages(req.params.id as string);
    res.json({ ok: true, messages });
  } catch (err) {
    console.error("[GET MESSAGES ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// ── Attachments (encrypted blobs) ───────────────────────────

// Upload an encrypted attachment (voice/file/image).
// SERVER NEVER SEES METADATA — only ciphertext + iv. Filename, mime,
// duration, kind etc. travel exclusively inside the encrypted MessageBody.
app.post(
  "/api/sessions/:id/attachments",
  attachmentJson,
  requireAnyAuth,
  async (req, res) => {
    try {
      const auth = req.authUser!;
      const sessionId = req.params.id as string;
      const session = await getSession(sessionId);

      if (!session || !isParticipant(session, auth.userId)) {
        res.status(403).json({ ok: false, error: "not_participant" });
        return;
      }

      const { id: attachmentId, ciphertext, iv } = req.body || {};
      if (
        typeof ciphertext !== "string"
        || typeof iv !== "string"
        || (attachmentId !== undefined && typeof attachmentId !== "string")
      ) {
        res.status(400).json({ ok: false, error: "bad_payload" });
        return;
      }

      const result = await storeAttachment(sessionId, ciphertext, iv, attachmentId);
      if ("error" in result) {
        const status = result.error === "too_large" ? 413
          : result.error === "limit_reached" ? 429
          : result.error === "session_expired" ? 410
          : result.error === "attachment_exists" ? 409
          : 400;
        res.status(status).json({ ok: false, error: result.error });
        return;
      }
      res.json({ ok: true, id: result.id });
    } catch (err) {
      console.error("[UPLOAD ATTACHMENT ERROR]", err);
      res.status(500).json({ ok: false, error: "internal_error" });
    }
  }
);

// Download an encrypted attachment
app.get("/api/sessions/:id/attachments/:attId", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const sessionId = req.params.id as string;
    const session = await getSession(sessionId);

    if (!session || !isParticipant(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_participant" });
      return;
    }

    const att = await getAttachment(sessionId, req.params.attId as string);
    if (!att) {
      res.status(404).json({ ok: false, error: "not_found" });
      return;
    }
    res.json({ ok: true, attachment: att });
  } catch (err) {
    console.error("[GET ATTACHMENT ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// ── E2E Key Exchange ────────────────────────────────────────

// Store session key for me
app.post("/api/sessions/:id/keys", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const session = await getSession(req.params.id as string);

    if (!session || !isParticipant(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_participant" });
      return;
    }

    const { encrypted_key } = req.body;
    if (!encrypted_key || typeof encrypted_key !== "string") {
      res.status(400).json({ ok: false, error: "bad_key" });
      return;
    }

    await storeSessionKey(req.params.id as string, auth.userId, encrypted_key);
    res.json({ ok: true });
  } catch (err) {
    console.error("[STORE KEY ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Get all session keys (for key exchange)
app.get("/api/sessions/:id/keys", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const session = await getSession(req.params.id as string);

    if (!session || !isParticipant(session, auth.userId)) {
      res.status(403).json({ ok: false, error: "not_participant" });
      return;
    }

    const keys = await getAllSessionKeys(req.params.id as string);
    res.json({ ok: true, keys });
  } catch (err) {
    console.error("[GET KEYS ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// ── User public key ─────────────────────────────────────────

app.put("/api/me/public-key", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    let publicKey: string;
    try {
      publicKey = await normalizeLegacyUserPublicKey(req.body?.public_key);
    } catch {
      res.status(400).json({ ok: false, error: "bad_public_key" });
      return;
    }

    const result = await pool.query(
      "UPDATE users SET public_key = $1 WHERE id = $2",
      [publicKey, auth.userId]
    );
    if (result.rowCount !== 1) {
      res.status(500).json({ ok: false, error: "internal_error" });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    console.error("[UPDATE PUBLIC KEY ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Register an Android FCM push token for the authenticated user. The push
// feature is a silent no-op server-side until FCM_SERVICE_ACCOUNT is set, so
// this endpoint always succeeds (storing the token is harmless either way).
app.post("/api/me/push-token", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const token = req.body?.token;
    const platform = req.body?.platform;
    if (typeof token !== "string" || token.length === 0 || token.length > 4096) {
      res.status(400).json({ ok: false, error: "bad_token" });
      return;
    }
    if (platform !== "android") {
      res.status(400).json({ ok: false, error: "bad_platform" });
      return;
    }
    await upsertPushToken(auth.userId, token, "android");
    res.json({ ok: true });
  } catch (err) {
    console.error("[PUSH TOKEN ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Future app-owned account/device identity bridge. Current Telegram auth only
// proves control of the Telegram Mini App session; clients still need to
// verify safety numbers / QR before trusting these public keys.
app.get("/api/me/identity-devices", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const devices = await listIdentityDevicesForUser(auth.userId);
    res.json({ ok: true, devices: devices.map(toIdentityDevicePublicRecord) });
  } catch (err) {
    console.error("[LIST IDENTITY DEVICES ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

app.post("/api/me/identity-devices", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const device = await registerIdentityDeviceForUser(auth.userId, req.body);
    res.json({ ok: true, device: toIdentityDevicePublicRecord(device) });
  } catch (err) {
    if (err instanceof IdentityDeviceValidationError) {
      res.status(400).json({ ok: false, error: err.code });
      return;
    }
    if (err instanceof IdentityDeviceConflictError) {
      res.status(409).json({ ok: false, error: err.code });
      return;
    }
    console.error("[REGISTER IDENTITY DEVICE ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// ── Static + SPA fallback ───────────────────────────────────

app.delete("/api/me/identity-devices/:deviceId", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    const device = await revokeIdentityDeviceForUser(auth.userId, req.params.deviceId);
    if (!device) {
      res.status(404).json({ ok: false, error: "identity_device_not_found" });
      return;
    }
    res.json({ ok: true, device: toIdentityDevicePublicRecord(device) });
  } catch (err) {
    if (err instanceof IdentityDeviceValidationError) {
      res.status(400).json({ ok: false, error: err.code });
      return;
    }
    console.error("[REVOKE IDENTITY DEVICE ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Permanent account deletion (App Store / Play requirement). Wipes the user's
// server rows; content was never stored, so nothing else to purge.
app.delete("/api/me/account", requireAnyAuth, async (req, res) => {
  try {
    const auth = req.authUser!;
    await deleteUserAccount(auth.userId, auth.accountId);
    res.json({ ok: true });
  } catch (err) {
    console.error("[DELETE ACCOUNT ERROR]", err);
    res.status(500).json({ ok: false, error: "internal_error" });
  }
});

// Hosted Privacy Policy + Terms of Service (single page, #privacy / #terms
// anchors). Stable public URLs for the App Store / Play store listings.
app.get(["/legal", "/privacy", "/terms"], (_req, res) => {
  res.sendFile(path.join(STATIC_ROOT, "legal.html"));
});

app.use(express.static(STATIC_ROOT));

app.all("/api/{*path}", (_req, res) => {
  res.status(404).json({ ok: false, error: "not_found" });
});

// SPA fallback
app.get("{*path}", (_req, res) => {
  res.sendFile(path.join(STATIC_ROOT, "index.html"));
});

// ── Start ───────────────────────────────────────────────────

const server = app.listen(config.apiPort, () => {
  console.log(`🌐 Phantom API listening on :${config.apiPort}`);
});

export { app, server };
