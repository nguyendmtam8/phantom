// ============================================================
// Native App-Owned Auth routes — /api/native/auth/*
// ============================================================
//
// Telegram-independent registration and login for native iOS/Android clients.
// These endpoints are intentionally unauthenticated at the middleware level:
// proof of control is the ECDSA signature over a one-time server challenge,
// verified inside the service. They reject Telegram auth artifacts implicitly
// (no initData is read here) and only ever return an opaque app-owned token.

import express, { type Router } from "express";
import rateLimit from "express-rate-limit";

import { restError, restOk } from "./protocolEnvelopes.js";
import {
  issueNativeAuthChallenge,
  loginNativeDevice,
  registerNativeDevice,
  type NativeAuthErrorCode,
  type NativeAuthResult,
} from "../services/nativeAuthService.js";

function statusForNativeAuthError(error: NativeAuthErrorCode): number {
  switch (error) {
    case "bad_payload":
      return 400;
    case "bad_signature":
    case "bad_challenge":
      return 401;
    case "device_not_found":
      return 404;
    case "account_claimed":
    case "device_exists":
      return 409;
    case "token_issue_failed":
    case "internal_error":
    default:
      return 500;
  }
}

function sendNativeAuthResult(res: express.Response, result: NativeAuthResult): void {
  if (result.ok) {
    res.json(restOk({
      token: result.token,
      expires_at_ms: result.expires_at_ms,
      account_id: result.account_id,
      device_id: result.device_id,
      display_name: result.display_name,
    }));
    return;
  }
  res.status(statusForNativeAuthError(result.error)).json(restError(result.error));
}

export function createNativeAuthRouter(): Router {
  const router = express.Router();

  // Token-minting endpoints get a tighter per-IP limit than the global API cap.
  const authLimiter = rateLimit({
    windowMs: 60_000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { ok: false, error: "rate_limited", retry_after_sec: 60 },
  });

  router.post("/api/native/auth/challenge", authLimiter, async (_req, res) => {
    try {
      const challenge = await issueNativeAuthChallenge();
      res.json(restOk(challenge as unknown as Record<string, unknown>));
    } catch (err) {
      console.error("[NATIVE AUTH] challenge error", err);
      res.status(500).json(restError("internal_error"));
    }
  });

  router.post("/api/native/auth/register", authLimiter, async (req, res) => {
    try {
      const result = await registerNativeDevice(req.body || {});
      sendNativeAuthResult(res, result);
    } catch (err) {
      console.error("[NATIVE AUTH] register error", err);
      res.status(500).json(restError("internal_error"));
    }
  });

  router.post("/api/native/auth/login", authLimiter, async (req, res) => {
    try {
      const result = await loginNativeDevice(req.body || {});
      sendNativeAuthResult(res, result);
    } catch (err) {
      console.error("[NATIVE AUTH] login error", err);
      res.status(500).json(restError("internal_error"));
    }
  });

  return router;
}
