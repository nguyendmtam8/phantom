import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createDeviceLifecycleRuntimeEventRouter,
  createDeviceLifecycleRuntimeRouteDependencies,
} from "../src/api/deviceLifecycleRuntimeWiring.js";
import {
  handleDeviceLifecycleEventRequest,
} from "../src/api/deviceLifecycleRoutes.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
} from "../src/services/deviceLifecycleAppAuth.js";
import {
  hashDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenQueryClient,
  type DeviceLifecycleAppTokenQueryResult,
} from "../src/services/deviceLifecycleAppTokenResolver.js";
import type { DeviceLifecycleRateLimitRedis } from "../src/services/deviceLifecycleRateLimiter.js";
import type { DeviceLifecycleApiHttpResponse } from "../src/services/deviceLifecycleApiContract.js";

const TOKEN = "A".repeat(43);
const NOW = 1_770_000_000_000;
const IDENTITY_KEY = "I".repeat(87);

interface QueryCall {
  sql: string;
  params: unknown[];
}

class FakeTokenDb implements DeviceLifecycleAppTokenQueryClient {
  readonly calls: QueryCall[] = [];

  query(sql: string, params: unknown[]): DeviceLifecycleAppTokenQueryResult {
    this.calls.push({ sql, params });
    if (sql.trimStart().startsWith("UPDATE")) {
      return { rows: [{ id: 1 }], rowCount: 1 };
    }
    return {
      rows: [{
        user_id: 101,
        account_id: "acct_alice",
        device_id: "dev_alice_phone",
        expires_at: new Date(NOW + 60_000),
        revoked_at: null,
        identity_device_id: 7,
        device_revoked_at: null,
        device_identity_public_key: IDENTITY_KEY,
        app_account_id: 3,
        app_account_user_id: 101,
        app_account_account_id: "acct_alice",
        app_account_identity_public_key: IDENTITY_KEY,
        app_account_disabled_at: null,
      }],
      rowCount: 1,
    };
  }
}

class FakeRedis implements DeviceLifecycleRateLimitRedis {
  private count = 0;
  private ttlSec = 60;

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
    return this.ttlSec;
  }

  expire(_key: string, seconds: number): number {
    this.ttlSec = seconds;
    return 1;
  }
}

function mockRequest(headers: Record<string, unknown> = {}, body: unknown = { envelope: "signed-envelope" }) {
  return {
    headers,
    query: {},
    body,
  };
}

function authHeaders(token = TOKEN): Record<string, unknown> {
  return {
    authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${token}`,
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
    event_hash: "d".repeat(64),
    target_device_id: "dev_alice_phone",
    key_rotation: { required: false },
  },
};

function allQueryParams(db: FakeTokenDb): unknown[] {
  return db.calls.flatMap((call) => call.params);
}

test("device lifecycle runtime wiring composes token auth, Redis rate limit, and executor deps", async () => {
  const tokenDb = new FakeTokenDb();
  const redis = new FakeRedis();
  let seenRequest: unknown;
  const deps = createDeviceLifecycleRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis,
    broadcast: () => undefined,
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    rateLimitOptions: { keyPrefix: "test:lifecycle:", maxRequests: 1, windowSec: 60 },
    executeOverride: (request) => {
      seenRequest = request;
      return routeSuccess;
    },
  });

  const res = mockResponse();
  await handleDeviceLifecycleEventRequest(
    mockRequest(authHeaders()) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, routeSuccess.body);
  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    body: { envelope: "signed-envelope" },
    rateLimit: { ok: true },
  });
  assert.equal(tokenDb.calls[0].params[0], hashDeviceLifecycleAppAuthToken(TOKEN));
  assert.equal(allQueryParams(tokenDb).includes(TOKEN), false);
});

test("device lifecycle runtime wiring fails closed before token lookup on Telegram auth artifacts", async () => {
  const tokenDb = new FakeTokenDb();
  let executeCalled = false;
  const deps = createDeviceLifecycleRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis: new FakeRedis(),
    broadcast: () => undefined,
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    executeOverride: () => {
      executeCalled = true;
      throw new Error("must_not_execute");
    },
  });

  const res = mockResponse();
  await handleDeviceLifecycleEventRequest(
    mockRequest({ ...authHeaders(), "x-init-data": "telegram-init-data" }) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_invalid" });
  assert.equal(tokenDb.calls.length, 0);
  assert.equal(executeCalled, false);
});

test("device lifecycle runtime wiring rate limits before executor work", async () => {
  const tokenDb = new FakeTokenDb();
  const redis = new FakeRedis();
  let executeCalls = 0;
  const deps = createDeviceLifecycleRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis,
    broadcast: () => undefined,
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    rateLimitOptions: { keyPrefix: "test:lifecycle:", maxRequests: 1, windowSec: 60 },
    executeOverride: () => {
      executeCalls += 1;
      return routeSuccess;
    },
  });

  const first = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest(authHeaders()) as any, first as any, deps);
  assert.equal(first.statusCode, 200);

  const second = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest(authHeaders()) as any, second as any, deps);
  assert.equal(second.statusCode, 429);
  assert.deepEqual(second.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(second.headers.get("retry-after"), "60");
  assert.equal(executeCalls, 1);
});

test("device lifecycle runtime router can be created without mounting in server", () => {
  const router = createDeviceLifecycleRuntimeEventRouter({
    tokenClient: new FakeTokenDb(),
    redis: new FakeRedis(),
    broadcast: () => undefined,
    executeOverride: () => routeSuccess,
  });
  assert.equal(typeof router, "function");
});

test("device lifecycle runtime wiring has no server or websocket side-effect imports", () => {
  const wiringSource = readFileSync(
    new URL("../src/api/deviceLifecycleRuntimeWiring.ts", import.meta.url),
    "utf8",
  );
  assert.equal(wiringSource.includes("./server"), false);
  assert.equal(wiringSource.includes("wsServer"), false);
});
