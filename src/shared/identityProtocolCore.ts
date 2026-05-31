import { createHash, webcrypto } from "node:crypto";

import {
  IDENTITY_SAFE_ID_PATTERN,
  RAW_P256_PUBLIC_KEY_BYTES,
  RAW_P256_PUBLIC_KEY_PATTERN,
} from "../services/identityDeviceValidation.js";

export const SHARED_IDENTITY_PROTOCOL_CORE_VERSION = 1;
export const IDENTITY_SAFETY_NUMBER_VERSION = 1;
export const SAFETY_NUMBER_DIGITS = 60;
export const SAFETY_NUMBER_GROUP_SIZE = 5;
export const IDENTITY_VERIFICATION_QR_VERSION = 1;
export const IDENTITY_VERIFICATION_QR_KIND = "identity-device-verification";
export const IDENTITY_VERIFICATION_QR_PREFIX = "phantom-idv1:";
export const MAX_IDENTITY_VERIFICATION_QR_PAYLOAD_BYTES = 2048;

const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const FINGERPRINT_RE = /^[0-9A-F]{4}( [0-9A-F]{4}){7}$/;

const CANONICAL_QR_PAYLOAD_KEYS = [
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

export interface SharedIdentityDeviceParty {
  accountId: string;
  deviceId: string;
  identityPublicKey: string;
  devicePublicKey: string;
}

export interface SharedIdentityDevicePartyRecord {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
}

export type SharedIdentityDevicePartyInput =
  | SharedIdentityDeviceParty
  | SharedIdentityDevicePartyRecord;

export interface SharedIdentitySafetyNumberResult {
  material: string;
  hash_hex: string;
  digits: string;
  display: string;
}

export interface SharedIdentityVerificationQrPayload {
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function readStringField(
  record: Record<string, unknown>,
  snakeKey: string,
  camelKey: string,
): unknown {
  return record[snakeKey] ?? record[camelKey];
}

function normalizeProtocolId(value: unknown, label: string): string {
  if (typeof value !== "string") {
    throw new Error(`${label} must be a string`);
  }
  const normalized = value.trim();
  if (!IDENTITY_SAFE_ID_PATTERN.test(normalized)) {
    throw new Error(`${label} must be 1-128 URL-safe characters`);
  }
  return normalized;
}

async function normalizeRawP256PublicKey(value: unknown, label: string): Promise<string> {
  if (typeof value !== "string") {
    throw new Error(`${label} must be a base64url P-256 public key`);
  }
  const normalized = value.trim();
  if (!RAW_P256_PUBLIC_KEY_PATTERN.test(normalized)) {
    throw new Error(`${label} must be a base64url P-256 public key`);
  }

  const raw = Buffer.from(normalized, "base64url");
  if (raw.byteLength !== RAW_P256_PUBLIC_KEY_BYTES || raw[0] !== 0x04) {
    throw new Error(`${label} must be a raw uncompressed P-256 public key`);
  }

  try {
    const key = await webcrypto.subtle.importKey(
      "raw",
      raw,
      { name: "ECDH", namedCurve: "P-256" },
      true,
      [],
    );
    const canonical = await webcrypto.subtle.exportKey("raw", key);
    return Buffer.from(canonical as ArrayBuffer).toString("base64url");
  } catch {
    throw new Error(`${label} must be a valid P-256 public key`);
  }
}

function compareParties(
  a: SharedIdentityDevicePartyRecord,
  b: SharedIdentityDevicePartyRecord,
): number {
  const left = `${a.account_id}\0${a.device_id}\0${a.identity_public_key}\0${a.device_public_key}`;
  const right = `${b.account_id}\0${b.device_id}\0${b.identity_public_key}\0${b.device_public_key}`;
  return left < right ? -1 : left > right ? 1 : 0;
}

function formatSafetyDigits(digits: string): string {
  return digits.match(new RegExp(`.{1,${SAFETY_NUMBER_GROUP_SIZE}}`, "g"))!.join(" ");
}

function sha256Hex(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}

function sha256PublicKeyHex(canonicalBase64urlKey: string): string {
  return sha256Hex(Buffer.from(canonicalBase64urlKey, "base64url"));
}

function fingerprintFromCanonicalPublicKey(canonicalBase64urlKey: string): string {
  return sha256PublicKeyHex(canonicalBase64urlKey)
    .slice(0, 32)
    .toUpperCase()
    .match(/.{4}/g)!
    .join(" ");
}

function bufferToBase64url(buffer: Buffer | Uint8Array | ArrayBuffer): string {
  return Buffer.from(buffer instanceof ArrayBuffer ? new Uint8Array(buffer) : buffer).toString("base64url");
}

function base64urlToBuffer(value: string): Buffer {
  if (!value || !BASE64URL_RE.test(value)) {
    throw new Error("value must be unpadded base64url");
  }
  return Buffer.from(value, "base64url");
}

function utf8FromBuffer(buffer: Buffer): string {
  return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
}

function hasCanonicalQrPayloadKeys(record: Record<string, unknown>): boolean {
  const keys = Object.keys(record);
  return (
    keys.length === CANONICAL_QR_PAYLOAD_KEYS.length
    && CANONICAL_QR_PAYLOAD_KEYS.every((key, index) => keys[index] === key)
  );
}

function isValidFingerprint(value: unknown): value is string {
  return typeof value === "string" && FINGERPRINT_RE.test(value);
}

function isValidSha256(value: unknown): value is string {
  return typeof value === "string" && SHA256_HEX_RE.test(value);
}

function qrPayloadToParty(
  payload: SharedIdentityVerificationQrPayload,
): SharedIdentityDeviceParty {
  return {
    accountId: payload.account_id,
    deviceId: payload.device_id,
    identityPublicKey: payload.identity_public_key,
    devicePublicKey: payload.device_public_key,
  };
}

export async function normalizeSharedIdentityDeviceParty(
  input: SharedIdentityDevicePartyInput,
): Promise<SharedIdentityDevicePartyRecord> {
  if (!isRecord(input)) {
    throw new Error("identity device party must be an object");
  }

  return {
    account_id: normalizeProtocolId(readStringField(input, "account_id", "accountId"), "accountId"),
    device_id: normalizeProtocolId(readStringField(input, "device_id", "deviceId"), "deviceId"),
    identity_public_key: await normalizeRawP256PublicKey(
      readStringField(input, "identity_public_key", "identityPublicKey"),
      "identityPublicKey",
    ),
    device_public_key: await normalizeRawP256PublicKey(
      readStringField(input, "device_public_key", "devicePublicKey"),
      "devicePublicKey",
    ),
  };
}

export async function computeSharedIdentityPublicKeyFingerprint(publicKey: string): Promise<string> {
  return fingerprintFromCanonicalPublicKey(await normalizeRawP256PublicKey(publicKey, "publicKey"));
}

export async function computeSharedIdentityPublicKeyHash(publicKey: string): Promise<string> {
  return sha256PublicKeyHex(await normalizeRawP256PublicKey(publicKey, "publicKey"));
}

export async function serializeSharedIdentitySafetyNumberMaterial(
  a: SharedIdentityDevicePartyInput,
  b: SharedIdentityDevicePartyInput,
): Promise<string> {
  const parties = [
    await normalizeSharedIdentityDeviceParty(a),
    await normalizeSharedIdentityDeviceParty(b),
  ].sort(compareParties);

  if (compareParties(parties[0], parties[1]) === 0) {
    throw new Error("safety number requires two distinct account/device parties");
  }

  return JSON.stringify({
    v: IDENTITY_SAFETY_NUMBER_VERSION,
    kind: "identity-device-safety-number",
    parties,
  });
}

export async function computeSharedIdentitySafetyNumber(
  a: SharedIdentityDevicePartyInput,
  b: SharedIdentityDevicePartyInput,
): Promise<SharedIdentitySafetyNumberResult> {
  const material = await serializeSharedIdentitySafetyNumberMaterial(a, b);
  const hashHex = sha256Hex(material);
  const modulus = 10n ** BigInt(SAFETY_NUMBER_DIGITS);
  const number = BigInt(`0x${hashHex}`) % modulus;
  const digits = number.toString().padStart(SAFETY_NUMBER_DIGITS, "0");

  return {
    material,
    hash_hex: hashHex,
    digits,
    display: formatSafetyDigits(digits),
  };
}

export async function createSharedIdentityVerificationQrPayload(
  party: SharedIdentityDevicePartyInput,
): Promise<SharedIdentityVerificationQrPayload> {
  const normalized = await normalizeSharedIdentityDeviceParty(party);

  return {
    v: IDENTITY_VERIFICATION_QR_VERSION,
    kind: IDENTITY_VERIFICATION_QR_KIND,
    account_id: normalized.account_id,
    device_id: normalized.device_id,
    identity_public_key: normalized.identity_public_key,
    device_public_key: normalized.device_public_key,
    identity_fingerprint: fingerprintFromCanonicalPublicKey(normalized.identity_public_key),
    device_fingerprint: fingerprintFromCanonicalPublicKey(normalized.device_public_key),
    identity_public_key_sha256: sha256PublicKeyHex(normalized.identity_public_key),
    device_public_key_sha256: sha256PublicKeyHex(normalized.device_public_key),
  };
}

export function serializeSharedIdentityVerificationQrPayload(
  payload: SharedIdentityVerificationQrPayload,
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

export async function encodeSharedIdentityVerificationQrPayload(
  party: SharedIdentityDevicePartyInput,
): Promise<string> {
  const payload = await createSharedIdentityVerificationQrPayload(party);
  return `${IDENTITY_VERIFICATION_QR_PREFIX}${bufferToBase64url(
    Buffer.from(serializeSharedIdentityVerificationQrPayload(payload), "utf8"),
  )}`;
}

export async function parseSharedIdentityVerificationQrPayload(
  raw: string,
): Promise<SharedIdentityVerificationQrPayload | null> {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(IDENTITY_VERIFICATION_QR_PREFIX)) return null;

  let json: string;
  try {
    const buffer = base64urlToBuffer(trimmed.slice(IDENTITY_VERIFICATION_QR_PREFIX.length));
    if (buffer.byteLength > MAX_IDENTITY_VERIFICATION_QR_PAYLOAD_BYTES) return null;
    json = utf8FromBuffer(buffer);
  } catch {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return null;
  }

  if (!isRecord(parsed) || !hasCanonicalQrPayloadKeys(parsed)) return null;
  if (parsed.v !== IDENTITY_VERIFICATION_QR_VERSION) return null;
  if (parsed.kind !== IDENTITY_VERIFICATION_QR_KIND) return null;
  if (!isValidFingerprint(parsed.identity_fingerprint)) return null;
  if (!isValidFingerprint(parsed.device_fingerprint)) return null;
  if (!isValidSha256(parsed.identity_public_key_sha256)) return null;
  if (!isValidSha256(parsed.device_public_key_sha256)) return null;

  let expected: SharedIdentityVerificationQrPayload;
  try {
    expected = await createSharedIdentityVerificationQrPayload({
      account_id: parsed.account_id,
      device_id: parsed.device_id,
      identity_public_key: parsed.identity_public_key,
      device_public_key: parsed.device_public_key,
    } as SharedIdentityDevicePartyRecord);
  } catch {
    return null;
  }

  if (json !== serializeSharedIdentityVerificationQrPayload(expected)) return null;
  return expected;
}

export function sharedIdentityPartyFromVerificationQrPayload(
  payload: SharedIdentityVerificationQrPayload,
): SharedIdentityDeviceParty {
  return qrPayloadToParty(payload);
}

export async function computeSharedIdentitySafetyNumberFromQrPayload(
  localParty: SharedIdentityDevicePartyInput,
  rawQrPayload: string,
): Promise<SharedIdentitySafetyNumberResult | null> {
  const payload = await parseSharedIdentityVerificationQrPayload(rawQrPayload);
  if (!payload) return null;
  return computeSharedIdentitySafetyNumber(localParty, qrPayloadToParty(payload));
}
