import {
  DEVICE_LIFECYCLE_API_RATE_LIMIT_MAX,
  DEVICE_LIFECYCLE_API_RATE_LIMIT_WINDOW_SEC,
} from "./deviceLifecycleApiContract.js";
import type {
  DeviceLifecycleApiRateLimitDecision,
} from "./deviceLifecycleApiExecutor.js";

export const DEVICE_LIFECYCLE_RATE_LIMIT_KEY_PREFIX = "device_lifecycle_api_rate:v1:user:";

export interface DeviceLifecycleRateLimitRedis {
  set(
    key: string,
    value: string,
    expireMode: "EX",
    expireSeconds: number,
    condition: "NX",
  ): Promise<"OK" | null> | "OK" | null;
  incr(key: string): Promise<number> | number;
  ttl(key: string): Promise<number> | number;
  expire(key: string, seconds: number): Promise<number> | number;
}

export interface DeviceLifecycleRateLimitUser {
  userId: number;
}

export interface DeviceLifecycleRateLimiterOptions {
  keyPrefix?: string;
  maxRequests?: number;
  windowSec?: number;
}

function requirePositiveSafeInteger(value: unknown, label: string): number {
  if (!Number.isSafeInteger(value) || (value as number) <= 0) {
    throw new Error(`invalid_${label}`);
  }
  return value as number;
}

function retryAfterFromTtl(ttl: number, fallbackWindowSec: number): number {
  if (Number.isSafeInteger(ttl) && ttl > 0) {
    return ttl;
  }
  return fallbackWindowSec;
}

export function deviceLifecycleRateLimitKey(
  userId: number,
  keyPrefix = DEVICE_LIFECYCLE_RATE_LIMIT_KEY_PREFIX,
): string {
  return `${keyPrefix}${requirePositiveSafeInteger(userId, "lifecycle_rate_limit_user_id")}`;
}

export async function checkDeviceLifecycleRateLimitForUser(
  redis: DeviceLifecycleRateLimitRedis,
  user: DeviceLifecycleRateLimitUser,
  options: DeviceLifecycleRateLimiterOptions = {},
): Promise<DeviceLifecycleApiRateLimitDecision> {
  const maxRequests = requirePositiveSafeInteger(
    options.maxRequests ?? DEVICE_LIFECYCLE_API_RATE_LIMIT_MAX,
    "lifecycle_rate_limit_max_requests",
  );
  const windowSec = requirePositiveSafeInteger(
    options.windowSec ?? DEVICE_LIFECYCLE_API_RATE_LIMIT_WINDOW_SEC,
    "lifecycle_rate_limit_window_sec",
  );
  const key = deviceLifecycleRateLimitKey(user.userId, options.keyPrefix);

  const created = await redis.set(key, "1", "EX", windowSec, "NX");
  if (created === "OK") {
    return { ok: true };
  }

  const count = await redis.incr(key);
  let ttl = await redis.ttl(key);
  if (ttl <= 0) {
    await redis.expire(key, windowSec);
    ttl = windowSec;
  }

  if (count <= maxRequests) {
    return { ok: true };
  }

  return {
    ok: false,
    retry_after_sec: retryAfterFromTtl(ttl, windowSec),
  };
}

export function createRedisDeviceLifecycleRateLimiter(
  redis: DeviceLifecycleRateLimitRedis,
  options: DeviceLifecycleRateLimiterOptions = {},
) {
  return (_req: unknown, user: DeviceLifecycleRateLimitUser) => (
    checkDeviceLifecycleRateLimitForUser(redis, user, options)
  );
}
