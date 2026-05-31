import {
  consumeDeviceLifecycleTokenBootstrapChallengeForPayload,
  loadDeviceLifecycleTokenBootstrapChallengeForUser,
  type DeviceLifecycleTokenBootstrapChallengeQueryClient,
} from "./deviceLifecycleTokenBootstrapChallengeService.js";
import {
  evaluateDeviceLifecycleTokenBootstrap,
  type DeviceLifecycleTokenBootstrapDecisionStatus,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "./deviceLifecycleTokenBootstrapPolicy.js";
import {
  issueDeviceLifecycleAppAuthToken,
  rotateDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenIssueStatus,
} from "./deviceLifecycleAppTokenService.js";
import {
  deviceLifecycleTokenDeliveryContextFromBootstrapPayload,
  encryptDeviceLifecycleTokenDeliveryEnvelope,
  type DeviceLifecycleTokenDeliveryEncryptOptions,
  type DeviceLifecycleTokenDeliveryEnvelope,
} from "./deviceLifecycleTokenDeliveryEnvelope.js";
import type { IdentityDeviceRecord } from "./identityDeviceService.js";

export type DeviceLifecycleTokenBootstrapTransactionStatus =
  | "token_issued"
  | "token_rotated"
  | "encrypted_token_issued"
  | Exclude<DeviceLifecycleTokenBootstrapDecisionStatus, "allowed">
  | "challenge_not_found"
  | "challenge_mismatch"
  | "challenge_expired"
  | "challenge_already_used"
  | Exclude<DeviceLifecycleAppTokenIssueStatus, "issued">
  | "delivery_encryption_failed";

export type DeviceLifecycleTokenBootstrapTransactionResult =
  | {
      status: "token_issued" | "token_rotated";
      userId: number;
      accountId: string;
      deviceId: string;
      token: string;
      issuedAtMs: number;
      expiresAtMs: number;
      tokenPlaintextAllowed: true;
      delivery: { kind: "same-device-tls"; target_device_id: string };
    }
  | {
      status: "encrypted_token_issued";
      userId: number;
      accountId: string;
      deviceId: string;
      encryptedToken: DeviceLifecycleTokenDeliveryEnvelope;
      issuedAtMs: number;
      expiresAtMs: number;
      tokenPlaintextAllowed: false;
      delivery: DeviceLifecycleTokenDeliveryEnvelope;
    }
  | {
      status: Exclude<
        DeviceLifecycleTokenBootstrapTransactionStatus,
        "token_issued" | "token_rotated" | "encrypted_token_issued"
      >;
    };

export interface DeviceLifecycleTokenBootstrapTransactionOptions {
  nowMs?: number;
  tokenTtlMs?: number;
  tokenFactory?: () => string;
  deliveryEncryptOptions?: DeviceLifecycleTokenDeliveryEncryptOptions;
}

export interface DeviceLifecycleTokenBootstrapTransactionQueryClient
  extends DeviceLifecycleTokenBootstrapChallengeQueryClient {
  release?: () => void;
}

export interface DeviceLifecycleTokenBootstrapTransactionPool {
  connect():
    | Promise<DeviceLifecycleTokenBootstrapTransactionQueryClient>
    | DeviceLifecycleTokenBootstrapTransactionQueryClient;
}

class DeviceLifecycleTokenBootstrapRollbackResult extends Error {
  constructor(readonly result: DeviceLifecycleTokenBootstrapTransactionResult) {
    super("device_lifecycle_token_bootstrap_rollback_result");
    this.name = "DeviceLifecycleTokenBootstrapRollbackResult";
  }
}

function assertUserId(userId: number): void {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("bad_user_id");
  }
}

function timestampToString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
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

async function selectIdentityDeviceForUpdate(
  client: DeviceLifecycleTokenBootstrapTransactionQueryClient,
  userId: number,
  accountId: string,
  deviceId: string,
): Promise<IdentityDeviceRecord | null> {
  const res = await client.query(
    `SELECT *
       FROM identity_devices
      WHERE user_id = $1
        AND account_id = $2
        AND device_id = $3
      LIMIT 1
      FOR UPDATE`,
    [userId, accountId, deviceId],
  );
  return res.rows[0] ? rowToIdentityDevice(res.rows[0]) : null;
}

async function lockTokenBootstrapTarget(
  client: DeviceLifecycleTokenBootstrapTransactionQueryClient,
  userId: number,
  accountId: string,
  targetDeviceId: string,
): Promise<void> {
  await client.query(
    "SELECT pg_advisory_xact_lock(hashtext($1)::bigint)",
    [`device-lifecycle-token-bootstrap:${userId}:${accountId}:${targetDeviceId}`],
  );
}

function tokenResultStatus(
  action: DeviceLifecycleTokenBootstrapSignatureEnvelope["payload"]["action"],
): "token_issued" | "token_rotated" {
  return action === "self-token-rotate" ? "token_rotated" : "token_issued";
}

async function executeDeviceLifecycleTokenBootstrapTransactionWithClient(
  userId: number,
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  client: DeviceLifecycleTokenBootstrapTransactionQueryClient,
  options: DeviceLifecycleTokenBootstrapTransactionOptions,
): Promise<DeviceLifecycleTokenBootstrapTransactionResult> {
  await lockTokenBootstrapTarget(client, userId, envelope.payload.account_id, envelope.payload.target_device_id);

  const signerDevice = await selectIdentityDeviceForUpdate(
    client,
    userId,
    envelope.payload.account_id,
    envelope.payload.requester_device_id,
  );
  const targetDevice = envelope.payload.requester_device_id === envelope.payload.target_device_id
    ? signerDevice
    : await selectIdentityDeviceForUpdate(
      client,
      userId,
      envelope.payload.account_id,
      envelope.payload.target_device_id,
    );
  const loadedChallenge = await loadDeviceLifecycleTokenBootstrapChallengeForUser(client, {
    userId,
    challengeId: envelope.payload.challenge.id,
  });

  const decision = evaluateDeviceLifecycleTokenBootstrap(envelope, {
    nowMs: options.nowMs ?? Date.now(),
    signerDevice,
    targetDevice,
    challenge: loadedChallenge.status === "found" ? loadedChallenge.challenge : null,
  });
  if (decision.status !== "allowed") {
    return { status: decision.status };
  }

  const consumed = await consumeDeviceLifecycleTokenBootstrapChallengeForPayload(
    client,
    { userId, payload: envelope.payload },
    { nowMs: options.nowMs },
  );
  if (consumed.status !== "consumed") {
    return { status: consumed.status };
  }

  const tokenOptions = {
    nowMs: options.nowMs,
    ttlMs: options.tokenTtlMs,
    tokenFactory: options.tokenFactory,
  };
  const issued = envelope.payload.action === "self-token-rotate"
    ? await rotateDeviceLifecycleAppAuthToken(
      client,
      {
        userId,
        account_id: decision.accountId,
        device_id: decision.targetDeviceId,
      },
      tokenOptions,
    )
    : await issueDeviceLifecycleAppAuthToken(
      client,
      {
        userId,
        account_id: decision.accountId,
        device_id: decision.targetDeviceId,
      },
      tokenOptions,
    );

  if (issued.status !== "issued") {
    throw new DeviceLifecycleTokenBootstrapRollbackResult({ status: issued.status });
  }

  if (decision.delivery.kind === "same-device-tls") {
    return {
      status: tokenResultStatus(envelope.payload.action),
      userId: issued.userId,
      accountId: issued.accountId,
      deviceId: issued.deviceId,
      token: issued.token,
      issuedAtMs: issued.issuedAtMs,
      expiresAtMs: issued.expiresAtMs,
      tokenPlaintextAllowed: true,
      delivery: decision.delivery,
    };
  }

  try {
    const encryptedToken = await encryptDeviceLifecycleTokenDeliveryEnvelope(
      {
        token: issued.token,
        account_id: issued.accountId,
        device_id: issued.deviceId,
        issuedAtMs: issued.issuedAtMs,
        expiresAtMs: issued.expiresAtMs,
      },
      deviceLifecycleTokenDeliveryContextFromBootstrapPayload(envelope.payload),
      options.deliveryEncryptOptions,
    );
    return {
      status: "encrypted_token_issued",
      userId: issued.userId,
      accountId: issued.accountId,
      deviceId: issued.deviceId,
      encryptedToken,
      issuedAtMs: issued.issuedAtMs,
      expiresAtMs: issued.expiresAtMs,
      tokenPlaintextAllowed: false,
      delivery: encryptedToken,
    };
  } catch {
    throw new DeviceLifecycleTokenBootstrapRollbackResult({ status: "delivery_encryption_failed" });
  }
}

export async function executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
  userId: number,
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  pool: DeviceLifecycleTokenBootstrapTransactionPool,
  options: DeviceLifecycleTokenBootstrapTransactionOptions = {},
): Promise<DeviceLifecycleTokenBootstrapTransactionResult> {
  assertUserId(userId);
  const client = await pool.connect();

  try {
    await client.query("BEGIN", []);
    const result = await executeDeviceLifecycleTokenBootstrapTransactionWithClient(
      userId,
      envelope,
      client,
      options,
    );
    await client.query("COMMIT", []);
    return result;
  } catch (err) {
    try {
      await client.query("ROLLBACK", []);
    } catch {
      // Preserve the original failure or typed rollback result.
    }
    if (err instanceof DeviceLifecycleTokenBootstrapRollbackResult) {
      return err.result;
    }
    throw err;
  } finally {
    client.release?.();
  }
}

export async function executeDeviceLifecycleTokenBootstrapTransactionForUser(
  userId: number,
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  options: DeviceLifecycleTokenBootstrapTransactionOptions = {},
): Promise<DeviceLifecycleTokenBootstrapTransactionResult> {
  const { pool } = await import("../models/db.js");
  return executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool(
    userId,
    envelope,
    pool as DeviceLifecycleTokenBootstrapTransactionPool,
    options,
  );
}
