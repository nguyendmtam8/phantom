import {
  DEVICE_LINK_APPROVAL_KIND,
  DEVICE_REVOKE_KIND,
  type DeviceLifecycleSignatureEnvelope,
  type DeviceRevokeReason,
} from "./deviceLifecycleEventValidation.js";
import type { IdentityDeviceRecord } from "./identityDeviceService.js";

export type DeviceLifecycleStateDecisionStatus =
  | "activate_device"
  | "revoke_device"
  | "replay"
  | "target_not_found"
  | "target_revoked"
  | "target_key_mismatch"
  | "account_identity_key_mismatch"
  | "target_payload_mismatch";

export type DeviceLifecycleKeyRotationReason = "device_linked" | "device_revoked";

export type DeviceLifecycleKeyRotationPlan =
  | { required: false }
  | {
    required: true;
    reason: DeviceLifecycleKeyRotationReason;
    account_id: string;
    device_id: string;
  };

export interface DeviceLifecycleActivationPlan {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
  signing_public_key: string;
  approved_by_device_id: string;
}

export interface DeviceLifecycleRevocationPlan {
  account_id: string;
  device_id: string;
  reason: DeviceRevokeReason;
  revoked_at: string;
}

export interface DeviceLifecycleStateTransitionContext {
  signerDevice?: IdentityDeviceRecord | null;
}

export type DeviceLifecycleStateDecision =
  | {
    status: "activate_device";
    target_device_id: string;
    activation: DeviceLifecycleActivationPlan;
    keyRotation: DeviceLifecycleKeyRotationPlan & { required: true; reason: "device_linked" };
  }
  | {
    status: "revoke_device";
    target_device_id: string;
    revocation: DeviceLifecycleRevocationPlan;
    keyRotation: DeviceLifecycleKeyRotationPlan & { required: true; reason: "device_revoked" };
  }
  | {
    status: Exclude<DeviceLifecycleStateDecisionStatus, "activate_device" | "revoke_device">;
    target_device_id: string;
    keyRotation: { required: false };
  };

function noRotation(): { required: false } {
  return { required: false };
}

function targetMatchesPayload(
  targetDevice: IdentityDeviceRecord,
  accountId: string,
  deviceId: string,
): boolean {
  return targetDevice.account_id === accountId && targetDevice.device_id === deviceId;
}

function activeTargetKeyMaterialMatches(
  targetDevice: IdentityDeviceRecord,
  expected: DeviceLifecycleActivationPlan,
): boolean {
  return (
    targetDevice.identity_public_key === expected.identity_public_key
    && targetDevice.device_public_key === expected.device_public_key
    && targetDevice.signing_public_key === expected.signing_public_key
  );
}

function signerAccountLedgerMatchesActivation(
  signerDevice: IdentityDeviceRecord,
  activation: DeviceLifecycleActivationPlan,
): boolean {
  return (
    signerDevice.account_id === activation.account_id
    && signerDevice.device_id === activation.approved_by_device_id
  );
}

function evaluateLinkApprovalState(
  envelope: DeviceLifecycleSignatureEnvelope,
  targetDevice: IdentityDeviceRecord | null,
  context: DeviceLifecycleStateTransitionContext = {},
): DeviceLifecycleStateDecision {
  const payload = envelope.payload;
  if (payload.kind !== DEVICE_LINK_APPROVAL_KIND) {
    throw new Error("unsupported_lifecycle_payload");
  }

  const activation: DeviceLifecycleActivationPlan = {
    account_id: payload.account_id,
    device_id: payload.new_device.device_id,
    identity_public_key: payload.new_device.identity_public_key,
    device_public_key: payload.new_device.device_public_key,
    signing_public_key: payload.new_device.signing_public_key,
    approved_by_device_id: payload.approving_device_id,
  };

  if (
    context.signerDevice
    && !signerAccountLedgerMatchesActivation(context.signerDevice, activation)
  ) {
    return {
      status: "target_payload_mismatch",
      target_device_id: activation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (
    context.signerDevice
    && context.signerDevice.identity_public_key !== activation.identity_public_key
  ) {
    return {
      status: "account_identity_key_mismatch",
      target_device_id: activation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (!targetDevice) {
    return {
      status: "activate_device",
      target_device_id: activation.device_id,
      activation,
      keyRotation: {
        required: true,
        reason: "device_linked",
        account_id: activation.account_id,
        device_id: activation.device_id,
      },
    };
  }

  if (!targetMatchesPayload(targetDevice, activation.account_id, activation.device_id)) {
    return {
      status: "target_payload_mismatch",
      target_device_id: activation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (targetDevice.revoked_at) {
    return {
      status: "target_revoked",
      target_device_id: activation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (!activeTargetKeyMaterialMatches(targetDevice, activation)) {
    return {
      status: "target_key_mismatch",
      target_device_id: activation.device_id,
      keyRotation: noRotation(),
    };
  }

  return {
    status: "replay",
    target_device_id: activation.device_id,
    keyRotation: noRotation(),
  };
}

function evaluateRevokeState(
  envelope: DeviceLifecycleSignatureEnvelope,
  targetDevice: IdentityDeviceRecord | null,
): DeviceLifecycleStateDecision {
  const payload = envelope.payload;
  if (payload.kind !== DEVICE_REVOKE_KIND) {
    throw new Error("unsupported_lifecycle_payload");
  }

  const revocation: DeviceLifecycleRevocationPlan = {
    account_id: payload.account_id,
    device_id: payload.device_id,
    reason: payload.reason,
    revoked_at: payload.revoked_at,
  };

  if (!targetDevice) {
    return {
      status: "target_not_found",
      target_device_id: revocation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (!targetMatchesPayload(targetDevice, revocation.account_id, revocation.device_id)) {
    return {
      status: "target_payload_mismatch",
      target_device_id: revocation.device_id,
      keyRotation: noRotation(),
    };
  }

  if (targetDevice.revoked_at) {
    return {
      status: "replay",
      target_device_id: revocation.device_id,
      keyRotation: noRotation(),
    };
  }

  return {
    status: "revoke_device",
    target_device_id: revocation.device_id,
    revocation,
    keyRotation: {
      required: true,
      reason: "device_revoked",
      account_id: revocation.account_id,
      device_id: revocation.device_id,
    },
  };
}

export function evaluateDeviceLifecycleStateTransition(
  envelope: DeviceLifecycleSignatureEnvelope,
  targetDevice: IdentityDeviceRecord | null,
  context: DeviceLifecycleStateTransitionContext = {},
): DeviceLifecycleStateDecision {
  if (envelope.payload.kind === DEVICE_LINK_APPROVAL_KIND) {
    return evaluateLinkApprovalState(envelope, targetDevice, context);
  }

  if (envelope.payload.kind === DEVICE_REVOKE_KIND) {
    return evaluateRevokeState(envelope, targetDevice);
  }

  throw new Error("unsupported_lifecycle_payload");
}
