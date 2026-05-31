import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createDeviceLifecycleEventRouter,
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
  handleDeviceLifecycleEventRequest,
  type DeviceLifecycleEventRouteDependencies,
} from "../src/api/deviceLifecycleRoutes.js";
import {
  DEVICE_LIFECYCLE_API_PATH,
  type DeviceLifecycleApiHttpResponse,
} from "../src/services/deviceLifecycleApiContract.js";

function mockRequest(body: unknown = { envelope: "signed-envelope" }) {
  return {
    body,
    headers: {},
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
    event_hash: "a".repeat(64),
    target_device_id: "dev_bob_laptop",
    key_rotation: { required: false },
  },
};

test("device lifecycle route factory keeps the future endpoint explicit", () => {
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: 101, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => ({ ok: true }),
    execute: () => routeSuccess,
  };

  const router = createDeviceLifecycleEventRouter(deps);
  assert.equal(typeof router, "function");
  assert.equal(DEVICE_LIFECYCLE_API_PATH, "/api/me/device-lifecycle/events");
  assert.equal(DEVICE_LIFECYCLE_APP_AUTH_SCHEME, "phantom-app-owned-device-v1");
});

test("device lifecycle route rejects auth failures before rate limit or executor work", async () => {
  let rateLimitCalled = false;
  let executeCalled = false;
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({ ok: false, error: "auth_required" }),
    checkRateLimit: () => {
      rateLimitCalled = true;
      throw new Error("must_not_rate_limit");
    },
    execute: () => {
      executeCalled = true;
      throw new Error("must_not_execute");
    },
  };
  const res = mockResponse();

  await handleDeviceLifecycleEventRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_required" });
  assert.equal(rateLimitCalled, false);
  assert.equal(executeCalled, false);
});

test("device lifecycle route treats thrown or unsafe app auth as invalid auth", async () => {
  const thrownAuth: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => {
      throw new Error("auth_backend_failed");
    },
    checkRateLimit: () => {
      throw new Error("must_not_rate_limit");
    },
    execute: () => {
      throw new Error("must_not_execute");
    },
  };
  const thrownRes = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest() as any, thrownRes as any, thrownAuth);
  assert.equal(thrownRes.statusCode, 401);
  assert.deepEqual(thrownRes.body, { ok: false, error: "auth_invalid" });

  const unsafeAuth: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: Number.NaN, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => {
      throw new Error("must_not_rate_limit");
    },
    execute: () => {
      throw new Error("must_not_execute");
    },
  };
  const unsafeRes = mockResponse();
  await handleDeviceLifecycleEventRequest(mockRequest() as any, unsafeRes as any, unsafeAuth);
  assert.equal(unsafeRes.statusCode, 401);
  assert.deepEqual(unsafeRes.body, { ok: false, error: "auth_invalid" });
});

test("device lifecycle route rejects rate limits before executor work", async () => {
  let executeCalled = false;
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: 101, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => ({ ok: false, retry_after_sec: 60 }),
    execute: () => {
      executeCalled = true;
      throw new Error("must_not_execute");
    },
  };
  const res = mockResponse();

  await handleDeviceLifecycleEventRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 429);
  assert.deepEqual(res.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(res.headers.get("retry-after"), "60");
  assert.equal(executeCalled, false);
});

test("device lifecycle route fails closed when rate-limit state is unavailable", async () => {
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: 101, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => {
      throw new Error("rate_limit_store_unavailable");
    },
    execute: () => {
      throw new Error("must_not_execute");
    },
  };
  const res = mockResponse();

  await handleDeviceLifecycleEventRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { ok: false, error: "internal_error" });
});

test("device lifecycle route passes authenticated app-owned requests to the executor", async () => {
  const body = { envelope: "signed-envelope" };
  let seenRequest: unknown;
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: {
        userId: 101,
        accountId: "acct_alice",
        deviceId: "dev_alice_phone",
        scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
      },
    }),
    checkRateLimit: () => ({ ok: true }),
    execute: (request) => {
      seenRequest = request;
      return routeSuccess;
    },
  };
  const res = mockResponse();

  await handleDeviceLifecycleEventRequest(mockRequest(body) as any, res as any, deps);

  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    body,
    rateLimit: { ok: true },
  });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, routeSuccess.body);
});

test("device lifecycle route maps unexpected executor errors without leaking details", async () => {
  const deps: DeviceLifecycleEventRouteDependencies = {
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: 101, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => ({ ok: true }),
    execute: () => {
      throw new Error("unexpected_executor_failure");
    },
  };
  const res = mockResponse();

  await handleDeviceLifecycleEventRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { ok: false, error: "internal_error" });
});
