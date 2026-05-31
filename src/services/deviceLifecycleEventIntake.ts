import {
  parseDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "./deviceLifecycleEventValidation.js";
import {
  storeDeviceLifecycleEnvelope,
  type DeviceLifecycleEventRecord,
} from "./deviceLifecycleEventService.js";
import {
  evaluateDeviceLifecycleSignerOwnershipForUser,
  type DeviceLifecycleSignerOwnershipResult,
  type DeviceLifecycleSignerOwnershipStatus,
} from "./deviceLifecycleOwnership.js";

export type DeviceLifecycleEventIntakeStatus =
  | "stored"
  | DeviceLifecycleEventIntakeRejectedStatus;

export type DeviceLifecycleEventIntakeRejectedStatus =
  | "invalid_envelope"
  | Exclude<DeviceLifecycleSignerOwnershipStatus, "trusted">;

export interface DeviceLifecycleEventIntakeStoredResult {
  status: "stored";
  envelope: DeviceLifecycleSignatureEnvelope;
  ownership: DeviceLifecycleSignerOwnershipResult & { status: "trusted" };
  event: DeviceLifecycleEventRecord;
}

export interface DeviceLifecycleEventIntakeRejectedResult {
  status: DeviceLifecycleEventIntakeRejectedStatus;
  envelope?: DeviceLifecycleSignatureEnvelope;
  ownership?: DeviceLifecycleSignerOwnershipResult & { status: DeviceLifecycleEventIntakeRejectedStatus };
}

export type DeviceLifecycleEventIntakeResult =
  | DeviceLifecycleEventIntakeStoredResult
  | DeviceLifecycleEventIntakeRejectedResult;

export interface DeviceLifecycleEventIntakeDependencies {
  evaluateOwnership: (
    envelope: DeviceLifecycleSignatureEnvelope,
  ) => Promise<DeviceLifecycleSignerOwnershipResult> | DeviceLifecycleSignerOwnershipResult;
  storeTrustedEnvelope: (
    envelope: DeviceLifecycleSignatureEnvelope,
  ) => Promise<DeviceLifecycleEventRecord> | DeviceLifecycleEventRecord;
}

export async function processTrustedDeviceLifecycleEventIntake(
  rawEnvelope: string,
  deps: DeviceLifecycleEventIntakeDependencies,
): Promise<DeviceLifecycleEventIntakeResult> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(rawEnvelope);
  if (!envelope) {
    return { status: "invalid_envelope" };
  }

  const ownership = await deps.evaluateOwnership(envelope);
  if (ownership.status !== "trusted") {
    const rejectedOwnership = ownership as DeviceLifecycleSignerOwnershipResult & {
      status: DeviceLifecycleEventIntakeRejectedStatus;
    };
    return { status: rejectedOwnership.status, envelope, ownership: rejectedOwnership };
  }

  const event = await deps.storeTrustedEnvelope(envelope);
  return {
    status: "stored",
    envelope,
    ownership: ownership as DeviceLifecycleSignerOwnershipResult & { status: "trusted" },
    event,
  };
}

export async function intakeTrustedDeviceLifecycleEventForUser(
  userId: number,
  rawEnvelope: string,
): Promise<DeviceLifecycleEventIntakeResult> {
  return processTrustedDeviceLifecycleEventIntake(rawEnvelope, {
    evaluateOwnership: (envelope) => evaluateDeviceLifecycleSignerOwnershipForUser(userId, envelope),
    storeTrustedEnvelope: storeDeviceLifecycleEnvelope,
  });
}
