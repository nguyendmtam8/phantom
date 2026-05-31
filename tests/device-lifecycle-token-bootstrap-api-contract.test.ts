import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_METHOD,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  deviceLifecycleTokenBootstrapApiErrorResponse,
  deviceLifecycleTokenBootstrapApiHttpStatusForError,
  deviceLifecycleTokenBootstrapChallengeToApiResponse,
  deviceLifecycleTokenBootstrapTransactionResultToApiResponse,
  normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest,
  normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest,
} from "../src/services/deviceLifecycleTokenBootstrapApiContract.js";
import type { DeviceLifecycleTokenDeliveryEnvelope } from "../src/services/deviceLifecycleTokenDeliveryEnvelope.js";
import type { DeviceLifecycleTokenBootstrapChallenge } from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";
import type { DeviceLifecycleTokenBootstrapTransactionResult } from "../src/services/deviceLifecycleTokenBootstrapTransactionService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;
const NOW = Date.parse("2026-05-22T00:02:00.000Z");
const TOKEN = "token_A_0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function challenge(overrides: Partial<DeviceLifecycleTokenBootstrapChallenge> = {}): DeviceLifecycleTokenBootstrapChallenge {
  return {
    id: "challenge_self_001",
    nonce: "challenge_nonce_self_001",
    action: "self-token-issue",
    account_id: alice.accountId,
    requester_device_id: alice.deviceId,
    target_device_id: alice.deviceId,
    issued_at: new Date(NOW - 30_000).toISOString(),
    expires_at: new Date(NOW + 60_000).toISOString(),
    consumed_at: null,
    ...overrides,
  };
}

test("token bootstrap API contract keeps future endpoints and safeguards explicit", () => {
  assert.equal(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_METHOD, "POST");
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap/challenges",
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    "/api/me/device-lifecycle/token-bootstrap",
  );
  assert.equal(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_WINDOW_SEC, 60);
  assert.equal(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_RATE_LIMIT_MAX, 5);
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS.includes("app_owned_account_session_auth"),
    true,
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS.includes("telegram_bridge_auth_rejected"),
    true,
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS.includes("one_time_challenge"),
    true,
  );
  assert.equal(
    DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS.includes("no_plaintext_linked_device_token"),
    true,
  );
});

test("token bootstrap challenge request accepts self and linked-device scopes", () => {
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "self-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
    }),
    {
      ok: true,
      request: {
        action: "self-token-issue",
        account_id: alice.accountId,
        requester_device_id: alice.deviceId,
        target_device_id: alice.deviceId,
      },
    },
  );

  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "linked-device-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: bob.deviceId,
    }),
    {
      ok: true,
      request: {
        action: "linked-device-token-issue",
        account_id: alice.accountId,
        requester_device_id: alice.deviceId,
        target_device_id: bob.deviceId,
      },
    },
  );
});

test("token bootstrap challenge request rejects malformed scopes and oversized bodies", () => {
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest(null),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest("raw"),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "bad-action",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
    }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "self-token-rotate",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: bob.deviceId,
    }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "linked-device-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
    }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "self-token-issue",
      account_id: "bad account id",
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
    }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest({
      action: "self-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      padding: "x".repeat(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES),
    }),
    { ok: false, error: "bad_payload" },
  );
});

test("token bootstrap submit request accepts only bounded envelope bodies", () => {
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    }),
    { ok: true, envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest(null),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest({}),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest({ envelope: "" }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      envelope: "x".repeat(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES + 1),
    }),
    { ok: false, error: "bad_payload" },
  );
  assert.deepEqual(
    normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest({
      envelope: "small-envelope",
      padding: "x".repeat(DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_MAX_BODY_BYTES),
    }),
    { ok: false, error: "bad_payload" },
  );
});

test("token bootstrap challenge response returns only public challenge fields", () => {
  const response = deviceLifecycleTokenBootstrapChallengeToApiResponse({
    ...challenge(),
    consumed_at: new Date(NOW).toISOString(),
    user_id: 101,
    database_row_id: 777,
  } as DeviceLifecycleTokenBootstrapChallenge & Record<string, unknown>);

  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok && response.body.status === "challenge_issued") {
    assert.deepEqual(response.body.challenge, {
      id: "challenge_self_001",
      nonce: "challenge_nonce_self_001",
      action: "self-token-issue",
      account_id: alice.accountId,
      requester_device_id: alice.deviceId,
      target_device_id: alice.deviceId,
      issued_at: new Date(NOW - 30_000).toISOString(),
      expires_at: new Date(NOW + 60_000).toISOString(),
    });
    assert.equal("consumed_at" in response.body.challenge, false);
    assert.equal("user_id" in response.body.challenge, false);
    assert.equal("database_row_id" in response.body.challenge, false);
  }
});

test("token bootstrap same-device result maps plaintext only for the same device", () => {
  const result: DeviceLifecycleTokenBootstrapTransactionResult = {
    status: "token_issued",
    userId: 101,
    accountId: alice.accountId,
    deviceId: alice.deviceId,
    token: TOKEN,
    issuedAtMs: NOW,
    expiresAtMs: NOW + 60_000,
    tokenPlaintextAllowed: true,
    delivery: { kind: "same-device-tls", target_device_id: alice.deviceId },
  };

  assert.deepEqual(deviceLifecycleTokenBootstrapTransactionResultToApiResponse(result), {
    httpStatus: 200,
    body: {
      ok: true,
      status: "token_issued",
      account_id: alice.accountId,
      device_id: alice.deviceId,
      token: TOKEN,
      issued_at: "2026-05-22T00:02:00.000Z",
      expires_at: "2026-05-22T00:03:00.000Z",
      delivery: { kind: "same-device-tls", target_device_id: alice.deviceId },
    },
  });
});

test("token bootstrap linked-device result maps encrypted delivery without plaintext token", () => {
  const result: DeviceLifecycleTokenBootstrapTransactionResult = {
    status: "encrypted_token_issued",
    userId: 101,
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    encryptedToken: vectors.deviceLifecycleTokenDelivery.envelope as DeviceLifecycleTokenDeliveryEnvelope,
    issuedAtMs: NOW,
    expiresAtMs: NOW + 60_000,
    tokenPlaintextAllowed: false,
    delivery: vectors.deviceLifecycleTokenDelivery.envelope as DeviceLifecycleTokenDeliveryEnvelope,
  };

  const response = deviceLifecycleTokenBootstrapTransactionResultToApiResponse(result);

  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok && response.body.status === "encrypted_token_issued") {
    assert.equal(response.body.account_id, alice.accountId);
    assert.equal(response.body.device_id, bob.deviceId);
    assert.deepEqual(response.body.encrypted_token, vectors.deviceLifecycleTokenDelivery.envelope);
    assert.equal("token" in response.body, false);
    assert.equal(JSON.stringify(response.body).includes(vectors.deviceLifecycleTokenDelivery.plaintext.token), false);
  }
});

test("token bootstrap API maps typed errors to stable HTTP statuses", () => {
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("bad_payload"), 400);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("invalid_envelope"), 400);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("signer_payload_mismatch"), 400);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("auth_required"), 401);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("auth_invalid"), 401);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("signer_not_found"), 403);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("signing_key_mismatch"), 403);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("challenge_not_found"), 404);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("device_not_found"), 404);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("signing_key_missing"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("challenge_expired"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("target_revoked"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("delivery_policy_mismatch"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("bootstrap_not_enabled"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("token_conflict"), 409);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("rate_limited"), 429);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("delivery_encryption_failed"), 503);
  assert.equal(deviceLifecycleTokenBootstrapApiHttpStatusForError("internal_error"), 500);
});

test("token bootstrap API error response carries retry metadata only for rate limits", () => {
  assert.deepEqual(deviceLifecycleTokenBootstrapApiErrorResponse("rate_limited", 60), {
    httpStatus: 429,
    body: { ok: false, error: "rate_limited", retry_after_sec: 60 },
  });
  assert.deepEqual(deviceLifecycleTokenBootstrapApiErrorResponse("token_conflict", 60), {
    httpStatus: 409,
    body: { ok: false, error: "token_conflict" },
  });
});

test("token bootstrap API contract is not mounted by the public server yet", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapApiContract"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap"), false);
  assert.equal(serverSource.includes("token-bootstrap/challenges"), false);
});
