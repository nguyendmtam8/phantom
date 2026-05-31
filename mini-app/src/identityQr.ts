import { base64urlToBuffer, bufferToBase64url } from "./crypto";
import {
  computeIdentityPublicKeyFingerprint,
  computeIdentityPublicKeyHash,
  computeIdentitySafetyNumber,
  normalizeIdentityDeviceParty,
  type IdentityDeviceParty,
  type IdentitySafetyNumberResult,
} from "./identity";

export const IDENTITY_VERIFICATION_QR_VERSION = 1;
export const IDENTITY_VERIFICATION_QR_KIND = "identity-device-verification";
export const IDENTITY_VERIFICATION_QR_PREFIX = "phantom-idv1:";

const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const MAX_QR_PAYLOAD_BYTES = 2048;
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const FINGERPRINT_RE = /^[0-9A-F]{4}( [0-9A-F]{4}){7}$/;

const CANONICAL_PAYLOAD_KEYS = [
  "v",
  "kind",
  "account_id",
  "device_id",
  "identity_public_key",
  "device_public_key",
  "identity_fingerprint",
  "device_fingerprint",
  "identity_public_key_sha256",
  "device_public_key_sha256",
] as const;

export interface IdentityVerificationQrPayload {
  v: typeof IDENTITY_VERIFICATION_QR_VERSION;
  kind: typeof IDENTITY_VERIFICATION_QR_KIND;
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
  identity_fingerprint: string;
  device_fingerprint: string;
  identity_public_key_sha256: string;
  device_public_key_sha256: string;
}

function arrayBufferFromUtf8(value: string): ArrayBuffer {
  const encoded = new TextEncoder().encode(value);
  return encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength) as ArrayBuffer;
}

function utf8FromArrayBuffer(buffer: ArrayBuffer): string {
  return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function hasCanonicalPayloadKeys(record: Record<string, unknown>): boolean {
  const keys = Object.keys(record);
  return (
    keys.length === CANONICAL_PAYLOAD_KEYS.length
    && CANONICAL_PAYLOAD_KEYS.every((key, index) => keys[index] === key)
  );
}

function isValidFingerprint(value: unknown): value is string {
  return typeof value === "string" && FINGERPRINT_RE.test(value);
}

function isValidSha256(value: unknown): value is string {
  return typeof value === "string" && SHA256_HEX_RE.test(value);
}

function getStringField(record: Record<string, unknown>, key: string): string | null {
  const value = record[key];
  return typeof value === "string" ? value : null;
}

function payloadToParty(payload: IdentityVerificationQrPayload): IdentityDeviceParty {
  return {
    accountId: payload.account_id,
    deviceId: payload.device_id,
    identityPublicKey: payload.identity_public_key,
    devicePublicKey: payload.device_public_key,
  };
}

export async function createIdentityVerificationQrPayload(
  party: IdentityDeviceParty,
): Promise<IdentityVerificationQrPayload> {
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
    v: IDENTITY_VERIFICATION_QR_VERSION,
    kind: IDENTITY_VERIFICATION_QR_KIND,
    account_id: normalized.account_id,
    device_id: normalized.device_id,
    identity_public_key: normalized.identity_public_key,
    device_public_key: normalized.device_public_key,
    identity_fingerprint: identityFingerprint,
    device_fingerprint: deviceFingerprint,
    identity_public_key_sha256: identityHash,
    device_public_key_sha256: deviceHash,
  };
}

export function serializeIdentityVerificationQrPayload(
  payload: IdentityVerificationQrPayload,
): string {
  return JSON.stringify({
    v: payload.v,
    kind: payload.kind,
    account_id: payload.account_id,
    device_id: payload.device_id,
    identity_public_key: payload.identity_public_key,
    device_public_key: payload.device_public_key,
    identity_fingerprint: payload.identity_fingerprint,
    device_fingerprint: payload.device_fingerprint,
    identity_public_key_sha256: payload.identity_public_key_sha256,
    device_public_key_sha256: payload.device_public_key_sha256,
  });
}

export async function encodeIdentityVerificationQrPayload(
  party: IdentityDeviceParty,
): Promise<string> {
  const payload = await createIdentityVerificationQrPayload(party);
  return `${IDENTITY_VERIFICATION_QR_PREFIX}${bufferToBase64url(
    arrayBufferFromUtf8(serializeIdentityVerificationQrPayload(payload)),
  )}`;
}

export async function parseIdentityVerificationQrPayload(
  raw: string,
): Promise<IdentityVerificationQrPayload | null> {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(IDENTITY_VERIFICATION_QR_PREFIX)) return null;

  const encoded = trimmed.slice(IDENTITY_VERIFICATION_QR_PREFIX.length);
  if (!encoded || !BASE64URL_RE.test(encoded)) return null;

  let json: string;
  try {
    const bytes = base64urlToBuffer(encoded);
    if (bytes.byteLength > MAX_QR_PAYLOAD_BYTES) return null;
    json = utf8FromArrayBuffer(bytes);
  } catch {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return null;
  }
  if (!isRecord(parsed) || !hasCanonicalPayloadKeys(parsed)) return null;
  if (parsed.v !== IDENTITY_VERIFICATION_QR_VERSION) return null;
  if (parsed.kind !== IDENTITY_VERIFICATION_QR_KIND) return null;
  if (!isValidFingerprint(parsed.identity_fingerprint)) return null;
  if (!isValidFingerprint(parsed.device_fingerprint)) return null;
  if (!isValidSha256(parsed.identity_public_key_sha256)) return null;
  if (!isValidSha256(parsed.device_public_key_sha256)) return null;
  const accountId = getStringField(parsed, "account_id");
  const deviceId = getStringField(parsed, "device_id");
  const identityPublicKey = getStringField(parsed, "identity_public_key");
  const devicePublicKey = getStringField(parsed, "device_public_key");
  if (!accountId || !deviceId || !identityPublicKey || !devicePublicKey) return null;

  let expected: IdentityVerificationQrPayload;
  try {
    expected = await createIdentityVerificationQrPayload({
      accountId,
      deviceId,
      identityPublicKey,
      devicePublicKey,
    });
  } catch {
    return null;
  }

  const expectedJson = serializeIdentityVerificationQrPayload(expected);
  if (json !== expectedJson) return null;
  return expected;
}

export function identityPartyFromVerificationQrPayload(
  payload: IdentityVerificationQrPayload,
): IdentityDeviceParty {
  return payloadToParty(payload);
}

export async function computeIdentitySafetyNumberFromQrPayload(
  localParty: IdentityDeviceParty,
  rawQrPayload: string,
): Promise<IdentitySafetyNumberResult | null> {
  const payload = await parseIdentityVerificationQrPayload(rawQrPayload);
  if (!payload) return null;
  return computeIdentitySafetyNumber(localParty, payloadToParty(payload));
}
