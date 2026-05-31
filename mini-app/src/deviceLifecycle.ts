import { base64urlToBuffer, bufferToBase64url } from "./crypto";
import { normalizeIdentityDeviceParty } from "./identity";

export const DEVICE_LIFECYCLE_VERSION = 1;
export const DEVICE_LINK_APPROVAL_KIND = "device-link-approval";
export const DEVICE_REVOKE_KIND = "device-revoke";
export const DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND = "device-lifecycle-signing-material";
export const DEVICE_LIFECYCLE_SIGNATURE_KIND = "device-lifecycle-signature";
export const DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM = "ECDSA-P256-SHA256";

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const REVOKE_REASONS = new Set<DeviceRevokeReason>(["user_removed", "lost", "replaced"]);
const ECDSA_ALGO: EcKeyImportParams = { name: "ECDSA", namedCurve: "P-256" };
const ECDSA_SIGN_PARAMS: EcdsaParams = { name: "ECDSA", hash: "SHA-256" };
const P256_ECDSA_SIGNATURE_BYTES = 64;

export type DeviceRevokeReason = "user_removed" | "lost" | "replaced";

export interface DeviceLinkApprovalInput {
  accountId: string;
  approvingDeviceId: string;
  newDeviceId: string;
  newIdentityPublicKey: string;
  newDevicePublicKey: string;
  newSigningPublicKey: string;
  nonce: string;
  issuedAt: string;
}

export interface DeviceLinkApprovalPayload {
  v: 1;
  kind: typeof DEVICE_LINK_APPROVAL_KIND;
  account_id: string;
  approving_device_id: string;
  new_device: {
    device_id: string;
    identity_public_key: string;
    device_public_key: string;
    signing_public_key: string;
  };
  nonce: string;
  issued_at: string;
}

export interface DeviceRevokeEventInput {
  accountId: string;
  deviceId: string;
  revokedAt: string;
  reason: DeviceRevokeReason;
}

export interface DeviceRevokeEventPayload {
  v: 1;
  kind: typeof DEVICE_REVOKE_KIND;
  account_id: string;
  device_id: string;
  revoked_at: string;
  reason: DeviceRevokeReason;
}

export type DeviceLifecyclePayload = DeviceLinkApprovalPayload | DeviceRevokeEventPayload;

export interface DeviceLifecycleSignerInput {
  accountId: string;
  deviceId: string;
  signingPublicKey: string;
}

export interface DeviceLifecycleSigner {
  account_id: string;
  device_id: string;
  signing_public_key: string;
}

export interface DeviceLifecycleSignatureEnvelope {
  v: 1;
  kind: typeof DEVICE_LIFECYCLE_SIGNATURE_KIND;
  algorithm: typeof DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM;
  signer: DeviceLifecycleSigner;
  payload: DeviceLifecyclePayload;
  signature: string;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function safeId(value: unknown, label: string): string {
  if (typeof value !== "string") throw new Error(`${label} must be a string`);
  const normalized = value.trim();
  if (!SAFE_ID_RE.test(normalized)) throw new Error(`${label} must be URL-safe`);
  return normalized;
}

function safeNonce(value: unknown): string {
  if (typeof value !== "string") throw new Error("nonce must be a string");
  const normalized = value.trim();
  if (!SAFE_NONCE_RE.test(normalized)) throw new Error("nonce must be URL-safe");
  return normalized;
}

function isoTimestamp(value: unknown, label: string): string {
  if (typeof value !== "string") throw new Error(`${label} must be a string`);
  const normalized = value.trim();
  if (!ISO_TIMESTAMP_RE.test(normalized)) throw new Error(`${label} must be ISO-8601 UTC milliseconds`);
  if (Number.isNaN(Date.parse(normalized))) throw new Error(`${label} must be a valid timestamp`);
  return normalized;
}

function revokeReason(value: unknown): DeviceRevokeReason {
  if (value === "user_removed" || value === "lost" || value === "replaced") return value;
  throw new Error("reason must be a known device revoke reason");
}

function utf8Bytes(value: string): ArrayBuffer {
  const encoded = new TextEncoder().encode(value);
  return encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength) as ArrayBuffer;
}

function signatureBytes(signature: string): ArrayBuffer {
  if (!BASE64URL_RE.test(signature)) throw new Error("signature must be base64url");
  const bytes = base64urlToBuffer(signature);
  if (bytes.byteLength !== P256_ECDSA_SIGNATURE_BYTES) {
    throw new Error("signature must be a raw P-256 ECDSA signature");
  }
  return bytes;
}

async function normalizeSigningPublicKey(signingPublicKey: unknown): Promise<string> {
  if (typeof signingPublicKey !== "string" || !BASE64URL_RE.test(signingPublicKey.trim())) {
    throw new Error("signingPublicKey must be a base64url P-256 public key");
  }
  const key = await crypto.subtle.importKey(
    "raw",
    base64urlToBuffer(signingPublicKey.trim()),
    ECDSA_ALGO,
    true,
    ["verify"],
  );
  return bufferToBase64url(await crypto.subtle.exportKey("raw", key));
}

async function normalizeSigner(input: DeviceLifecycleSignerInput): Promise<DeviceLifecycleSigner> {
  return {
    account_id: safeId(input.accountId, "signer.accountId"),
    device_id: safeId(input.deviceId, "signer.deviceId"),
    signing_public_key: await normalizeSigningPublicKey(input.signingPublicKey),
  };
}

function serializeDeviceLifecyclePayload(payload: DeviceLifecyclePayload): string {
  if (payload.kind === DEVICE_LINK_APPROVAL_KIND) return serializeDeviceLinkApprovalPayload(payload);
  if (payload.kind === DEVICE_REVOKE_KIND) return serializeDeviceRevokeEventPayload(payload);
  throw new Error("unsupported device lifecycle payload kind");
}

async function parseDeviceLifecyclePayload(value: unknown): Promise<DeviceLifecyclePayload | null> {
  const raw = JSON.stringify(value);
  const kind = asRecord(value).kind;
  if (kind === DEVICE_LINK_APPROVAL_KIND) return parseDeviceLinkApprovalPayload(raw);
  if (kind === DEVICE_REVOKE_KIND) return parseDeviceRevokeEventPayload(raw);
  return null;
}

export async function createDeviceLinkApprovalPayload(
  input: DeviceLinkApprovalInput,
): Promise<DeviceLinkApprovalPayload> {
  const accountId = safeId(input.accountId, "accountId");
  const newDevice = await normalizeIdentityDeviceParty({
    accountId,
    deviceId: input.newDeviceId,
    identityPublicKey: input.newIdentityPublicKey,
    devicePublicKey: input.newDevicePublicKey,
  });

  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LINK_APPROVAL_KIND,
    account_id: accountId,
    approving_device_id: safeId(input.approvingDeviceId, "approvingDeviceId"),
    new_device: {
      device_id: newDevice.device_id,
      identity_public_key: newDevice.identity_public_key,
      device_public_key: newDevice.device_public_key,
      signing_public_key: await normalizeSigningPublicKey(input.newSigningPublicKey),
    },
    nonce: safeNonce(input.nonce),
    issued_at: isoTimestamp(input.issuedAt, "issuedAt"),
  };
}

export function serializeDeviceLinkApprovalPayload(payload: DeviceLinkApprovalPayload): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LINK_APPROVAL_KIND,
    account_id: payload.account_id,
    approving_device_id: payload.approving_device_id,
    new_device: {
      device_id: payload.new_device.device_id,
      identity_public_key: payload.new_device.identity_public_key,
      device_public_key: payload.new_device.device_public_key,
      signing_public_key: payload.new_device.signing_public_key,
    },
    nonce: payload.nonce,
    issued_at: payload.issued_at,
  });
}

export async function parseDeviceLinkApprovalPayload(raw: string): Promise<DeviceLinkApprovalPayload | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    const newDevice = asRecord(parsed.new_device);
    const normalized = await createDeviceLinkApprovalPayload({
      accountId: parsed.account_id as string,
      approvingDeviceId: parsed.approving_device_id as string,
      newDeviceId: newDevice.device_id as string,
      newIdentityPublicKey: newDevice.identity_public_key as string,
      newDevicePublicKey: newDevice.device_public_key as string,
      newSigningPublicKey: newDevice.signing_public_key as string,
      nonce: parsed.nonce as string,
      issuedAt: parsed.issued_at as string,
    });
    if (serializeDeviceLinkApprovalPayload(normalized) !== raw) return null;
    return normalized;
  } catch {
    return null;
  }
}

export function createDeviceRevokeEventPayload(
  input: DeviceRevokeEventInput,
): DeviceRevokeEventPayload {
  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_REVOKE_KIND,
    account_id: safeId(input.accountId, "accountId"),
    device_id: safeId(input.deviceId, "deviceId"),
    revoked_at: isoTimestamp(input.revokedAt, "revokedAt"),
    reason: revokeReason(input.reason),
  };
}

export function serializeDeviceRevokeEventPayload(payload: DeviceRevokeEventPayload): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_REVOKE_KIND,
    account_id: payload.account_id,
    device_id: payload.device_id,
    revoked_at: payload.revoked_at,
    reason: payload.reason,
  });
}

export function parseDeviceRevokeEventPayload(raw: string): DeviceRevokeEventPayload | null {
  try {
    const parsed = asRecord(JSON.parse(raw));
    const normalized = createDeviceRevokeEventPayload({
      accountId: parsed.account_id as string,
      deviceId: parsed.device_id as string,
      revokedAt: parsed.revoked_at as string,
      reason: parsed.reason as DeviceRevokeReason,
    });
    if (serializeDeviceRevokeEventPayload(normalized) !== raw) return null;
    return normalized;
  } catch {
    return null;
  }
}

export async function serializeDeviceLifecycleSigningMaterial(
  payload: DeviceLifecyclePayload,
  signerInput: DeviceLifecycleSignerInput,
): Promise<string> {
  const signer = await normalizeSigner(signerInput);
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer,
    payload: JSON.parse(serializeDeviceLifecyclePayload(payload)),
  });
}

export async function signDeviceLifecyclePayload(
  payload: DeviceLifecyclePayload,
  signerInput: DeviceLifecycleSignerInput,
  privateKey: CryptoKey,
): Promise<string> {
  const material = await serializeDeviceLifecycleSigningMaterial(payload, signerInput);
  const signature = await crypto.subtle.sign(ECDSA_SIGN_PARAMS, privateKey, utf8Bytes(material));
  return bufferToBase64url(signature);
}

export async function verifyDeviceLifecyclePayloadSignature(
  payload: DeviceLifecyclePayload,
  signerInput: DeviceLifecycleSignerInput,
  signature: string,
): Promise<boolean> {
  try {
    const material = await serializeDeviceLifecycleSigningMaterial(payload, signerInput);
    const signer = await normalizeSigner(signerInput);
    const publicKey = await crypto.subtle.importKey(
      "raw",
      base64urlToBuffer(signer.signing_public_key),
      ECDSA_ALGO,
      false,
      ["verify"],
    );
    return crypto.subtle.verify(ECDSA_SIGN_PARAMS, publicKey, signatureBytes(signature), utf8Bytes(material));
  } catch {
    return false;
  }
}

export async function createDeviceLifecycleSignatureEnvelope(
  payload: DeviceLifecyclePayload,
  signerInput: DeviceLifecycleSignerInput,
  signature: string,
): Promise<DeviceLifecycleSignatureEnvelope> {
  const signer = await normalizeSigner(signerInput);
  const canonicalSignature = bufferToBase64url(signatureBytes(signature));
  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer,
    payload: JSON.parse(serializeDeviceLifecyclePayload(payload)),
    signature: canonicalSignature,
  };
}

export function serializeDeviceLifecycleSignatureEnvelope(envelope: DeviceLifecycleSignatureEnvelope): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: envelope.signer.account_id,
      device_id: envelope.signer.device_id,
      signing_public_key: envelope.signer.signing_public_key,
    },
    payload: JSON.parse(serializeDeviceLifecyclePayload(envelope.payload)),
    signature: envelope.signature,
  });
}

export async function parseDeviceLifecycleSignatureEnvelope(
  raw: string,
): Promise<DeviceLifecycleSignatureEnvelope | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    if (parsed.v !== DEVICE_LIFECYCLE_VERSION) return null;
    if (parsed.kind !== DEVICE_LIFECYCLE_SIGNATURE_KIND) return null;
    if (parsed.algorithm !== DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM) return null;

    const signerRecord = asRecord(parsed.signer);
    const signer = await normalizeSigner({
      accountId: signerRecord.account_id as string,
      deviceId: signerRecord.device_id as string,
      signingPublicKey: signerRecord.signing_public_key as string,
    });
    const payload = await parseDeviceLifecyclePayload(parsed.payload);
    if (!payload) return null;
    const signature = bufferToBase64url(signatureBytes(parsed.signature as string));

    const envelope: DeviceLifecycleSignatureEnvelope = {
      v: DEVICE_LIFECYCLE_VERSION,
      kind: DEVICE_LIFECYCLE_SIGNATURE_KIND,
      algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
      signer,
      payload,
      signature,
    };
    if (serializeDeviceLifecycleSignatureEnvelope(envelope) !== raw) return null;
    if (!await verifyDeviceLifecyclePayloadSignature(
      payload,
      {
        accountId: signer.account_id,
        deviceId: signer.device_id,
        signingPublicKey: signer.signing_public_key,
      },
      signature,
    )) return null;
    return envelope;
  } catch {
    return null;
  }
}
