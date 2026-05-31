import type {
  DeviceLifecycleMutationAppliedResult,
  DeviceLifecycleMutationNoopResult,
  DeviceLifecycleMutationResult,
  DeviceLifecycleMutationStatus,
} from "./deviceLifecycleMutationService.js";
import {
  deviceLifecycleKeyRotationFanoutMatchesMutation,
  type DeviceLifecycleKeyRotationFanoutResult,
} from "./deviceLifecycleKeyRotationFanout.js";
import {
  deviceLifecycleContactWarningFromStateDecision,
  type DeviceLifecycleContactWarningPlan,
} from "./deviceLifecycleContactWarningPolicy.js";

export const DEVICE_LIFECYCLE_API_METHOD = "POST";
export const DEVICE_LIFECYCLE_API_PATH = "/api/me/device-lifecycle/events";
export const DEVICE_LIFECYCLE_API_MAX_ENVELOPE_BYTES = 16 * 1024;
export const DEVICE_LIFECYCLE_API_RATE_LIMIT_WINDOW_SEC = 60;
export const DEVICE_LIFECYCLE_API_RATE_LIMIT_MAX = 10;

export const DEVICE_LIFECYCLE_API_PRECONDITIONS = [
  "app_owned_account_auth",
  "authenticated_account_matches_mutation_user",
  "bounded_json_body",
  "per_account_rate_limit",
  "canonical_signed_lifecycle_envelope",
  "trusted_signer_ownership",
  "transactional_state_mutation",
  "key_rotation_fanout_gate",
  "contact_warning_policy",
] as const;

export type DeviceLifecycleApiPrecondition = typeof DEVICE_LIFECYCLE_API_PRECONDITIONS[number];

export type DeviceLifecycleApiAcceptedStatus =
  | "device_activated"
  | "device_revoked"
  | "replay";

export type DeviceLifecycleApiErrorCode =
  | "auth_required"
  | "auth_invalid"
  | "bad_payload"
  | "invalid_envelope"
  | "signer_not_found"
  | "signing_key_missing"
  | "signing_key_mismatch"
  | "signer_payload_mismatch"
  | "target_not_found"
  | "target_revoked"
  | "target_key_mismatch"
  | "account_identity_key_mismatch"
  | "target_payload_mismatch"
  | "rate_limited"
  | "key_rotation_unavailable"
  | "internal_error";

export interface DeviceLifecycleApiKeyRotationPlan {
  required: boolean;
  reason?: "device_linked" | "device_revoked";
  account_id?: string;
  device_id?: string;
}

export type DeviceLifecycleApiContactWarningPlan = Extract<
  DeviceLifecycleContactWarningPlan,
  { status: "visible_warning" }
>;

export interface DeviceLifecycleApiSuccessResponse {
  ok: true;
  status: DeviceLifecycleApiAcceptedStatus;
  event_hash: string;
  target_device_id: string;
  key_rotation: DeviceLifecycleApiKeyRotationPlan;
  contact_warning?: DeviceLifecycleApiContactWarningPlan;
}

export interface DeviceLifecycleApiErrorResponse {
  ok: false;
  error: DeviceLifecycleApiErrorCode;
  retry_after_sec?: number;
}

export type DeviceLifecycleApiResponse =
  | DeviceLifecycleApiSuccessResponse
  | DeviceLifecycleApiErrorResponse;

export interface DeviceLifecycleApiHttpResponse {
  httpStatus: number;
  body: DeviceLifecycleApiResponse;
}

export type DeviceLifecycleApiRequestNormalizationResult =
  | { ok: true; envelope: string }
  | { ok: false; error: "bad_payload" };

function utf8ByteLength(value: string): number {
  return Buffer.byteLength(value, "utf8");
}

export function normalizeDeviceLifecycleApiRequest(
  body: unknown,
): DeviceLifecycleApiRequestNormalizationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "bad_payload" };
  }
  const envelope = (body as Record<string, unknown>).envelope;
  if (typeof envelope !== "string" || envelope.length === 0) {
    return { ok: false, error: "bad_payload" };
  }
  if (utf8ByteLength(envelope) > DEVICE_LIFECYCLE_API_MAX_ENVELOPE_BYTES) {
    return { ok: false, error: "bad_payload" };
  }
  return { ok: true, envelope };
}

export function deviceLifecycleApiHttpStatusForError(
  error: DeviceLifecycleApiErrorCode,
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
    case "target_not_found":
      return 404;
    case "signing_key_missing":
    case "target_revoked":
    case "target_key_mismatch":
    case "account_identity_key_mismatch":
    case "target_payload_mismatch":
      return 409;
    case "rate_limited":
      return 429;
    case "key_rotation_unavailable":
      return 503;
    case "internal_error":
      return 500;
    default:
      return 500;
  }
}

export function deviceLifecycleApiErrorResponse(
  error: DeviceLifecycleApiErrorCode,
  retryAfterSec?: number,
): DeviceLifecycleApiHttpResponse {
  const body: DeviceLifecycleApiErrorResponse = { ok: false, error };
  if (error === "rate_limited" && retryAfterSec !== undefined) {
    body.retry_after_sec = retryAfterSec;
  }
  return {
    httpStatus: deviceLifecycleApiHttpStatusForError(error),
    body,
  };
}

function keyRotationForAppliedApi(
  result: DeviceLifecycleMutationAppliedResult,
): DeviceLifecycleApiKeyRotationPlan {
  return {
    required: result.decision.keyRotation.required,
    reason: result.decision.keyRotation.reason,
    account_id: result.decision.keyRotation.account_id,
    device_id: result.decision.keyRotation.device_id,
  };
}

function contactWarningForAppliedApi(
  result: DeviceLifecycleMutationAppliedResult,
): DeviceLifecycleApiContactWarningPlan | null {
  const warning = deviceLifecycleContactWarningFromStateDecision(result.decision);
  return warning?.status === "visible_warning" ? warning : null;
}

function replaySuccessResponse(
  result: DeviceLifecycleMutationNoopResult,
): DeviceLifecycleApiHttpResponse {
  return {
    httpStatus: 200,
    body: {
      ok: true,
      status: "replay",
      event_hash: result.intake.event.event_hash,
      target_device_id: result.intake.event.target_device_id,
      key_rotation: { required: false },
    },
  };
}

function mutationStatusToApiError(
  status: Exclude<DeviceLifecycleMutationStatus, DeviceLifecycleApiAcceptedStatus>,
): DeviceLifecycleApiErrorCode {
  return status;
}

export function deviceLifecycleMutationResultToApiResponse(
  result: DeviceLifecycleMutationResult,
): DeviceLifecycleApiHttpResponse {
  if (result.status === "device_activated" || result.status === "device_revoked") {
    const contactWarning = contactWarningForAppliedApi(result);
    if (!contactWarning) {
      return deviceLifecycleApiErrorResponse("internal_error");
    }

    return {
      httpStatus: 200,
      body: {
        ok: true,
        status: result.status,
        event_hash: result.intake.event.event_hash,
        target_device_id: result.intake.event.target_device_id,
        key_rotation: keyRotationForAppliedApi(result),
        contact_warning: contactWarning,
      },
    };
  }

  if (result.status === "replay") {
    return replaySuccessResponse(result);
  }

  return deviceLifecycleApiErrorResponse(mutationStatusToApiError(result.status));
}

export function deviceLifecycleMutationResultToApiResponseWithFanout(
  result: DeviceLifecycleMutationResult,
  fanout: DeviceLifecycleKeyRotationFanoutResult,
): DeviceLifecycleApiHttpResponse {
  if (
    (result.status === "device_activated" || result.status === "device_revoked")
    && result.decision.keyRotation.required
    && !deviceLifecycleKeyRotationFanoutMatchesMutation(result, fanout)
  ) {
    return deviceLifecycleApiErrorResponse("key_rotation_unavailable");
  }

  return deviceLifecycleMutationResultToApiResponse(result);
}
