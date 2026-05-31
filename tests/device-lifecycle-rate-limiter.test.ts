import { test } from "node:test";
import assert from "node:assert/strict";

import {
  handleDeviceLifecycleEventRequest,
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
  type DeviceLifecycleEventRouteDependencies,
} from "../src/api/deviceLifecycleRoutes.js";
import {
  checkDeviceLifecycleRateLimitForUser,
  createRedisDeviceLifecycleRateLimiter,
  deviceLifecycleRateLimitKey,
  type DeviceLifecycleRateLimitRedis,
} from "../src/services/deviceLifecycleRateLimiter.js";
import type { DeviceLifecycleApiHttpResponse } from "../src/services/deviceLifecycleApiContract.js";

type FakeRedisMethod = "set" | "incr" | "ttl" | "expire";

interface FakeEntry {
  value: string;
  expiresAtSec: number | null;
}

class FakeRateLimitRedis implements DeviceLifecycleRateLimitRedis {
  private entries = new Map<string, FakeEntry>();
  private failures = new Set<FakeRedisMethod>();

  nowSec = 1_770_000_000;
  expireCalls: Array<{ key: string; seconds: number }> = [];

  failNext(method: FakeRedisMethod): void {
    this.failures.add(method);
  }

  advance(seconds: number): void {
    this.nowSec += seconds;
  }

  seed(key: string, value: string, ttlSec?: number | null): void {
    this.entries.set(key, {
      value,
      expiresAtSec: ttlSec === undefined || ttlSec === null ? null : this.nowSec + ttlSec,
    });
  }

  private maybeFail(method: FakeRedisMethod): void {
    if (!this.failures.delete(method)) return;
    throw new Error(`fake_redis_${method}_failed`);
  }

  private read(key: string): FakeEntry | null {
    const entry = this.entries.get(key);
    if (!entry) return null;
    if (entry.expiresAtSec !== null && entry.expiresAtSec <= this.nowSec) {
      this.entries.delete(key);
      return null;
    }
    return entry;
  }

  set(
    key: string,
    value: string,
    expireMode: "EX",
    expireSeconds: number,
    condition: "NX",
  ): "OK" | null {
    this.maybeFail("set");
    assert.equal(expireMode, "EX");
    assert.equal(condition, "NX");
    if (this.read(key)) return null;
    this.entries.set(key, { value, expiresAtSec: this.nowSec + expireSeconds });
    return "OK";
  }

  incr(key: string): number {
    this.maybeFail("incr");
    const existing = this.read(key);
    if (!existing) {
      this.entries.set(key, { value: "1", expiresAtSec: null });
      return 1;
    }
    const next = String(Number.parseInt(existing.value, 10) + 1);
    existing.value = next;
    return Number.parseInt(next, 10);
  }

  ttl(key: string): number {
    this.maybeFail("ttl");
    const existing = this.read(key);
    if (!existing) return -2;
    if (existing.expiresAtSec === null) return -1;
    return Math.max(0, existing.expiresAtSec - this.nowSec);
  }

  expire(key: string, seconds: number): number {
    this.maybeFail("expire");
    const existing = this.read(key);
    if (!existing) return 0;
    existing.expiresAtSec = this.nowSec + seconds;
    this.expireCalls.push({ key, seconds });
    return 1;
  }
}

function mockRequest(body: unknown = { envelope: "signed-envelope" }) {
  return { body, headers: {} };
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
    event_hash: "b".repeat(64),
    target_device_id: "dev_alice_phone",
    key_rotation: { required: false },
  },
};

test("device lifecycle rate limiter builds stable per-user Redis keys", () => {
  assert.equal(
    deviceLifecycleRateLimitKey(101, "test:lifecycle:"),
    "test:lifecycle:101",
  );
  assert.throws(() => deviceLifecycleRateLimitKey(0), /invalid_lifecycle_rate_limit_user_id/);
  assert.throws(() => deviceLifecycleRateLimitKey(Number.NaN), /invalid_lifecycle_rate_limit_user_id/);
});

test("device lifecycle rate limiter allows only the configured account window", async () => {
  const redis = new FakeRateLimitRedis();
  const options = { keyPrefix: "test:lifecycle:", maxRequests: 2, windowSec: 30 };

  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: true },
  );
  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: true },
  );
  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: false, retry_after_sec: 30 },
  );
});

test("device lifecycle rate limiter is scoped by user and resets after the window", async () => {
  const redis = new FakeRateLimitRedis();
  const options = { keyPrefix: "test:lifecycle:", maxRequests: 1, windowSec: 15 };

  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: true },
  );
  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: false, retry_after_sec: 15 },
  );
  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 202 }, options),
    { ok: true },
  );

  redis.advance(16);
  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(redis, { userId: 101 }, options),
    { ok: true },
  );
});

test("device lifecycle rate limiter heals missing TTLs and fails closed on unsafe config", async () => {
  const redis = new FakeRateLimitRedis();
  const key = deviceLifecycleRateLimitKey(101, "test:lifecycle:");
  redis.seed(key, "2", null);

  assert.deepEqual(
    await checkDeviceLifecycleRateLimitForUser(
      redis,
      { userId: 101 },
      { keyPrefix: "test:lifecycle:", maxRequests: 2, windowSec: 45 },
    ),
    { ok: false, retry_after_sec: 45 },
  );
  assert.deepEqual(redis.expireCalls, [{ key, seconds: 45 }]);
  assert.equal(redis.ttl(key), 45);

  await assert.rejects(
    () => checkDeviceLifecycleRateLimitForUser(
      redis,
      { userId: 101 },
      { maxRequests: 0, windowSec: 45 },
    ),
    /invalid_lifecycle_rate_limit_max_requests/,
  );
});

test("device lifecycle rate limiter propagates Redis failures to the route fail-closed path", async () => {
  const redis = new FakeRateLimitRedis();
  redis.failNext("set");

  await assert.rejects(
    () => checkDeviceLifecycleRateLimitForUser(
      redis,
      { userId: 101 },
      { keyPrefix: "test:lifecycle:", maxRequests: 2, windowSec: 30 },
    ),
    /fake_redis_set_failed/,
  );
});

test("device lifecycle Redis rate limiter is compatible with the non-mounted route factory", async () => {
  const redis = new FakeRateLimitRedis();
  const limiter = createRedisDeviceLifecycleRateLimiter(redis, {
    keyPrefix: "test:lifecycle:",
    maxRequests: 1,
    windowSec: 60,
  });
  let executeCalls = 0;
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: {
        userId: 101,
        scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
      },
    }),
    checkRateLimit: limiter,
    execute: () => {
      executeCalls += 1;
      return routeSuccess;
    },
  };

  const first = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest() as any, first as any, deps);
  assert.equal(first.statusCode, 200);
  assert.deepEqual(first.body, routeSuccess.body);
  assert.equal(executeCalls, 1);

  const second = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest() as any, second as any, deps);
  assert.equal(second.statusCode, 429);
  assert.deepEqual(second.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(second.headers.get("retry-after"), "60");
  assert.equal(executeCalls, 1);
});
