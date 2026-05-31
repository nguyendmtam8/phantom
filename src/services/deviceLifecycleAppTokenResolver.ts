import { createHash } from "crypto";

import {
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN,
  type DeviceLifecycleAppAuthResolver,
  type DeviceLifecycleAppAuthResolverResult,
  type DeviceLifecycleAppAuthSession,
} from "./deviceLifecycleAppAuth.js";
import {
  RAW_P256_PUBLIC_KEY_PATTERN,
  normalizeIdentityDeviceClaim,
} from "./identityDeviceValidation.js";

export const DEVICE_LIFECYCLE_APP_AUTH_TOKEN_HASH_PATTERN = /^[0-9a-f]{64}$/;

export interface DeviceLifecycleAppTokenQueryResult {
  rows: Array<Record<string, unknown>>;
  rowCount?: number | null;
}

export interface DeviceLifecycleAppTokenQueryClient {
  query(sql: string, params: unknown[]): Promise<DeviceLifecycleAppTokenQueryResult> | DeviceLifecycleAppTokenQueryResult;
}

export interface DeviceLifecycleAppTokenResolverOptions {
  nowMs?: number;
  recordLastUsed?: boolean;
}

function hasRevocationTimestamp(value: unknown): boolean {
  return value !== undefined && value !== null;
}

function isSafePositiveInteger(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function toSafePositiveInteger(value: unknown): number | null {
  if (typeof value === "number") {
    return isSafePositiveInteger(value) ? value : null;
  }

  if (typeof value === "bigint") {
    const asNumber = Number(value);
    return isSafePositiveInteger(asNumber) ? asNumber : null;
  }

  if (typeof value === "string" && /^[0-9]+$/.test(value)) {
    const asNumber = Number(value);
    return isSafePositiveInteger(asNumber) ? asNumber : null;
  }

  return null;
}

function timestampToMs(value: unknown): number | null {
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isFinite(ms) ? ms : null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === "string" && value.trim()) {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
  }

  return null;
}

function isValidDeviceLifecycleAppAuthToken(token: string): boolean {
  const tokenBytes = Buffer.byteLength(token, "utf8");
  return (
    tokenBytes >= DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES
    && tokenBytes <= DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES
    && DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN.test(token)
  );
}

function normalizeTokenRow(
  row: Record<string, unknown>,
  nowMs: number,
): DeviceLifecycleAppAuthSession | null {
  if (hasRevocationTimestamp(row.revoked_at)) return null;
  if (toSafePositiveInteger(row.identity_device_id) === null) return null;
  if (hasRevocationTimestamp(row.device_revoked_at)) return null;
  if (toSafePositiveInteger(row.app_account_id) === null) return null;
  if (hasRevocationTimestamp(row.app_account_disabled_at)) return null;

  const userId = toSafePositiveInteger(row.user_id);
  if (userId === null) return null;
  const appAccountUserId = toSafePositiveInteger(row.app_account_user_id);
  if (appAccountUserId !== userId) return null;

  const expiresAtMs = timestampToMs(row.expires_at);
  if (expiresAtMs === null || expiresAtMs <= nowMs) return null;

  try {
    const claim = normalizeIdentityDeviceClaim({
      account_id: row.account_id,
      device_id: row.device_id,
    });
    if (row.app_account_account_id !== claim.account_id) return null;

    const deviceIdentityPublicKey = row.device_identity_public_key;
    const appAccountIdentityPublicKey = row.app_account_identity_public_key;
    if (
      typeof deviceIdentityPublicKey !== "string"
      || typeof appAccountIdentityPublicKey !== "string"
      || !RAW_P256_PUBLIC_KEY_PATTERN.test(deviceIdentityPublicKey)
      || deviceIdentityPublicKey !== appAccountIdentityPublicKey
    ) {
      return null;
    }

    return {
      userId,
      accountId: claim.account_id,
      deviceId: claim.device_id,
      expiresAtMs,
      revokedAt: null,
    };
  } catch {
    return null;
  }
}

export function hashDeviceLifecycleAppAuthToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export async function resolveDeviceLifecycleAppAuthToken(
  client: DeviceLifecycleAppTokenQueryClient,
  token: string,
  options: DeviceLifecycleAppTokenResolverOptions = {},
): Promise<DeviceLifecycleAppAuthResolverResult> {
  const nowMs = options.nowMs ?? Date.now();
  if (!Number.isFinite(nowMs) || !isValidDeviceLifecycleAppAuthToken(token)) {
    return { ok: false };
  }

  const tokenHash = hashDeviceLifecycleAppAuthToken(token);
  if (!DEVICE_LIFECYCLE_APP_AUTH_TOKEN_HASH_PATTERN.test(tokenHash)) {
    return { ok: false };
  }

  const res = await client.query(
    `SELECT
        t.user_id,
        t.account_id,
        t.device_id,
        t.expires_at,
        t.revoked_at,
        d.id AS identity_device_id,
        d.revoked_at AS device_revoked_at,
        d.identity_public_key AS device_identity_public_key,
        aa.id AS app_account_id,
        aa.user_id AS app_account_user_id,
        aa.account_id AS app_account_account_id,
        aa.identity_public_key AS app_account_identity_public_key,
        aa.disabled_at AS app_account_disabled_at
       FROM device_lifecycle_auth_tokens t
       JOIN identity_devices d
         ON d.user_id = t.user_id
        AND d.account_id = t.account_id
        AND d.device_id = t.device_id
        AND d.revoked_at IS NULL
       JOIN app_accounts aa
         ON aa.user_id = t.user_id
        AND aa.account_id = t.account_id
        AND aa.identity_public_key = d.identity_public_key
        AND aa.disabled_at IS NULL
      WHERE t.token_hash = $1
      LIMIT 1`,
    [tokenHash],
  );

  const row = res.rows[0];
  if (!row) return { ok: false };

  const session = normalizeTokenRow(row, nowMs);
  if (!session) return { ok: false };

  if (options.recordLastUsed !== false) {
    const touched = await client.query(
      `UPDATE device_lifecycle_auth_tokens
          SET last_used_at = NOW()
        WHERE token_hash = $1
          AND revoked_at IS NULL
          AND EXISTS (
            SELECT 1
              FROM identity_devices d
              JOIN app_accounts aa
                ON aa.user_id = d.user_id
               AND aa.account_id = d.account_id
               AND aa.identity_public_key = d.identity_public_key
               AND aa.disabled_at IS NULL
             WHERE d.user_id = device_lifecycle_auth_tokens.user_id
               AND d.account_id = device_lifecycle_auth_tokens.account_id
               AND d.device_id = device_lifecycle_auth_tokens.device_id
               AND d.revoked_at IS NULL
          )`,
      [tokenHash],
    );
    if (touched.rowCount !== undefined && touched.rowCount !== null && touched.rowCount < 1) {
      return { ok: false };
    }
  }

  return { ok: true, session };
}

export function createDeviceLifecycleAppAuthTokenResolver(
  client: DeviceLifecycleAppTokenQueryClient,
  options: DeviceLifecycleAppTokenResolverOptions = {},
): DeviceLifecycleAppAuthResolver {
  return (token) => resolveDeviceLifecycleAppAuthToken(client, token, options);
}

export function createRuntimeDeviceLifecycleAppAuthTokenResolver(
  options: DeviceLifecycleAppTokenResolverOptions = {},
): DeviceLifecycleAppAuthResolver {
  return async (token) => {
    const { pool } = await import("../models/db.js");
    return resolveDeviceLifecycleAppAuthToken(pool, token, options);
  };
}
