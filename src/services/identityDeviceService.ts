import {
  IdentityDeviceValidationError,
  normalizeIdentityDeviceClaim,
  normalizeIdentityDeviceId,
  normalizeIdentityDeviceRegistration,
  type IdentityDeviceClaim,
  type IdentityDeviceRegistration,
} from "./identityDeviceValidation.js";
import {
  AppAccountConflictError,
  ensureAppAccountForIdentityDevice,
} from "./appAccountService.js";

export type IdentityDeviceConflictCode =
  | "identity_device_account_changed"
  | "identity_device_account_claimed"
  | "identity_device_account_identity_key_changed"
  | "identity_device_key_changed"
  | "identity_device_claimed"
  | "identity_device_signing_key_changed";

export class IdentityDeviceConflictError extends Error {
  constructor(public readonly code: IdentityDeviceConflictCode) {
    super(code);
    this.name = "IdentityDeviceConflictError";
  }
}

export interface IdentityDeviceRecord extends IdentityDeviceRegistration {
  id: number;
  user_id: number;
  created_at: string;
  last_seen_at: string;
  revoked_at: string | null;
}

export interface IdentityDevicePublicRecord extends IdentityDeviceRegistration {
  created_at: string;
  last_seen_at: string;
}

export type IdentityDeviceSigningKeyUpdate =
  | { kind: "unchanged" }
  | { kind: "attach"; signing_public_key: string };

function assertUserId(userId: number): void {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new IdentityDeviceValidationError("bad_account_id");
  }
}

function timestampToString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

async function dbQuery(sql: string, params: unknown[]) {
  const { pool } = await import("../models/db.js");
  return pool.query(sql, params);
}

function rowToIdentityDevice(row: any): IdentityDeviceRecord {
  const device: IdentityDeviceRecord = {
    id: Number(row.id),
    user_id: Number(row.user_id),
    account_id: row.account_id,
    device_id: row.device_id,
    identity_public_key: row.identity_public_key,
    device_public_key: row.device_public_key,
    created_at: timestampToString(row.created_at),
    last_seen_at: timestampToString(row.last_seen_at),
    revoked_at: row.revoked_at === null ? null : timestampToString(row.revoked_at),
  };
  if (row.signing_public_key) {
    device.signing_public_key = row.signing_public_key;
  }
  return device;
}

export function mapAppAccountConflictToIdentityDeviceConflict(
  err: AppAccountConflictError,
): IdentityDeviceConflictError {
  if (err.code === "app_account_identity_key_changed") {
    return new IdentityDeviceConflictError("identity_device_account_identity_key_changed");
  }
  return new IdentityDeviceConflictError("identity_device_account_claimed");
}

export function toIdentityDevicePublicRecord(device: IdentityDeviceRecord): IdentityDevicePublicRecord {
  const record: IdentityDevicePublicRecord = {
    account_id: device.account_id,
    device_id: device.device_id,
    identity_public_key: device.identity_public_key,
    device_public_key: device.device_public_key,
    created_at: device.created_at,
    last_seen_at: device.last_seen_at,
  };
  if (device.signing_public_key) {
    record.signing_public_key = device.signing_public_key;
  }
  return record;
}

export function resolveIdentityDeviceSigningKeyUpdate(
  currentSigningKey: string | undefined,
  nextSigningKey: string | undefined,
): IdentityDeviceSigningKeyUpdate {
  if (currentSigningKey && nextSigningKey && currentSigningKey !== nextSigningKey) {
    throw new IdentityDeviceConflictError("identity_device_signing_key_changed");
  }
  if (!currentSigningKey && nextSigningKey) {
    return { kind: "attach", signing_public_key: nextSigningKey };
  }
  return { kind: "unchanged" };
}

export async function registerIdentityDeviceForUser(
  userId: number,
  input: unknown,
): Promise<IdentityDeviceRecord> {
  assertUserId(userId);
  const normalized = await normalizeIdentityDeviceRegistration(input);

  const existing = await dbQuery(
    `SELECT *
       FROM identity_devices
      WHERE user_id = $1
        AND device_id = $2
        AND revoked_at IS NULL
      LIMIT 1`,
    [userId, normalized.device_id],
  );

  if (existing.rowCount && existing.rows[0]) {
    const current = rowToIdentityDevice(existing.rows[0]);
    if (current.account_id !== normalized.account_id) {
      throw new IdentityDeviceConflictError("identity_device_account_changed");
    }
    if (
      current.identity_public_key !== normalized.identity_public_key
      || current.device_public_key !== normalized.device_public_key
    ) {
      throw new IdentityDeviceConflictError("identity_device_key_changed");
    }

    try {
      await ensureAppAccountForIdentityDevice(userId, normalized);
    } catch (err) {
      if (err instanceof AppAccountConflictError) {
        throw mapAppAccountConflictToIdentityDeviceConflict(err);
      }
      throw err;
    }

    const signingKeyUpdate = resolveIdentityDeviceSigningKeyUpdate(
      current.signing_public_key,
      normalized.signing_public_key,
    );
    const refreshed = signingKeyUpdate.kind === "attach"
      ? await dbQuery(
        `UPDATE identity_devices
            SET signing_public_key = $2,
                last_seen_at = NOW()
          WHERE id = $1
          RETURNING *`,
        [current.id, signingKeyUpdate.signing_public_key],
      )
      : await dbQuery(
        `UPDATE identity_devices
            SET last_seen_at = NOW()
          WHERE id = $1
          RETURNING *`,
        [current.id],
    );
    return rowToIdentityDevice(refreshed.rows[0]);
  }

  const claimedDevice = await dbQuery(
    `SELECT id
       FROM identity_devices
      WHERE account_id = $1
        AND device_id = $2
        AND revoked_at IS NULL
      LIMIT 1`,
    [normalized.account_id, normalized.device_id],
  );
  if (claimedDevice.rowCount && claimedDevice.rows[0]) {
    throw new IdentityDeviceConflictError("identity_device_claimed");
  }

  try {
    await ensureAppAccountForIdentityDevice(userId, normalized);
  } catch (err) {
    if (err instanceof AppAccountConflictError) {
      throw mapAppAccountConflictToIdentityDeviceConflict(err);
    }
    throw err;
  }

  try {
    const inserted = await dbQuery(
      `INSERT INTO identity_devices
        (user_id, account_id, device_id, identity_public_key, device_public_key, signing_public_key)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        userId,
        normalized.account_id,
        normalized.device_id,
        normalized.identity_public_key,
        normalized.device_public_key,
        normalized.signing_public_key ?? null,
      ],
    );
    return rowToIdentityDevice(inserted.rows[0]);
  } catch (err: any) {
    if (err?.code === "23505") {
      throw new IdentityDeviceConflictError("identity_device_claimed");
    }
    throw err;
  }
}

export async function listIdentityDevicesForUser(userId: number): Promise<IdentityDeviceRecord[]> {
  assertUserId(userId);
  const res = await dbQuery(
    `SELECT *
       FROM identity_devices
      WHERE user_id = $1
        AND revoked_at IS NULL
      ORDER BY created_at ASC, id ASC`,
    [userId],
  );
  return res.rows.map(rowToIdentityDevice);
}

export async function revokeIdentityDeviceForUser(
  userId: number,
  inputDeviceId: unknown,
): Promise<IdentityDeviceRecord | null> {
  assertUserId(userId);
  const deviceId = normalizeIdentityDeviceId(inputDeviceId);
  const res = await dbQuery(
    `UPDATE identity_devices
        SET revoked_at = NOW()
      WHERE user_id = $1
        AND device_id = $2
        AND revoked_at IS NULL
      RETURNING *`,
    [userId, deviceId],
  );
  return res.rowCount && res.rows[0] ? rowToIdentityDevice(res.rows[0]) : null;
}

export async function getIdentityDeviceForUserClaim(
  userId: number,
  input: unknown,
): Promise<IdentityDeviceRecord | null> {
  assertUserId(userId);
  const claim: IdentityDeviceClaim = normalizeIdentityDeviceClaim(input);
  const res = await dbQuery(
    `SELECT *
       FROM identity_devices
      WHERE user_id = $1
        AND account_id = $2
        AND device_id = $3
        AND revoked_at IS NULL
      LIMIT 1`,
    [userId, claim.account_id, claim.device_id],
  );
  return res.rowCount && res.rows[0] ? rowToIdentityDevice(res.rows[0]) : null;
}

export interface IdentityDeviceQueryResult {
  rows: any[];
  rowCount?: number | null;
}

export interface IdentityDeviceQueryClient {
  query(sql: string, params: unknown[]): Promise<IdentityDeviceQueryResult> | IdentityDeviceQueryResult;
}

export async function getAppAccountBoundIdentityDeviceForUserClaimWithClient(
  client: IdentityDeviceQueryClient,
  userId: number,
  input: unknown,
): Promise<IdentityDeviceRecord | null> {
  assertUserId(userId);
  const claim: IdentityDeviceClaim = normalizeIdentityDeviceClaim(input);
  const res = await client.query(
    `SELECT d.*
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
    [userId, claim.account_id, claim.device_id],
  );
  return res.rowCount && res.rows[0] ? rowToIdentityDevice(res.rows[0]) : null;
}

export async function getAppAccountBoundIdentityDeviceForUserClaim(
  userId: number,
  input: unknown,
): Promise<IdentityDeviceRecord | null> {
  const { pool } = await import("../models/db.js");
  return getAppAccountBoundIdentityDeviceForUserClaimWithClient(pool, userId, input);
}
