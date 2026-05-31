import express, { type Request, type Response } from "express";

import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  deviceLifecycleTokenBootstrapApiErrorResponse,
  normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest,
  normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest,
  type DeviceLifecycleTokenBootstrapApiErrorCode,
  type DeviceLifecycleTokenBootstrapApiHttpResponse,
  type DeviceLifecycleTokenBootstrapChallengeApiRequest,
} from "../services/deviceLifecycleTokenBootstrapApiContract.js";
import type {
  DeviceLifecycleApiRateLimitDecision,
} from "../services/deviceLifecycleApiExecutor.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
} from "../services/deviceLifecycleAppAuth.js";
import {
  normalizeIdentityDeviceClaim,
} from "../services/identityDeviceValidation.js";

export { DEVICE_LIFECYCLE_APP_AUTH_SCHEME };

export interface DeviceLifecycleTokenBootstrapRouteAuthContext {
  userId: number;
  accountId?: string;
  deviceId?: string;
  scheme?: string;
}

export type DeviceLifecycleTokenBootstrapRouteAuthResult =
  | { ok: true; user: DeviceLifecycleTokenBootstrapRouteAuthContext }
  | { ok: false; error: Extract<DeviceLifecycleTokenBootstrapApiErrorCode, "auth_required" | "auth_invalid"> };

export type DeviceLifecycleTokenBootstrapRouteAuthenticator = (
  req: Request,
) => Promise<DeviceLifecycleTokenBootstrapRouteAuthResult> | DeviceLifecycleTokenBootstrapRouteAuthResult;

export type DeviceLifecycleTokenBootstrapRouteRateLimiter = (
  req: Request,
  user: DeviceLifecycleTokenBootstrapAuthenticatedDevice,
) => Promise<DeviceLifecycleApiRateLimitDecision> | DeviceLifecycleApiRateLimitDecision;

export interface DeviceLifecycleTokenBootstrapAuthenticatedDevice {
  userId: number;
  accountId: string;
  deviceId: string;
  scheme?: string;
}

export interface DeviceLifecycleTokenBootstrapChallengeRouteRequest {
  authenticatedUserId: number;
  authenticatedAccountId: string;
  authenticatedDeviceId: string;
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest;
  rateLimit: DeviceLifecycleApiRateLimitDecision;
}

export interface DeviceLifecycleTokenBootstrapSubmitRouteRequest {
  authenticatedUserId: number;
  authenticatedAccountId: string;
  authenticatedDeviceId: string;
  envelope: string;
  rateLimit: DeviceLifecycleApiRateLimitDecision;
}

export type DeviceLifecycleTokenBootstrapChallengeIssuer = (
  request: DeviceLifecycleTokenBootstrapChallengeRouteRequest,
) => Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> | DeviceLifecycleTokenBootstrapApiHttpResponse;

export type DeviceLifecycleTokenBootstrapSubmitExecutor = (
  request: DeviceLifecycleTokenBootstrapSubmitRouteRequest,
) => Promise<DeviceLifecycleTokenBootstrapApiHttpResponse> | DeviceLifecycleTokenBootstrapApiHttpResponse;

export interface DeviceLifecycleTokenBootstrapRouteDependencies {
  authenticateAppDevice: DeviceLifecycleTokenBootstrapRouteAuthenticator;
  checkRateLimit: DeviceLifecycleTokenBootstrapRouteRateLimiter;
  issueChallenge: DeviceLifecycleTokenBootstrapChallengeIssuer;
  submitBootstrap: DeviceLifecycleTokenBootstrapSubmitExecutor;
}

type TokenBootstrapRouteKind = "challenge" | "submit";

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function normalizeAuthenticatedDevice(
  user: DeviceLifecycleTokenBootstrapRouteAuthContext,
): DeviceLifecycleTokenBootstrapAuthenticatedDevice | null {
  if (!isSafeUserId(user.userId)) return null;
  try {
    const claim = normalizeIdentityDeviceClaim({
      account_id: user.accountId,
      device_id: user.deviceId,
    });
    return {
      userId: user.userId,
      accountId: claim.account_id,
      deviceId: claim.device_id,
      scheme: user.scheme,
    };
  } catch {
    return null;
  }
}

function sendDeviceLifecycleTokenBootstrapApiResponse(
  res: Response,
  response: DeviceLifecycleTokenBootstrapApiHttpResponse,
): void {
  if (!response.body.ok && response.body.error === "rate_limited" && response.body.retry_after_sec) {
    res.setHeader("Retry-After", String(response.body.retry_after_sec));
  }
  res.status(response.httpStatus).json(response.body);
}

function sendDeviceLifecycleTokenBootstrapApiError(
  res: Response,
  error: DeviceLifecycleTokenBootstrapApiErrorCode,
  retryAfterSec?: number,
): void {
  sendDeviceLifecycleTokenBootstrapApiResponse(
    res,
    deviceLifecycleTokenBootstrapApiErrorResponse(error, retryAfterSec),
  );
}

async function authenticateTokenBootstrapRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapRouteDependencies,
): Promise<DeviceLifecycleTokenBootstrapAuthenticatedDevice | null> {
  let auth: DeviceLifecycleTokenBootstrapRouteAuthResult;
  try {
    auth = await deps.authenticateAppDevice(req);
  } catch {
    sendDeviceLifecycleTokenBootstrapApiError(res, "auth_invalid");
    return null;
  }

  if (!auth.ok) {
    sendDeviceLifecycleTokenBootstrapApiError(res, auth.error);
    return null;
  }

  const user = normalizeAuthenticatedDevice(auth.user);
  if (!user) {
    sendDeviceLifecycleTokenBootstrapApiError(res, "auth_invalid");
    return null;
  }

  return user;
}

async function rateLimitTokenBootstrapRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapRouteDependencies,
  user: DeviceLifecycleTokenBootstrapAuthenticatedDevice,
): Promise<DeviceLifecycleApiRateLimitDecision | null> {
  let rateLimit: DeviceLifecycleApiRateLimitDecision;
  try {
    rateLimit = await deps.checkRateLimit(req, user);
  } catch {
    sendDeviceLifecycleTokenBootstrapApiError(res, "internal_error");
    return null;
  }

  if (!rateLimit.ok) {
    sendDeviceLifecycleTokenBootstrapApiError(res, "rate_limited", rateLimit.retry_after_sec);
    return null;
  }

  return rateLimit;
}

function challengeRequestMatchesAuth(
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest,
  user: DeviceLifecycleTokenBootstrapAuthenticatedDevice,
): boolean {
  return request.account_id === user.accountId && request.requester_device_id === user.deviceId;
}

export async function handleDeviceLifecycleTokenBootstrapChallengeRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapRouteDependencies,
): Promise<void> {
  const user = await authenticateTokenBootstrapRequest(req, res, deps);
  if (!user) return;

  const rateLimit = await rateLimitTokenBootstrapRequest(req, res, deps, user);
  if (!rateLimit) return;

  const normalized = normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest(req.body);
  if (!normalized.ok) {
    sendDeviceLifecycleTokenBootstrapApiError(res, normalized.error);
    return;
  }

  if (!challengeRequestMatchesAuth(normalized.request, user)) {
    sendDeviceLifecycleTokenBootstrapApiError(res, "auth_invalid");
    return;
  }

  let response: DeviceLifecycleTokenBootstrapApiHttpResponse;
  try {
    response = await deps.issueChallenge({
      authenticatedUserId: user.userId,
      authenticatedAccountId: user.accountId,
      authenticatedDeviceId: user.deviceId,
      request: normalized.request,
      rateLimit,
    });
  } catch {
    sendDeviceLifecycleTokenBootstrapApiError(res, "internal_error");
    return;
  }

  sendDeviceLifecycleTokenBootstrapApiResponse(res, response);
}

export async function handleDeviceLifecycleTokenBootstrapSubmitRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapRouteDependencies,
): Promise<void> {
  const user = await authenticateTokenBootstrapRequest(req, res, deps);
  if (!user) return;

  const rateLimit = await rateLimitTokenBootstrapRequest(req, res, deps, user);
  if (!rateLimit) return;

  const normalized = normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest(req.body);
  if (!normalized.ok) {
    sendDeviceLifecycleTokenBootstrapApiError(res, normalized.error);
    return;
  }

  let response: DeviceLifecycleTokenBootstrapApiHttpResponse;
  try {
    response = await deps.submitBootstrap({
      authenticatedUserId: user.userId,
      authenticatedAccountId: user.accountId,
      authenticatedDeviceId: user.deviceId,
      envelope: normalized.envelope,
      rateLimit,
    });
  } catch {
    sendDeviceLifecycleTokenBootstrapApiError(res, "internal_error");
    return;
  }

  sendDeviceLifecycleTokenBootstrapApiResponse(res, response);
}

export function createDeviceLifecycleTokenBootstrapRouter(
  deps: DeviceLifecycleTokenBootstrapRouteDependencies,
): express.Router {
  const router = express.Router();
  const handlers: Record<TokenBootstrapRouteKind, (req: Request, res: Response) => void> = {
    challenge: (req, res) => {
      void handleDeviceLifecycleTokenBootstrapChallengeRequest(req, res, deps);
    },
    submit: (req, res) => {
      void handleDeviceLifecycleTokenBootstrapSubmitRequest(req, res, deps);
    },
  };
  router.post(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH, handlers.challenge);
  router.post(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH, handlers.submit);
  return router;
}
