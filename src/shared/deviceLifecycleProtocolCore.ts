import { webcrypto } from "crypto";

import {
  IDENTITY_SAFE_ID_PATTERN,
  normalizeIdentityDeviceRegistration,
  normalizeIdentityDeviceSigningPublicKey,
} from "../services/identityDeviceValidation.js";

export const SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION = 1;

export const SHARED_DEVICE_LIFECYCLE_VERSION = 1;
export const SHARED_DEVICE_LINK_APPROVAL_KIND = "device-link-approval";
export const SHARED_DEVICE_REVOKE_KIND = "device-revoke";
export const SHARED_DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND = "device-lifecycle-signing-material";
export const SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND = "device-lifecycle-signature";
export const SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM = "ECDSA-P256-SHA256";

export type SharedDeviceRevokeReason = "user_removed" | "lost" | "replaced";

export interface SharedDeviceLinkApprovalInput {
  accountId?: string;
  account_id?: string;
  approvingDeviceId?: string;
  approving_device_id?: string;
  newDeviceId?: string;
  new_device_id?: string;
  newIdentityPublicKey?: string;
  new_identity_public_key?: string;
  newDevicePublicKey?: string;
  new_device_public_key?: string;
  newSigningPublicKey?: string;
  new_signing_public_key?: string;
  nonce: string;
  issuedAt?: string;
  issued_at?: string;
}

export interface SharedDeviceRevokeEventInput {
  accountId?: string;
  account_id?: string;
  deviceId?: string;
  device_id?: string;
  revokedAt?: string;
  revoked_at?: string;
  reason: SharedDeviceRevokeReason;
}

export interface SharedDeviceLinkApprovalPayload {
  v: 1;
  kind: typeof SHARED_DEVICE_LINK_APPROVAL_KIND;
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

export interface SharedDeviceRevokeEventPayload {
  v: 1;
  kind: typeof SHARED_DEVICE_REVOKE_KIND;
  account_id: string;
  device_id: string;
  revoked_at: string;
  reason: SharedDeviceRevokeReason;
}

export type SharedDeviceLifecyclePayload =
  | SharedDeviceLinkApprovalPayload
  | SharedDeviceRevokeEventPayload;

export interface SharedDeviceLifecycleSignerInput {
  accountId?: string;
  account_id?: string;
  deviceId?: string;
  device_id?: string;
  signingPublicKey?: string;
  signing_public_key?: string;
}

export interface SharedDeviceLifecycleSigner {
  account_id: string;
  device_id: string;
  signing_public_key: string;
}

export interface SharedDeviceLifecycleSignatureEnvelope {
  v: 1;
  kind: typeof SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND;
  algorithm: typeof SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM;
  signer: SharedDeviceLifecycleSigner;
  payload: SharedDeviceLifecyclePayload;
  signature: string;
}

const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const P256_ECDSA_SIGNATURE_BYTES = 64;
const ECDSA_ALGO = { name: "ECDSA", namedCurve: "P-256" } as const;
const ECDSA_VERIFY_PARAMS = { name: "ECDSA", hash: "SHA-256" } as const;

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

function revokeReason(value: unknown): SharedDeviceRevokeReason {
  if (value === "user_removed" || value === "lost" || value === "replaced") return value;
  throw new Error("bad_reason");
}

function normalizeSignature(value: unknown): string {
  if (typeof value !== "string" || !BASE64URL_RE.test(value)) throw new Error("bad_signature");
  const raw = Buffer.from(value, "base64url");
  if (raw.byteLength !== P256_ECDSA_SIGNATURE_BYTES) throw new Error("bad_signature");
  return raw.toString("base64url");
}

function utf8Bytes(value: string): Buffer {
  return Buffer.from(value, "utf8");
}

export async function normalizeSharedDeviceLifecycleSigner(
  value: SharedDeviceLifecycleSignerInput | unknown,
): Promise<SharedDeviceLifecycleSigner> {
  const record = asRecord(value);
  return {
    account_id: safeId(record.account_id ?? record.accountId),
    device_id: safeId(record.device_id ?? record.deviceId),
    signing_public_key: await normalizeIdentityDeviceSigningPublicKey(
      record.signing_public_key ?? record.signingPublicKey,
    ),
  };
}

export async function createSharedDeviceLinkApprovalPayload(
  input: SharedDeviceLinkApprovalInput,
): Promise<SharedDeviceLinkApprovalPayload> {
  const accountId = safeId(input.account_id ?? input.accountId);
  const newDevice = await normalizeIdentityDeviceRegistration({
    account_id: accountId,
    device_id: input.new_device_id ?? input.newDeviceId,
    identity_public_key: input.new_identity_public_key ?? input.newIdentityPublicKey,
    device_public_key: input.new_device_public_key ?? input.newDevicePublicKey,
    signing_public_key: input.new_signing_public_key ?? input.newSigningPublicKey,
  });

  if (!newDevice.signing_public_key) throw new Error("bad_public_key");

  return {
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_LINK_APPROVAL_KIND,
    account_id: accountId,
    approving_device_id: safeId(input.approving_device_id ?? input.approvingDeviceId),
    new_device: {
      device_id: newDevice.device_id,
      identity_public_key: newDevice.identity_public_key,
      device_public_key: newDevice.device_public_key,
      signing_public_key: newDevice.signing_public_key,
    },
    nonce: safeNonce(input.nonce),
    issued_at: isoTimestamp(input.issued_at ?? input.issuedAt),
  };
}

export function createSharedDeviceRevokeEventPayload(
  input: SharedDeviceRevokeEventInput,
): SharedDeviceRevokeEventPayload {
  return {
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_REVOKE_KIND,
    account_id: safeId(input.account_id ?? input.accountId),
    device_id: safeId(input.device_id ?? input.deviceId),
    revoked_at: isoTimestamp(input.revoked_at ?? input.revokedAt),
    reason: revokeReason(input.reason),
  };
}

export function serializeSharedDeviceLinkApprovalPayload(
  payload: SharedDeviceLinkApprovalPayload,
): string {
  return JSON.stringify({
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_LINK_APPROVAL_KIND,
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

export function serializeSharedDeviceRevokeEventPayload(
  payload: SharedDeviceRevokeEventPayload,
): string {
  return JSON.stringify({
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_REVOKE_KIND,
    account_id: payload.account_id,
    device_id: payload.device_id,
    revoked_at: payload.revoked_at,
    reason: payload.reason,
  });
}

export function serializeSharedDeviceLifecyclePayload(
  payload: SharedDeviceLifecyclePayload,
): string {
  if (payload.kind === SHARED_DEVICE_LINK_APPROVAL_KIND) {
    return serializeSharedDeviceLinkApprovalPayload(payload);
  }
  if (payload.kind === SHARED_DEVICE_REVOKE_KIND) {
    return serializeSharedDeviceRevokeEventPayload(payload);
  }
  throw new Error("unsupported_payload");
}

export async function parseSharedDeviceLinkApprovalPayload(
  raw: string,
): Promise<SharedDeviceLinkApprovalPayload | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    const newDevice = asRecord(parsed.new_device);
    const normalized = await createSharedDeviceLinkApprovalPayload({
      account_id: parsed.account_id as string,
      approving_device_id: parsed.approving_device_id as string,
      new_device_id: newDevice.device_id as string,
      new_identity_public_key: newDevice.identity_public_key as string,
      new_device_public_key: newDevice.device_public_key as string,
      new_signing_public_key: newDevice.signing_public_key as string,
      nonce: parsed.nonce as string,
      issued_at: parsed.issued_at as string,
    });
    return serializeSharedDeviceLinkApprovalPayload(normalized) === raw ? normalized : null;
  } catch {
    return null;
  }
}

export function parseSharedDeviceRevokeEventPayload(
  raw: string,
): SharedDeviceRevokeEventPayload | null {
  try {
    const parsed = asRecord(JSON.parse(raw));
    const normalized = createSharedDeviceRevokeEventPayload({
      account_id: parsed.account_id as string,
      device_id: parsed.device_id as string,
      revoked_at: parsed.revoked_at as string,
      reason: parsed.reason as SharedDeviceRevokeReason,
    });
    return serializeSharedDeviceRevokeEventPayload(normalized) === raw ? normalized : null;
  } catch {
    return null;
  }
}

async function normalizeSharedDeviceLifecyclePayload(
  value: unknown,
): Promise<SharedDeviceLifecyclePayload> {
  const kind = asRecord(value).kind;
  if (kind === SHARED_DEVICE_LINK_APPROVAL_KIND) {
    const raw = JSON.stringify(value);
    const payload = await parseSharedDeviceLinkApprovalPayload(raw);
    if (!payload) throw new Error("unsupported_payload");
    return payload;
  }
  if (kind === SHARED_DEVICE_REVOKE_KIND) {
    const raw = JSON.stringify(value);
    const payload = parseSharedDeviceRevokeEventPayload(raw);
    if (!payload) throw new Error("unsupported_payload");
    return payload;
  }
  throw new Error("unsupported_payload");
}

export function serializeSharedDeviceLifecycleSigningMaterial(
  payload: SharedDeviceLifecyclePayload,
  signer: SharedDeviceLifecycleSigner,
): string {
  return JSON.stringify({
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_LIFECYCLE_SIGNING_MATERIAL_KIND,
    algorithm: SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: signer.account_id,
      device_id: signer.device_id,
      signing_public_key: signer.signing_public_key,
    },
    payload: JSON.parse(serializeSharedDeviceLifecyclePayload(payload)),
  });
}

export async function createSharedDeviceLifecycleSignatureEnvelope(
  payload: SharedDeviceLifecyclePayload,
  signerInput: SharedDeviceLifecycleSignerInput,
  signature: string,
): Promise<SharedDeviceLifecycleSignatureEnvelope> {
  const signer = await normalizeSharedDeviceLifecycleSigner(signerInput);
  return {
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND,
    algorithm: SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer,
    payload: JSON.parse(serializeSharedDeviceLifecyclePayload(payload)),
    signature: normalizeSignature(signature),
  };
}

export function serializeSharedDeviceLifecycleSignatureEnvelope(
  envelope: SharedDeviceLifecycleSignatureEnvelope,
): string {
  return JSON.stringify({
    v: SHARED_DEVICE_LIFECYCLE_VERSION,
    kind: SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND,
    algorithm: SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: envelope.signer.account_id,
      device_id: envelope.signer.device_id,
      signing_public_key: envelope.signer.signing_public_key,
    },
    payload: JSON.parse(serializeSharedDeviceLifecyclePayload(envelope.payload)),
    signature: envelope.signature,
  });
}

export async function verifySharedDeviceLifecycleSignatureEnvelope(
  envelope: SharedDeviceLifecycleSignatureEnvelope,
): Promise<boolean> {
  try {
    const publicKey = await webcrypto.subtle.importKey(
      "raw",
      Buffer.from(envelope.signer.signing_public_key, "base64url"),
      ECDSA_ALGO,
      false,
      ["verify"],
    );
    const material = serializeSharedDeviceLifecycleSigningMaterial(envelope.payload, envelope.signer);
    return webcrypto.subtle.verify(
      ECDSA_VERIFY_PARAMS,
      publicKey,
      Buffer.from(envelope.signature, "base64url"),
      utf8Bytes(material),
    );
  } catch {
    return false;
  }
}

export async function parseSharedDeviceLifecycleSignatureEnvelope(
  raw: string,
): Promise<SharedDeviceLifecycleSignatureEnvelope | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    if (parsed.v !== SHARED_DEVICE_LIFECYCLE_VERSION) return null;
    if (parsed.kind !== SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND) return null;
    if (parsed.algorithm !== SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM) return null;

    const signer = await normalizeSharedDeviceLifecycleSigner(parsed.signer);
    const payload = await normalizeSharedDeviceLifecyclePayload(parsed.payload);
    const signature = normalizeSignature(parsed.signature);
    const envelope: SharedDeviceLifecycleSignatureEnvelope = {
      v: SHARED_DEVICE_LIFECYCLE_VERSION,
      kind: SHARED_DEVICE_LIFECYCLE_SIGNATURE_KIND,
      algorithm: SHARED_DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
      signer,
      payload,
      signature,
    };

    if (serializeSharedDeviceLifecycleSignatureEnvelope(envelope) !== raw) return null;
    return await verifySharedDeviceLifecycleSignatureEnvelope(envelope) ? envelope : null;
  } catch {
    return null;
  }
}
