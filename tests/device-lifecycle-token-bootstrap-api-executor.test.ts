import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  executeDeviceLifecycleTokenBootstrapChallengeApiRequest,
  executeDeviceLifecycleTokenBootstrapSubmitApiRequest,
  type DeviceLifecycleTokenBootstrapChallengeApiExecutorDependencies,
  type DeviceLifecycleTokenBootstrapSubmitApiExecutorDependencies,
} from "../src/services/deviceLifecycleTokenBootstrapApiExecutor.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
  serializeDeviceLifecycleTokenBootstrapSignatureEnvelope,
  serializeDeviceLifecycleTokenBootstrapSigningMaterial,
  type DeviceLifecycleTokenBootstrapPayload,
  type DeviceLifecycleTokenBootstrapSignatureEnvelope,
} from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import {
  DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
  DEVICE_LIFECYCLE_VERSION,
  type DeviceLifecycleSigner,
} from "../src/services/deviceLifecycleEventValidation.js";
import type {
  DeviceLifecycleTokenBootstrapChallengeApiRequest,
} from "../src/services/deviceLifecycleTokenBootstrapApiContract.js";
import type {
  DeviceLifecycleTokenBootstrapChallengeIssueResult,
} from "../src/services/deviceLifecycleTokenBootstrapChallengeService.js";
import type {
  DeviceLifecycleTokenBootstrapTransactionResult,
} from "../src/services/deviceLifecycleTokenBootstrapTransactionService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;
const lifecycleSigner = vectors.identityDevice.deviceLifecycleSigner;

const USER_ID = 101;
const NOW = Date.parse("2026-05-22T00:02:00.000Z");
const TOKEN_A = "token_A_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function challengeRequest(
  overrides: Partial<DeviceLifecycleTokenBootstrapChallengeApiRequest> = {},
): DeviceLifecycleTokenBootstrapChallengeApiRequest {
  return {
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    ...overrides,
  };
}

function challengeIssued(
  request: DeviceLifecycleTokenBootstrapChallengeApiRequest = challengeRequest(),
): DeviceLifecycleTokenBootstrapChallengeIssueResult {
  return {
    status: "issued",
    userId: USER_ID,
    challenge: {
      id: "challenge_self_001",
      nonce: "challenge_nonce_self_001",
      action: request.action,
      account_id: request.account_id,
      requester_device_id: request.requester_device_id,
      target_device_id: request.target_device_id,
      issued_at: "2026-05-22T00:02:00.000Z",
      expires_at: "2026-05-22T00:07:00.000Z",
      consumed_at: null,
    },
  };
}

function signer(overrides: Partial<DeviceLifecycleSigner> = {}): DeviceLifecycleSigner {
  return {
    account_id: alice.accountId,
    device_id: alice.deviceId,
    signing_public_key: alice.signingPublicKey,
    ...overrides,
  };
}

function selfPayload(overrides: Partial<DeviceLifecycleTokenBootstrapPayload> = {}): DeviceLifecycleTokenBootstrapPayload {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap",
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    challenge: {
      id: "challenge_self_001",
      nonce: "challenge_nonce_self_001",
    },
    delivery: {
      kind: "same-device-tls",
      target_device_id: alice.deviceId,
    },
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: new Date(NOW - 10_000).toISOString(),
      nonce: "confirm_nonce_001",
    },
    ...overrides,
  };
}

async function signedEnvelope(
  payload: DeviceLifecycleTokenBootstrapPayload = selfPayload(),
  signerInput: DeviceLifecycleSigner = signer(),
): Promise<DeviceLifecycleTokenBootstrapSignatureEnvelope> {
  const privateKey = await webcrypto.subtle.importKey(
    "jwk",
    lifecycleSigner.testSigningPrivateJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const material = serializeDeviceLifecycleTokenBootstrapSigningMaterial(payload, signerInput);
  const signature = Buffer.from(await webcrypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    privateKey,
    Buffer.from(material, "utf8"),
  )).toString("base64url");

  return {
    v: DEVICE_LIFECYCLE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SIGNATURE_KIND,
    algorithm: DEVICE_LIFECYCLE_SIGNATURE_ALGORITHM,
    signer: signerInput,
    payload,
    signature,
  };
}

async function signedEnvelopeJson(
  payload: DeviceLifecycleTokenBootstrapPayload = selfPayload(),
  signerInput: DeviceLifecycleSigner = signer(),
): Promise<string> {
  return serializeDeviceLifecycleTokenBootstrapSignatureEnvelope(
    await signedEnvelope(payload, signerInput),
  );
}

function tokenIssuedResult(
  overrides: Partial<DeviceLifecycleTokenBootstrapTransactionResult & { status: "token_issued" }> = {},
): DeviceLifecycleTokenBootstrapTransactionResult {
  return {
    status: "token_issued",
    userId: USER_ID,
    accountId: alice.accountId,
    deviceId: alice.deviceId,
    token: TOKEN_A,
    issuedAtMs: NOW,
    expiresAtMs: NOW + 60_000,
    tokenPlaintextAllowed: true,
    delivery: {
      kind: "same-device-tls",
      target_device_id: alice.deviceId,
    },
    ...overrides,
  };
}

test("token bootstrap challenge executor rejects missing auth, invalid auth, and rate limits before issuing", async () => {
  let issueCalled = false;
  const deps: DeviceLifecycleTokenBootstrapChallengeApiExecutorDependencies = {
    issueChallengeForUser: () => {
      issueCalled = true;
      throw new Error("must_not_issue");
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: null,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request: challengeRequest(),
    }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_required" } },
  );
  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: -1,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request: challengeRequest(),
    }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_invalid" } },
  );
  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request: challengeRequest(),
      rateLimit: { ok: false, retry_after_sec: 60 },
    }, deps),
    { httpStatus: 429, body: { ok: false, error: "rate_limited", retry_after_sec: 60 } },
  );
  assert.equal(issueCalled, false);
});

test("token bootstrap challenge executor binds requests to the authenticated account and requester device", async () => {
  let issueCalled = false;
  const deps: DeviceLifecycleTokenBootstrapChallengeApiExecutorDependencies = {
    issueChallengeForUser: () => {
      issueCalled = true;
      throw new Error("must_not_issue");
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request: challengeRequest({
        requester_device_id: bob.deviceId,
        target_device_id: bob.deviceId,
      }),
    }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_invalid" } },
  );
  assert.equal(issueCalled, false);
});

test("token bootstrap challenge executor maps issued challenges and fails closed on issuer mistakes", async () => {
  let seenUserId = 0;
  let seenRequest: DeviceLifecycleTokenBootstrapChallengeApiRequest | undefined;
  const request = challengeRequest({
    action: "linked-device-token-issue",
    target_device_id: bob.deviceId,
  });

  const response = await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
    authenticatedUserId: USER_ID,
    authenticatedAccountId: alice.accountId,
    authenticatedDeviceId: alice.deviceId,
    request,
  }, {
    issueChallengeForUser: (userId, normalizedRequest) => {
      seenUserId = userId;
      seenRequest = normalizedRequest;
      return challengeIssued(normalizedRequest);
    },
  });

  assert.equal(seenUserId, USER_ID);
  assert.deepEqual(seenRequest, request);
  assert.equal(response.httpStatus, 200);
  assert.deepEqual(response.body, {
    ok: true,
    status: "challenge_issued",
    challenge: {
      id: "challenge_self_001",
      nonce: "challenge_nonce_self_001",
      action: "linked-device-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: bob.deviceId,
      issued_at: "2026-05-22T00:02:00.000Z",
      expires_at: "2026-05-22T00:07:00.000Z",
    },
  });

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request,
    }, {
      issueChallengeForUser: () => challengeIssued(challengeRequest()),
    }),
    { httpStatus: 500, body: { ok: false, error: "internal_error" } },
  );
});

test("token bootstrap challenge executor maps unexpected issuer errors without leaking details", async () => {
  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      request: challengeRequest(),
    }, {
      issueChallengeForUser: () => {
        throw new Error("challenge_store_unavailable");
      },
    }),
    { httpStatus: 500, body: { ok: false, error: "internal_error" } },
  );
});

test("token bootstrap submit executor rejects malformed envelopes before transaction work", async () => {
  let transactionCalled = false;
  const deps: DeviceLifecycleTokenBootstrapSubmitApiExecutorDependencies = {
    executeTransactionForUser: () => {
      transactionCalled = true;
      throw new Error("must_not_execute");
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      envelope: "not-json",
    }, deps),
    { httpStatus: 400, body: { ok: false, error: "invalid_envelope" } },
  );
  assert.equal(transactionCalled, false);
});

test("token bootstrap submit executor binds signed payload to the authenticated account and requester device", async () => {
  let transactionCalled = false;
  const deps: DeviceLifecycleTokenBootstrapSubmitApiExecutorDependencies = {
    executeTransactionForUser: () => {
      transactionCalled = true;
      throw new Error("must_not_execute");
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: bob.deviceId,
      envelope: await signedEnvelopeJson(),
    }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_invalid" } },
  );
  assert.equal(transactionCalled, false);
});

test("token bootstrap submit executor parses signed envelopes and maps transaction success", async () => {
  let seenUserId = 0;
  let seenEnvelope: DeviceLifecycleTokenBootstrapSignatureEnvelope | undefined;
  const rawEnvelope = await signedEnvelopeJson();

  const response = await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
    authenticatedUserId: USER_ID,
    authenticatedAccountId: alice.accountId,
    authenticatedDeviceId: alice.deviceId,
    envelope: rawEnvelope,
  }, {
    executeTransactionForUser: (userId, envelope) => {
      seenUserId = userId;
      seenEnvelope = envelope;
      return tokenIssuedResult();
    },
  });

  assert.equal(seenUserId, USER_ID);
  assert.equal(seenEnvelope?.payload.account_id, alice.accountId);
  assert.equal(seenEnvelope?.payload.requester_device_id, alice.deviceId);
  assert.deepEqual(response, {
    httpStatus: 200,
    body: {
      ok: true,
      status: "token_issued",
      account_id: alice.accountId,
      device_id: alice.deviceId,
      token: TOKEN_A,
      issued_at: new Date(NOW).toISOString(),
      expires_at: new Date(NOW + 60_000).toISOString(),
      delivery: {
        kind: "same-device-tls",
        target_device_id: alice.deviceId,
      },
    },
  });
});

test("token bootstrap submit executor maps typed transaction rejections", async () => {
  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      envelope: await signedEnvelopeJson(),
    }, {
      executeTransactionForUser: () => ({ status: "signing_key_missing" }),
    }),
    { httpStatus: 409, body: { ok: false, error: "signing_key_missing" } },
  );
});

test("token bootstrap submit executor fails closed on transaction errors or mismatched success results", async () => {
  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      envelope: await signedEnvelopeJson(),
    }, {
      executeTransactionForUser: () => {
        throw new Error("db_unavailable");
      },
    }),
    { httpStatus: 500, body: { ok: false, error: "internal_error" } },
  );

  assert.deepEqual(
    await executeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      authenticatedUserId: USER_ID,
      authenticatedAccountId: alice.accountId,
      authenticatedDeviceId: alice.deviceId,
      envelope: await signedEnvelopeJson(),
    }, {
      executeTransactionForUser: () => tokenIssuedResult({ deviceId: bob.deviceId }),
    }),
    { httpStatus: 500, body: { ok: false, error: "internal_error" } },
  );
});

test("token bootstrap API executor remains private and unmounted", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  const routeSource = readFileSync(
    new URL("../src/api/deviceLifecycleTokenBootstrapRoutes.ts", import.meta.url),
    "utf8",
  );

  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapApiExecutor"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap"), false);
  assert.equal(routeSource.includes("deviceLifecycleTokenBootstrapApiExecutor"), false);
});
