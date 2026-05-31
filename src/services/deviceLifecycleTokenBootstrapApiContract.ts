import { IDENTITY_SAFE_ID_PATTERN } from "./identityDeviceValidation.js";
import type {
  DeviceLifecycleTokenBootstrapAction,
  DeviceLifecycleTokenBootstrapChallenge,
} from "./deviceLifecycleTokenBootstrapPolicy.js";
import type {
  DeviceLifecycleTokenBootstrapTransactionResult,
  DeviceLifecycleTokenBootstrapTransactionStatus,
} from "./deviceLifecycleTokenBootstrapTransactionService.js";
import type { DeviceLifecycleTokenDeliveryEnvelope } from "./deviceLifecycleTokenDeliveryEnvelope.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_METHOD = "POST";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH =
  "/api/me/device-lifecycle/token-bootstrap/challenges";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH =
  "/api/me/device-lifecycle/token-bootstrap";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES = 16 * 1024;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC = 60;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX = 5;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX =
  "device_lifecycle_token_bootstrap_api_rate:v1:user:";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS = [
  "app_owned_account_session_auth",
  "telegram_bridge_auth_rejected",
  "bounded_json_body",
  "per_account_rate_limit",
  "canonical_signed_bootstrap_envelope",
  "trusted_signer_ownership",
  "one_time_challenge",
  "fresh_local_confirmation",
  "transactional_token_issue_or_rotate",
  "no_plaintext_linked_device_token",
] as const;

export type DeviceLifecycleTokenBootstrapApiPrecondition =
  typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS[number];

export type DeviceLifecycleTokenBootstrapApiSuccessStatus =
  | "challenge_issued"
  | "token_issued"
  | "token_rotated"
  | "encrypted_token_issued";

export type DeviceLifecycleTokenBootstrapApiErrorCode =
  | "auth_required"
  | "auth_invalid"
  | "bad_payload"
  | "invalid_envelope"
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
  | "delivery_policy_mismatch"
  | "bootstrap_not_enabled"
  | "device_not_found"
  | "token_conflict"
  | "delivery_encryption_failed"
  | "rate_limited"
  | "internal_error";

export interface DeviceLifecycleTokenBootstrapChallengeApiRequest {
  action: DeviceLifecycleTokenBootstrapAction;
  account_id: string;
  requester_device_id: string;
  target_device_id: string;
}

export type DeviceLifecycleTokenBootstrapChallengeApiRequestNormalizationResult =
  | { ok: true; request: DeviceLifecycleTokenBootstrapChallengeApiRequest }
  | { ok: false; error: "bad_payload" };

export type DeviceLifecycleTokenBootstrapSubmitApiRequestNormalizationResult =
  | { ok: true; envelope: string }
  | { ok: false; error: "bad_payload" };

export type DeviceLifecycleTokenBootstrapPublicChallenge =
  Omit<DeviceLifecycleTokenBootstrapChallenge, "consumed_at">;

export interface DeviceLifecycleTokenBootstrapChallengeIssuedResponse {
  ok: true;
  status: "challenge_issued";
  challenge: DeviceLifecycleTokenBootstrapPublicChallenge;
}

export interface DeviceLifecycleTokenBootstrapPlaintextTokenResponse {
  ok: true;
  status: "token_issued" | "token_rotated";
  account_id: string;
  device_id: string;
  token: string;
  issued_at: string;
  expires_at: string;
  delivery: { kind: "same-device-tls"; target_device_id: string };
}

export interface DeviceLifecycleTokenBootstrapEncryptedTokenResponse {
  ok: true;
  status: "encrypted_token_issued";
  account_id: string;
  device_id: string;
  issued_at: string;
  expires_at: string;
  encrypted_token: DeviceLifecycleTokenDeliveryEnvelope;
}

export interface DeviceLifecycleTokenBootstrapApiErrorResponse {
  ok: false;
  error: DeviceLifecycleTokenBootstrapApiErrorCode;
  retry_after_sec?: number;
}

export type DeviceLifecycleTokenBootstrapApiResponse =
  | DeviceLifecycleTokenBootstrapChallengeIssuedResponse
  | DeviceLifecycleTokenBootstrapPlaintextTokenResponse
  | DeviceLifecycleTokenBootstrapEncryptedTokenResponse
  | DeviceLifecycleTokenBootstrapApiErrorResponse;

export interface DeviceLifecycleTokenBootstrapApiHttpResponse {
  httpStatus: number;
  body: DeviceLifecycleTokenBootstrapApiResponse;
}

function utf8ByteLength(value: string): number {
  return Buffer.byteLength(value, "utf8");
}

function normalizeSafeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return IDENTITY_SAFE_ID_PATTERN.test(normalized) ? normalized : null;
}

function normalizeAction(value: unknown): DeviceLifecycleTokenBootstrapAction | null {
  return value === "self-token-issue"
    || value === "self-token-rotate"
    || value === "linked-device-token-issue"
    ? value
    : null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

export function normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest(
  body: unknown,
): DeviceLifecycleTokenBootstrapChallengeApiRequestNormalizationResult {
  const record = asRecord(body);
  if (!record) return { ok: false, error: "bad_payload" };
  if (utf8ByteLength(JSON.stringify(record)) > DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES) {
    return { ok: false, error: "bad_payload" };
  }

  const action = normalizeAction(record.action);
  const accountId = normalizeSafeId(record.account_id);
  const requesterDeviceId = normalizeSafeId(record.requester_device_id);
  const targetDeviceId = normalizeSafeId(record.target_device_id);
  if (!action || !accountId || !requesterDeviceId || !targetDeviceId) {
    return { ok: false, error: "bad_payload" };
  }

  if (
    (action === "self-token-issue" || action === "self-token-rotate")
    && requesterDeviceId !== targetDeviceId
  ) {
    return { ok: false, error: "bad_payload" };
  }
  if (action === "linked-device-token-issue" && requesterDeviceId === targetDeviceId) {
    return { ok: false, error: "bad_payload" };
  }

  return {
    ok: true,
    request: {
      action,
      account_id: accountId,
      requester_device_id: requesterDeviceId,
      target_device_id: targetDeviceId,
    },
  };
}

export function normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest(
  body: unknown,
): DeviceLifecycleTokenBootstrapSubmitApiRequestNormalizationResult {
  const record = asRecord(body);
  if (!record) return { ok: false, error: "bad_payload" };
  if (utf8ByteLength(JSON.stringify(record)) > DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES) {
    return { ok: false, error: "bad_payload" };
  }
  const envelope = record.envelope;
  if (typeof envelope !== "string" || envelope.length === 0) {
    return { ok: false, error: "bad_payload" };
  }
  if (utf8ByteLength(envelope) > DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES) {
    return { ok: false, error: "bad_payload" };
  }
  return { ok: true, envelope };
}

export function deviceLifecycleTokenBootstrapApiHttpStatusForError(
  error: DeviceLifecycleTokenBootstrapApiErrorCode,
): number {
  switch (error) {
    case "auth_required":
    case "auth_invalid":
      return 401;
    case "bad_payload":
    case "invalid_envelope":
    case "signer_payload_mismatch":
      return 400;
    case "signer_not_found":
    case "signing_key_mismatch":
      return 403;
    case "challenge_not_found":
    case "target_not_found":
    case "device_not_found":
      return 404;
    case "signing_key_missing":
    case "challenge_mismatch":
    case "challenge_expired":
    case "challenge_already_used":
    case "confirmation_stale":
    case "target_revoked":
    case "target_payload_mismatch":
    case "target_signing_key_missing":
    case "delivery_policy_mismatch":
    case "bootstrap_not_enabled":
    case "token_conflict":
      return 409;
    case "rate_limited":
      return 429;
    case "delivery_encryption_failed":
      return 503;
    case "internal_error":
      return 500;
    default:
      return 500;
  }
}

export function deviceLifecycleTokenBootstrapApiErrorResponse(
  error: DeviceLifecycleTokenBootstrapApiErrorCode,
  retryAfterSec?: number,
): DeviceLifecycleTokenBootstrapApiHttpResponse {
  const body: DeviceLifecycleTokenBootstrapApiErrorResponse = { ok: false, error };
  if (error === "rate_limited" && retryAfterSec !== undefined) {
    body.retry_after_sec = retryAfterSec;
  }
  return {
    httpStatus: deviceLifecycleTokenBootstrapApiHttpStatusForError(error),
    body,
  };
}

export function deviceLifecycleTokenBootstrapChallengeToApiResponse(
  challenge: DeviceLifecycleTokenBootstrapChallenge,
): DeviceLifecycleTokenBootstrapApiHttpResponse {
  return {
    httpStatus: 200,
    body: {
      ok: true,
      status: "challenge_issued",
      challenge: {
        id: challenge.id,
        nonce: challenge.nonce,
        action: challenge.action,
        account_id: challenge.account_id,
        requester_device_id: challenge.requester_device_id,
        target_device_id: challenge.target_device_id,
        issued_at: challenge.issued_at,
        expires_at: challenge.expires_at,
      },
    },
  };
}

function isoFromMs(value: number): string {
  return new Date(value).toISOString();
}

function transactionStatusToApiError(
  status: Exclude<
    DeviceLifecycleTokenBootstrapTransactionStatus,
    "token_issued" | "token_rotated" | "encrypted_token_issued"
  >,
): DeviceLifecycleTokenBootstrapApiErrorCode {
  return status;
}

export function deviceLifecycleTokenBootstrapTransactionResultToApiResponse(
  result: DeviceLifecycleTokenBootstrapTransactionResult,
): DeviceLifecycleTokenBootstrapApiHttpResponse {
  if (result.status === "token_issued" || result.status === "token_rotated") {
    return {
      httpStatus: 200,
      body: {
        ok: true,
        status: result.status,
        account_id: result.accountId,
        device_id: result.deviceId,
        token: result.token,
        issued_at: isoFromMs(result.issuedAtMs),
        expires_at: isoFromMs(result.expiresAtMs),
        delivery: result.delivery,
      },
    };
  }

  if (result.status === "encrypted_token_issued") {
    return {
      httpStatus: 200,
      body: {
        ok: true,
        status: result.status,
        account_id: result.accountId,
        device_id: result.deviceId,
        issued_at: isoFromMs(result.issuedAtMs),
        expires_at: isoFromMs(result.expiresAtMs),
        encrypted_token: result.encryptedToken,
      },
    };
  }

  return deviceLifecycleTokenBootstrapApiErrorResponse(transactionStatusToApiError(result.status));
}
