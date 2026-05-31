// ============================================================
// Native App-Owned Auth — registration & login without Telegram
// ============================================================
//
// This is the minimal app-owned authentication path for native iOS/Android
// clients (the Telegram Mini App keeps using initData). It deliberately reuses
// the existing identity primitives instead of inventing a parallel system:
//
//   - app_accounts ledger        (appAccountService)
//   - identity_devices registry  (identity_devices table + validation)
//   - device_lifecycle_auth_tokens + hash-only resolver (issuance + resolve)
//
// Flow:
//   1. POST /api/native/auth/challenge  -> one-time server nonce (Redis TTL)
//   2. Client signs a canonical message (binding action + account + device +
//      challenge) with its ECDSA P-256 *signing* key.
//   3a. register: create app user + app_account + identity_device, then issue
//       an app-owned device token.
//   3b. login: resolve the existing active device, verify the signature against
//       its stored signing key, then issue a fresh token.
//
// The challenge is consumed exactly once (replay protection). No Telegram
// dependency, no plaintext key material stored server-side.

import { randomBytes } from "crypto";

import { pool } from "../models/db.js";
import { redis } from "../models/redis.js";
import {
  IdentityDeviceValidationError,
  normalizeIdentityDeviceClaim,
  normalizeIdentityDeviceRegistration,
  type IdentityDeviceRegistration,
} from "./identityDeviceValidation.js";
import {
  AppAccountConflictError,
  ensureAppAccountForIdentityDevice,
  getAppAccountDisplayName,
  normalizeAppAccountDisplayName,
  setAppAccountDisplayName,
} from "./appAccountService.js";
import { issueDeviceLifecycleAppAuthToken } from "./deviceLifecycleAppTokenService.js";
import { nativeAuthSigningMessage, verifyNativeAuthSignature } from "./nativeAuthSignature.js";

export { nativeAuthSigningMessage, verifyNativeAuthSignature } from "./nativeAuthSignature.js";

const CHALLENGE_PREFIX = "native_auth_challenge:";
export const NATIVE_AUTH_CHALLENGE_TTL_SEC = 300;
export const NATIVE_AUTH_CHALLENGE_BYTES = 32;

export interface NativeAuthChallenge {
  challenge: string;
  expires_in_sec: number;
}

export interface NativeAuthIssuedToken {
  ok: true;
  token: string;
  expires_at_ms: number;
  account_id: string;
  device_id: string;
  display_name: string | null;
}

export type NativeAuthErrorCode =
  | "bad_challenge"
  | "bad_signature"
  | "bad_payload"
  | "account_claimed"
  | "device_exists"
  | "device_not_found"
  | "token_issue_failed"
  | "internal_error";

export type NativeAuthResult = NativeAuthIssuedToken | { ok: false; error: NativeAuthErrorCode };

// ── Challenge issuance / consumption (Redis, one-time) ──────

export async function issueNativeAuthChallenge(): Promise<NativeAuthChallenge> {
  const challenge = randomBytes(NATIVE_AUTH_CHALLENGE_BYTES).toString("base64url");
  await redis.set(CHALLENGE_PREFIX + challenge, "1", "EX", NATIVE_AUTH_CHALLENGE_TTL_SEC, "NX");
  return { challenge, expires_in_sec: NATIVE_AUTH_CHALLENGE_TTL_SEC };
}

/** Atomically consume a challenge. Returns true only if it existed and was unused. */
async function consumeNativeAuthChallenge(challenge: unknown): Promise<boolean> {
  if (typeof challenge !== "string" || !/^[A-Za-z0-9_-]{16,128}$/.test(challenge)) return false;
  const deleted = await redis.del(CHALLENGE_PREFIX + challenge);
  return deleted === 1;
}

// ── Registration ───────────────────────────────────────────

export interface NativeAuthRegisterInput {
  account_id?: unknown;
  device_id?: unknown;
  identity_public_key?: unknown;
  device_public_key?: unknown;
  signing_public_key?: unknown;
  display_name?: unknown;
  challenge?: unknown;
  signature?: unknown;
}

/**
 * First-time registration for a brand-new app-owned account/device. Creates the
 * user, app_account, and identity_device, then issues an app-owned device token.
 * A device that already exists must use {@link loginNativeDevice} instead.
 */
export async function registerNativeDevice(input: NativeAuthRegisterInput): Promise<NativeAuthResult> {
  let normalized: IdentityDeviceRegistration;
  try {
    normalized = await normalizeIdentityDeviceRegistration(input);
  } catch (err) {
    if (err instanceof IdentityDeviceValidationError) return { ok: false, error: "bad_payload" };
    throw err;
  }
  if (!normalized.signing_public_key) return { ok: false, error: "bad_payload" };

  const message = nativeAuthSigningMessage("register", normalized.account_id, normalized.device_id, String(input.challenge ?? ""));
  const signatureOk = await verifyNativeAuthSignature(normalized.signing_public_key, message, input.signature);
  if (!signatureOk) return { ok: false, error: "bad_signature" };

  // Consume the challenge only after the signature checks out, so a bad
  // signature does not burn a valid challenge.
  if (!(await consumeNativeAuthChallenge(input.challenge))) return { ok: false, error: "bad_challenge" };

  const displayName = normalizeAppAccountDisplayName(input.display_name);

  const client = await pool.connect();
  try {
    await client.query("BEGIN", []);
    const userRes = await client.query("INSERT INTO users (tg_id) VALUES (NULL) RETURNING id", []);
    const userId = Number(userRes.rows[0].id);

    await ensureAppAccountForIdentityDevice(userId, normalized, client);

    await client.query(
      `INSERT INTO identity_devices
         (user_id, account_id, device_id, identity_public_key, device_public_key, signing_public_key)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        userId,
        normalized.account_id,
        normalized.device_id,
        normalized.identity_public_key,
        normalized.device_public_key,
        normalized.signing_public_key,
      ],
    );

    if (displayName) {
      await setAppAccountDisplayName(normalized.account_id, displayName, client);
    }

    const issued = await issueDeviceLifecycleAppAuthToken(client, {
      userId,
      account_id: normalized.account_id,
      device_id: normalized.device_id,
    });
    if (issued.status !== "issued") {
      await client.query("ROLLBACK", []);
      return { ok: false, error: "token_issue_failed" };
    }

    await client.query("COMMIT", []);
    return {
      ok: true,
      token: issued.token,
      expires_at_ms: issued.expiresAtMs,
      account_id: normalized.account_id,
      device_id: normalized.device_id,
      display_name: displayName,
    };
  } catch (err: any) {
    try { await client.query("ROLLBACK", []); } catch { /* ignore */ }
    if (err instanceof AppAccountConflictError) return { ok: false, error: "account_claimed" };
    if (err?.code === "23505") return { ok: false, error: "device_exists" };
    console.error("[NATIVE AUTH] register error", err);
    return { ok: false, error: "internal_error" };
  } finally {
    client.release();
  }
}

// ── Login (existing device proves possession of its signing key) ──

export interface NativeAuthLoginInput {
  account_id?: unknown;
  device_id?: unknown;
  challenge?: unknown;
  signature?: unknown;
}

interface ActiveDeviceRow {
  userId: number;
  signingPublicKey: string;
}

async function loadActiveDeviceForLogin(accountId: string, deviceId: string): Promise<ActiveDeviceRow | null> {
  const res = await pool.query(
    `SELECT d.user_id, d.signing_public_key
       FROM identity_devices d
       JOIN app_accounts aa
         ON aa.user_id = d.user_id
        AND aa.account_id = d.account_id
        AND aa.identity_public_key = d.identity_public_key
        AND aa.disabled_at IS NULL
      WHERE d.account_id = $1
        AND d.device_id = $2
        AND d.revoked_at IS NULL
      LIMIT 1`,
    [accountId, deviceId],
  );
  const row = res.rows[0];
  if (!row) return null;
  const userId = Number(row.user_id);
  if (!Number.isSafeInteger(userId) || userId <= 0) return null;
  if (typeof row.signing_public_key !== "string" || !row.signing_public_key) return null;
  return { userId, signingPublicKey: row.signing_public_key };
}

/** Issue a fresh app-owned token for an already-registered device. */
export async function loginNativeDevice(input: NativeAuthLoginInput): Promise<NativeAuthResult> {
  let accountId: string;
  let deviceId: string;
  try {
    // Login only needs the account/device ids — public keys are looked up.
    const claim = normalizeIdentityDeviceClaim({
      account_id: input.account_id,
      device_id: input.device_id,
    });
    accountId = claim.account_id;
    deviceId = claim.device_id;
  } catch {
    return { ok: false, error: "bad_payload" };
  }

  const device = await loadActiveDeviceForLogin(accountId, deviceId);
  if (!device) return { ok: false, error: "device_not_found" };

  const message = nativeAuthSigningMessage("login", accountId, deviceId, String(input.challenge ?? ""));
  const signatureOk = await verifyNativeAuthSignature(device.signingPublicKey, message, input.signature);
  if (!signatureOk) return { ok: false, error: "bad_signature" };

  if (!(await consumeNativeAuthChallenge(input.challenge))) return { ok: false, error: "bad_challenge" };

  const issued = await issueDeviceLifecycleAppAuthToken(pool, {
    userId: device.userId,
    account_id: accountId,
    device_id: deviceId,
  });
  if (issued.status !== "issued") return { ok: false, error: "token_issue_failed" };

  const { getAppAccountDisplayName } = await import("./appAccountService.js");
  const displayName = await getAppAccountDisplayName(accountId);

  return {
    ok: true,
    token: issued.token,
    expires_at_ms: issued.expiresAtMs,
    account_id: accountId,
    device_id: deviceId,
    display_name: displayName,
  };
}
