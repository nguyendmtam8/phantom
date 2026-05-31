import {
  createDeviceLifecycleTokenBootstrapRouter,
  type DeviceLifecycleTokenBootstrapChallengeIssuer,
  type DeviceLifecycleTokenBootstrapRouteDependencies,
  type DeviceLifecycleTokenBootstrapSubmitExecutor,
} from "./deviceLifecycleTokenBootstrapRoutes.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
} from "../services/deviceLifecycleTokenBootstrapApiContract.js";
import {
  createDeviceLifecycleAppAuthenticator,
  type DeviceLifecycleAppAuthOptions,
} from "../services/deviceLifecycleAppAuth.js";
import {
  createDeviceLifecycleAppAuthTokenResolver,
  createRuntimeDeviceLifecycleAppAuthTokenResolver,
  type DeviceLifecycleAppTokenQueryClient,
  type DeviceLifecycleAppTokenResolverOptions,
} from "../services/deviceLifecycleAppTokenResolver.js";
import {
  checkDeviceLifecycleRateLimitForUser,
  createRedisDeviceLifecycleRateLimiter,
  type DeviceLifecycleRateLimitRedis,
  type DeviceLifecycleRateLimiterOptions,
} from "../services/deviceLifecycleRateLimiter.js";
import {
  executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices,
  executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices,
} from "../services/deviceLifecycleTokenBootstrapApiExecutor.js";

export { DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX } from "../services/deviceLifecycleTokenBootstrapApiContract.js";

export interface DeviceLifecycleTokenBootstrapRuntimeWiringOptions {
  tokenClient?: DeviceLifecycleAppTokenQueryClient;
  redis?: DeviceLifecycleRateLimitRedis;
  authOptions?: DeviceLifecycleAppAuthOptions;
  tokenResolverOptions?: DeviceLifecycleAppTokenResolverOptions;
  rateLimitOptions?: DeviceLifecycleRateLimiterOptions;
  issueChallengeOverride?: DeviceLifecycleTokenBootstrapChallengeIssuer;
  submitBootstrapOverride?: DeviceLifecycleTokenBootstrapSubmitExecutor;
}

export interface DeviceLifecycleTokenBootstrapRuntimeRouterOptions
  extends DeviceLifecycleTokenBootstrapRuntimeWiringOptions {}

function tokenBootstrapRateLimitOptions(
  options: DeviceLifecycleRateLimiterOptions = {},
): DeviceLifecycleRateLimiterOptions {
  return {
    keyPrefix: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
    maxRequests: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX,
    windowSec: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC,
    ...options,
  };
}

function createRuntimeRateLimiter(options: DeviceLifecycleRateLimiterOptions = {}) {
  const normalizedOptions = tokenBootstrapRateLimitOptions(options);
  return async (_req: unknown, user: { userId: number }) => {
    const { redis } = await import("../models/redis.js");
    return checkDeviceLifecycleRateLimitForUser(redis, user, normalizedOptions);
  };
}

export function createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies(
  options: DeviceLifecycleTokenBootstrapRuntimeWiringOptions = {},
): DeviceLifecycleTokenBootstrapRouteDependencies {
  const resolver = options.tokenClient
    ? createDeviceLifecycleAppAuthTokenResolver(options.tokenClient, options.tokenResolverOptions)
    : createRuntimeDeviceLifecycleAppAuthTokenResolver(options.tokenResolverOptions);
  const rateLimitOptions = tokenBootstrapRateLimitOptions(options.rateLimitOptions);
  const checkRateLimit = options.redis
    ? createRedisDeviceLifecycleRateLimiter(options.redis, rateLimitOptions)
    : createRuntimeRateLimiter(rateLimitOptions);

  return {
    authenticateAppDevice: createDeviceLifecycleAppAuthenticator(resolver, options.authOptions),
    checkRateLimit,
    issueChallenge: options.issueChallengeOverride
      ?? executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices,
    submitBootstrap: options.submitBootstrapOverride
      ?? executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices,
  };
}

export function createDeviceLifecycleTokenBootstrapRuntimeRouter(
  options: DeviceLifecycleTokenBootstrapRuntimeRouterOptions = {},
) {
  return createDeviceLifecycleTokenBootstrapRouter(
    createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies(options),
  );
}
