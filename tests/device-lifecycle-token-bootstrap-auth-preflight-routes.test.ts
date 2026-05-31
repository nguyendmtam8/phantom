import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapAuthPreflightRouter,
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
  handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest,
  handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest,
  type DeviceLifecycleTokenBootstrapAuthPreflightDependencies,
} from "../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
} from "../src/services/deviceLifecycleTokenBootstrapApiContract.js";

const ACCOUNT_ID = "acct_alice";
const DEVICE_ID = "dev_alice_phone";
const TARGET_DEVICE_ID = "dev_bob_laptop";
const ENVELOPE = "signed-bootstrap-envelope";

function challengeBody(overrides: Record<string, unknown> = {}) {
  return {
    action: "self-token-issue",
    account_id: ACCOUNT_ID,
    requester_device_id: DEVICE_ID,
    target_device_id: DEVICE_ID,
    ...overrides,
  };
}

function mockRequest(body: unknown = challengeBody(), headers: Record<string, unknown> = {}) {
  return {
    body,
    headers,
    query: {},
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

function okAuth() {
  return {
    ok: true as const,
    user: {
      userId: 101,
      accountId: ACCOUNT_ID,
      deviceId: DEVICE_ID,
      scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
    },
  };
}

function baseDeps(overrides: Partial<DeviceLifecycleTokenBootstrapAuthPreflightDependencies> = {}) {
  const deps: DeviceLifecycleTokenBootstrapAuthPreflightDependencies = {
    authenticateAppDevice: () => okAuth(),
    checkRateLimit: () => ({ ok: true }),
    ...overrides,
  };
  return deps;
}

test("token-bootstrap auth-preflight router keeps future paths explicit without token executors", () => {
  const router = createDeviceLifecycleTokenBootstrapAuthPreflightRouter(baseDeps());

  assert.equal(typeof router, "function");
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap/challenges",
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap",
  );
});

test("token-bootstrap auth-preflight rejects auth failures before rate limit or body parsing", async () => {
  let rateLimitCalled = false;
  const deps = baseDeps({
    authenticateAppDevice: () => ({ ok: false, error: "auth_required" }),
    checkRateLimit: () => {
      rateLimitCalled = true;
      throw new Error("must_not_rate_limit");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(
    mockRequest(null) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_required" });
  assert.equal(rateLimitCalled, false);
});

test("token-bootstrap auth-preflight treats thrown or incomplete app auth as invalid", async () => {
  const thrownAuth = baseDeps({
    authenticateAppDevice: () => {
      throw new Error("auth_backend_failed");
    },
    checkRateLimit: () => {
      throw new Error("must_not_rate_limit");
    },
  });
  const thrownRes = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(mockRequest() as any, thrownRes as any, thrownAuth);
  assert.equal(thrownRes.statusCode, 401);
  assert.deepEqual(thrownRes.body, { ok: false, error: "auth_invalid" });

  const incompleteAuth = baseDeps({
    authenticateAppDevice: () => ({
      ok: true,
      user: { userId: 101, accountId: ACCOUNT_ID, scheme: DEVICE_LIFECYCLE_APP_AUTH_SCHEME },
    }),
    checkRateLimit: () => {
      throw new Error("must_not_rate_limit");
    },
  });
  const incompleteRes = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(
    mockRequest() as any,
    incompleteRes as any,
    incompleteAuth,
  );
  assert.equal(incompleteRes.statusCode, 401);
  assert.deepEqual(incompleteRes.body, { ok: false, error: "auth_invalid" });
});

test("token-bootstrap auth-preflight rate limits before body normalization", async () => {
  const deps = baseDeps({
    checkRateLimit: () => ({ ok: false, retry_after_sec: 60 }),
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(mockRequest(null) as any, res as any, deps);

  assert.equal(res.statusCode, 429);
  assert.deepEqual(res.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(res.headers.get("retry-after"), "60");
});

test("token-bootstrap auth-preflight validates challenge body and auth binding before blocking", async () => {
  const deps = baseDeps();

  const malformed = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(mockRequest(null) as any, malformed as any, deps);
  assert.equal(malformed.statusCode, 400);
  assert.deepEqual(malformed.body, { ok: false, error: "bad_payload" });

  const wrongRequester = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(
    mockRequest(challengeBody({ requester_device_id: TARGET_DEVICE_ID, target_device_id: TARGET_DEVICE_ID })) as any,
    wrongRequester as any,
    deps,
  );
  assert.equal(wrongRequester.statusCode, 401);
  assert.deepEqual(wrongRequester.body, { ok: false, error: "auth_invalid" });

  const valid = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest(mockRequest() as any, valid as any, deps);
  assert.equal(valid.statusCode, 409);
  assert.deepEqual(valid.body, { ok: false, error: "bootstrap_not_enabled" });
});

test("token-bootstrap auth-preflight validates submit body before blocking", async () => {
  const deps = baseDeps();

  const malformed = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest(mockRequest({ envelope: "" }) as any, malformed as any, deps);
  assert.equal(malformed.statusCode, 400);
  assert.deepEqual(malformed.body, { ok: false, error: "bad_payload" });

  const valid = mockResponse();
  await handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest(
    mockRequest({ envelope: ENVELOPE }) as any,
    valid as any,
    deps,
  );
  assert.equal(valid.statusCode, 409);
  assert.deepEqual(valid.body, { ok: false, error: "bootstrap_not_enabled" });
});

test("token-bootstrap auth-preflight source contains no token issue or transaction path", () => {
  const source = readFileSync(
    new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url),
    "utf8",
  );
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.equal(source.includes("issueChallenge"), false);
  assert.equal(source.includes("submitBootstrap"), false);
  assert.equal(source.includes("executeDeviceLifecycleTokenBootstrapTransaction"), false);
  assert.equal(source.includes("issueDeviceLifecycleAppToken"), false);
  assert.equal(source.includes("rotateDeviceLifecycleAppToken"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapAuthPreflightRoutes"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapAuthPreflightRouter"), false);
});
