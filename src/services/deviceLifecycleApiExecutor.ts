import {
  deviceLifecycleApiErrorResponse,
  deviceLifecycleMutationResultToApiResponse,
  deviceLifecycleMutationResultToApiResponseWithFanout,
  normalizeDeviceLifecycleApiRequest,
  type DeviceLifecycleApiHttpResponse,
} from "./deviceLifecycleApiContract.js";
import {
  deviceLifecycleKeyRotationFanoutForApi,
  type DeviceLifecycleKeyRotationFanoutBroadcast,
  type DeviceLifecycleKeyRotationFanoutOrchestrationResult,
} from "./deviceLifecycleKeyRotationFanout.js";
import type {
  DeviceLifecycleMutationResult,
} from "./deviceLifecycleMutationService.js";

export type DeviceLifecycleApiRateLimitDecision =
  | { ok: true }
  | { ok: false; retry_after_sec: number };

export interface DeviceLifecycleApiExecutorRequest {
  authenticatedUserId?: number | null;
  body: unknown;
  rateLimit?: DeviceLifecycleApiRateLimitDecision;
}

export interface DeviceLifecycleApiExecutorDependencies {
  applyMutationForUser: (
    userId: number,
    envelope: string,
  ) => Promise<DeviceLifecycleMutationResult> | DeviceLifecycleMutationResult;
  orchestrateFanout: (
    result: DeviceLifecycleMutationResult,
  ) => Promise<DeviceLifecycleKeyRotationFanoutOrchestrationResult> | DeviceLifecycleKeyRotationFanoutOrchestrationResult;
}

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function mutationNeedsFanout(result: DeviceLifecycleMutationResult): boolean {
  return result.status === "device_activated" || result.status === "device_revoked";
}

export async function executeDeviceLifecycleApiRequest(
  request: DeviceLifecycleApiExecutorRequest,
  deps: DeviceLifecycleApiExecutorDependencies,
): Promise<DeviceLifecycleApiHttpResponse> {
  if (request.authenticatedUserId === null || request.authenticatedUserId === undefined) {
    return deviceLifecycleApiErrorResponse("auth_required");
  }

  if (!isSafeUserId(request.authenticatedUserId)) {
    return deviceLifecycleApiErrorResponse("auth_invalid");
  }

  if (request.rateLimit && !request.rateLimit.ok) {
    return deviceLifecycleApiErrorResponse("rate_limited", request.rateLimit.retry_after_sec);
  }

  const normalized = normalizeDeviceLifecycleApiRequest(request.body);
  if (!normalized.ok) {
    return deviceLifecycleApiErrorResponse(normalized.error);
  }

  let mutation: DeviceLifecycleMutationResult;
  try {
    mutation = await deps.applyMutationForUser(request.authenticatedUserId, normalized.envelope);
  } catch {
    return deviceLifecycleApiErrorResponse("internal_error");
  }

  if (!mutationNeedsFanout(mutation)) {
    return deviceLifecycleMutationResultToApiResponse(mutation);
  }

  try {
    const orchestration = await deps.orchestrateFanout(mutation);
    return deviceLifecycleMutationResultToApiResponseWithFanout(
      mutation,
      deviceLifecycleKeyRotationFanoutForApi(orchestration),
    );
  } catch {
    return deviceLifecycleApiErrorResponse("key_rotation_unavailable");
  }
}

export function executeDeviceLifecycleApiRequestWithRuntimeServices(
  request: DeviceLifecycleApiExecutorRequest,
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast,
): Promise<DeviceLifecycleApiHttpResponse> {
  return executeDeviceLifecycleApiRequest(request, {
    applyMutationForUser: async (userId, envelope) => {
      const { applyTrustedDeviceLifecycleMutationForUser } = await import(
        "./deviceLifecycleMutationService.js"
      );
      return applyTrustedDeviceLifecycleMutationForUser(userId, envelope);
    },
    orchestrateFanout: async (result) => {
      const {
        orchestrateDeviceLifecycleKeyRotationFanoutFromActiveUserSessions,
      } = await import("./deviceLifecycleKeyRotationFanoutRuntime.js");
      return orchestrateDeviceLifecycleKeyRotationFanoutFromActiveUserSessions(result, broadcast);
    },
  });
}
