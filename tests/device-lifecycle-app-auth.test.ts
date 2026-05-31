import { test } from "node:test";
import assert from "node:assert/strict";

import {
  handleDeviceLifecycleEventRequest,
  type DeviceLifecycleEventRouteDependencies,
} from "../src/api/deviceLifecycleRoutes.js";
import {
  authenticateDeviceLifecycleAppRequest,
  createDeviceLifecycleAppAuthenticator,
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
  parseDeviceLifecycleAppAuthorization,
  type DeviceLifecycleAppAuthResolver,
} from "../src/services/deviceLifecycleAppAuth.js";
import {
  createRedisDeviceLifecycleRateLimiter,
} from "../src/services/deviceLifecycleRateLimiter.js";
import type { DeviceLifecycleApiHttpResponse } from "../src/services/deviceLifecycleApiContract.js";
import type { DeviceLifecycleRateLimitRedis } from "../src/services/deviceLifecycleRateLimiter.js";

const TOKEN = "A".repeat(43);
const HEADER = `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${TOKEN}`;
const NOW = 1_770_000_000_000;

function req(headers: Record<string, unknown> = { authorization: HEADER }, query: Record<string, unknown> = {}) {
  return { headers, query, body: { envelope: "signed-envelope" } };
}

function resolverFor(token = TOKEN): DeviceLifecycleAppAuthResolver {
  return (seenToken) => {
    assert.equal(seenToken, token);
    return {
      ok: true,
      session: {
        userId: 101,
        accountId: "acct_alice",
        deviceId: "dev_alice_phone",
        expiresAtMs: NOW + 60_000,
        revokedAt: null,
      },
    };
  };
}

function mockResponse() {
  const headers = new Map<string, string>();
  return {
    statusCode: 200,
    body: undefined as unknown,
    headers,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
    setHeader(name: string, value: string) {
      headers.set(name.toLowerCase(), value);
      return this;
    },
  };
}

const routeSuccess: DeviceLifecycleApiHttpResponse = {
  httpStatus: 200,
  body: {
    ok: true,
    status: "replay",
    event_hash: "c".repeat(64),
    target_device_id: "dev_alice_phone",
    key_rotation: { required: false },
  },
};

class FakeRateLimitRedis implements DeviceLifecycleRateLimitRedis {
  private count = 0;

  set(): "OK" | null {
    if (this.count === 0) {
      this.count = 1;
      return "OK";
    }
    return null;
  }

  incr(): number {
    this.count += 1;
    return this.count;
  }

  ttl(): number {
    return 60;
  }

  expire(): number {
    return 1;
  }
}

test("device lifecycle app auth parses only the app-owned Authorization scheme", () => {
  assert.deepEqual(parseDeviceLifecycleAppAuthorization(req()), {
    ok: true,
    token: TOKEN,
  });
  assert.deepEqual(parseDeviceLifecycleAppAuthorization(req({})), {
    ok: false,
    error: "auth_required",
  });
  assert.deepEqual(parseDeviceLifecycleAppAuthorization(req({ authorization: `Bearer ${TOKEN}` })), {
    ok: false,
    error: "auth_invalid",
  });
  assert.deepEqual(parseDeviceLifecycleAppAuthorization(req({ authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} short` })), {
    ok: false,
    error: "auth_invalid",
  });
  assert.deepEqual(parseDeviceLifecycleAppAuthorization(req({ authorization: [HEADER, HEADER] })), {
    ok: false,
    error: "auth_invalid",
  });
});

test("device lifecycle app auth rejects Telegram auth artifacts", async () => {
  let resolverCalled = false;
  const resolver: DeviceLifecycleAppAuthResolver = () => {
    resolverCalled = true;
    throw new Error("must_not_resolve");
  };

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req({ "x-init-data": "telegram-init-data" }),
      resolver,
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );
  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req({ authorization: HEADER }, { init_data: "telegram-init-data" }),
      resolver,
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );
  assert.equal(resolverCalled, false);
});

test("device lifecycle app auth resolves active app-owned device sessions", async () => {
  const result = await authenticateDeviceLifecycleAppRequest(
    req(),
    resolverFor(),
    { nowMs: NOW },
  );

  assert.deepEqual(result, {
    ok: true,
    user: {
      userId: 101,
      accountId: "acct_alice",
      deviceId: "dev_alice_phone",
      scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
    },
  });
});

test("device lifecycle app auth rejects unresolved, expired, revoked, or unsafe sessions", async () => {
  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(req(), () => ({ ok: false }), { nowMs: NOW }),
    { ok: false, error: "auth_invalid" },
  );

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req(),
      () => ({
        ok: true,
        session: {
          userId: 101,
          accountId: "acct_alice",
          deviceId: "dev_alice_phone",
          expiresAtMs: NOW,
          revokedAt: null,
        },
      }),
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req(),
      () => ({
        ok: true,
        session: {
          userId: 101,
          accountId: "acct_alice",
          deviceId: "dev_alice_phone",
          expiresAtMs: Number.NaN,
          revokedAt: null,
        },
      }),
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req(),
      () => ({
        ok: true,
        session: {
          userId: 101,
          accountId: "acct_alice",
          deviceId: "dev_alice_phone",
          expiresAtMs: NOW + 60_000,
          revokedAt: "2026-05-22T00:00:00.000Z",
        },
      }),
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req(),
      () => ({
        ok: true,
        session: {
          userId: Number.NaN,
          accountId: "acct_alice",
          deviceId: "dev_alice_phone",
          expiresAtMs: NOW + 60_000,
          revokedAt: null,
        },
      }),
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(
      req(),
      () => ({
        ok: true,
        session: {
          userId: 101,
          accountId: "acct alice",
          deviceId: "dev_alice_phone",
          expiresAtMs: NOW + 60_000,
          revokedAt: null,
        },
      }),
      { nowMs: NOW },
    ),
    { ok: false, error: "auth_invalid" },
  );
});

test("device lifecycle app authenticator is compatible with route factory and rate limiter", async () => {
  let executeCalls = 0;
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: createDeviceLifecycleAppAuthenticator(resolverFor(), { nowMs: NOW }),
    checkRateLimit: createRedisDeviceLifecycleRateLimiter(
      new FakeRateLimitRedis(),
      { keyPrefix: "test:lifecycle:", maxRequests: 1, windowSec: 60 },
    ),
    execute: (request) => {
      executeCalls += 1;
      assert.equal(request.authenticatedUserId, 101);
      return routeSuccess;
    },
  };

  const first = mockResponse();
  await handleDeviceLifecycleEventRequest(req() as any, first as any, deps);
  assert.equal(first.statusCode, 200);
  assert.deepEqual(first.body, routeSuccess.body);
  assert.equal(executeCalls, 1);

  const second = mockResponse();
  await handleDeviceLifecycleEventRequest(req() as any, second as any, deps);
  assert.equal(second.statusCode, 429);
  assert.deepEqual(second.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(second.headers.get("retry-after"), "60");
  assert.equal(executeCalls, 1);
});
