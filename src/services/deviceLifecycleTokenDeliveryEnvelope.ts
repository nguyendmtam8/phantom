import { webcrypto } from "crypto";

import {
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES,
  DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN,
} from "./deviceLifecycleAppAuth.js";
import {
  IDENTITY_SAFE_ID_PATTERN,
  RAW_P256_PUBLIC_KEY_BASE64URL_CHARS,
  RAW_P256_PUBLIC_KEY_BYTES,
  RAW_P256_PUBLIC_KEY_PATTERN,
} from "./identityDeviceValidation.js";
import type {
  DeviceLifecycleTokenBootstrapAction,
  DeviceLifecycleTokenBootstrapPayload,
} from "./deviceLifecycleTokenBootstrapPolicy.js";

export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND = "device-lifecycle-token-delivery";
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND = "device-lifecycle-app-token";
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_AAD_KIND = "device-lifecycle-token-delivery-aad";
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_HKDF_INFO_KIND =
  "device-lifecycle-token-delivery-hkdf-info";
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION = "ECDH-P256-AES-GCM-SHA256";
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_IV_BYTES = 12;
export const DEVICE_LIFECYCLE_TOKEN_DELIVERY_MAX_CIPHERTEXT_BYTES = 8192;

type WebCryptoKey = webcrypto.CryptoKey;
type WebCryptoKeyPair = webcrypto.CryptoKeyPair;

export interface DeviceLifecycleTokenDeliveryChallenge {
  id: string;
  nonce: string;
}

export interface DeviceLifecycleTokenDeliveryContext {
  action: "linked-device-token-issue";
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
  target_device_public_key: string;
  challenge: DeviceLifecycleTokenDeliveryChallenge;
}

export interface DeviceLifecycleTokenDeliveryContextInput {
  action: DeviceLifecycleTokenBootstrapAction;
  account_id?: unknown;
  accountId?: unknown;
  requester_device_id?: unknown;
  requesterDeviceId?: unknown;
  target_device_id?: unknown;
  targetDeviceId?: unknown;
  target_device_public_key?: unknown;
  targetDevicePublicKey?: unknown;
  challenge?: unknown;
}

export interface DeviceLifecycleTokenDeliveryPlaintext {
  v: 1;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND;
  token: string;
  account_id: string;
  device_id: string;
  issued_at: string;
  expires_at: string;
}

export interface DeviceLifecycleTokenDeliveryPlaintextInput {
  token: unknown;
  account_id?: unknown;
  accountId?: unknown;
  device_id?: unknown;
  deviceId?: unknown;
  issuedAtMs: number;
  expiresAtMs: number;
}

export interface DeviceLifecycleTokenDeliveryEnvelope extends DeviceLifecycleTokenDeliveryContext {
  v: 1;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND;
  encryption: typeof DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION;
  ephemeral_public_key: string;
  iv: string;
  ciphertext: string;
}

export interface DeviceLifecycleTokenDeliveryEncryptOptions {
  ephemeralKeyPair?: WebCryptoKeyPair;
  iv?: Uint8Array | string;
}

const ECDH_ALGO = { name: "ECDH", namedCurve: "P-256" } as const;
const AES_ALGO = { name: "AES-GCM", length: 256 } as const;
const HKDF_INFO = Buffer.from(JSON.stringify({
  v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
  kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_HKDF_INFO_KIND,
  encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
}), "utf8");
const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function normalizeSafeId(value: unknown, errorCode: string): string {
  if (typeof value !== "string") throw new Error(errorCode);
  const normalized = value.trim();
  if (!IDENTITY_SAFE_ID_PATTERN.test(normalized)) throw new Error(errorCode);
  return normalized;
}

function normalizeNonce(value: unknown, errorCode: string): string {
  if (typeof value !== "string") throw new Error(errorCode);
  const normalized = value.trim();
  if (!SAFE_NONCE_RE.test(normalized)) throw new Error(errorCode);
  return normalized;
}

function normalizeLinkedDeviceAction(value: unknown): "linked-device-token-issue" {
  if (value === "linked-device-token-issue") return value;
  throw new Error("bad_token_delivery_action");
}

function normalizeRawP256PublicKey(value: unknown, errorCode: string): string {
  if (typeof value !== "string") throw new Error(errorCode);
  const normalized = value.trim();
  if (
    normalized.length !== RAW_P256_PUBLIC_KEY_BASE64URL_CHARS
    || !RAW_P256_PUBLIC_KEY_PATTERN.test(normalized)
  ) {
    throw new Error(errorCode);
  }

  const raw = Buffer.from(normalized, "base64url");
  if (raw.byteLength !== RAW_P256_PUBLIC_KEY_BYTES || raw[0] !== 0x04) {
    throw new Error(errorCode);
  }
  return raw.toString("base64url");
}

function normalizeChallenge(value: unknown): DeviceLifecycleTokenDeliveryChallenge {
  const record = asRecord(value);
  return {
    id: normalizeSafeId(record.id, "bad_token_delivery_challenge_id"),
    nonce: normalizeNonce(record.nonce, "bad_token_delivery_challenge_nonce"),
  };
}

export function normalizeDeviceLifecycleTokenDeliveryContext(
  input: DeviceLifecycleTokenDeliveryContextInput,
): DeviceLifecycleTokenDeliveryContext {
  return {
    action: normalizeLinkedDeviceAction(input.action),
    account_id: normalizeSafeId(input.account_id ?? input.accountId, "bad_account_id"),
    requester_device_id: normalizeSafeId(
      input.requester_device_id ?? input.requesterDeviceId,
      "bad_requester_device_id",
    ),
    target_device_id: normalizeSafeId(
      input.target_device_id ?? input.targetDeviceId,
      "bad_target_device_id",
    ),
    target_device_public_key: normalizeRawP256PublicKey(
      input.target_device_public_key ?? input.targetDevicePublicKey,
      "bad_target_device_public_key",
    ),
    challenge: normalizeChallenge(input.challenge),
  };
}

function normalizeToken(value: unknown): string {
  if (typeof value !== "string") throw new Error("bad_lifecycle_token");
  const tokenBytes = Buffer.byteLength(value, "utf8");
  if (
    tokenBytes < DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MIN_BYTES
    || tokenBytes > DEVICE_LIFECYCLE_APP_AUTH_TOKEN_MAX_BYTES
    || !DEVICE_LIFECYCLE_APP_AUTH_TOKEN_PATTERN.test(value)
  ) {
    throw new Error("bad_lifecycle_token");
  }
  return value;
}

function isoFromMs(value: number, errorCode: string): string {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(errorCode);
  }
  return new Date(value).toISOString();
}

function normalizeIsoTimestamp(value: unknown, errorCode: string): string {
  if (typeof value !== "string") throw new Error(errorCode);
  const normalized = value.trim();
  if (!ISO_TIMESTAMP_RE.test(normalized) || Number.isNaN(Date.parse(normalized))) {
    throw new Error(errorCode);
  }
  return normalized;
}

export function normalizeDeviceLifecycleTokenDeliveryPlaintext(
  input: DeviceLifecycleTokenDeliveryPlaintextInput,
): DeviceLifecycleTokenDeliveryPlaintext {
  const issuedAt = isoFromMs(input.issuedAtMs, "bad_token_issued_at");
  const expiresAt = isoFromMs(input.expiresAtMs, "bad_token_expires_at");
  if (Date.parse(expiresAt) <= Date.parse(issuedAt)) {
    throw new Error("bad_token_expiry_order");
  }
  return {
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND,
    token: normalizeToken(input.token),
    account_id: normalizeSafeId(input.account_id ?? input.accountId, "bad_account_id"),
    device_id: normalizeSafeId(input.device_id ?? input.deviceId, "bad_device_id"),
    issued_at: issuedAt,
    expires_at: expiresAt,
  };
}

function normalizePlaintextRecord(value: unknown): DeviceLifecycleTokenDeliveryPlaintext {
  const record = asRecord(value);
  if (record.v !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION) throw new Error("bad_plaintext_version");
  if (record.kind !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND) throw new Error("bad_plaintext_kind");
  const issuedAt = normalizeIsoTimestamp(record.issued_at, "bad_token_issued_at");
  const expiresAt = normalizeIsoTimestamp(record.expires_at, "bad_token_expires_at");
  if (Date.parse(expiresAt) <= Date.parse(issuedAt)) {
    throw new Error("bad_token_expiry_order");
  }
  return {
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND,
    token: normalizeToken(record.token),
    account_id: normalizeSafeId(record.account_id, "bad_account_id"),
    device_id: normalizeSafeId(record.device_id, "bad_device_id"),
    issued_at: issuedAt,
    expires_at: expiresAt,
  };
}

function normalizeBase64urlBytes(
  value: unknown,
  errorCode: string,
  options: { exactBytes?: number; minBytes?: number; maxBytes?: number } = {},
): string {
  if (typeof value !== "string" || !BASE64URL_RE.test(value)) throw new Error(errorCode);
  const raw = Buffer.from(value, "base64url");
  if (options.exactBytes !== undefined && raw.byteLength !== options.exactBytes) throw new Error(errorCode);
  if (options.minBytes !== undefined && raw.byteLength < options.minBytes) throw new Error(errorCode);
  if (options.maxBytes !== undefined && raw.byteLength > options.maxBytes) throw new Error(errorCode);
  return raw.toString("base64url");
}

function normalizeIv(value: Uint8Array | string | undefined): Uint8Array {
  if (value === undefined) {
    return webcrypto.getRandomValues(new Uint8Array(DEVICE_LIFECYCLE_TOKEN_DELIVERY_IV_BYTES));
  }
  if (typeof value === "string") {
    const normalized = normalizeBase64urlBytes(value, "bad_token_delivery_iv", {
      exactBytes: DEVICE_LIFECYCLE_TOKEN_DELIVERY_IV_BYTES,
    });
    return new Uint8Array(Buffer.from(normalized, "base64url"));
  }
  if (value.byteLength !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_IV_BYTES) {
    throw new Error("bad_token_delivery_iv");
  }
  return new Uint8Array(value);
}

function aesGcmParams(iv: Uint8Array, aad: string): webcrypto.AesGcmParams {
  return {
    name: "AES-GCM",
    iv,
    tagLength: 128,
    additionalData: Buffer.from(aad, "utf8"),
  };
}

export function serializeDeviceLifecycleTokenDeliveryAad(
  contextInput: DeviceLifecycleTokenDeliveryContextInput,
): string {
  const context = normalizeDeviceLifecycleTokenDeliveryContext(contextInput);
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_AAD_KIND,
    encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
    action: context.action,
    account_id: context.account_id,
    requester_device_id: context.requester_device_id,
    target_device_id: context.target_device_id,
    target_device_public_key: context.target_device_public_key,
    challenge: {
      id: context.challenge.id,
      nonce: context.challenge.nonce,
    },
  });
}

export function serializeDeviceLifecycleTokenDeliveryPlaintext(
  plaintextInput: DeviceLifecycleTokenDeliveryPlaintextInput | DeviceLifecycleTokenDeliveryPlaintext,
): string {
  const plaintext = "issuedAtMs" in plaintextInput
    ? normalizeDeviceLifecycleTokenDeliveryPlaintext(plaintextInput)
    : normalizePlaintextRecord(plaintextInput);
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_PLAINTEXT_KIND,
    token: plaintext.token,
    account_id: plaintext.account_id,
    device_id: plaintext.device_id,
    issued_at: plaintext.issued_at,
    expires_at: plaintext.expires_at,
  });
}

export function serializeDeviceLifecycleTokenDeliveryEnvelope(
  envelope: DeviceLifecycleTokenDeliveryEnvelope,
): string {
  const normalized = normalizeDeviceLifecycleTokenDeliveryEnvelope(envelope);
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND,
    encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
    action: normalized.action,
    account_id: normalized.account_id,
    requester_device_id: normalized.requester_device_id,
    target_device_id: normalized.target_device_id,
    target_device_public_key: normalized.target_device_public_key,
    challenge: {
      id: normalized.challenge.id,
      nonce: normalized.challenge.nonce,
    },
    ephemeral_public_key: normalized.ephemeral_public_key,
    iv: normalized.iv,
    ciphertext: normalized.ciphertext,
  });
}

export function normalizeDeviceLifecycleTokenDeliveryEnvelope(
  value: unknown,
): DeviceLifecycleTokenDeliveryEnvelope {
  const record = asRecord(value);
  if (record.v !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION) throw new Error("bad_token_delivery_version");
  if (record.kind !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND) throw new Error("bad_token_delivery_kind");
  if (record.encryption !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION) throw new Error("bad_token_delivery_encryption");
  const context = normalizeDeviceLifecycleTokenDeliveryContext(record as unknown as DeviceLifecycleTokenDeliveryContextInput);
  return {
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND,
    encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
    ...context,
    ephemeral_public_key: normalizeRawP256PublicKey(record.ephemeral_public_key, "bad_ephemeral_public_key"),
    iv: normalizeBase64urlBytes(record.iv, "bad_token_delivery_iv", {
      exactBytes: DEVICE_LIFECYCLE_TOKEN_DELIVERY_IV_BYTES,
    }),
    ciphertext: normalizeBase64urlBytes(record.ciphertext, "bad_token_delivery_ciphertext", {
      minBytes: 1,
      maxBytes: DEVICE_LIFECYCLE_TOKEN_DELIVERY_MAX_CIPHERTEXT_BYTES,
    }),
  };
}

export function parseDeviceLifecycleTokenDeliveryEnvelope(
  raw: string,
): DeviceLifecycleTokenDeliveryEnvelope | null {
  try {
    const envelope = normalizeDeviceLifecycleTokenDeliveryEnvelope(JSON.parse(raw));
    if (serializeDeviceLifecycleTokenDeliveryEnvelope(envelope) !== raw) return null;
    return envelope;
  } catch {
    return null;
  }
}

export function deviceLifecycleTokenDeliveryContextFromBootstrapPayload(
  payload: DeviceLifecycleTokenBootstrapPayload,
): DeviceLifecycleTokenDeliveryContext {
  if (payload.delivery.kind !== "target-device-encrypted") {
    throw new Error("token_delivery_requires_encrypted_target_delivery");
  }
  return normalizeDeviceLifecycleTokenDeliveryContext({
    action: payload.action,
    account_id: payload.account_id,
    requester_device_id: payload.requester_device_id,
    target_device_id: payload.target_device_id,
    target_device_public_key: payload.delivery.device_public_key,
    challenge: payload.challenge,
  });
}

export async function generateDeviceLifecycleTokenDeliveryEphemeralKeyPair(): Promise<WebCryptoKeyPair> {
  const keyPair = await webcrypto.subtle.generateKey(ECDH_ALGO, true, ["deriveBits"]);
  if (!("privateKey" in keyPair)) {
    throw new Error("token_delivery_keypair_generation_failed");
  }
  return keyPair;
}

export async function importRawP256PublicKeyForDeviceLifecycleTokenDelivery(
  publicKey: string,
): Promise<WebCryptoKey> {
  const normalized = normalizeRawP256PublicKey(publicKey, "bad_public_key");
  return webcrypto.subtle.importKey(
    "raw",
    Buffer.from(normalized, "base64url"),
    ECDH_ALGO,
    true,
    [],
  );
}

export async function exportRawP256PublicKeyForDeviceLifecycleTokenDelivery(
  publicKey: WebCryptoKey,
): Promise<string> {
  const raw = await webcrypto.subtle.exportKey("raw", publicKey);
  return normalizeRawP256PublicKey(Buffer.from(raw).toString("base64url"), "bad_public_key");
}

async function deriveDeviceLifecycleTokenDeliveryKey(
  privateKey: WebCryptoKey,
  publicKey: WebCryptoKey,
  context: DeviceLifecycleTokenDeliveryContext,
): Promise<WebCryptoKey> {
  const sharedBits = await webcrypto.subtle.deriveBits(
    { name: "ECDH", public: publicKey },
    privateKey,
    256,
  );
  const hkdfKey = await webcrypto.subtle.importKey(
    "raw",
    sharedBits,
    "HKDF",
    false,
    ["deriveKey"],
  );
  const aad = serializeDeviceLifecycleTokenDeliveryAad(context);
  const salt = await webcrypto.subtle.digest("SHA-256", Buffer.from(aad, "utf8"));
  return webcrypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt,
      info: HKDF_INFO,
    },
    hkdfKey,
    AES_ALGO,
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encryptDeviceLifecycleTokenDeliveryEnvelope(
  plaintextInput: DeviceLifecycleTokenDeliveryPlaintextInput,
  contextInput: DeviceLifecycleTokenDeliveryContextInput,
  options: DeviceLifecycleTokenDeliveryEncryptOptions = {},
): Promise<DeviceLifecycleTokenDeliveryEnvelope> {
  const context = normalizeDeviceLifecycleTokenDeliveryContext(contextInput);
  const plaintext = normalizeDeviceLifecycleTokenDeliveryPlaintext(plaintextInput);
  if (plaintext.account_id !== context.account_id || plaintext.device_id !== context.target_device_id) {
    throw new Error("token_delivery_plaintext_context_mismatch");
  }

  const ephemeralKeyPair = options.ephemeralKeyPair ?? await generateDeviceLifecycleTokenDeliveryEphemeralKeyPair();
  const targetPublicKey = await importRawP256PublicKeyForDeviceLifecycleTokenDelivery(context.target_device_public_key);
  const deliveryKey = await deriveDeviceLifecycleTokenDeliveryKey(
    ephemeralKeyPair.privateKey,
    targetPublicKey,
    context,
  );
  const iv = normalizeIv(options.iv);
  const aad = serializeDeviceLifecycleTokenDeliveryAad(context);
  const ciphertext = await webcrypto.subtle.encrypt(
    aesGcmParams(iv, aad),
    deliveryKey,
    Buffer.from(serializeDeviceLifecycleTokenDeliveryPlaintext(plaintext), "utf8"),
  );

  return {
    v: DEVICE_LIFECYCLE_TOKEN_DELIVERY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENVELOPE_KIND,
    encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
    ...context,
    ephemeral_public_key: await exportRawP256PublicKeyForDeviceLifecycleTokenDelivery(ephemeralKeyPair.publicKey),
    iv: Buffer.from(iv).toString("base64url"),
    ciphertext: Buffer.from(ciphertext).toString("base64url"),
  };
}

export async function decryptDeviceLifecycleTokenDeliveryEnvelope(
  envelopeInput: DeviceLifecycleTokenDeliveryEnvelope,
  targetPrivateKey: WebCryptoKey,
): Promise<DeviceLifecycleTokenDeliveryPlaintext | null> {
  try {
    const envelope = normalizeDeviceLifecycleTokenDeliveryEnvelope(envelopeInput);
    const ephemeralPublicKey = await importRawP256PublicKeyForDeviceLifecycleTokenDelivery(
      envelope.ephemeral_public_key,
    );
    const deliveryKey = await deriveDeviceLifecycleTokenDeliveryKey(
      targetPrivateKey,
      ephemeralPublicKey,
      envelope,
    );
    const plaintextBytes = await webcrypto.subtle.decrypt(
      aesGcmParams(new Uint8Array(Buffer.from(envelope.iv, "base64url")), serializeDeviceLifecycleTokenDeliveryAad(envelope)),
      deliveryKey,
      Buffer.from(envelope.ciphertext, "base64url"),
    );
    const plaintext = normalizePlaintextRecord(JSON.parse(Buffer.from(plaintextBytes).toString("utf8")));
    if (plaintext.account_id !== envelope.account_id || plaintext.device_id !== envelope.target_device_id) {
      return null;
    }
    return plaintext;
  } catch {
    return null;
  }
}
