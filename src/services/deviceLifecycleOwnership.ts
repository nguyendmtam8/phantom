import {
  DEVICE_LINK_APPROVAL_KIND,
  DEVICE_REVOKE_KIND,
  type DeviceLifecycleSignatureEnvelope,
} from "./deviceLifecycleEventValidation.js";
import {
  getAppAccountBoundIdentityDeviceForUserClaim,
  type IdentityDeviceRecord,
} from "./identityDeviceService.js";

export type DeviceLifecycleSignerOwnershipStatus =
  | "trusted"
  | "signer_not_found"
  | "signing_key_missing"
  | "signing_key_mismatch"
  | "signer_payload_mismatch";

export interface DeviceLifecycleSignerOwnershipResult {
  status: DeviceLifecycleSignerOwnershipStatus;
  signerDevice?: IdentityDeviceRecord;
}

function signerMatchesPayload(envelope: DeviceLifecycleSignatureEnvelope): boolean {
  if (envelope.payload.kind === DEVICE_LINK_APPROVAL_KIND) {
    return (
      envelope.signer.account_id === envelope.payload.account_id
      && envelope.signer.device_id === envelope.payload.approving_device_id
    );
  }

  if (envelope.payload.kind === DEVICE_REVOKE_KIND) {
    return envelope.signer.account_id === envelope.payload.account_id;
  }

  return false;
}

export function evaluateDeviceLifecycleSignerOwnership(
  envelope: DeviceLifecycleSignatureEnvelope,
  signerDevice: IdentityDeviceRecord | null,
): DeviceLifecycleSignerOwnershipResult {
  if (!signerMatchesPayload(envelope)) {
    return { status: "signer_payload_mismatch" };
  }

  if (!signerDevice || signerDevice.revoked_at) {
    return { status: "signer_not_found" };
  }

  if (
    signerDevice.account_id !== envelope.signer.account_id
    || signerDevice.device_id !== envelope.signer.device_id
  ) {
    return { status: "signer_not_found" };
  }

  if (!signerDevice.signing_public_key) {
    return { status: "signing_key_missing", signerDevice };
  }

  if (signerDevice.signing_public_key !== envelope.signer.signing_public_key) {
    return { status: "signing_key_mismatch", signerDevice };
  }

  return { status: "trusted", signerDevice };
}

export async function evaluateDeviceLifecycleSignerOwnershipForUser(
  userId: number,
  envelope: DeviceLifecycleSignatureEnvelope,
): Promise<DeviceLifecycleSignerOwnershipResult> {
  if (!signerMatchesPayload(envelope)) {
    return { status: "signer_payload_mismatch" };
  }

  const signerDevice = await getAppAccountBoundIdentityDeviceForUserClaim(userId, {
    account_id: envelope.signer.account_id,
    device_id: envelope.signer.device_id,
  });
  return evaluateDeviceLifecycleSignerOwnership(envelope, signerDevice);
}
