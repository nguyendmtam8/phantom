import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies,
  createDeviceLifecycleTokenBootstrapRuntimeRouter,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
} from "../src/api/deviceLifecycleTokenBootstrapRuntimeWiring.js";
import {
  handleDeviceLifecycleTokenBootstrapChallengeRequest,
  handleDeviceLifecycleTokenBootstrapSubmitRequest,
} from "../src/api/deviceLifecycleTokenBootstrapRoutes.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
} from "../src/services/deviceLifecycleAppAuth.js";
import {
  hashDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenQueryClient,
  type DeviceLifecycleAppTokenQueryResult,
} from "../src/services/deviceLifecycleAppTokenResolver.js";
import type {
  DeviceLifecycleTokenBootstrapApiHttpResponse,
} from "../src/services/deviceLifecycleTokenBootstrapApiContract.js";
import type {
  DeviceLifecycleRateLimitRedis,
} from "../src/services/deviceLifecycleRateLimiter.js";

const TOKEN = "A".repeat(43);
const NOW = 1_770_000_000_000;
const ACCOUNT_ID = "acct_alice";
const DEVICE_ID = "dev_alice_phone";
const TARGET_DEVICE_ID = "dev_bob_laptop";
const ENVELOPE = "signed-bootstrap-envelope";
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
        account_id: ACCOUNT_ID,
        device_id: DEVICE_ID,
        expires_at: new Date(NOW + 60_000),
        revoked_at: null,
        identity_device_id: 7,
        device_revoked_at: null,
        device_identity_public_key: IDENTITY_KEY,
        app_account_id: 3,
        app_account_user_id: 101,
        app_account_account_id: ACCOUNT_ID,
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
  readonly keys: string[] = [];

  set(key: string): "OK" | null {
    this.keys.push(key);
    if (this.count === 0) {
      this.count = 1;
      return "OK";
    }
    return null;
  }

  incr(key: string): number {
    this.keys.push(key);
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

function authHeaders(token = TOKEN): Record<string, unknown> {
  return {
    authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${token}`,
  };
}

function challengeBody(overrides: Record<string, unknown> = {}) {
  return {
    action: "self-token-issue",
    account_id: ACCOUNT_ID,
    requester_device_id: DEVICE_ID,
    target_device_id: DEVICE_ID,
    ...overrides,
  };
}

function mockRequest(headers: Record<string, unknown> = {}, body: unknown = challengeBody()) {
  return {
    headers,
    query: {},
    body,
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

function challengeSuccess(): DeviceLifecycleTokenBootstrapApiHttpResponse {
  return {
    httpStatus: 200,
    body: {
      ok: true,
      status: "challenge_issued",
      challenge: {
        id: "challenge_self_001",
        nonce: "challenge_nonce_self_001",
        action: "self-token-issue",
        account_id: ACCOUNT_ID,
        requester_device_id: DEVICE_ID,
        target_device_id: DEVICE_ID,
        issued_at: "2026-05-22T00:02:00.000Z",
        expires_at: "2026-05-22T00:07:00.000Z",
      },
    },
  };
}

const submitSuccess: DeviceLifecycleTokenBootstrapApiHttpResponse = {
  httpStatus: 200,
  body: {
    ok: true,
    status: "token_issued",
    account_id: ACCOUNT_ID,
    device_id: DEVICE_ID,
    token: "token_A_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    issued_at: "2026-05-22T00:02:00.000Z",
    expires_at: "2026-05-22T00:07:00.000Z",
    delivery: { kind: "same-device-tls", target_device_id: DEVICE_ID },
  },
};

function allQueryParams(db: FakeTokenDb): unknown[] {
  return db.calls.flatMap((call) => call.params);
}

test("token bootstrap runtime wiring composes token auth, Redis rate limit, and challenge executor deps", async () => {
  const tokenDb = new FakeTokenDb();
  const redis = new FakeRedis();
  let seenRequest: unknown;
  const deps = createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis,
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    rateLimitOptions: { maxRequests: 1, windowSec: 60 },
    issueChallengeOverride: (request) => {
      seenRequest = request;
      return challengeSuccess();
    },
    submitBootstrapOverride: () => {
      throw new Error("must_not_submit");
    },
  });

  const res = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest(authHeaders()) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, challengeSuccess().body);
  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    authenticatedAccountId: ACCOUNT_ID,
    authenticatedDeviceId: DEVICE_ID,
    request: {
      action: "self-token-issue",
      account_id: ACCOUNT_ID,
      requester_device_id: DEVICE_ID,
      target_device_id: DEVICE_ID,
    },
    rateLimit: { ok: true },
  });
  assert.equal(tokenDb.calls[0].params[0], hashDeviceLifecycleAppAuthToken(TOKEN));
  assert.equal(allQueryParams(tokenDb).includes(TOKEN), false);
  assert.equal(redis.keys[0].startsWith(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX), true);
});

test("token bootstrap runtime wiring composes submit executor deps", async () => {
  const tokenDb = new FakeTokenDb();
  let seenRequest: unknown;
  const deps = createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis: new FakeRedis(),
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    issueChallengeOverride: () => {
      throw new Error("must_not_issue");
    },
    submitBootstrapOverride: (request) => {
      seenRequest = request;
      return submitSuccess;
    },
  });

  const res = mockResponse();
  await handleDeviceLifecycleTokenBootstrapSubmitRequest(
    mockRequest(authHeaders(), { envelope: ENVELOPE }) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, submitSuccess.body);
  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    authenticatedAccountId: ACCOUNT_ID,
    authenticatedDeviceId: DEVICE_ID,
    envelope: ENVELOPE,
    rateLimit: { ok: true },
  });
});

test("token bootstrap runtime wiring fails closed before token lookup on Telegram auth artifacts", async () => {
  const tokenDb = new FakeTokenDb();
  let issueCalled = false;
  const deps = createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis: new FakeRedis(),
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    issueChallengeOverride: () => {
      issueCalled = true;
      throw new Error("must_not_issue");
    },
    submitBootstrapOverride: () => {
      throw new Error("must_not_submit");
    },
  });

  const res = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest({ ...authHeaders(), "x-init-data": "telegram-init-data" }) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_invalid" });
  assert.equal(tokenDb.calls.length, 0);
  assert.equal(issueCalled, false);
});

test("token bootstrap runtime wiring rate limits before executor work", async () => {
  const tokenDb = new FakeTokenDb();
  const redis = new FakeRedis();
  let issueCalls = 0;
  const deps = createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies({
    tokenClient: tokenDb,
    redis,
    authOptions: { nowMs: NOW },
    tokenResolverOptions: { nowMs: NOW },
    rateLimitOptions: { maxRequests: 1, windowSec: 60 },
    issueChallengeOverride: () => {
      issueCalls += 1;
      return challengeSuccess();
    },
    submitBootstrapOverride: () => {
      throw new Error("must_not_submit");
    },
  });

  const first = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest(authHeaders()) as any,
    first as any,
    deps,
  );
  assert.equal(first.statusCode, 200);

  const second = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest(authHeaders()) as any,
    second as any,
    deps,
  );
  assert.equal(second.statusCode, 429);
  assert.deepEqual(second.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(second.headers.get("retry-after"), "60");
  assert.equal(issueCalls, 1);
});

test("token bootstrap runtime router can be created without mounting in server", () => {
  const router = createDeviceLifecycleTokenBootstrapRuntimeRouter({
    tokenClient: new FakeTokenDb(),
    redis: new FakeRedis(),
    issueChallengeOverride: () => challengeSuccess(),
    submitBootstrapOverride: () => submitSuccess,
  });
  assert.equal(typeof router, "function");
});

test("token bootstrap runtime wiring has no server or websocket side-effect imports and is unmounted", () => {
  const wiringSource = readFileSync(
    new URL("../src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts", import.meta.url),
    "utf8",
  );
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(wiringSource.includes("./server"), false);
  assert.equal(wiringSource.includes("wsServer"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapRuntimeWiring"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap"), false);
});
