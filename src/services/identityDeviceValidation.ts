import { createHash, webcrypto } from "crypto";

export const IDENTITY_DEVICE_CONTRACT_VERSION = 1;
export const IDENTITY_SAFE_ID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;
export const RAW_P256_PUBLIC_KEY_BYTES = 65;
export const RAW_P256_PUBLIC_KEY_BASE64URL_CHARS = 87;
export const RAW_P256_PUBLIC_KEY_PATTERN = /^[A-Za-z0-9_-]{87}$/;

export type IdentityDeviceValidationErrorCode =
  | "bad_account_id"
  | "bad_device_id"
  | "bad_identity_public_key"
  | "bad_device_public_key"
  | "bad_signing_public_key";

export class IdentityDeviceValidationError extends Error {
  constructor(public readonly code: IdentityDeviceValidationErrorCode) {
    super(code);
    this.name = "IdentityDeviceValidationError";
  }
}

export interface IdentityDeviceRegistration {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
  signing_public_key?: string;
}

export interface IdentityDeviceClaim {
  account_id: string;
  device_id: string;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? value as Record<string, unknown> : {};
}

function normalizeSafeId(value: unknown, code: IdentityDeviceValidationErrorCode): string {
  if (typeof value !== "string") throw new IdentityDeviceValidationError(code);
  const normalized = value.trim();
  if (!IDENTITY_SAFE_ID_PATTERN.test(normalized)) {
    throw new IdentityDeviceValidationError(code);
  }
  return normalized;
}

async function normalizeRawP256PublicKey(
  value: unknown,
  code: IdentityDeviceValidationErrorCode,
  usage: "ecdh" | "ecdsa" = "ecdh",
): Promise<string> {
  if (typeof value !== "string") throw new IdentityDeviceValidationError(code);
  const normalized = value.trim();
  if (!RAW_P256_PUBLIC_KEY_PATTERN.test(normalized)) {
    throw new IdentityDeviceValidationError(code);
  }

  const raw = Buffer.from(normalized, "base64url");
  if (raw.byteLength !== RAW_P256_PUBLIC_KEY_BYTES || raw[0] !== 0x04) {
    throw new IdentityDeviceValidationError(code);
  }

  try {
    const key = await webcrypto.subtle.importKey(
      "raw",
      raw,
      { name: usage === "ecdsa" ? "ECDSA" : "ECDH", namedCurve: "P-256" },
      true,
      usage === "ecdsa" ? ["verify"] : [],
    );
    const canonical = await webcrypto.subtle.exportKey("raw", key);
    return Buffer.from(canonical).toString("base64url");
  } catch {
    throw new IdentityDeviceValidationError(code);
  }
}

export async function normalizeIdentityDeviceSigningPublicKey(input: unknown): Promise<string> {
  return normalizeRawP256PublicKey(input, "bad_signing_public_key", "ecdsa");
}

export async function normalizeLegacyUserPublicKey(input: unknown): Promise<string> {
  return normalizeRawP256PublicKey(input, "bad_device_public_key", "ecdh");
}

export async function normalizeIdentityDeviceRegistration(
  input: unknown,
): Promise<IdentityDeviceRegistration> {
  const record = asRecord(input);
  const normalized: IdentityDeviceRegistration = {
    account_id: normalizeSafeId(record.account_id ?? record.accountId, "bad_account_id"),
    device_id: normalizeSafeId(record.device_id ?? record.deviceId, "bad_device_id"),
    identity_public_key: await normalizeRawP256PublicKey(
      record.identity_public_key ?? record.identityPublicKey,
      "bad_identity_public_key",
    ),
    device_public_key: await normalizeRawP256PublicKey(
      record.device_public_key ?? record.devicePublicKey,
      "bad_device_public_key",
    ),
  };

  const signingPublicKey = record.signing_public_key ?? record.signingPublicKey;
  if (signingPublicKey !== undefined && signingPublicKey !== null) {
    normalized.signing_public_key = await normalizeIdentityDeviceSigningPublicKey(signingPublicKey);
  }

  return normalized;
}

export function normalizeIdentityDeviceClaim(input: unknown): IdentityDeviceClaim {
  const record = asRecord(input);
  return {
    account_id: normalizeSafeId(record.account_id ?? record.accountId, "bad_account_id"),
    device_id: normalizeSafeId(record.device_id ?? record.deviceId, "bad_device_id"),
  };
}

export function normalizeIdentityDeviceId(input: unknown): string {
  return normalizeSafeId(input, "bad_device_id");
}

export async function computeIdentityDevicePublicKeyFingerprint(publicKey: string): Promise<string> {
  const canonical = await normalizeRawP256PublicKey(publicKey, "bad_device_public_key");
  const hash = createHash("sha256").update(Buffer.from(canonical, "base64url")).digest("hex");
  return hash
    .slice(0, 32)
    .toUpperCase()
    .match(/.{4}/g)!
    .join(" ");
}
