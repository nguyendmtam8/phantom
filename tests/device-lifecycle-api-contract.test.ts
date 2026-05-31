import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  DEVICE_LIFECYCLE_API_MAX_ENVELOPE_BYTES,
  DEVICE_LIFECYCLE_API_METHOD,
  DEVICE_LIFECYCLE_API_PATH,
  DEVICE_LIFECYCLE_API_PRECONDITIONS,
  DEVICE_LIFECYCLE_API_RATE_LIMIT_MAX,
  DEVICE_LIFECYCLE_API_RATE_LIMIT_WINDOW_SEC,
  deviceLifecycleApiErrorResponse,
  deviceLifecycleApiHttpStatusForError,
  deviceLifecycleMutationResultToApiResponse,
  deviceLifecycleMutationResultToApiResponseWithFanout,
  normalizeDeviceLifecycleApiRequest,
} from "../src/services/deviceLifecycleApiContract.js";
import {
  buildDeviceLifecycleKeyRotationFanoutPlan,
  deviceLifecycleKeyRotationFanoutUnavailable,
} from "../src/services/deviceLifecycleKeyRotationFanout.js";
import {
  normalizeDeviceLifecycleEventForStorage,
} from "../src/services/deviceLifecycleEventService.js";
import {
  parseDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import type {
  DeviceLifecycleMutationResult,
} from "../src/services/deviceLifecycleMutationService.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";
import type { Session } from "../src/types.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;
const contactWarningVectors = vectors.deviceLifecycleContactWarning;

async function linkEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

async function revokeEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

function signerRecord(): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: 101,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
    revoked_at: null,
  };
}

function targetRecord(): IdentityDeviceRecord {
  return {
    id: 2,
    user_id: 101,
    account_id: alice.accountId,
    device_id: bob.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: bob.devicePublicKey,
    signing_public_key: bob.signingPublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
    revoked_at: null,
  };
}

function session(id: string, userIds: number[]): Session {
  return {
    id,
    creator_id: userIds[0] ?? 0,
    creator_tg_id: 900000 + (userIds[0] ?? 0),
    invite_code: `${id}_invite`,
    participants: userIds.map((userId, index) => ({
      user_id: userId,
      tg_id: 900000 + userId,
      display_name: `User ${index}`,
      joined_at: 1770000000 + index,
    })),
    type: "chat",
    max_participants: 8,
    ttl_sec: 3600,
    created_at: 1770000000,
    expires_at: 1770003600,
    status: "active",
    security_mode: "standard",
  };
}

async function storedActivationResult(): Promise<DeviceLifecycleMutationResult> {
  const envelope = await linkEnvelope();
  return {
    status: "device_activated",
    intake: {
      status: "stored",
      envelope,
      ownership: { status: "trusted", signerDevice: signerRecord() },
      event: {
        ...normalizeDeviceLifecycleEventForStorage(envelope),
        id: 1,
        created_at: "2026-05-22T00:00:00.000Z",
      },
    },
    decision: {
      status: "activate_device",
      target_device_id: bob.deviceId,
      activation: {
        account_id: alice.accountId,
        device_id: bob.deviceId,
        identity_public_key: alice.identityPublicKey,
        device_public_key: bob.devicePublicKey,
        signing_public_key: bob.signingPublicKey,
        approved_by_device_id: alice.deviceId,
      },
      keyRotation: {
        required: true,
        reason: "device_linked",
        account_id: alice.accountId,
        device_id: bob.deviceId,
      },
    },
    device: targetRecord(),
  };
}

async function storedReplayResult(): Promise<DeviceLifecycleMutationResult> {
  const activation = await storedActivationResult();
  return {
    status: "replay",
    intake: activation.intake,
    decision: {
      status: "replay",
      target_device_id: bob.deviceId,
      keyRotation: { required: false },
    },
  };
}

async function storedRevocationResult(): Promise<DeviceLifecycleMutationResult> {
  const envelope = await revokeEnvelope();
  return {
    status: "device_revoked",
    intake: {
      status: "stored",
      envelope,
      ownership: { status: "trusted", signerDevice: signerRecord() },
      event: {
        ...normalizeDeviceLifecycleEventForStorage(envelope),
        id: 2,
        created_at: "2026-05-22T00:05:00.000Z",
      },
    },
    decision: {
      status: "revoke_device",
      target_device_id: bob.deviceId,
      revocation: {
        account_id: alice.accountId,
        device_id: bob.deviceId,
        reason: "user_removed",
        revoked_at: "2026-05-22T00:05:00.000Z",
      },
      keyRotation: {
        required: true,
        reason: "device_revoked",
        account_id: alice.accountId,
        device_id: bob.deviceId,
      },
    },
    device: {
      ...targetRecord(),
      revoked_at: "2026-05-22T00:05:00.000Z",
    },
  };
}

test("device lifecycle native API contract keeps endpoint and safeguards explicit", () => {
  assert.equal(DEVICE_LIFECYCLE_API_METHOD, "POST");
  assert.equal(DEVICE_LIFECYCLE_API_PATH, "/api/me/device-lifecycle/events");
  assert.equal(DEVICE_LIFECYCLE_API_RATE_LIMIT_WINDOW_SEC, 60);
  assert.equal(DEVICE_LIFECYCLE_API_RATE_LIMIT_MAX, 10);
  assert.equal(DEVICE_LIFECYCLE_API_PRECONDITIONS.includes("app_owned_account_auth"), true);
  assert.equal(DEVICE_LIFECYCLE_API_PRECONDITIONS.includes("per_account_rate_limit"), true);
  assert.equal(DEVICE_LIFECYCLE_API_PRECONDITIONS.includes("trusted_signer_ownership"), true);
  assert.equal(DEVICE_LIFECYCLE_API_PRECONDITIONS.includes("key_rotation_fanout_gate"), true);
  assert.equal(DEVICE_LIFECYCLE_API_PRECONDITIONS.includes("contact_warning_policy"), true);
});

test("device lifecycle native API request accepts only bounded envelope bodies", () => {
  assert.deepEqual(
    normalizeDeviceLifecycleApiRequest({ envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson }),
    { ok: true, envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
  );
  assert.deepEqual(normalizeDeviceLifecycleApiRequest(null), { ok: false, error: "bad_payload" });
  assert.deepEqual(normalizeDeviceLifecycleApiRequest("raw"), { ok: false, error: "bad_payload" });
  assert.deepEqual(normalizeDeviceLifecycleApiRequest({}), { ok: false, error: "bad_payload" });
  assert.deepEqual(normalizeDeviceLifecycleApiRequest({ envelope: "" }), { ok: false, error: "bad_payload" });
  assert.deepEqual(
    normalizeDeviceLifecycleApiRequest({ envelope: "x".repeat(DEVICE_LIFECYCLE_API_MAX_ENVELOPE_BYTES + 1) }),
    { ok: false, error: "bad_payload" },
  );
});

test("device lifecycle native API maps mutation success without leaking database ids", async () => {
  const response = deviceLifecycleMutationResultToApiResponse(await storedActivationResult());

  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok) {
    assert.equal(response.body.status, "device_activated");
    assert.match(response.body.event_hash, /^[0-9a-f]{64}$/);
    assert.equal(response.body.target_device_id, bob.deviceId);
    assert.deepEqual(response.body.key_rotation, {
      required: true,
      reason: "device_linked",
      account_id: alice.accountId,
      device_id: bob.deviceId,
    });
    assert.deepEqual(response.body.contact_warning, {
      status: "visible_warning",
      warning: "new_device_linked",
      severity: "notice",
      account_id: alice.accountId,
      device_id: bob.deviceId,
      trust_action: "require_new_device_verification",
      send_action: "block_new_device_until_verified",
      requires_contact_notice: true,
      requires_contact_reverification: false,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
      may_silently_update_trust: false,
    });
    assert.equal("device" in response.body, false);
    assert.equal("user_id" in response.body, false);
    assert.equal("id" in response.body, false);
    assert.deepEqual(response.body, contactWarningVectors.activationSuccessResponse);
  }

  const revokeResponse = deviceLifecycleMutationResultToApiResponse(await storedRevocationResult());
  assert.equal(revokeResponse.httpStatus, 200);
  assert.deepEqual(revokeResponse.body, contactWarningVectors.revocationSuccessResponse);
});

test("device lifecycle native API maps replay to a successful idempotent response", async () => {
  const response = deviceLifecycleMutationResultToApiResponse(await storedReplayResult());

  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok) {
    assert.equal(response.body.status, "replay");
    assert.equal(response.body.target_device_id, bob.deviceId);
    assert.deepEqual(response.body.key_rotation, { required: false });
    assert.equal("contact_warning" in response.body, false);
    assert.deepEqual(response.body, contactWarningVectors.replaySuccessResponse);
  }
});

test("device lifecycle native API maps typed lifecycle errors to stable HTTP statuses", () => {
  assert.equal(deviceLifecycleApiHttpStatusForError("bad_payload"), 400);
  assert.equal(deviceLifecycleApiHttpStatusForError("invalid_envelope"), 400);
  assert.equal(deviceLifecycleApiHttpStatusForError("signer_payload_mismatch"), 400);
  assert.equal(deviceLifecycleApiHttpStatusForError("auth_required"), 401);
  assert.equal(deviceLifecycleApiHttpStatusForError("auth_invalid"), 401);
  assert.equal(deviceLifecycleApiHttpStatusForError("signer_not_found"), 403);
  assert.equal(deviceLifecycleApiHttpStatusForError("signing_key_mismatch"), 403);
  assert.equal(deviceLifecycleApiHttpStatusForError("target_not_found"), 404);
  assert.equal(deviceLifecycleApiHttpStatusForError("signing_key_missing"), 409);
  assert.equal(deviceLifecycleApiHttpStatusForError("target_revoked"), 409);
  assert.equal(deviceLifecycleApiHttpStatusForError("target_key_mismatch"), 409);
  assert.equal(deviceLifecycleApiHttpStatusForError("account_identity_key_mismatch"), 409);
  assert.equal(deviceLifecycleApiHttpStatusForError("target_payload_mismatch"), 409);
  assert.equal(deviceLifecycleApiHttpStatusForError("rate_limited"), 429);
  assert.equal(deviceLifecycleApiHttpStatusForError("key_rotation_unavailable"), 503);
  assert.equal(deviceLifecycleApiHttpStatusForError("internal_error"), 500);
});

test("device lifecycle native API error response carries retry metadata only for rate limits", () => {
  assert.deepEqual(deviceLifecycleApiErrorResponse("rate_limited", 60), {
    httpStatus: 429,
    body: { ok: false, error: "rate_limited", retry_after_sec: 60 },
  });
  assert.deepEqual(deviceLifecycleApiErrorResponse("target_key_mismatch", 60), {
    httpStatus: 409,
    body: { ok: false, error: "target_key_mismatch" },
  });
});

test("device lifecycle native API maps rejected mutation results as errors", async () => {
  const replay = await storedReplayResult();
  const rejected: DeviceLifecycleMutationResult = {
    ...replay,
    status: "target_key_mismatch",
    decision: {
      status: "target_key_mismatch",
      target_device_id: bob.deviceId,
      keyRotation: { required: false },
    },
  };

  assert.deepEqual(deviceLifecycleMutationResultToApiResponse(rejected), {
    httpStatus: 409,
    body: { ok: false, error: "target_key_mismatch" },
  });

  const accountIdentityMismatch: DeviceLifecycleMutationResult = {
    ...replay,
    status: "account_identity_key_mismatch",
    decision: {
      status: "account_identity_key_mismatch",
      target_device_id: bob.deviceId,
      keyRotation: { required: false },
    },
  };

  assert.deepEqual(deviceLifecycleMutationResultToApiResponse(accountIdentityMismatch), {
    httpStatus: 409,
    body: { ok: false, error: "account_identity_key_mismatch" },
  });

  const badAppliedBase = await storedActivationResult();
  const badAppliedWarning: DeviceLifecycleMutationResult = {
    ...badAppliedBase,
    decision: {
      status: "activate_device",
      target_device_id: "dev/new",
      activation: {
        account_id: "../acct",
        device_id: "dev/new",
        identity_public_key: alice.identityPublicKey,
        device_public_key: bob.devicePublicKey,
        signing_public_key: bob.signingPublicKey,
        approved_by_device_id: alice.deviceId,
      },
      keyRotation: {
        required: true,
        reason: "device_linked",
        account_id: "../acct",
        device_id: "dev/new",
      },
    },
  };

  assert.deepEqual(deviceLifecycleMutationResultToApiResponse(badAppliedWarning), {
    httpStatus: 500,
    body: { ok: false, error: "internal_error" },
  });
});

test("device lifecycle native API gates applied mutations on key-rotation fanout readiness", async () => {
  const activation = await storedActivationResult();
  const readyFanout = buildDeviceLifecycleKeyRotationFanoutPlan(
    activation,
    [session("sess_alpha", [101, 202])],
    "2026-05-22T01:00:00.000Z",
  );

  assert.equal(
    deviceLifecycleMutationResultToApiResponseWithFanout(activation, readyFanout).httpStatus,
    200,
  );
  assert.deepEqual(
    deviceLifecycleMutationResultToApiResponseWithFanout(
      activation,
      deviceLifecycleKeyRotationFanoutUnavailable("not_configured"),
    ),
    {
      httpStatus: 503,
      body: { ok: false, error: "key_rotation_unavailable" },
    },
  );
  assert.deepEqual(
    deviceLifecycleMutationResultToApiResponseWithFanout(activation, { status: "not_required" }),
    {
      httpStatus: 503,
      body: { ok: false, error: "key_rotation_unavailable" },
    },
  );

  const replay = await storedReplayResult();
  const replayResponse = deviceLifecycleMutationResultToApiResponseWithFanout(
    replay,
    deviceLifecycleKeyRotationFanoutUnavailable("delivery_failed"),
  );
  assert.equal(replayResponse.httpStatus, 200);
  assert.equal(replayResponse.body.ok, true);
  if (replayResponse.body.ok) {
    assert.equal(replayResponse.body.status, "replay");
    assert.deepEqual(replayResponse.body.key_rotation, { required: false });
  }
});
