import { webcrypto } from "crypto";

import {
  IDENTITY_SAFE_ID_PATTERN,
  RAW_P256_PUBLIC_KEY_BASE64URL_CHARS,
  RAW_P256_PUBLIC_KEY_BYTES,
  RAW_P256_PUBLIC_KEY_PATTERN,
} from "./identityDeviceValidation.js";

export const DEVICE_LIFECYCLE_VERSION = 1;
export const DEVICE_LINK_APPROVAL_KIND = "device-link-approval";
export const DEVICE_REVOKE_KIND = "device-revoke";
export const DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND = "device-lifecycle-signing-material";
export const DEVICE_LIFECYCLE_SIGNATURE_KIND = "device-lifecycle-signature";
export const DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM = "ECDSA-P256-SHA256";

const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const P256_ECDSA_SIGNATURE_BYTES = 64;
const ECDH_ALGO = { name: "ECDH", namedCurve: "P-256" } as const;
const ECDSA_ALGO = { name: "ECDSA", namedCurve: "P-256" } as const;
const ECDSA_VERIFY_PARAMS = { name: "ECDSA", hash: "SHA-256" } as const;

export type DeviceRevokeReason = "user_removed" | "lost" | "replaced";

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

export interface DeviceRevokeEventPayload {
  v: 1;
  kind: typeof DEVICE_REVOKE_KIND;
  account_id: string;
  device_id: string;
  revoked_at: string;
  reason: DeviceRevokeReason;
}

export type DeviceLifecyclePayload = DeviceLinkApprovalPayload | DeviceRevokeEventPayload;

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

function safeId(value: unknown): string {
  if (typeof value !== "string") throw new Error("bad_id");
  const normalized = value.trim();
  if (!IDENTITY_SAFE_ID_PATTERN.test(normalized)) throw new Error("bad_id");
  return normalized;
}

function safeNonce(value: unknown): string {
  if (typeof value !== "string") throw new Error("bad_nonce");
  const normalized = value.trim();
  if (!SAFE_NONCE_RE.test(normalized)) throw new Error("bad_nonce");
  return normalized;
}

function isoTimestamp(value: unknown): string {
  if (typeof value !== "string") throw new Error("bad_timestamp");
  const normalized = value.trim();
  if (!ISO_TIMESTAMP_RE.test(normalized)) throw new Error("bad_timestamp");
  if (Number.isNaN(Date.parse(normalized))) throw new Error("bad_timestamp");
  return normalized;
}

function revokeReason(value: unknown): DeviceRevokeReason {
  if (value === "user_removed" || value === "lost" || value === "replaced") return value;
  throw new Error("bad_reason");
}

async function normalizeRawP256PublicKey(
  value: unknown,
  usage: "ecdh" | "ecdsa",
): Promise<string> {
  if (typeof value !== "string") throw new Error("bad_public_key");
  const normalized = value.trim();
  if (
    normalized.length !== RAW_P256_PUBLIC_KEY_BASE64URL_CHARS
    || !RAW_P256_PUBLIC_KEY_PATTERN.test(normalized)
  ) {
    throw new Error("bad_public_key");
  }
  const raw = Buffer.from(normalized, "base64url");
  if (raw.byteLength !== RAW_P256_PUBLIC_KEY_BYTES || raw[0] !== 0x04) {
    throw new Error("bad_public_key");
  }

  const key = await webcrypto.subtle.importKey(
    "raw",
    raw,
    usage === "ecdsa" ? ECDSA_ALGO : ECDH_ALGO,
    true,
    usage === "ecdsa" ? ["verify"] : [],
  );
  const canonical = await webcrypto.subtle.exportKey("raw", key);
  return Buffer.from(canonical).toString("base64url");
}

function normalizeSignature(value: unknown): string {
  if (typeof value !== "string" || !BASE64URL_RE.test(value)) throw new Error("bad_signature");
  const raw = Buffer.from(value, "base64url");
  if (raw.byteLength !== P256_ECDSA_SIGNATURE_BYTES) throw new Error("bad_signature");
  return raw.toString("base64url");
}

async function normalizeSigner(value: unknown): Promise<DeviceLifecycleSigner> {
  const record = asRecord(value);
  return {
    account_id: safeId(record.account_id),
    device_id: safeId(record.device_id),
    signing_public_key: await normalizeRawP256PublicKey(record.signing_public_key, "ecdsa"),
  };
}

export async function normalizeDeviceLinkApprovalPayload(
  value: unknown,
): Promise<DeviceLinkApprovalPayload> {
  const record = asRecord(value);
  const newDevice = asRecord(record.new_device);
  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LINK_APPROVAL_KIND,
    account_id: safeId(record.account_id),
    approving_device_id: safeId(record.approving_device_id),
    new_device: {
      device_id: safeId(newDevice.device_id),
      identity_public_key: await normalizeRawP256PublicKey(newDevice.identity_public_key, "ecdh"),
      device_public_key: await normalizeRawP256PublicKey(newDevice.device_public_key, "ecdh"),
      signing_public_key: await normalizeRawP256PublicKey(newDevice.signing_public_key, "ecdsa"),
    },
    nonce: safeNonce(record.nonce),
    issued_at: isoTimestamp(record.issued_at),
  };
}

export function normalizeDeviceRevokeEventPayload(value: unknown): DeviceRevokeEventPayload {
  const record = asRecord(value);
  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_REVOKE_KIND,
    account_id: safeId(record.account_id),
    device_id: safeId(record.device_id),
    revoked_at: isoTimestamp(record.revoked_at),
    reason: revokeReason(record.reason),
  };
}

function serializeDeviceLinkApprovalPayload(payload: DeviceLinkApprovalPayload): string {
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

function serializeDeviceRevokeEventPayload(payload: DeviceRevokeEventPayload): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_REVOKE_KIND,
    account_id: payload.account_id,
    device_id: payload.device_id,
    revoked_at: payload.revoked_at,
    reason: payload.reason,
  });
}

export function serializeDeviceLifecyclePayload(payload: DeviceLifecyclePayload): string {
  if (payload.kind === DEVICE_LINK_APPROVAL_KIND) return serializeDeviceLinkApprovalPayload(payload);
  if (payload.kind === DEVICE_REVOKE_KIND) return serializeDeviceRevokeEventPayload(payload);
  throw new Error("unsupported_payload");
}

async function normalizeDeviceLifecyclePayload(value: unknown): Promise<DeviceLifecyclePayload> {
  const kind = asRecord(value).kind;
  if (kind === DEVICE_LINK_APPROVAL_KIND) return normalizeDeviceLinkApprovalPayload(value);
  if (kind === DEVICE_REVOKE_KIND) return normalizeDeviceRevokeEventPayload(value);
  throw new Error("unsupported_payload");
}

export function serializeDeviceLifecycleSigningMaterial(
  payload: DeviceLifecyclePayload,
  signer: DeviceLifecycleSigner,
): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: signer.account_id,
      device_id: signer.device_id,
      signing_public_key: signer.signing_public_key,
    },
    payload: JSON.parse(serializeDeviceLifecyclePayload(payload)),
  });
}

export function serializeDeviceLifecycleSignatureEnvelope(
  envelope: DeviceLifecycleSignatureEnvelope,
): string {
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

export async function verifyDeviceLifecycleSignatureEnvelope(
  envelope: DeviceLifecycleSignatureEnvelope,
): Promise<boolean> {
  try {
    const publicKey = await webcrypto.subtle.importKey(
      "raw",
      Buffer.from(envelope.signer.signing_public_key, "base64url"),
      ECDSA_ALGO,
      false,
      ["verify"],
    );
    const material = serializeDeviceLifecycleSigningMaterial(envelope.payload, envelope.signer);
    return webcrypto.subtle.verify(
      ECDSA_VERIFY_PARAMS,
      publicKey,
      Buffer.from(envelope.signature, "base64url"),
      Buffer.from(material, "utf8"),
    );
  } catch {
    return false;
  }
}

export async function parseDeviceLifecycleSignatureEnvelope(
  raw: string,
): Promise<DeviceLifecycleSignatureEnvelope | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    if (parsed.v !== DEVICE_LIFECYCLE_VERSION) return null;
    if (parsed.kind !== DEVICE_LIFECYCLE_SIGNATURE_KIND) return null;
    if (parsed.algorithm !== DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM) return null;

    const signer = await normalizeSigner(parsed.signer);
    const payload = await normalizeDeviceLifecyclePayload(parsed.payload);
    const signature = normalizeSignature(parsed.signature);
    const envelope: DeviceLifecycleSignatureEnvelope = {
      v: DEVICE_LIFECYCLE_VERSION,
      kind: DEVICE_LIFECYCLE_SIGNATURE_KIND,
      algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
      signer,
      payload,
      signature,
    };

    if (serializeDeviceLifecycleSignatureEnvelope(envelope) !== raw) return null;
    if (!await verifyDeviceLifecycleSignatureEnvelope(envelope)) return null;
    return envelope;
  } catch {
    return null;
  }
}
