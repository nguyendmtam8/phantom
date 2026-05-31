export const MAX_PEER_PUBLIC_KEY_CHARS = 200;
export const MAX_TRUST_SESSION_ID_CHARS = 128;
export const PEER_KEY_TRUST_STORAGE_PREFIX = "phantom_peer_key_trust_v1";
export const PEER_KEY_TRUST_RECORD_VERSION = 1;

export type PeerPublicKeyAssessment =
  | { status: "invalid" }
  | { status: "new"; publicKey: string }
  | { status: "unchanged"; publicKey: string }
  | { status: "changed"; previousPublicKey: string; publicKey: string };

export interface PeerKeyTrustRecord {
  v: typeof PEER_KEY_TRUST_RECORD_VERSION;
  session_id: string;
  fingerprint: string;
  first_seen_at: number;
  last_seen_at: number;
}

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type PersistedPeerFingerprintAssessment =
  | { status: "invalid" }
  | { status: "untrusted"; fingerprint: string }
  | { status: "unchanged"; fingerprint: string; record: PeerKeyTrustRecord }
  | { status: "changed"; previousFingerprint: string; fingerprint: string; record: PeerKeyTrustRecord };

interface RememberPeerFingerprintParams {
  ownerUserId: number;
  peerUserId: number;
  fingerprint: string;
  sessionId: string;
  now?: number;
}

export function normalizePeerPublicKey(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const publicKey = value.trim();
  if (!publicKey || publicKey.length > MAX_PEER_PUBLIC_KEY_CHARS) return null;
  return publicKey;
}

export function assessPeerPublicKey(
  previousPublicKey: string | undefined,
  incomingPublicKey: unknown,
): PeerPublicKeyAssessment {
  const publicKey = normalizePeerPublicKey(incomingPublicKey);
  if (!publicKey) return { status: "invalid" };

  const previous = normalizePeerPublicKey(previousPublicKey);
  if (!previous) return { status: "new", publicKey };
  if (previous === publicKey) return { status: "unchanged", publicKey };

  return {
    status: "changed",
    previousPublicKey: previous,
    publicKey,
  };
}

export function normalizePeerFingerprint(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const fingerprint = value.trim().toUpperCase().replace(/\s+/g, " ");
  if (/^[0-9A-F]{4}( [0-9A-F]{4}){7}$/.test(fingerprint)) return fingerprint;
  return null;
}

export function normalizeTrustSessionId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const sessionId = value.trim();
  if (!sessionId || sessionId.length > MAX_TRUST_SESSION_ID_CHARS) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(sessionId)) return null;
  return sessionId;
}

export function peerKeyTrustStorageKey(
  ownerUserId: number,
  peerUserId: number,
  sessionId: string,
): string | null {
  if (!Number.isSafeInteger(ownerUserId) || ownerUserId <= 0) return null;
  if (!Number.isSafeInteger(peerUserId) || peerUserId <= 0) return null;
  if (ownerUserId === peerUserId) return null;
  const safeSessionId = normalizeTrustSessionId(sessionId);
  if (!safeSessionId) return null;
  return `${PEER_KEY_TRUST_STORAGE_PREFIX}:${ownerUserId}:${safeSessionId}:${peerUserId}`;
}

export function parsePeerKeyTrustRecord(raw: string | null): PeerKeyTrustRecord | null {
  if (!raw || raw.length > 1000) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== "object") return null;
  const record = parsed as Record<string, unknown>;
  if (record.v !== PEER_KEY_TRUST_RECORD_VERSION) return null;

  const fingerprint = normalizePeerFingerprint(record.fingerprint);
  if (!fingerprint) return null;
  const sessionId = normalizeTrustSessionId(record.session_id);
  if (!sessionId) return null;

  const firstSeen = record.first_seen_at;
  const lastSeen = record.last_seen_at;
  if (!Number.isSafeInteger(firstSeen) || Number(firstSeen) <= 0) return null;
  if (!Number.isSafeInteger(lastSeen) || Number(lastSeen) <= 0) return null;

  const trusted: PeerKeyTrustRecord = {
    v: PEER_KEY_TRUST_RECORD_VERSION,
    session_id: sessionId,
    fingerprint,
    first_seen_at: Number(firstSeen),
    last_seen_at: Number(lastSeen),
  };

  return trusted;
}

export function loadPeerKeyTrustRecord(
  storage: KeyValueStorage,
  ownerUserId: number,
  peerUserId: number,
  sessionId: string,
): PeerKeyTrustRecord | null {
  const key = peerKeyTrustStorageKey(ownerUserId, peerUserId, sessionId);
  if (!key) return null;

  try {
    return parsePeerKeyTrustRecord(storage.getItem(key));
  } catch {
    return null;
  }
}

export function assessPersistedPeerFingerprint(
  record: PeerKeyTrustRecord | null,
  incomingFingerprint: unknown,
): PersistedPeerFingerprintAssessment {
  const fingerprint = normalizePeerFingerprint(incomingFingerprint);
  if (!fingerprint) return { status: "invalid" };
  if (!record) return { status: "untrusted", fingerprint };
  if (record.fingerprint === fingerprint) return { status: "unchanged", fingerprint, record };

  return {
    status: "changed",
    previousFingerprint: record.fingerprint,
    fingerprint,
    record,
  };
}

export function rememberPeerFingerprint(
  storage: KeyValueStorage,
  params: RememberPeerFingerprintParams,
): PeerKeyTrustRecord | null {
  const fingerprint = normalizePeerFingerprint(params.fingerprint);
  const sessionId = normalizeTrustSessionId(params.sessionId);
  const key = sessionId
    ? peerKeyTrustStorageKey(params.ownerUserId, params.peerUserId, sessionId)
    : null;
  if (!key || !fingerprint || !sessionId) return null;

  const now = Number.isSafeInteger(params.now) && Number(params.now) > 0 ? Number(params.now) : Date.now();
  const previous = loadPeerKeyTrustRecord(storage, params.ownerUserId, params.peerUserId, sessionId);
  const record: PeerKeyTrustRecord = {
    v: PEER_KEY_TRUST_RECORD_VERSION,
    session_id: sessionId,
    fingerprint,
    first_seen_at: previous?.fingerprint === fingerprint ? previous.first_seen_at : now,
    last_seen_at: now,
  };

  try {
    storage.setItem(key, JSON.stringify(record));
  } catch {
    return null;
  }

  return record;
}
