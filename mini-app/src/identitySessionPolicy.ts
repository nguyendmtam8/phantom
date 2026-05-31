import type { IdentityDevicePublicRecord } from "./api";
import type { KeyValueStorage } from "./keyChangeWarning";
import { identityPartyFromPublicRecord } from "./identityVerificationModel";
import {
  assessIdentityDeviceTrust,
  loadIdentityDeviceTrustRecord,
} from "./identityTrust";
import {
  evaluateIdentitySendPolicy,
  identitySendPeerStateFromTrustAssessment,
  type IdentitySendPeer,
  type IdentitySendPolicyDecision,
  type IdentitySendPolicyMode,
} from "./identitySendPolicy";

const IDENTITY_SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const RAW_P256_PUBLIC_KEY_RE = /^[A-Za-z0-9_-]{87}$/;

export interface IdentitySessionPeer {
  userId: number;
  displayName?: string;
  identityDevice?: IdentityDevicePublicRecord | null;
}

export interface EvaluateIdentitySessionSendPolicyParams {
  mode?: IdentitySendPolicyMode;
  ownerAccountId?: string | null;
  peers: IdentitySessionPeer[];
}

export function normalizeIdentityDevicePublicRecord(value: unknown): IdentityDevicePublicRecord | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.account_id !== "string" || !IDENTITY_SAFE_ID_RE.test(record.account_id)) return null;
  if (typeof record.device_id !== "string" || !IDENTITY_SAFE_ID_RE.test(record.device_id)) return null;
  if (
    typeof record.identity_public_key !== "string"
    || !RAW_P256_PUBLIC_KEY_RE.test(record.identity_public_key)
  ) return null;
  if (
    typeof record.device_public_key !== "string"
    || !RAW_P256_PUBLIC_KEY_RE.test(record.device_public_key)
  ) return null;
  if (
    record.signing_public_key !== undefined
    && (
      typeof record.signing_public_key !== "string"
      || !RAW_P256_PUBLIC_KEY_RE.test(record.signing_public_key)
    )
  ) return null;
  if (typeof record.created_at !== "string" || record.created_at.length > 64) return null;
  if (typeof record.last_seen_at !== "string" || record.last_seen_at.length > 64) return null;

  const normalized: IdentityDevicePublicRecord = {
    account_id: record.account_id,
    device_id: record.device_id,
    identity_public_key: record.identity_public_key,
    device_public_key: record.device_public_key,
    created_at: record.created_at,
    last_seen_at: record.last_seen_at,
  };
  if (record.signing_public_key) {
    normalized.signing_public_key = record.signing_public_key;
  }
  return normalized;
}

function displayName(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 80) : undefined;
}

function missingPeer(peer: IdentitySessionPeer): IdentitySendPeer {
  const userId = Number.isSafeInteger(peer.userId) && peer.userId > 0 ? peer.userId : 0;
  return {
    accountId: userId > 0 ? `missing_user_${userId}` : "missing_user",
    deviceId: "missing_device",
    state: userId > 0 ? "missing" : "invalid",
    ...(displayName(peer.displayName) ? { displayName: displayName(peer.displayName) } : {}),
  };
}

export async function evaluateIdentitySessionSendPolicy(
  storage: KeyValueStorage,
  params: EvaluateIdentitySessionSendPolicyParams,
): Promise<IdentitySendPolicyDecision> {
  const ownerAccountId = typeof params.ownerAccountId === "string"
    && IDENTITY_SAFE_ID_RE.test(params.ownerAccountId)
    ? params.ownerAccountId
    : null;

  const peers: IdentitySendPeer[] = [];
  for (const peer of params.peers) {
    if (!ownerAccountId) {
      peers.push(missingPeer(peer));
      continue;
    }

    const identityDevice = normalizeIdentityDevicePublicRecord(peer.identityDevice);
    if (!identityDevice) {
      peers.push(missingPeer(peer));
      continue;
    }

    try {
      const party = identityPartyFromPublicRecord(identityDevice);
      const record = loadIdentityDeviceTrustRecord(
        storage,
        ownerAccountId,
        party.accountId,
        party.deviceId,
      );
      const trust = await assessIdentityDeviceTrust(record, party);
      peers.push({
        accountId: party.accountId,
        deviceId: party.deviceId,
        state: identitySendPeerStateFromTrustAssessment(trust),
        ...(displayName(peer.displayName) ? { displayName: displayName(peer.displayName) } : {}),
      });
    } catch {
      peers.push({
        accountId: identityDevice.account_id,
        deviceId: identityDevice.device_id,
        state: "invalid",
        ...(displayName(peer.displayName) ? { displayName: displayName(peer.displayName) } : {}),
      });
    }
  }

  return evaluateIdentitySendPolicy({
    mode: params.mode,
    peers,
  });
}
