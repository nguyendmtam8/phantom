import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createDeviceLifecycleTokenBootstrapRouter,
  DEVICE_LIFECYCLE_APP_AUTH_SCHEME,
  handleDeviceLifecycleTokenBootstrapChallengeRequest,
  handleDeviceLifecycleTokenBootstrapSubmitRequest,
  type DeviceLifecycleTokenBootstrapRouteDependencies,
} from "../src/api/deviceLifecycleTokenBootstrapRoutes.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  deviceLifecycleTokenBootstrapChallengeToApiResponse,
  type DeviceLifecycleTokenBootstrapApiHttpResponse,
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

function mockRequest(body: unknown = challengeBody()) {
  return {
    body,
    headers: {},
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

function challengeSuccess(): DeviceLifecycleTokenBootstrapApiHttpResponse {
  return deviceLifecycleTokenBootstrapChallengeToApiResponse({
    id: "challenge_self_001",
    nonce: "challenge_nonce_self_001",
    action: "self-token-issue",
    account_id: ACCOUNT_ID,
    requester_device_id: DEVICE_ID,
    target_device_id: DEVICE_ID,
    issued_at: "2026-05-22T00:02:00.000Z",
    expires_at: "2026-05-22T00:07:00.000Z",
    consumed_at: null,
  });
}

const submitSuccess: DeviceLifecycleTokenBootstrapApiHttpResponse = {
  httpStatus: 200,
  body: {
    ok: true,
    status: "token_rotated",
    account_id: ACCOUNT_ID,
    device_id: DEVICE_ID,
    token: "token_A_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    issued_at: "2026-05-22T00:02:00.000Z",
    expires_at: "2026-05-22T00:07:00.000Z",
    delivery: { kind: "same-device-tls", target_device_id: DEVICE_ID },
  },
};

function baseDeps(overrides: Partial<DeviceLifecycleTokenBootstrapRouteDependencies> = {}) {
  const deps: DeviceLifecycleTokenBootstrapRouteDependencies = {
    authenticateAppDevice: () => okAuth(),
    checkRateLimit: () => ({ ok: true }),
    issueChallenge: () => challengeSuccess(),
    submitBootstrap: () => submitSuccess,
    ...overrides,
  };
  return deps;
}

test("token bootstrap route factory keeps future paths explicit without mounting", () => {
  const router = createDeviceLifecycleTokenBootstrapRouter(baseDeps());

  assert.equal(typeof router, "function");
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap/challenges",
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap",
  );
  assert.equal(DEVICE_LIFECYCLE_APP_AUTH_SCHEME, "phantom-app-owned-device-v1");
});

test("token bootstrap challenge route rejects auth failures before rate limit or issuer work", async () => {
  let rateLimitCalled = false;
  let issuerCalled = false;
  const deps = baseDeps({
    authenticateAppDevice: () => ({ ok: false, error: "auth_required" }),
    checkRateLimit: () => {
      rateLimitCalled = true;
      throw new Error("must_not_rate_limit");
    },
    issueChallenge: () => {
      issuerCalled = true;
      throw new Error("must_not_issue");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapChallengeRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_required" });
  assert.equal(rateLimitCalled, false);
  assert.equal(issuerCalled, false);
});

test("token bootstrap route treats thrown or incomplete app auth as invalid", async () => {
  const thrownAuth = baseDeps({
    authenticateAppDevice: () => {
      throw new Error("auth_backend_failed");
    },
    checkRateLimit: () => {
      throw new Error("must_not_rate_limit");
    },
    issueChallenge: () => {
      throw new Error("must_not_issue");
    },
  });
  const thrownRes = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(mockRequest() as any, thrownRes as any, thrownAuth);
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
    issueChallenge: () => {
      throw new Error("must_not_issue");
    },
  });
  const incompleteRes = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest() as any,
    incompleteRes as any,
    incompleteAuth,
  );
  assert.equal(incompleteRes.statusCode, 401);
  assert.deepEqual(incompleteRes.body, { ok: false, error: "auth_invalid" });
});

test("token bootstrap route rejects rate limits before body normalization or executor work", async () => {
  let issuerCalled = false;
  const deps = baseDeps({
    checkRateLimit: () => ({ ok: false, retry_after_sec: 60 }),
    issueChallenge: () => {
      issuerCalled = true;
      throw new Error("must_not_issue");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapChallengeRequest(mockRequest(null) as any, res as any, deps);

  assert.equal(res.statusCode, 429);
  assert.deepEqual(res.body, { ok: false, error: "rate_limited", retry_after_sec: 60 });
  assert.equal(res.headers.get("retry-after"), "60");
  assert.equal(issuerCalled, false);
});

test("token bootstrap route fails closed when rate-limit state is unavailable", async () => {
  const deps = baseDeps({
    checkRateLimit: () => {
      throw new Error("rate_limit_store_unavailable");
    },
    issueChallenge: () => {
      throw new Error("must_not_issue");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapChallengeRequest(mockRequest() as any, res as any, deps);

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { ok: false, error: "internal_error" });
});

test("token bootstrap challenge route rejects malformed or auth-mismatched bodies before issuing", async () => {
  let issuerCalled = false;
  const deps = baseDeps({
    issueChallenge: () => {
      issuerCalled = true;
      throw new Error("must_not_issue");
    },
  });

  const malformed = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(mockRequest(null) as any, malformed as any, deps);
  assert.equal(malformed.statusCode, 400);
  assert.deepEqual(malformed.body, { ok: false, error: "bad_payload" });

  const wrongRequester = mockResponse();
  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest(challengeBody({ requester_device_id: TARGET_DEVICE_ID, target_device_id: TARGET_DEVICE_ID })) as any,
    wrongRequester as any,
    deps,
  );
  assert.equal(wrongRequester.statusCode, 401);
  assert.deepEqual(wrongRequester.body, { ok: false, error: "auth_invalid" });
  assert.equal(issuerCalled, false);
});

test("token bootstrap challenge route passes normalized authenticated requests to the issuer", async () => {
  let seenRequest: unknown;
  const deps = baseDeps({
    issueChallenge: (request) => {
      seenRequest = request;
      return challengeSuccess();
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapChallengeRequest(
    mockRequest({
      action: "linked-device-token-issue",
      account_id: ` ${ACCOUNT_ID} `,
      requester_device_id: ` ${DEVICE_ID} `,
      target_device_id: TARGET_DEVICE_ID,
    }) as any,
    res as any,
    deps,
  );

  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    authenticatedAccountId: ACCOUNT_ID,
    authenticatedDeviceId: DEVICE_ID,
    request: {
      action: "linked-device-token-issue",
      account_id: ACCOUNT_ID,
      requester_device_id: DEVICE_ID,
      target_device_id: TARGET_DEVICE_ID,
    },
    rateLimit: { ok: true },
  });
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, challengeSuccess().body);
});

test("token bootstrap submit route rejects malformed bodies before executor work", async () => {
  let submitCalled = false;
  const deps = baseDeps({
    submitBootstrap: () => {
      submitCalled = true;
      throw new Error("must_not_submit");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapSubmitRequest(mockRequest({ envelope: "" }) as any, res as any, deps);

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, { ok: false, error: "bad_payload" });
  assert.equal(submitCalled, false);
});

test("token bootstrap submit route passes normalized envelope and auth context to executor", async () => {
  let seenRequest: unknown;
  let issuerCalled = false;
  const deps = baseDeps({
    issueChallenge: () => {
      issuerCalled = true;
      throw new Error("must_not_issue");
    },
    submitBootstrap: (request) => {
      seenRequest = request;
      return submitSuccess;
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapSubmitRequest(
    mockRequest({ envelope: ENVELOPE }) as any,
    res as any,
    deps,
  );

  assert.deepEqual(seenRequest, {
    authenticatedUserId: 101,
    authenticatedAccountId: ACCOUNT_ID,
    authenticatedDeviceId: DEVICE_ID,
    envelope: ENVELOPE,
    rateLimit: { ok: true },
  });
  assert.equal(issuerCalled, false);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, submitSuccess.body);
});

test("token bootstrap submit route maps unexpected executor errors without leaking details", async () => {
  const deps = baseDeps({
    submitBootstrap: () => {
      throw new Error("unexpected_submit_failure");
    },
  });
  const res = mockResponse();

  await handleDeviceLifecycleTokenBootstrapSubmitRequest(
    mockRequest({ envelope: ENVELOPE }) as any,
    res as any,
    deps,
  );

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, { ok: false, error: "internal_error" });
});

test("token bootstrap route factory is not mounted by the public server yet", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapRoutes"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRouter"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap"), false);
});
