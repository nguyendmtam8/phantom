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
import type {
  DeviceLifecycleTokenBootstrapRouteAuthContext,
  DeviceLifecycleTokenBootstrapRouteAuthResult,
} from "./deviceLifecycleTokenBootstrapRoutes.js";

export { DEVICE_LIFECYCLE_APP_AUTH_SCHEME };

export interface DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice {
  userId: number;
  accountId: string;
  deviceId: string;
  scheme?: string;
}

export type DeviceLifecycleTokenBootstrapAuthPreflightAuthenticator = (
  req: Request,
) => Promise<DeviceLifecycleTokenBootstrapRouteAuthResult> | DeviceLifecycleTokenBootstrapRouteAuthResult;

export type DeviceLifecycleTokenBootstrapAuthPreflightRateLimiter = (
  req: Request,
  user: DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice,
) => Promise<DeviceLifecycleApiRateLimitDecision> | DeviceLifecycleApiRateLimitDecision;

export interface DeviceLifecycleTokenBootstrapAuthPreflightDependencies {
  authenticateAppDevice: DeviceLifecycleTokenBootstrapAuthPreflightAuthenticator;
  checkRateLimit: DeviceLifecycleTokenBootstrapAuthPreflightRateLimiter;
}

type TokenBootstrapAuthPreflightRouteKind = "challenge" | "submit";

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function normalizeAuthenticatedDevice(
  user: DeviceLifecycleTokenBootstrapRouteAuthContext,
): DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice | null {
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

function sendAuthPreflightOnlyBlock(res: Response): void {
  sendDeviceLifecycleTokenBootstrapApiError(res, "bootstrap_not_enabled");
}

async function authenticateTokenBootstrapAuthPreflightRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
): Promise<DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice | null> {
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

async function rateLimitTokenBootstrapAuthPreflightRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
  user: DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice,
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
  user: DeviceLifecycleTokenBootstrapAuthPreflightAuthenticatedDevice,
): boolean {
  return request.account_id === user.accountId && request.requester_device_id === user.deviceId;
}

export async function handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
): Promise<void> {
  const user = await authenticateTokenBootstrapAuthPreflightRequest(req, res, deps);
  if (!user) return;

  const rateLimit = await rateLimitTokenBootstrapAuthPreflightRequest(req, res, deps, user);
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

  sendAuthPreflightOnlyBlock(res);
}

export async function handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
): Promise<void> {
  const user = await authenticateTokenBootstrapAuthPreflightRequest(req, res, deps);
  if (!user) return;

  const rateLimit = await rateLimitTokenBootstrapAuthPreflightRequest(req, res, deps, user);
  if (!rateLimit) return;

  const normalized = normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest(req.body);
  if (!normalized.ok) {
    sendDeviceLifecycleTokenBootstrapApiError(res, normalized.error);
    return;
  }

  sendAuthPreflightOnlyBlock(res);
}

export function createDeviceLifecycleTokenBootstrapAuthPreflightRouter(
  deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
): express.Router {
  const router = express.Router();
  const handlers: Record<TokenBootstrapAuthPreflightRouteKind, (req: Request, res: Response) => void> = {
    challenge: (req, res) => {
      void handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(req, res, deps);
    },
    submit: (req, res) => {
      void handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest(req, res, deps);
    },
  };
  router.post(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH, handlers.challenge);
  router.post(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH, handlers.submit);
  return router;
}
