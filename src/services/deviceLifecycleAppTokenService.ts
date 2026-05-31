import { randomBytes } from "crypto";

import {
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN,
} from "./deviceLifecycleAppAuth.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_HASH_PATTERN,
  hashDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenQueryClient,
} from "./deviceLifecycleAppTokenResolver.js";
import { normalizeIdentityDeviceClaim } from "./identityDeviceValidation.js";

export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_RANDOM_BYTES = 32;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_TTL_MS = 60_000;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_ISSUE_ATTEMPTS = 3;

export type DeviceLifecycleAppTokenIssueStatus =
  | "issued"
  | "device_not_found"
  | "signing_key_missing"
  | "token_conflict";

export interface DeviceLifecycleAppTokenDeviceInput {
  userId: number;
  account_id?: unknown;
  accountId?: unknown;
  device_id?: unknown;
  deviceId?: unknown;
}

export interface DeviceLifecycleAppTokenIssueOptions {
  nowMs?: number;
  ttlMs?: number;
  tokenFactory?: () => string;
  revokeExistingTokens?: boolean;
  maxAttempts?: number;
}

export interface DeviceLifecycleAppTokenIssuedResult {
  status: "issued";
  token: string;
  userId: number;
  accountId: string;
  deviceId: string;
  issuedAtMs: number;
  expiresAtMs: number;
}

export type DeviceLifecycleAppTokenIssueResult =
  | DeviceLifecycleAppTokenIssuedResult
  | { status: Exclude<DeviceLifecycleAppTokenIssueStatus, "issued"> };

export type DeviceLifecycleAppTokenRevokeResult =
  | { status: "revoked"; revokedCount: number }
  | { status: "bad_token"; revokedCount: 0 };

interface NormalizedDeviceLifecycleAppTokenDevice {
  userId: number;
  accountId: string;
  deviceId: string;
}

interface ActiveIdentityDeviceTokenRow {
  id: number;
  signingPublicKey: string | null;
}

function assertUserId(userId: number): void {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("bad_user_id");
  }
}

function assertNowMs(nowMs: number): void {
  if (!Number.isSafeInteger(nowMs) || nowMs <= 0) {
    throw new Error("bad_lifecycle_token_time");
  }
}

function normalizeTtlMs(ttlMs: number | undefined): number {
  const value = ttlMs ?? DEVICE_LIFECYCLE_APP_AUTH_TOKEN_DEFAULT_TTL_MS;
  if (
    !Number.isSafeInteger(value)
    || value < DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_TTL_MS
    || value > DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_TTL_MS
  ) {
    throw new Error("bad_lifecycle_token_ttl");
  }
  return value;
}

function normalizeAttemptCount(maxAttempts: number | undefined): number {
  const value = maxAttempts ?? DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_ISSUE_ATTEMPTS;
  if (!Number.isSafeInteger(value) || value < 1 || value > 10) {
    throw new Error("bad_lifecycle_token_attempts");
  }
  return value;
}

function normalizeDeviceInput(
  input: DeviceLifecycleAppTokenDeviceInput,
): NormalizedDeviceLifecycleAppTokenDevice {
  assertUserId(input.userId);
  const claim = normalizeIdentityDeviceClaim(input);
  return {
    userId: input.userId,
    accountId: claim.account_id,
    deviceId: claim.device_id,
  };
}

function rowCount(result: { rows: unknown[]; rowCount?: number | null }): number {
  return result.rowCount ?? result.rows.length;
}

function isPostgresUniqueViolation(err: unknown): boolean {
  return Boolean(err && typeof err === "object" && (err as { code?: unknown }).code === "23505");
}

function generatedToken(): string {
  return randomBytes(DEVICE_LIFECYCLE_APP_AUTH_TOKEN_RANDOM_BYTES).toString("base64url");
}

function isValidIssuedToken(token: string): boolean {
  const tokenBytes = Buffer.byteLength(token, "utf8");
  return (
    tokenBytes >= DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES
    && tokenBytes <= DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES
    && DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN.test(token)
  );
}

function tokenHashForStorage(token: string): string {
  if (!isValidIssuedToken(token)) {
    throw new Error("bad_lifecycle_token_factory_output");
  }
  const tokenHash = hashDeviceLifecycleAppAuthToken(token);
  if (!DEVICE_LIFECYCLE_APP_AUTH_TOKEN_HASH_PATTERN.test(tokenHash)) {
    throw new Error("bad_lifecycle_token_hash");
  }
  return tokenHash;
}

async function loadActiveIdentityDeviceForToken(
  client: DeviceLifecycleAppTokenQueryClient,
  device: NormalizedDeviceLifecycleAppTokenDevice,
): Promise<ActiveIdentityDeviceTokenRow | null> {
  const res = await client.query(
    `SELECT d.id, d.signing_public_key
       FROM identity_devices d
       JOIN app_accounts aa
         ON aa.user_id = d.user_id
        AND aa.account_id = d.account_id
        AND aa.identity_public_key = d.identity_public_key
        AND aa.disabled_at IS NULL
      WHERE d.user_id = $1
        AND d.account_id = $2
        AND d.device_id = $3
        AND d.revoked_at IS NULL
      LIMIT 1`,
    [device.userId, device.accountId, device.deviceId],
  );
  const row = res.rows[0];
  if (!row) return null;
  const id = Number(row.id);
  return {
    id,
    signingPublicKey: typeof row.signing_public_key === "string" ? row.signing_public_key : null,
  };
}

export async function revokeDeviceLifecycleAppAuthTokensForDevice(
  client: DeviceLifecycleAppTokenQueryClient,
  input: DeviceLifecycleAppTokenDeviceInput,
  options: { nowMs?: number } = {},
): Promise<DeviceLifecycleAppTokenRevokeResult> {
  const device = normalizeDeviceInput(input);
  const nowMs = options.nowMs ?? Date.now();
  assertNowMs(nowMs);

  const res = await client.query(
    `UPDATE device_lifecycle_auth_tokens
        SET revoked_at = $4::timestamptz
      WHERE user_id = $1
        AND account_id = $2
        AND device_id = $3
        AND revoked_at IS NULL
      RETURNING id`,
    [device.userId, device.accountId, device.deviceId, new Date(nowMs)],
  );

  return { status: "revoked", revokedCount: rowCount(res) };
}

export async function revokeDeviceLifecycleAppAuthToken(
  client: DeviceLifecycleAppTokenQueryClient,
  token: string,
  options: { nowMs?: number } = {},
): Promise<DeviceLifecycleAppTokenRevokeResult> {
  if (!isValidIssuedToken(token)) {
    return { status: "bad_token", revokedCount: 0 };
  }
  const nowMs = options.nowMs ?? Date.now();
  assertNowMs(nowMs);
  const tokenHash = tokenHashForStorage(token);

  const res = await client.query(
    `UPDATE device_lifecycle_auth_tokens
        SET revoked_at = $2::timestamptz
      WHERE token_hash = $1
        AND revoked_at IS NULL
      RETURNING id`,
    [tokenHash, new Date(nowMs)],
  );

  return { status: "revoked", revokedCount: rowCount(res) };
}

export async function issueDeviceLifecycleAppAuthToken(
  client: DeviceLifecycleAppTokenQueryClient,
  input: DeviceLifecycleAppTokenDeviceInput,
  options: DeviceLifecycleAppTokenIssueOptions = {},
): Promise<DeviceLifecycleAppTokenIssueResult> {
  const device = normalizeDeviceInput(input);
  const nowMs = options.nowMs ?? Date.now();
  assertNowMs(nowMs);
  const ttlMs = normalizeTtlMs(options.ttlMs);
  const maxAttempts = normalizeAttemptCount(options.maxAttempts);
  const expiresAtMs = nowMs + ttlMs;
  if (!Number.isSafeInteger(expiresAtMs)) {
    throw new Error("bad_lifecycle_token_expiry");
  }

  const activeDevice = await loadActiveIdentityDeviceForToken(client, device);
  if (!activeDevice) {
    return { status: "device_not_found" };
  }
  if (!activeDevice.signingPublicKey) {
    return { status: "signing_key_missing" };
  }

  if (options.revokeExistingTokens !== false) {
    await revokeDeviceLifecycleAppAuthTokensForDevice(client, device, { nowMs });
  }

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const token = options.tokenFactory ? options.tokenFactory() : generatedToken();
    const tokenHash = tokenHashForStorage(token);
    try {
      const inserted = await client.query(
        `INSERT INTO device_lifecycle_auth_tokens
           (user_id, account_id, device_id, token_hash, created_at, expires_at)
         VALUES ($1, $2, $3, $4, $5::timestamptz, $6::timestamptz)
         RETURNING id`,
        [
          device.userId,
          device.accountId,
          device.deviceId,
          tokenHash,
          new Date(nowMs),
          new Date(expiresAtMs),
        ],
      );

      if (rowCount(inserted) < 1) {
        return { status: "token_conflict" };
      }

      return {
        status: "issued",
        token,
        userId: device.userId,
        accountId: device.accountId,
        deviceId: device.deviceId,
        issuedAtMs: nowMs,
        expiresAtMs,
      };
    } catch (err) {
      if (isPostgresUniqueViolation(err) && attempt < maxAttempts) {
        continue;
      }
      if (isPostgresUniqueViolation(err)) {
        return { status: "token_conflict" };
      }
      throw err;
    }
  }

  return { status: "token_conflict" };
}

export function rotateDeviceLifecycleAppAuthToken(
  client: DeviceLifecycleAppTokenQueryClient,
  input: DeviceLifecycleAppTokenDeviceInput,
  options: Omit<DeviceLifecycleAppTokenIssueOptions, "revokeExistingTokens"> = {},
): Promise<DeviceLifecycleAppTokenIssueResult> {
  return issueDeviceLifecycleAppAuthToken(client, input, {
    ...options,
    revokeExistingTokens: true,
  });
}

export async function issueRuntimeDeviceLifecycleAppAuthToken(
  input: DeviceLifecycleAppTokenDeviceInput,
  options: DeviceLifecycleAppTokenIssueOptions = {},
): Promise<DeviceLifecycleAppTokenIssueResult> {
  const { pool } = await import("../models/db.js");
  return issueDeviceLifecycleAppAuthToken(pool, input, options);
}

export async function revokeRuntimeDeviceLifecycleAppAuthToken(
  token: string,
  options: { nowMs?: number } = {},
): Promise<DeviceLifecycleAppTokenRevokeResult> {
  const { pool } = await import("../models/db.js");
  return revokeDeviceLifecycleAppAuthToken(pool, token, options);
}

export async function revokeRuntimeDeviceLifecycleAppAuthTokensForDevice(
  input: DeviceLifecycleAppTokenDeviceInput,
  options: { nowMs?: number } = {},
): Promise<DeviceLifecycleAppTokenRevokeResult> {
  const { pool } = await import("../models/db.js");
  return revokeDeviceLifecycleAppAuthTokensForDevice(pool, input, options);
}
