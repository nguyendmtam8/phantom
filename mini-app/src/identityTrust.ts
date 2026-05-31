import {
  computeIdentityPublicKeyFingerprint,
  computeIdentityPublicKeyHash,
  normalizeIdentityDeviceParty,
  type IdentityDeviceParty,
  type NormalizedIdentityDeviceParty,
} from "./identity";
import type { KeyValueStorage } from "./keyChangeWarning";

export const IDENTITY_DEVICE_TRUST_STORAGE_PREFIX = "phantom_identity_device_trust_v1";
export const IDENTITY_DEVICE_TRUST_RECORD_VERSION = 1;

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const FINGERPRINT_RE = /^[0-9A-F]{4}( [0-9A-F]{4}){7}$/;
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const MAX_TRUST_RECORD_BYTES = 2000;

export type IdentityDeviceTrustChange =
  | "identity_key_changed"
  | "device_key_changed";

export interface IdentityDeviceTrustSnapshot extends NormalizedIdentityDeviceParty {
  identity_fingerprint: string;
  device_fingerprint: string;
  identity_public_key_sha256: string;
  device_public_key_sha256: string;
}

export interface IdentityDeviceTrustRecord {
  v: typeof IDENTITY_DEVICE_TRUST_RECORD_VERSION;
  owner_account_id: string;
  account_id: string;
  device_id: string;
  identity_fingerprint: string;
  device_fingerprint: string;
  identity_public_key_sha256: string;
  device_public_key_sha256: string;
  first_seen_at: number;
  last_seen_at: number;
  verified_at?: number;
}

export type IdentityDeviceTrustAssessment =
  | { status: "invalid" }
  | { status: "untrusted"; snapshot: IdentityDeviceTrustSnapshot }
  | { status: "unchanged"; snapshot: IdentityDeviceTrustSnapshot; record: IdentityDeviceTrustRecord }
  | {
      status: "changed";
      snapshot: IdentityDeviceTrustSnapshot;
      record: IdentityDeviceTrustRecord;
      changes: IdentityDeviceTrustChange[];
    };

export type RememberIdentityDeviceTrustResult =
  | { status: "invalid" }
  | { status: "stored"; record: IdentityDeviceTrustRecord }
  | {
      status: "changed";
      snapshot: IdentityDeviceTrustSnapshot;
      record: IdentityDeviceTrustRecord;
      changes: IdentityDeviceTrustChange[];
    };

export type ForgetIdentityDeviceTrustResult =
  | { status: "removed" }
  | { status: "missing" }
  | { status: "invalid" }
  | { status: "storage_unavailable" };

interface RememberIdentityDeviceTrustParams {
  ownerAccountId: string;
  party: IdentityDeviceParty;
  verified?: boolean;
  now?: number;
}

function normalizeSafeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return SAFE_ID_RE.test(normalized) ? normalized : null;
}

function normalizeFingerprint(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase().replace(/\s+/g, " ");
  return FINGERPRINT_RE.test(normalized) ? normalized : null;
}

function normalizeSha256(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  return SHA256_HEX_RE.test(normalized) ? normalized : null;
}

function normalizeTimestamp(value: unknown): number | null {
  return Number.isSafeInteger(value) && Number(value) > 0 ? Number(value) : null;
}

function nowMs(value: unknown): number {
  return normalizeTimestamp(value) ?? Date.now();
}

export function identityDeviceTrustStorageKey(
  ownerAccountId: string,
  peerAccountId: string,
  peerDeviceId: string,
): string | null {
  const owner = normalizeSafeId(ownerAccountId);
  const peer = normalizeSafeId(peerAccountId);
  const device = normalizeSafeId(peerDeviceId);
  if (!owner || !peer || !device) return null;
  return `${IDENTITY_DEVICE_TRUST_STORAGE_PREFIX}:${owner}:${peer}:${device}`;
}

export async function createIdentityDeviceTrustSnapshot(
  party: IdentityDeviceParty,
): Promise<IdentityDeviceTrustSnapshot> {
  const normalized = await normalizeIdentityDeviceParty(party);
  const [
    identityFingerprint,
    deviceFingerprint,
    identityHash,
    deviceHash,
  ] = await Promise.all([
    computeIdentityPublicKeyFingerprint(normalized.identity_public_key),
    computeIdentityPublicKeyFingerprint(normalized.device_public_key),
    computeIdentityPublicKeyHash(normalized.identity_public_key),
    computeIdentityPublicKeyHash(normalized.device_public_key),
  ]);

  return {
    ...normalized,
    identity_fingerprint: identityFingerprint,
    device_fingerprint: deviceFingerprint,
    identity_public_key_sha256: identityHash,
    device_public_key_sha256: deviceHash,
  };
}

export function parseIdentityDeviceTrustRecord(raw: string | null): IdentityDeviceTrustRecord | null {
  if (!raw || raw.length > MAX_TRUST_RECORD_BYTES) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== "object") return null;
  const record = parsed as Record<string, unknown>;
  if (record.v !== IDENTITY_DEVICE_TRUST_RECORD_VERSION) return null;

  const ownerAccountId = normalizeSafeId(record.owner_account_id);
  const accountId = normalizeSafeId(record.account_id);
  const deviceId = normalizeSafeId(record.device_id);
  const identityFingerprint = normalizeFingerprint(record.identity_fingerprint);
  const deviceFingerprint = normalizeFingerprint(record.device_fingerprint);
  const identityHash = normalizeSha256(record.identity_public_key_sha256);
  const deviceHash = normalizeSha256(record.device_public_key_sha256);
  const firstSeen = normalizeTimestamp(record.first_seen_at);
  const lastSeen = normalizeTimestamp(record.last_seen_at);
  const verifiedAt = record.verified_at === undefined ? undefined : normalizeTimestamp(record.verified_at);

  if (
    !ownerAccountId
    || !accountId
    || !deviceId
    || !identityFingerprint
    || !deviceFingerprint
    || !identityHash
    || !deviceHash
    || !firstSeen
    || !lastSeen
    || (record.verified_at !== undefined && !verifiedAt)
  ) {
    return null;
  }

  return {
    v: IDENTITY_DEVICE_TRUST_RECORD_VERSION,
    owner_account_id: ownerAccountId,
    account_id: accountId,
    device_id: deviceId,
    identity_fingerprint: identityFingerprint,
    device_fingerprint: deviceFingerprint,
    identity_public_key_sha256: identityHash,
    device_public_key_sha256: deviceHash,
    first_seen_at: firstSeen,
    last_seen_at: lastSeen,
    ...(verifiedAt ? { verified_at: verifiedAt } : {}),
  };
}

export function loadIdentityDeviceTrustRecord(
  storage: KeyValueStorage,
  ownerAccountId: string,
  peerAccountId: string,
  peerDeviceId: string,
): IdentityDeviceTrustRecord | null {
  const key = identityDeviceTrustStorageKey(ownerAccountId, peerAccountId, peerDeviceId);
  if (!key) return null;

  try {
    return parseIdentityDeviceTrustRecord(storage.getItem(key));
  } catch {
    return null;
  }
}

export function forgetIdentityDeviceTrustRecord(
  storage: KeyValueStorage,
  ownerAccountId: string,
  peerAccountId: string,
  peerDeviceId: string,
): ForgetIdentityDeviceTrustResult {
  const key = identityDeviceTrustStorageKey(ownerAccountId, peerAccountId, peerDeviceId);
  if (!key) return { status: "invalid" };

  try {
    const existed = storage.getItem(key) !== null;
    storage.removeItem(key);
    return { status: existed ? "removed" : "missing" };
  } catch {
    return { status: "storage_unavailable" };
  }
}

export async function assessIdentityDeviceTrust(
  record: IdentityDeviceTrustRecord | null,
  party: IdentityDeviceParty,
): Promise<IdentityDeviceTrustAssessment> {
  let snapshot: IdentityDeviceTrustSnapshot;
  try {
    snapshot = await createIdentityDeviceTrustSnapshot(party);
  } catch {
    return { status: "invalid" };
  }

  if (!record) return { status: "untrusted", snapshot };
  if (record.account_id !== snapshot.account_id || record.device_id !== snapshot.device_id) {
    return { status: "invalid" };
  }

  const changes: IdentityDeviceTrustChange[] = [];
  if (record.identity_public_key_sha256 !== snapshot.identity_public_key_sha256) {
    changes.push("identity_key_changed");
  }
  if (record.device_public_key_sha256 !== snapshot.device_public_key_sha256) {
    changes.push("device_key_changed");
  }

  if (changes.length > 0) {
    return { status: "changed", snapshot, record, changes };
  }

  return { status: "unchanged", snapshot, record };
}

export async function rememberIdentityDeviceTrust(
  storage: KeyValueStorage,
  params: RememberIdentityDeviceTrustParams,
): Promise<RememberIdentityDeviceTrustResult> {
  const ownerAccountId = normalizeSafeId(params.ownerAccountId);
  if (!ownerAccountId) return { status: "invalid" };

  let snapshot: IdentityDeviceTrustSnapshot;
  try {
    snapshot = await createIdentityDeviceTrustSnapshot(params.party);
  } catch {
    return { status: "invalid" };
  }

  const key = identityDeviceTrustStorageKey(ownerAccountId, snapshot.account_id, snapshot.device_id);
  if (!key) return { status: "invalid" };

  const existing = loadIdentityDeviceTrustRecord(
    storage,
    ownerAccountId,
    snapshot.account_id,
    snapshot.device_id,
  );
  const assessment = await assessIdentityDeviceTrust(existing, params.party);
  if (assessment.status === "changed") return assessment;
  if (assessment.status === "invalid") return { status: "invalid" };

  const now = nowMs(params.now);
  const record: IdentityDeviceTrustRecord = {
    v: IDENTITY_DEVICE_TRUST_RECORD_VERSION,
    owner_account_id: ownerAccountId,
    account_id: snapshot.account_id,
    device_id: snapshot.device_id,
    identity_fingerprint: snapshot.identity_fingerprint,
    device_fingerprint: snapshot.device_fingerprint,
    identity_public_key_sha256: snapshot.identity_public_key_sha256,
    device_public_key_sha256: snapshot.device_public_key_sha256,
    first_seen_at: existing?.first_seen_at ?? now,
    last_seen_at: now,
    ...(params.verified || existing?.verified_at
      ? { verified_at: existing?.verified_at ?? now }
      : {}),
  };

  try {
    storage.setItem(key, JSON.stringify(record));
  } catch {
    return { status: "invalid" };
  }

  return { status: "stored", record };
}
