import {
  createDeviceLifecycleEventRouter,
  type DeviceLifecycleEventRouteDependencies,
  type DeviceLifecycleRouteExecutor,
} from "./deviceLifecycleRoutes.js";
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
  executeDeviceLifecycleApiRequestWithRuntimeServices,
} from "../services/deviceLifecycleApiExecutor.js";
import type {
  DeviceLifecycleKeyRotationFanoutBroadcast,
} from "../services/deviceLifecycleKeyRotationFanout.js";

export interface DeviceLifecycleRuntimeWiringOptions {
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast;
  tokenClient?: DeviceLifecycleAppTokenQueryClient;
  redis?: DeviceLifecycleRateLimitRedis;
  authOptions?: DeviceLifecycleAppAuthOptions;
  tokenResolverOptions?: DeviceLifecycleAppTokenResolverOptions;
  rateLimitOptions?: DeviceLifecycleRateLimiterOptions;
  executeOverride?: DeviceLifecycleRouteExecutor;
}

export interface DeviceLifecycleRuntimeRouterOptions extends DeviceLifecycleRuntimeWiringOptions {}

function createRuntimeRateLimiter(options: DeviceLifecycleRateLimiterOptions = {}) {
  return async (_req: unknown, user: { userId: number }) => {
    const { redis } = await import("../models/redis.js");
    return checkDeviceLifecycleRateLimitForUser(redis, user, options);
  };
}

export function createDeviceLifecycleRuntimeRouteDependencies(
  options: DeviceLifecycleRuntimeWiringOptions,
): DeviceLifecycleEventRouteDependencies {
  const resolver = options.tokenClient
    ? createDeviceLifecycleAppAuthTokenResolver(options.tokenClient, options.tokenResolverOptions)
    : createRuntimeDeviceLifecycleAppAuthTokenResolver(options.tokenResolverOptions);
  const checkRateLimit = options.redis
    ? createRedisDeviceLifecycleRateLimiter(options.redis, options.rateLimitOptions)
    : createRuntimeRateLimiter(options.rateLimitOptions);

  return {
    authenticateAppDevice: createDeviceLifecycleAppAuthenticator(resolver, options.authOptions),
    checkRateLimit,
    execute: options.executeOverride
      ?? ((request) => executeDeviceLifecycleApiRequestWithRuntimeServices(request, options.broadcast)),
  };
}

export function createDeviceLifecycleRuntimeEventRouter(
  options: DeviceLifecycleRuntimeRouterOptions,
) {
  return createDeviceLifecycleEventRouter(
    createDeviceLifecycleRuntimeRouteDependencies(options),
  );
}
