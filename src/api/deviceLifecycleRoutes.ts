import express, { type Request, type Response } from "express";

import {
  DEVICE_LIFECYCLE_API_PATH,
  deviceLifecycleApiErrorResponse,
  type DeviceLifecycleApiErrorCode,
  type DeviceLifecycleApiHttpResponse,
} from "../services/deviceLifecycleApiContract.js";
import type {
  DeviceLifecycleApiExecutorRequest,
  DeviceLifecycleApiRateLimitDecision,
} from "../services/deviceLifecycleApiExecutor.js";
export {
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
} from "../services/deviceLifecycleAppAuth.js";

export interface DeviceLifecycleRouteAuthContext {
  userId: number;
  accountId?: string;
  deviceId?: string;
  scheme?: string;
}

export type DeviceLifecycleRouteAuthResult =
  | { ok: true; user: DeviceLifecycleRouteAuthContext }
  | { ok: false; error: Extract<DeviceLifecycleApiErrorCode, "auth_required" | "auth_invalid"> };

export type DeviceLifecycleRouteAuthenticator = (
  req: Request,
) => Promise<DeviceLifecycleRouteAuthResult> | DeviceLifecycleRouteAuthResult;

export type DeviceLifecycleRouteRateLimiter = (
  req: Request,
  user: DeviceLifecycleRouteAuthContext,
) => Promise<DeviceLifecycleApiRateLimitDecision> | DeviceLifecycleApiRateLimitDecision;

export type DeviceLifecycleRouteExecutor = (
  request: DeviceLifecycleApiExecutorRequest,
) => Promise<DeviceLifecycleApiHttpResponse> | DeviceLifecycleApiHttpResponse;

export interface DeviceLifecycleEventRouteDependencies {
  authenticateAppDevice: DeviceLifecycleRouteAuthenticator;
  checkRateLimit: DeviceLifecycleRouteRateLimiter;
  execute: DeviceLifecycleRouteExecutor;
}

function isSafeUserId(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0;
}

function sendDeviceLifecycleApiResponse(
  res: Response,
  response: DeviceLifecycleApiHttpResponse,
): void {
  if (!response.body.ok && response.body.error === "rate_limited" && response.body.retry_after_sec) {
    res.setHeader("Retry-After", String(response.body.retry_after_sec));
  }
  res.status(response.httpStatus).json(response.body);
}

function sendDeviceLifecycleApiError(
  res: Response,
  error: DeviceLifecycleApiErrorCode,
  retryAfterSec?: number,
): void {
  sendDeviceLifecycleApiResponse(res, deviceLifecycleApiErrorResponse(error, retryAfterSec));
}

export async function handleDeviceLifecycleEventRequest(
  req: Request,
  res: Response,
  deps: DeviceLifecycleEventRouteDependencies,
): Promise<void> {
  let auth: DeviceLifecycleRouteAuthResult;
  try {
    auth = await deps.authenticateAppDevice(req);
  } catch {
    sendDeviceLifecycleApiError(res, "auth_invalid");
    return;
  }

  if (!auth.ok) {
    sendDeviceLifecycleApiError(res, auth.error);
    return;
  }

  if (!isSafeUserId(auth.user.userId)) {
    sendDeviceLifecycleApiError(res, "auth_invalid");
    return;
  }

  let rateLimit: DeviceLifecycleApiRateLimitDecision;
  try {
    rateLimit = await deps.checkRateLimit(req, auth.user);
  } catch {
    sendDeviceLifecycleApiError(res, "internal_error");
    return;
  }

  if (!rateLimit.ok) {
    sendDeviceLifecycleApiError(res, "rate_limited", rateLimit.retry_after_sec);
    return;
  }

  let response: DeviceLifecycleApiHttpResponse;
  try {
    response = await deps.execute({
      authenticatedUserId: auth.user.userId,
      body: req.body,
      rateLimit,
    });
  } catch {
    sendDeviceLifecycleApiError(res, "internal_error");
    return;
  }

  sendDeviceLifecycleApiResponse(res, response);
}

export function createDeviceLifecycleEventRouter(
  deps: DeviceLifecycleEventRouteDependencies,
): express.Router {
  const router = express.Router();
  router.post(DEVICE_LIFECYCLE_API_PATH, (req, res) => {
    void handleDeviceLifecycleEventRequest(req, res, deps);
  });
  return router;
}
