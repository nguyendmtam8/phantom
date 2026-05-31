import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  executeDeviceLifecycleApiRequest,
  type DeviceLifecycleApiExecutorDependencies,
} from "../src/services/deviceLifecycleApiExecutor.js";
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

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;

async function linkEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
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

function depsWithMutation(
  mutation: DeviceLifecycleMutationResult,
  seen: { mutationUserId?: number; mutationEnvelope?: string; fanoutCalled?: boolean } = {},
): DeviceLifecycleApiExecutorDependencies {
  return {
    applyMutationForUser: (userId, envelope) => {
      seen.mutationUserId = userId;
      seen.mutationEnvelope = envelope;
      return mutation;
    },
    orchestrateFanout: () => {
      seen.fanoutCalled = true;
      return {
        status: "delivered",
        fanout: {
          status: "ready",
          event_hash: mutation.status === "device_activated" || mutation.status === "device_revoked"
            ? mutation.intake.event.event_hash
            : "0".repeat(64),
          account_id: alice.accountId,
          device_id: bob.deviceId,
          reason: "device_linked",
          sessions: [],
        },
        delivery: { status: "delivered", delivered_sessions: 0 },
      };
    },
  };
}

test("device lifecycle API executor rejects unauthenticated, rate-limited, and malformed requests before mutation", async () => {
  let mutationCalled = false;
  const deps: DeviceLifecycleApiExecutorDependencies = {
    applyMutationForUser: () => {
      mutationCalled = true;
      throw new Error("must_not_mutate");
    },
    orchestrateFanout: () => {
      throw new Error("must_not_fanout");
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleApiRequest({ authenticatedUserId: null, body: {} }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_required" } },
  );
  assert.deepEqual(
    await executeDeviceLifecycleApiRequest({ authenticatedUserId: -1, body: {} }, deps),
    { httpStatus: 401, body: { ok: false, error: "auth_invalid" } },
  );
  assert.deepEqual(
    await executeDeviceLifecycleApiRequest({
      authenticatedUserId: 101,
      body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      rateLimit: { ok: false, retry_after_sec: 60 },
    }, deps),
    { httpStatus: 429, body: { ok: false, error: "rate_limited", retry_after_sec: 60 } },
  );
  assert.deepEqual(
    await executeDeviceLifecycleApiRequest({ authenticatedUserId: 101, body: { envelope: "" } }, deps),
    { httpStatus: 400, body: { ok: false, error: "bad_payload" } },
  );
  assert.equal(mutationCalled, false);
});

test("device lifecycle API executor maps mutation rejections without fanout", async () => {
  const activation = await storedActivationResult();
  const rejected: DeviceLifecycleMutationResult = {
    ...activation,
    status: "target_key_mismatch",
    decision: {
      status: "target_key_mismatch",
      target_device_id: bob.deviceId,
      keyRotation: { required: false },
    },
  };
  const seen: { fanoutCalled?: boolean } = {};

  assert.deepEqual(
    await executeDeviceLifecycleApiRequest(
      {
        authenticatedUserId: 101,
        body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      },
      depsWithMutation(rejected, seen),
    ),
    { httpStatus: 409, body: { ok: false, error: "target_key_mismatch" } },
  );
  assert.equal(seen.fanoutCalled, undefined);

  const accountIdentityMismatch: DeviceLifecycleMutationResult = {
    ...activation,
    status: "account_identity_key_mismatch",
    decision: {
      status: "account_identity_key_mismatch",
      target_device_id: bob.deviceId,
      keyRotation: { required: false },
    },
  };

  assert.deepEqual(
    await executeDeviceLifecycleApiRequest(
      {
        authenticatedUserId: 101,
        body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      },
      depsWithMutation(accountIdentityMismatch, seen),
    ),
    { httpStatus: 409, body: { ok: false, error: "account_identity_key_mismatch" } },
  );
});

test("device lifecycle API executor returns replay success without fanout", async () => {
  const seen: { mutationUserId?: number; mutationEnvelope?: string; fanoutCalled?: boolean } = {};
  const response = await executeDeviceLifecycleApiRequest(
    {
      authenticatedUserId: 101,
      body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
    },
    depsWithMutation(await storedReplayResult(), seen),
  );

  assert.equal(seen.mutationUserId, 101);
  assert.equal(seen.mutationEnvelope, vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  assert.equal(seen.fanoutCalled, undefined);
  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok) {
    assert.equal(response.body.status, "replay");
    assert.deepEqual(response.body.key_rotation, { required: false });
  }
});

test("device lifecycle API executor gates applied mutation success on fanout", async () => {
  const activation = await storedActivationResult();
  const seen: { mutationUserId?: number; mutationEnvelope?: string; fanoutCalled?: boolean } = {};
  const response = await executeDeviceLifecycleApiRequest(
    {
      authenticatedUserId: 101,
      body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
    },
    depsWithMutation(activation, seen),
  );

  assert.equal(seen.mutationUserId, 101);
  assert.equal(seen.mutationEnvelope, vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  assert.equal(seen.fanoutCalled, true);
  assert.equal(response.httpStatus, 200);
  assert.equal(response.body.ok, true);
  if (response.body.ok) {
    assert.equal(response.body.status, "device_activated");
    assert.equal(response.body.event_hash, activation.intake.status === "stored" ? activation.intake.event.event_hash : "");
    assert.deepEqual(response.body.key_rotation, {
      required: true,
      reason: "device_linked",
      account_id: alice.accountId,
      device_id: bob.deviceId,
    });
    assert.equal(response.body.contact_warning?.warning, "new_device_linked");
    assert.equal(response.body.contact_warning?.trust_action, "require_new_device_verification");
    assert.equal(response.body.contact_warning?.may_silently_update_trust, false);
    assert.equal("device" in response.body, false);
    assert.equal("user_id" in response.body, false);
  }
});

test("device lifecycle API executor rejects applied mutation success when fanout is unavailable", async () => {
  const activation = await storedActivationResult();
  const deps: DeviceLifecycleApiExecutorDependencies = {
    applyMutationForUser: () => activation,
    orchestrateFanout: () => ({
      status: "unavailable",
      reason: "session_lookup_failed",
      fanout: { status: "unavailable", reason: "session_lookup_failed" },
      delivery: { status: "unavailable", reason: "session_lookup_failed" },
    }),
  };

  assert.deepEqual(
    await executeDeviceLifecycleApiRequest(
      {
        authenticatedUserId: 101,
        body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      },
      deps,
    ),
    { httpStatus: 503, body: { ok: false, error: "key_rotation_unavailable" } },
  );
});

test("device lifecycle API executor maps unexpected mutation and fanout errors safely", async () => {
  assert.deepEqual(
    await executeDeviceLifecycleApiRequest(
      {
        authenticatedUserId: 101,
        body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      },
      {
        applyMutationForUser: () => {
          throw new Error("db unavailable");
        },
        orchestrateFanout: () => {
          throw new Error("must_not_fanout");
        },
      },
    ),
    { httpStatus: 500, body: { ok: false, error: "internal_error" } },
  );

  assert.deepEqual(
    await executeDeviceLifecycleApiRequest(
      {
        authenticatedUserId: 101,
        body: { envelope: vectors.identityDevice.deviceLinkApprovalEnvelopeJson },
      },
      {
        applyMutationForUser: storedActivationResult,
        orchestrateFanout: () => {
          throw new Error("ws unavailable");
        },
      },
    ),
    { httpStatus: 503, body: { ok: false, error: "key_rotation_unavailable" } },
  );
});
