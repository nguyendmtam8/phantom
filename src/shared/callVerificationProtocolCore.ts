import { webcrypto } from "node:crypto";
import { TextEncoder } from "node:util";

export const SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION = 1;
export const SHARED_CALL_SAS_VERSION = "phantom-sas-v1";
export const SHARED_CALL_SAS_DIGITS = 7;

const HEX_SHA256_RE = /^[0-9A-F]{64}$/;
const COLON_HEX_SHA256_RE = /^[0-9A-F]{2}(?::[0-9A-F]{2}){31}$/;
const SESSION_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const SAS_RE = /^[0-9]{3}-[0-9]{4}$/;

export interface SharedCallSasInput {
  localFingerprint?: string;
  local_fingerprint?: string;
  remoteFingerprint?: string;
  remote_fingerprint?: string;
  sessionId?: string;
  session_id?: string;
}

export interface SharedCallSasMaterial {
  v: typeof SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION;
  kind: "call-sas-material";
  sas_version: typeof SHARED_CALL_SAS_VERSION;
  fingerprint_a: string;
  fingerprint_b: string;
  session_id: string;
  material: string;
}

export interface SharedCallSasResult extends SharedCallSasMaterial {
  sas: string;
}

function readString(value: unknown, label: string): string {
  if (typeof value !== "string") {
    throw new Error(`${label} must be a string`);
  }
  return value;
}

function normalizeSessionId(value: unknown): string {
  const sessionId = readString(value, "session id").trim();
  if (!SESSION_ID_RE.test(sessionId)) {
    throw new Error("session id must be 1-128 URL-safe characters");
  }
  return sessionId;
}

export function normalizeSharedDtlsFingerprint(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase().replace(/:/g, "");
  if (!HEX_SHA256_RE.test(normalized)) return null;
  return normalized;
}

export function formatSharedDtlsFingerprint(value: unknown): string | null {
  const normalized = normalizeSharedDtlsFingerprint(value);
  if (!normalized) return null;
  return normalized.match(/.{2}/g)?.join(":") ?? null;
}

export function extractSharedDtlsFingerprint(sdp: string | undefined): string | null {
  if (!sdp) return null;
  const match = sdp.match(/^a=fingerprint:sha-256\s+([0-9A-Fa-f:]+)$/m);
  if (!match) return null;
  const raw = match[1].toUpperCase();
  if (!COLON_HEX_SHA256_RE.test(raw) && !HEX_SHA256_RE.test(raw)) return null;
  return normalizeSharedDtlsFingerprint(raw);
}

export function normalizeSharedCallSasInput(input: SharedCallSasInput): {
  localFingerprint: string;
  remoteFingerprint: string;
  sessionId: string;
} {
  const localFingerprint = normalizeSharedDtlsFingerprint(
    input.localFingerprint ?? input.local_fingerprint,
  );
  if (!localFingerprint) {
    throw new Error("local fingerprint must be a SHA-256 DTLS fingerprint");
  }

  const remoteFingerprint = normalizeSharedDtlsFingerprint(
    input.remoteFingerprint ?? input.remote_fingerprint,
  );
  if (!remoteFingerprint) {
    throw new Error("remote fingerprint must be a SHA-256 DTLS fingerprint");
  }

  return {
    localFingerprint,
    remoteFingerprint,
    sessionId: normalizeSessionId(input.sessionId ?? input.session_id),
  };
}

export function serializeSharedCallSasMaterial(input: SharedCallSasInput): string {
  const normalized = normalizeSharedCallSasInput(input);
  const [fingerprintA, fingerprintB] = [
    normalized.localFingerprint,
    normalized.remoteFingerprint,
  ].sort();
  return `${SHARED_CALL_SAS_VERSION}|${fingerprintA}|${fingerprintB}|${normalized.sessionId}`;
}

export function buildSharedCallSasMaterial(input: SharedCallSasInput): SharedCallSasMaterial {
  const normalized = normalizeSharedCallSasInput(input);
  const [fingerprintA, fingerprintB] = [
    normalized.localFingerprint,
    normalized.remoteFingerprint,
  ].sort();
  return {
    v: SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION,
    kind: "call-sas-material",
    sas_version: SHARED_CALL_SAS_VERSION,
    fingerprint_a: fingerprintA,
    fingerprint_b: fingerprintB,
    session_id: normalized.sessionId,
    material: `${SHARED_CALL_SAS_VERSION}|${fingerprintA}|${fingerprintB}|${normalized.sessionId}`,
  };
}

export async function computeSharedCallSas(input: SharedCallSasInput): Promise<string> {
  const material = serializeSharedCallSasMaterial(input);
  const data = new TextEncoder().encode(material);
  const hashBuf = await webcrypto.subtle.digest("SHA-256", data);
  const view = new DataView(hashBuf);
  const n = view.getUint32(0, false);
  const decimal = (n % 10 ** SHARED_CALL_SAS_DIGITS)
    .toString()
    .padStart(SHARED_CALL_SAS_DIGITS, "0");
  return `${decimal.slice(0, 3)}-${decimal.slice(3)}`;
}

export async function buildSharedCallSasResult(
  input: SharedCallSasInput,
): Promise<SharedCallSasResult> {
  const material = buildSharedCallSasMaterial(input);
  const sas = await computeSharedCallSas(input);
  return { ...material, sas };
}

export function normalizeSharedCallSas(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return SAS_RE.test(normalized) ? normalized : null;
}
