import { webcrypto } from "crypto";

import {
  IDENTITY_SAFE_ID_PATTERN,
  RAW_P256_PUBLIC_KEY_BASE64URL_CHARS,
  RAW_P256_PUBLIC_KEY_BYTES,
  RAW_P256_PUBLIC_KEY_PATTERN,
} from "./identityDeviceValidation.js";
import {
  DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
  DEVICE_LIFECYCLE_VERSION,
  type DeviceLifecycleSigner,
} from "./deviceLifecycleEventValidation.js";
import type { IdentityDeviceRecord } from "./identityDeviceService.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PAYLOAD_KIND = "device-lifecycle-token-bootstrap";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNING_MATERIAL_KIND =
  "device-lifecycle-token-bootstrap-signing-material";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND =
  "device-lifecycle-token-bootstrap-signature";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS = 5 * 60 * 1000;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CLOCK_SKEW_MS = 30_000;

export type DeviceLifecycleTokenBootstrapAction =
  | "self-token-issue"
  | "self-token-rotate"
  | "linked-device-token-issue";

export type DeviceLifecycleTokenBootstrapUserConfirmationKind =
  | "native-local-auth"
  | "explicit-confirm";

export type DeviceLifecycleTokenBootstrapDelivery =
  | {
      kind: "same-device-tls";
      target_device_id: string;
    }
  | {
      kind: "target-device-encrypted";
      target_device_id: string;
      device_public_key: string;
      encryption: "ECDH-P256-AES-GCM-SHA256";
    };

export interface DeviceLifecycleTokenBootstrapChallengeReference {
  id: string;
  nonce: string;
}

export interface DeviceLifecycleTokenBootstrapUserConfirmation {
  kind: DeviceLifecycleTokenBootstrapUserConfirmationKind;
  confirmed_at: string;
  nonce: string;
}

export interface DeviceLifecycleTokenBootstrapPayload {
  v: 1;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PAYLOAD_KIND;
  action: DeviceLifecycleTokenBootstrapAction;
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
  challenge: DeviceLifecycleTokenBootstrapChallengeReference;
  delivery: DeviceLifecycleTokenBootstrapDelivery;
  user_confirmation: DeviceLifecycleTokenBootstrapUserConfirmation;
}

export interface DeviceLifecycleTokenBootstrapSignatureEnvelope {
  v: 1;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND;
  algorithm: typeof DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM;
  signer: DeviceLifecycleSigner;
  payload: DeviceLifecycleTokenBootstrapPayload;
  signature: string;
}

export interface DeviceLifecycleTokenBootstrapChallenge {
  id: string;
  nonce: string;
  action: DeviceLifecycleTokenBootstrapAction;
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
  issued_at: string;
  expires_at: string;
  consumed_at?: string | null;
}

export type DeviceLifecycleTokenBootstrapDecisionStatus =
  | "allowed"
  | "signer_payload_mismatch"
  | "signer_not_found"
  | "signing_key_missing"
  | "signing_key_mismatch"
  | "challenge_not_found"
  | "challenge_mismatch"
  | "challenge_expired"
  | "challenge_already_used"
  | "confirmation_stale"
  | "target_not_found"
  | "target_revoked"
  | "target_payload_mismatch"
  | "target_signing_key_missing"
  | "delivery_policy_mismatch";

export type DeviceLifecycleTokenBootstrapDecision =
  | {
      status: "allowed";
      action: DeviceLifecycleTokenBootstrapAction;
      userId: number;
      accountId: string;
      requesterDeviceId: string;
      targetDeviceId: string;
      tokenPlaintextAllowed: boolean;
      delivery: DeviceLifecycleTokenBootstrapDelivery;
    }
  | { status: Exclude<DeviceLifecycleTokenBootstrapDecisionStatus, "allowed"> };

export interface DeviceLifecycleTokenBootstrapEvaluationContext {
  nowMs: number;
  signerDevice: IdentityDeviceRecord | null;
  targetDevice: IdentityDeviceRecord | null;
  challenge: DeviceLifecycleTokenBootstrapChallenge | null;
}

const SAFE_NONCE_RE = /^[A-Za-z0-9_-]{16,128}$/;
const ISO_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
const P256_ECDSA_SIGNATURE_BYTES = 64;
const ECDSA_ALGO = { name: "ECDSA", namedCurve: "P-256" } as const;
const ECDH_ALGO = { name: "ECDH", namedCurve: "P-256" } as const;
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

function bootstrapAction(value: unknown): DeviceLifecycleTokenBootstrapAction {
  if (
    value === "self-token-issue"
    || value === "self-token-rotate"
    || value === "linked-device-token-issue"
  ) {
    return value;
  }
  throw new Error("bad_action");
}

function userConfirmationKind(value: unknown): DeviceLifecycleTokenBootstrapUserConfirmationKind {
  if (value === "native-local-auth" || value === "explicit-confirm") return value;
  throw new Error("bad_confirmation_kind");
}

async function normalizeRawP256PublicKey(value: unknown, usage: "ecdh" | "ecdsa"): Promise<string> {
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

function normalizeChallengeReference(value: unknown): DeviceLifecycleTokenBootstrapChallengeReference {
  const record = asRecord(value);
  return {
    id: safeId(record.id),
    nonce: safeNonce(record.nonce),
  };
}

async function normalizeDelivery(value: unknown): Promise<DeviceLifecycleTokenBootstrapDelivery> {
  const record = asRecord(value);
  const kind = record.kind;
  if (kind === "same-device-tls") {
    return {
      kind,
      target_device_id: safeId(record.target_device_id),
    };
  }

  if (kind === "target-device-encrypted") {
    if (record.encryption !== "ECDH-P256-AES-GCM-SHA256") {
      throw new Error("bad_delivery_encryption");
    }
    return {
      kind,
      target_device_id: safeId(record.target_device_id),
      device_public_key: await normalizeRawP256PublicKey(record.device_public_key, "ecdh"),
      encryption: "ECDH-P256-AES-GCM-SHA256",
    };
  }

  throw new Error("bad_delivery");
}

function normalizeUserConfirmation(value: unknown): DeviceLifecycleTokenBootstrapUserConfirmation {
  const record = asRecord(value);
  return {
    kind: userConfirmationKind(record.kind),
    confirmed_at: isoTimestamp(record.confirmed_at),
    nonce: safeNonce(record.nonce),
  };
}

export async function normalizeDeviceLifecycleTokenBootstrapPayload(
  value: unknown,
): Promise<DeviceLifecycleTokenBootstrapPayload> {
  const record = asRecord(value);
  const targetDeviceId = safeId(record.target_device_id);
  const delivery = await normalizeDelivery(record.delivery);
  if (delivery.target_device_id !== targetDeviceId) {
    throw new Error("delivery_target_mismatch");
  }

  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PAYLOAD_KIND,
    action: bootstrapAction(record.action),
    account_id: safeId(record.account_id),
    requester_device_id: safeId(record.requester_device_id),
    target_device_id: targetDeviceId,
    challenge: normalizeChallengeReference(record.challenge),
    delivery,
    user_confirmation: normalizeUserConfirmation(record.user_confirmation),
  };
}

export function serializeDeviceLifecycleTokenBootstrapPayload(
  payload: DeviceLifecycleTokenBootstrapPayload,
): string {
  const base = {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PAYLOAD_KIND,
    action: payload.action,
    account_id: payload.account_id,
    requester_device_id: payload.requester_device_id,
    target_device_id: payload.target_device_id,
    challenge: {
      id: payload.challenge.id,
      nonce: payload.challenge.nonce,
    },
    delivery: payload.delivery.kind === "same-device-tls"
      ? {
        kind: "same-device-tls",
        target_device_id: payload.delivery.target_device_id,
      }
      : {
        kind: "target-device-encrypted",
        target_device_id: payload.delivery.target_device_id,
        device_public_key: payload.delivery.device_public_key,
        encryption: "ECDH-P256-AES-GCM-SHA256",
      },
    user_confirmation: {
      kind: payload.user_confirmation.kind,
      confirmed_at: payload.user_confirmation.confirmed_at,
      nonce: payload.user_confirmation.nonce,
    },
  };
  return JSON.stringify(base);
}

export function serializeDeviceLifecycleTokenBootstrapSigningMaterial(
  payload: DeviceLifecycleTokenBootstrapPayload,
  signer: DeviceLifecycleSigner,
): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNING_MATERIAL_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: signer.account_id,
      device_id: signer.device_id,
      signing_public_key: signer.signing_public_key,
    },
    payload: JSON.parse(serializeDeviceLifecycleTokenBootstrapPayload(payload)),
  });
}

export function serializeDeviceLifecycleTokenBootstrapSignatureEnvelope(
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
): string {
  return JSON.stringify({
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: {
      account_id: envelope.signer.account_id,
      device_id: envelope.signer.device_id,
      signing_public_key: envelope.signer.signing_public_key,
    },
    payload: JSON.parse(serializeDeviceLifecycleTokenBootstrapPayload(envelope.payload)),
    signature: envelope.signature,
  });
}

export async function verifyDeviceLifecycleTokenBootstrapSignatureEnvelope(
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
): Promise<boolean> {
  try {
    const publicKey = await webcrypto.subtle.importKey(
      "raw",
      Buffer.from(envelope.signer.signing_public_key, "base64url"),
      ECDSA_ALGO,
      false,
      ["verify"],
    );
    const material = serializeDeviceLifecycleTokenBootstrapSigningMaterial(envelope.payload, envelope.signer);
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

export async function parseDeviceLifecycleTokenBootstrapSignatureEnvelope(
  raw: string,
): Promise<DeviceLifecycleTokenBootstrapSignatureEnvelope | null> {
  try {
    const parsed = asRecord(JSON.parse(raw));
    if (parsed.v !== DEVICE_LIFECYCLE_VERSION) return null;
    if (parsed.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND) return null;
    if (parsed.algorithm !== DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM) return null;

    const signer = await normalizeSigner(parsed.signer);
    const payload = await normalizeDeviceLifecycleTokenBootstrapPayload(parsed.payload);
    const signature = normalizeSignature(parsed.signature);
    const envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope = {
      v: DEVICE_LIFECYCLE_VERSION,
      kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
      algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
      signer,
      payload,
      signature,
    };

    if (serializeDeviceLifecycleTokenBootstrapSignatureEnvelope(envelope) !== raw) return null;
    if (!await verifyDeviceLifecycleTokenBootstrapSignatureEnvelope(envelope)) return null;
    return envelope;
  } catch {
    return null;
  }
}

function signerMatchesPayload(envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope): boolean {
  return (
    envelope.signer.account_id === envelope.payload.account_id
    && envelope.signer.device_id === envelope.payload.requester_device_id
  );
}

function challengeMatchesPayload(
  challenge: DeviceLifecycleTokenBootstrapChallenge,
  payload: DeviceLifecycleTokenBootstrapPayload,
): boolean {
  return (
    challenge.id === payload.challenge.id
    && challenge.nonce === payload.challenge.nonce
    && challenge.action === payload.action
    && challenge.account_id === payload.account_id
    && challenge.requester_device_id === payload.requester_device_id
    && challenge.target_device_id === payload.target_device_id
  );
}

function isExpired(expiresAt: string, nowMs: number): boolean {
  const expiresAtMs = Date.parse(expiresAt);
  return !Number.isFinite(expiresAtMs) || expiresAtMs <= nowMs;
}

function confirmationIsFresh(
  confirmedAt: string,
  challengeIssuedAt: string,
  nowMs: number,
): boolean {
  const confirmedAtMs = Date.parse(confirmedAt);
  const challengeIssuedAtMs = Date.parse(challengeIssuedAt);
  if (!Number.isFinite(confirmedAtMs) || !Number.isFinite(challengeIssuedAtMs)) return false;
  if (confirmedAtMs + DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CLOCK_SKEW_MS < challengeIssuedAtMs) return false;
  if (confirmedAtMs - DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CLOCK_SKEW_MS > nowMs) return false;
  return nowMs - confirmedAtMs <= DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS;
}

function deviceMatchesClaim(
  device: IdentityDeviceRecord,
  userId: number,
  accountId: string,
  deviceId: string,
): boolean {
  return (
    device.user_id === userId
    && device.account_id === accountId
    && device.device_id === deviceId
  );
}

function sameDeviceAction(action: DeviceLifecycleTokenBootstrapAction): boolean {
  return action === "self-token-issue" || action === "self-token-rotate";
}

export function evaluateDeviceLifecycleTokenBootstrap(
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  context: DeviceLifecycleTokenBootstrapEvaluationContext,
): DeviceLifecycleTokenBootstrapDecision {
  if (!signerMatchesPayload(envelope)) {
    return { status: "signer_payload_mismatch" };
  }

  const { payload } = envelope;
  const signerDevice = context.signerDevice;
  if (!signerDevice || signerDevice.revoked_at) {
    return { status: "signer_not_found" };
  }
  if (!deviceMatchesClaim(signerDevice, signerDevice.user_id, payload.account_id, payload.requester_device_id)) {
    return { status: "signer_not_found" };
  }
  if (!signerDevice.signing_public_key) {
    return { status: "signing_key_missing" };
  }
  if (signerDevice.signing_public_key !== envelope.signer.signing_public_key) {
    return { status: "signing_key_mismatch" };
  }

  if (!context.challenge) {
    return { status: "challenge_not_found" };
  }
  if (context.challenge.consumed_at) {
    return { status: "challenge_already_used" };
  }
  if (!challengeMatchesPayload(context.challenge, payload)) {
    return { status: "challenge_mismatch" };
  }
  if (isExpired(context.challenge.expires_at, context.nowMs)) {
    return { status: "challenge_expired" };
  }
  if (!confirmationIsFresh(payload.user_confirmation.confirmed_at, context.challenge.issued_at, context.nowMs)) {
    return { status: "confirmation_stale" };
  }

  const targetDevice = context.targetDevice;
  if (!targetDevice) {
    return { status: "target_not_found" };
  }
  if (targetDevice.revoked_at) {
    return { status: "target_revoked" };
  }
  if (!deviceMatchesClaim(targetDevice, signerDevice.user_id, payload.account_id, payload.target_device_id)) {
    return { status: "target_payload_mismatch" };
  }
  if (!targetDevice.signing_public_key) {
    return { status: "target_signing_key_missing" };
  }

  if (sameDeviceAction(payload.action)) {
    const isSameDevice = payload.requester_device_id === payload.target_device_id;
    const isSameDeviceDelivery = payload.delivery.kind === "same-device-tls"
      && payload.delivery.target_device_id === payload.target_device_id;
    if (!isSameDevice || !isSameDeviceDelivery) {
      return { status: "delivery_policy_mismatch" };
    }
    return {
      status: "allowed",
      action: payload.action,
      userId: signerDevice.user_id,
      accountId: payload.account_id,
      requesterDeviceId: payload.requester_device_id,
      targetDeviceId: payload.target_device_id,
      tokenPlaintextAllowed: true,
      delivery: payload.delivery,
    };
  }

  const isLinkedDeviceDelivery = payload.requester_device_id !== payload.target_device_id
    && payload.delivery.kind === "target-device-encrypted"
    && payload.delivery.target_device_id === payload.target_device_id
    && payload.delivery.device_public_key === targetDevice.device_public_key;

  if (!isLinkedDeviceDelivery) {
    return { status: "delivery_policy_mismatch" };
  }

  return {
    status: "allowed",
    action: payload.action,
    userId: signerDevice.user_id,
    accountId: payload.account_id,
    requesterDeviceId: payload.requester_device_id,
    targetDeviceId: payload.target_device_id,
    tokenPlaintextAllowed: false,
    delivery: payload.delivery,
  };
}
