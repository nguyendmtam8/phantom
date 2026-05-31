import {
  processTrustedDeviceLifecycleEventIntake,
  type DeviceLifecycleEventIntakeResult,
  type DeviceLifecycleEventIntakeStatus,
  type DeviceLifecycleEventIntakeStoredResult,
} from "./deviceLifecycleEventIntake.js";
import {
  storeDeviceLifecycleEnvelopeWithClient,
  type DeviceLifecycleEventQueryClient,
} from "./deviceLifecycleEventService.js";
import {
  DEVICE_LINK_APPROVAL_KIND,
  DEVICE_REVOKE_KIND,
  type DeviceLifecycleSignatureEnvelope,
} from "./deviceLifecycleEventValidation.js";
import {
  evaluateDeviceLifecycleSignerOwnership,
} from "./deviceLifecycleOwnership.js";
import {
  evaluateDeviceLifecycleStateTransition,
  type DeviceLifecycleStateDecision,
  type DeviceLifecycleStateDecisionStatus,
} from "./deviceLifecycleStateMachine.js";
import type { IdentityDeviceRecord } from "./identityDeviceService.js";

export type DeviceLifecycleMutationAppliedStatus = "device_activated" | "device_revoked";

export type DeviceLifecycleMutationStatus =
  | DeviceLifecycleMutationAppliedStatus
  | Exclude<DeviceLifecycleEventIntakeStatus, "stored">
  | Exclude<DeviceLifecycleStateDecisionStatus, "activate_device" | "revoke_device">;

export interface DeviceLifecycleMutationAppliedResult {
  status: DeviceLifecycleMutationAppliedStatus;
  intake: DeviceLifecycleEventIntakeStoredResult;
  decision: Extract<DeviceLifecycleStateDecision, { status: "activate_device" | "revoke_device" }>;
  device: IdentityDeviceRecord;
}

export interface DeviceLifecycleMutationNoopResult {
  status: Exclude<DeviceLifecycleStateDecisionStatus, "activate_device" | "revoke_device">;
  intake: DeviceLifecycleEventIntakeStoredResult;
  decision: Extract<DeviceLifecycleStateDecision, {
    status: Exclude<DeviceLifecycleStateDecisionStatus, "activate_device" | "revoke_device">;
  }>;
}

export interface DeviceLifecycleMutationRejectedResult {
  status: Exclude<DeviceLifecycleEventIntakeStatus, "stored">;
  intake: Exclude<DeviceLifecycleEventIntakeResult, DeviceLifecycleEventIntakeStoredResult>;
}

export type DeviceLifecycleMutationResult =
  | DeviceLifecycleMutationAppliedResult
  | DeviceLifecycleMutationNoopResult
  | DeviceLifecycleMutationRejectedResult;

export interface DeviceLifecycleMutationDependencies {
  intakeTrustedEvent: (
    rawEnvelope: string,
  ) => Promise<DeviceLifecycleEventIntakeResult> | DeviceLifecycleEventIntakeResult;
  loadTargetDevice: (
    envelope: DeviceLifecycleSignatureEnvelope,
    signerDevice: IdentityDeviceRecord,
  ) => Promise<IdentityDeviceRecord | null> | IdentityDeviceRecord | null;
  activateDevice: (
    decision: Extract<DeviceLifecycleStateDecision, { status: "activate_device" }>,
    signerDevice: IdentityDeviceRecord,
  ) => Promise<IdentityDeviceRecord> | IdentityDeviceRecord;
  revokeDevice: (
    decision: Extract<DeviceLifecycleStateDecision, { status: "revoke_device" }>,
    targetDevice: IdentityDeviceRecord,
    signerDevice: IdentityDeviceRecord,
  ) => Promise<IdentityDeviceRecord> | IdentityDeviceRecord;
}

export class DeviceLifecycleMutationConflictError extends Error {
  constructor(message = "device_lifecycle_mutation_conflict") {
    super(message);
    this.name = "DeviceLifecycleMutationConflictError";
  }
}

export interface DeviceLifecycleMutationQueryClient extends DeviceLifecycleEventQueryClient {
  release?: () => void;
}

export interface DeviceLifecycleMutationPool {
  connect(): Promise<DeviceLifecycleMutationQueryClient> | DeviceLifecycleMutationQueryClient;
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

function targetClaimFromEnvelope(envelope: DeviceLifecycleSignatureEnvelope): {
  account_id: string;
  device_id: string;
} {
  if (envelope.payload.kind === DEVICE_LINK_APPROVAL_KIND) {
    return {
      account_id: envelope.payload.account_id,
      device_id: envelope.payload.new_device.device_id,
    };
  }

  if (envelope.payload.kind === DEVICE_REVOKE_KIND) {
    return {
      account_id: envelope.payload.account_id,
      device_id: envelope.payload.device_id,
    };
  }

  throw new Error("unsupported_lifecycle_payload");
}

function appliedStatusForDecision(
  decision: Extract<DeviceLifecycleStateDecision, { status: "activate_device" | "revoke_device" }>,
): DeviceLifecycleMutationAppliedStatus {
  return decision.status === "activate_device" ? "device_activated" : "device_revoked";
}

export async function applyTrustedDeviceLifecycleMutation(
  rawEnvelope: string,
  deps: DeviceLifecycleMutationDependencies,
): Promise<DeviceLifecycleMutationResult> {
  const intake = await deps.intakeTrustedEvent(rawEnvelope);
  if (intake.status !== "stored") {
    return { status: intake.status, intake };
  }

  const signerDevice = intake.ownership.signerDevice;
  if (!signerDevice) {
    throw new Error("trusted_signer_device_missing");
  }
  const targetDevice = await deps.loadTargetDevice(intake.envelope, signerDevice);
  const decision = evaluateDeviceLifecycleStateTransition(intake.envelope, targetDevice, {
    signerDevice,
  });

  if (decision.status === "activate_device") {
    const device = await deps.activateDevice(decision, signerDevice);
    return {
      status: appliedStatusForDecision(decision),
      intake,
      decision,
      device,
    };
  }

  if (decision.status === "revoke_device") {
    if (!targetDevice) {
      throw new Error("revoke_target_missing_after_state_evaluation");
    }
    const device = await deps.revokeDevice(decision, targetDevice, signerDevice);
    return {
      status: appliedStatusForDecision(decision),
      intake,
      decision,
      device,
    };
  }

  return {
    status: decision.status,
    intake,
    decision,
  };
}

async function selectIdentityDeviceForUpdate(
  client: DeviceLifecycleMutationQueryClient,
  userId: number,
  accountId: string,
  deviceId: string,
  options: { requireAppAccountOwnership?: boolean } = {},
): Promise<IdentityDeviceRecord | null> {
  const res = options.requireAppAccountOwnership
    ? await client.query(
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
        LIMIT 1
        FOR UPDATE OF d, aa`,
      [userId, accountId, deviceId],
    )
    : await client.query(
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

async function lockLifecycleTarget(
  client: DeviceLifecycleMutationQueryClient,
  userId: number,
  accountId: string,
  deviceId: string,
): Promise<void> {
  await client.query(
    "SELECT pg_advisory_xact_lock(hashtext($1)::bigint)",
    [`device-lifecycle:${userId}:${accountId}:${deviceId}`],
  );
}

async function activateDeviceWithClient(
  client: DeviceLifecycleMutationQueryClient,
  userId: number,
  decision: Extract<DeviceLifecycleStateDecision, { status: "activate_device" }>,
): Promise<IdentityDeviceRecord> {
  const plan = decision.activation;
  const res = await client.query(
    `INSERT INTO identity_devices
       (user_id, account_id, device_id, identity_public_key, device_public_key, signing_public_key)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT DO NOTHING
     RETURNING *`,
    [
      userId,
      plan.account_id,
      plan.device_id,
      plan.identity_public_key,
      plan.device_public_key,
      plan.signing_public_key,
    ],
  );

  if (!res.rows[0]) {
    throw new DeviceLifecycleMutationConflictError();
  }
  return rowToIdentityDevice(res.rows[0]);
}

async function revokeDeviceWithClient(
  client: DeviceLifecycleMutationQueryClient,
  decision: Extract<DeviceLifecycleStateDecision, { status: "revoke_device" }>,
  targetDevice: IdentityDeviceRecord,
): Promise<IdentityDeviceRecord> {
  const res = await client.query(
    `UPDATE identity_devices
        SET revoked_at = $2::timestamptz
      WHERE id = $1
        AND revoked_at IS NULL
      RETURNING *`,
    [targetDevice.id, decision.revocation.revoked_at],
  );

  if (!res.rows[0]) {
    throw new DeviceLifecycleMutationConflictError();
  }
  return rowToIdentityDevice(res.rows[0]);
}

async function applyTrustedDeviceLifecycleMutationForUserOnce(
  userId: number,
  rawEnvelope: string,
  pool: DeviceLifecycleMutationPool,
): Promise<DeviceLifecycleMutationResult> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN", []);
    const result = await applyTrustedDeviceLifecycleMutation(rawEnvelope, {
      intakeTrustedEvent: (envelope) => processTrustedDeviceLifecycleEventIntake(envelope, {
        evaluateOwnership: async (parsedEnvelope) => {
          const signerDevice = await selectIdentityDeviceForUpdate(
            client,
            userId,
            parsedEnvelope.signer.account_id,
            parsedEnvelope.signer.device_id,
            { requireAppAccountOwnership: true },
          );
          return evaluateDeviceLifecycleSignerOwnership(parsedEnvelope, signerDevice);
        },
        storeTrustedEnvelope: (parsedEnvelope) => storeDeviceLifecycleEnvelopeWithClient(client, parsedEnvelope),
      }),
      loadTargetDevice: async (envelope) => {
        const target = targetClaimFromEnvelope(envelope);
        await lockLifecycleTarget(client, userId, target.account_id, target.device_id);
        return selectIdentityDeviceForUpdate(client, userId, target.account_id, target.device_id);
      },
      activateDevice: (decision) => activateDeviceWithClient(client, userId, decision),
      revokeDevice: (decision, targetDevice) => revokeDeviceWithClient(client, decision, targetDevice),
    });
    await client.query("COMMIT", []);
    return result;
  } catch (err) {
    try {
      await client.query("ROLLBACK", []);
    } catch {
      // The original error is more useful to callers than a rollback failure.
    }
    throw err;
  } finally {
    client.release?.();
  }
}

export async function applyTrustedDeviceLifecycleMutationForUser(
  userId: number,
  rawEnvelope: string,
): Promise<DeviceLifecycleMutationResult> {
  const { pool } = await import("../models/db.js");
  return applyTrustedDeviceLifecycleMutationForUserWithPool(
    userId,
    rawEnvelope,
    pool as DeviceLifecycleMutationPool,
  );
}

export async function applyTrustedDeviceLifecycleMutationForUserWithPool(
  userId: number,
  rawEnvelope: string,
  pool: DeviceLifecycleMutationPool,
): Promise<DeviceLifecycleMutationResult> {
  assertUserId(userId);
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await applyTrustedDeviceLifecycleMutationForUserOnce(userId, rawEnvelope, pool);
    } catch (err) {
      if (err instanceof DeviceLifecycleMutationConflictError && attempt < maxAttempts) {
        continue;
      }
      throw err;
    }
  }
  throw new DeviceLifecycleMutationConflictError();
}
