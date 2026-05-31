import type { IdentityDevicePublicRecord } from "./api";
import type { KeyValueStorage } from "./keyChangeWarning";
import {
  computeIdentitySafetyNumber,
  type IdentityDeviceParty,
  type IdentitySafetyNumberResult,
} from "./identity";
import {
  identityPartyFromVerificationQrPayload,
  parseIdentityVerificationQrPayload,
} from "./identityQr";
import {
  assessIdentityDeviceTrust,
  loadIdentityDeviceTrustRecord,
  rememberIdentityDeviceTrust,
  type IdentityDeviceTrustChange,
  type IdentityDeviceTrustRecord,
} from "./identityTrust";
import {
  resolveDeviceLifecycleContactWarningsForReverifiedAccount,
  resolveDeviceLifecycleContactWarningsForVerifiedPeer,
} from "./deviceLifecycleContactWarningInbox";

export function identityPartyFromPublicRecord(
  record: IdentityDevicePublicRecord,
): IdentityDeviceParty {
  return {
    accountId: record.account_id,
    deviceId: record.device_id,
    identityPublicKey: record.identity_public_key,
    devicePublicKey: record.device_public_key,
  };
}

export type IdentityVerificationAssessment =
  | { status: "empty" }
  | { status: "invalid_qr" }
  | { status: "self_qr"; peer: IdentityDeviceParty }
  | {
      status: "untrusted";
      peer: IdentityDeviceParty;
      safetyNumber: IdentitySafetyNumberResult;
    }
  | {
      status: "unchanged";
      peer: IdentityDeviceParty;
      safetyNumber: IdentitySafetyNumberResult;
      record: IdentityDeviceTrustRecord;
    }
  | {
      status: "changed";
      peer: IdentityDeviceParty;
      safetyNumber: IdentitySafetyNumberResult;
      record: IdentityDeviceTrustRecord;
      changes: IdentityDeviceTrustChange[];
    };

export async function assessIdentityVerificationQr(
  storage: KeyValueStorage,
  ownerDevice: IdentityDevicePublicRecord,
  rawQrPayload: string,
): Promise<IdentityVerificationAssessment> {
  const trimmed = rawQrPayload.trim();
  if (!trimmed) return { status: "empty" };

  const payload = await parseIdentityVerificationQrPayload(trimmed);
  if (!payload) return { status: "invalid_qr" };

  const owner = identityPartyFromPublicRecord(ownerDevice);
  const peer = identityPartyFromVerificationQrPayload(payload);
  if (owner.accountId === peer.accountId && owner.deviceId === peer.deviceId) {
    return { status: "self_qr", peer };
  }

  const safetyNumber = await computeIdentitySafetyNumber(owner, peer);
  const record = loadIdentityDeviceTrustRecord(
    storage,
    owner.accountId,
    peer.accountId,
    peer.deviceId,
  );
  const trust = await assessIdentityDeviceTrust(record, peer);

  if (trust.status === "changed") {
    return {
      status: "changed",
      peer,
      safetyNumber,
      record: trust.record,
      changes: trust.changes,
    };
  }
  if (trust.status === "unchanged") {
    return {
      status: "unchanged",
      peer,
      safetyNumber,
      record: trust.record,
    };
  }
  if (trust.status === "untrusted") {
    return { status: "untrusted", peer, safetyNumber };
  }

  return { status: "invalid_qr" };
}

export async function rememberVerifiedIdentityQrPeer(
  storage: KeyValueStorage,
  ownerDevice: IdentityDevicePublicRecord,
  rawQrPayload: string,
  now?: number,
): Promise<IdentityVerificationAssessment> {
  const current = await assessIdentityVerificationQr(storage, ownerDevice, rawQrPayload);
  if (current.status !== "untrusted" && current.status !== "unchanged") return current;

  const owner = identityPartyFromPublicRecord(ownerDevice);
  const remembered = await rememberIdentityDeviceTrust(storage, {
    ownerAccountId: owner.accountId,
    party: current.peer,
    verified: true,
    now,
  });
  if (remembered.status !== "stored") return current;
  resolveDeviceLifecycleContactWarningsForVerifiedPeer(
    storage,
    owner.accountId,
    {
      account_id: current.peer.accountId,
      device_id: current.peer.deviceId,
    },
    now,
  );
  resolveDeviceLifecycleContactWarningsForReverifiedAccount(
    storage,
    owner.accountId,
    current.peer.accountId,
    now,
  );

  return assessIdentityVerificationQr(storage, ownerDevice, rawQrPayload);
}
