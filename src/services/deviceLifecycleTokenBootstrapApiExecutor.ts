import {
  deviceLifecycleTokenBootstrapApiErrorResponse,
  deviceLifecycleTokenBootstrapChallengeToApiResponse,
  deviceLifecycleTokenBootstrapTransactionResultToApiResponse,
  type DeviceLifecycleTokenBootstrapApiHttpResponse,
  type DeviceLifecycleTokenBootstrapChallengeApiRequest,
} from "./deviceLifecycleTokenBootstrapApiContract.js";
import type {
  DeviceLifecycleApiRateLimitDecision,
} from "./deviceLifecycleApiExecutor.js";
import type {
  DeviceLifecycleTokenBootstrapChallengeIssueResult,
} from "./deviceLifecycleTokenBootstrapChallengeService.js";
import {
  parseDeviceLifecycleTokenBootstrapSignatureEnvelope,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "./deviceLifecycleTokenBootstrapPolicy.js";
import type {
  DeviceLifecycleTokenBootstrapTransactionResult,
} from "./deviceLifecycleTokenBootstrapTransactionService.js";
import {
  normalizeIdentityDeviceClaim,
} from "./identityDeviceValidation.js";

export interface DeviceLifecycleTokenBootstrapChallengeApiExecutorRequest {
  authenticatedUserId?: number | null;
  authenticatedAccountId?: string | null;
  authenticatedDeviceId?: string | null;
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest;
  rateLimit?: DeviceLifecycleApiRateLimitDecision;
}

export interface DeviceLifecycleTokenBootstrapSubmitApiExecutorRequest {
  authenticatedUserId?: number | null;
  authenticatedAccountId?: string | null;
  authenticatedDeviceId?: string | null;
  envelope: string;
  rateLimit?: DeviceLifecycleApiRateLimitDecision;
}

export interface DeviceLifecycleTokenBootstrapChallengeApiExecutorDependencies {
  issueChallengeForUser: (
    userId: number,
    request: DeviceLifecycleTokenBootstrapChallengeApiRequest,
  ) => Promise<DeviceLifecycleTokenBootstrapChallengeIssueResult> | DeviceLifecycleTokenBootstrapChallengeIssueResult;
}

export interface DeviceLifecycleTokenBootstrapSubmitApiExecutorDependencies {
  executeTransactionForUser: (
    userId: number,
    envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  ) => Promise<DeviceLifecycleTokenBootstrapTransactionResult> | DeviceLifecycleTokenBootstrapTransactionResult;
}

interface AuthenticatedTokenBootstrapDevice {
  userId: number;
  accountId: string;
  deviceId: string;
}

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function normalizeAuthenticatedTokenBootstrapDevice(
  userId: number | null | undefined,
  accountId: string | null | undefined,
  deviceId: string | null | undefined,
): AuthenticatedTokenBootstrapDevice | null {
  if (!isSafeUserId(userId)) return null;
  try {
    const claim = normalizeIdentityDeviceClaim({
      account_id: accountId,
      device_id: deviceId,
    });
    return {
      userId,
      accountId: claim.account_id,
      deviceId: claim.device_id,
    };
  } catch {
    return null;
  }
}

function rateLimitError(
  rateLimit: DeviceLifecycleApiRateLimitDecision | undefined,
): DeviceLifecycleTokenBootstrapApiHttpResponse | null {
  if (!rateLimit || rateLimit.ok) return null;
  return deviceLifecycleTokenBootstrapApiErrorResponse("rate_limited", rateLimit.retry_after_sec);
}

function authenticatedRequestMatchesChallenge(
  auth: AuthenticatedTokenBootstrapDevice,
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest,
): boolean {
  return request.account_id === auth.accountId && request.requester_device_id === auth.deviceId;
}

function authenticatedRequestMatchesEnvelope(
  auth: AuthenticatedTokenBootstrapDevice,
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
): boolean {
  return (
    envelope.payload.account_id === auth.accountId
    && envelope.payload.requester_device_id === auth.deviceId
  );
}

function challengeIssueMatchesRequest(
  auth: AuthenticatedTokenBootstrapDevice,
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest,
  result: DeviceLifecycleTokenBootstrapChallengeIssueResult,
): boolean {
  return (
    result.status === "issued"
    && result.userId === auth.userId
    && result.challenge.action === request.action
    && result.challenge.account_id === request.account_id
    && result.challenge.requester_device_id === request.requester_device_id
    && result.challenge.target_device_id === request.target_device_id
  );
}

function successfulTransactionMatchesRequest(
  auth: AuthenticatedTokenBootstrapDevice,
  envelope: DeviceLifecycleTokenBootstrapSignatureEnvelope,
  result: DeviceLifecycleTokenBootstrapTransactionResult,
): boolean {
  if (
    result.status !== "token_issued"
    && result.status !== "token_rotated"
    && result.status !== "encrypted_token_issued"
  ) {
    return true;
  }

  return (
    result.userId === auth.userId
    && result.accountId === envelope.payload.account_id
    && result.deviceId === envelope.payload.target_device_id
  );
}

function authenticateExecutorRequest(
  authenticatedUserId: number | null | undefined,
  authenticatedAccountId: string | null | undefined,
  authenticatedDeviceId: string | null | undefined,
): DeviceLifecycleTokenBootstrapApiHttpResponse | AuthenticatedTokenBootstrapDevice {
  if (authenticatedUserId === null || authenticatedUserId === undefined) {
    return deviceLifecycleTokenBootstrapApiErrorResponse("auth_required");
  }

  const auth = normalizeAuthenticatedTokenBootstrapDevice(
    authenticatedUserId,
    authenticatedAccountId,
    authenticatedDeviceId,
  );
  if (!auth) {
    return deviceLifecycleTokenBootstrapApiErrorResponse("auth_invalid");
  }
  return auth;
}

function isApiResponse(
  value: DeviceLifecycleTokenBootstrapApiHttpResponse | AuthenticatedTokenBootstrapDevice,
): value is DeviceLifecycleTokenBootstrapApiHttpResponse {
  return "httpStatus" in value;
}

export async function executeDeviceLifecycleTokenBootstrapChallengeApiRequest(
  request: DeviceLifecycleTokenBootstrapChallengeApiExecutorRequest,
  deps: DeviceLifecycleTokenBootstrapChallengeApiExecutorDependencies,
): Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> {
  const auth = authenticateExecutorRequest(
    request.authenticatedUserId,
    request.authenticatedAccountId,
    request.authenticatedDeviceId,
  );
  if (isApiResponse(auth)) return auth;

  const limited = rateLimitError(request.rateLimit);
  if (limited) return limited;

  if (!authenticatedRequestMatchesChallenge(auth, request.request)) {
    return deviceLifecycleTokenBootstrapApiErrorResponse("auth_invalid");
  }

  try {
    const issued = await deps.issueChallengeForUser(auth.userId, request.request);
    if (!challengeIssueMatchesRequest(auth, request.request, issued)) {
      return deviceLifecycleTokenBootstrapApiErrorResponse("internal_error");
    }
    return deviceLifecycleTokenBootstrapChallengeToApiResponse(issued.challenge);
  } catch {
    return deviceLifecycleTokenBootstrapApiErrorResponse("internal_error");
  }
}

export async function executeDeviceLifecycleTokenBootstrapSubmitApiRequest(
  request: DeviceLifecycleTokenBootstrapSubmitApiExecutorRequest,
  deps: DeviceLifecycleTokenBootstrapSubmitApiExecutorDependencies,
): Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> {
  const auth = authenticateExecutorRequest(
    request.authenticatedUserId,
    request.authenticatedAccountId,
    request.authenticatedDeviceId,
  );
  if (isApiResponse(auth)) return auth;

  const limited = rateLimitError(request.rateLimit);
  if (limited) return limited;

  const envelope = await parseDeviceLifecycleTokenBootstrapSignatureEnvelope(request.envelope);
  if (!envelope) {
    return deviceLifecycleTokenBootstrapApiErrorResponse("invalid_envelope");
  }

  if (!authenticatedRequestMatchesEnvelope(auth, envelope)) {
    return deviceLifecycleTokenBootstrapApiErrorResponse("auth_invalid");
  }

  try {
    const result = await deps.executeTransactionForUser(auth.userId, envelope);
    if (!successfulTransactionMatchesRequest(auth, envelope, result)) {
      return deviceLifecycleTokenBootstrapApiErrorResponse("internal_error");
    }
    return deviceLifecycleTokenBootstrapTransactionResultToApiResponse(result);
  } catch {
    return deviceLifecycleTokenBootstrapApiErrorResponse("internal_error");
  }
}

export function executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices(
  request: DeviceLifecycleTokenBootstrapChallengeApiExecutorRequest,
): Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> {
  return executeDeviceLifecycleTokenBootstrapChallengeApiRequest(request, {
    issueChallengeForUser: async (userId, normalizedRequest) => {
      const { issueRuntimeDeviceLifecycleTokenBootstrapChallenge } = await import(
        "./deviceLifecycleTokenBootstrapChallengeService.js"
      );
      return issueRuntimeDeviceLifecycleTokenBootstrapChallenge({
        userId,
        action: normalizedRequest.action,
        account_id: normalizedRequest.account_id,
        requester_device_id: normalizedRequest.requester_device_id,
        target_device_id: normalizedRequest.target_device_id,
      });
    },
  });
}

export function executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices(
  request: DeviceLifecycleTokenBootstrapSubmitApiExecutorRequest,
): Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> {
  return executeDeviceLifecycleTokenBootstrapSubmitApiRequest(request, {
    executeTransactionForUser: async (userId, envelope) => {
      const { executeDeviceLifecycleTokenBootstrapTransactionForUser } = await import(
        "./deviceLifecycleTokenBootstrapTransactionService.js"
      );
      return executeDeviceLifecycleTokenBootstrapTransactionForUser(userId, envelope);
    },
  });
}
