import {
  createDeviceLifecycleAppAuthenticator,
  type DeviceLifecycleAppAuthOptions,
} from "../services/deviceLifecycleAppAuth.js";
import {
  createRuntimeDeviceLifecycleAppAuthTokenResolver,
  type DeviceLifecycleAppTokenResolverOptions,
} from "../services/deviceLifecycleAppTokenResolver.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
} from "../services/deviceLifecycleTokenBootstrapApiContract.js";
import {
  checkDeviceLifecycleRateLimitForUser,
  type DeviceLifecycleRateLimiterOptions,
} from "../services/deviceLifecycleRateLimiter.js";
import {
  createDeviceLifecycleTokenBootstrapAuthPreflightRouter,
  type DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
} from "./deviceLifecycleTokenBootstrapAuthPreflightRoutes.js";

export interface DeviceLifecycleTokenBootstrapAuthPreflightRuntimeOptions {
  authOptions?: DeviceLifecycleAppAuthOptions;
  tokenResolverOptions?: DeviceLifecycleAppTokenResolverOptions;
  rateLimitOptions?: DeviceLifecycleRateLimiterOptions;
}

function tokenBootstrapDisabledRateLimitOptions(
  options: DeviceLifecycleRateLimiterOptions = {},
): DeviceLifecycleRateLimiterOptions {
  return {
    keyPrefix: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
    maxRequests: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX,
    windowSec: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC,
    ...options,
  };
}

function createRuntimeTokenBootstrapAuthPreflightRateLimiter(
  options: DeviceLifecycleRateLimiterOptions = {},
) {
  const normalizedOptions = tokenBootstrapDisabledRateLimitOptions(options);
  return async (_req: unknown, user: { userId: number }) => {
    const { redis } = await import("../models/redis.js");
    return checkDeviceLifecycleRateLimitForUser(redis, user, normalizedOptions);
  };
}

export function createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeDependencies(
  options: DeviceLifecycleTokenBootstrapAuthPreflightRuntimeOptions = {},
): DeviceLifecycleTokenBootstrapAuthPreflightDependencies {
  const resolver = createRuntimeDeviceLifecycleAppAuthTokenResolver(options.tokenResolverOptions);

  return {
    authenticateAppDevice: createDeviceLifecycleAppAuthenticator(resolver, options.authOptions),
    checkRateLimit: createRuntimeTokenBootstrapAuthPreflightRateLimiter(options.rateLimitOptions),
  };
}

export function createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter(
  options: DeviceLifecycleTokenBootstrapAuthPreflightRuntimeOptions = {},
) {
  return createDeviceLifecycleTokenBootstrapAuthPreflightRouter(
    createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeDependencies(options),
  );
}
