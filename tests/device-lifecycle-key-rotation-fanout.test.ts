import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  buildDeviceLifecycleKeyRotationFanoutPlan,
  buildDeviceLifecycleKeyRotationFanoutPlanFromLookup,
  DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE,
  DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION,
  deliverDeviceLifecycleKeyRotationFanout,
  deviceLifecycleKeyRotationFanoutForApi,
  deviceLifecycleKeyRotationFanoutMatchesMutation,
  deviceLifecycleKeyRotationFanoutUnavailable,
  orchestrateDeviceLifecycleKeyRotationFanout,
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
import type { Session, SessionSecurityMode } from "../src/types.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;
const issuedAt = "2026-05-22T01:00:00.000Z";

async function parseEnvelope(json: string): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(json);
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

function targetRecord(revokedAt: string | null = null): IdentityDeviceRecord {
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
    revoked_at: revokedAt,
  };
}

function session(
  id: string,
  userIds: number[],
  options: { status?: Session["status"]; security_mode?: SessionSecurityMode } = {},
): Session {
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
    status: options.status ?? "active",
    security_mode: options.security_mode ?? "standard",
  };
}

async function storedActivationResult(): Promise<DeviceLifecycleMutationResult> {
  const envelope = await parseEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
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

async function storedRevokeResult(): Promise<DeviceLifecycleMutationResult> {
  const envelope = await parseEnvelope(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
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
    device: targetRecord("2026-05-22T00:05:00.000Z"),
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

test("device lifecycle key-rotation fanout plans active sessions for a linked device", async () => {
  const result = await storedActivationResult();
  const plan = buildDeviceLifecycleKeyRotationFanoutPlan(result, [
    session("sess_b", [101, 202]),
    session("sess_a", [303, 101], { security_mode: "verified_required" }),
    session("sess_b", [101, 202]),
    session("sess_destroying", [101], { status: "destroying" }),
    session("sess_other_user", [202, 303]),
  ], issuedAt);

  assert.equal(plan.status, "ready");
  if (plan.status === "ready") {
    assert.equal(plan.reason, "device_linked");
    assert.equal(plan.account_id, alice.accountId);
    assert.equal(plan.device_id, bob.deviceId);
    assert.deepEqual(plan.sessions.map((item) => item.session_id), ["sess_a", "sess_b"]);
    assert.equal(plan.sessions[0].security_mode, "verified_required");
    assert.equal(plan.sessions[0].event.type, DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE);
    assert.equal(plan.sessions[0].event.v, DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION);
    assert.equal(plan.sessions[0].event.event_hash, result.intake.event.event_hash);
    assert.equal(plan.sessions[0].event.issued_at, issuedAt);
    assert.equal("user_id" in plan.sessions[0].event, false);
    assert.equal("tg_id" in plan.sessions[0].event, false);
    assert.equal("display_name" in plan.sessions[0].event, false);
  }
});

test("device lifecycle key-rotation fanout plans revoke events with device_revoked reason", async () => {
  const result = await storedRevokeResult();
  const plan = buildDeviceLifecycleKeyRotationFanoutPlan(result, [
    session("sess_alpha", [101, 202]),
  ], issuedAt);

  assert.equal(plan.status, "ready");
  if (plan.status === "ready") {
    assert.equal(plan.reason, "device_revoked");
    assert.equal(plan.sessions.length, 1);
    assert.deepEqual(plan.sessions[0].event, {
      type: DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE,
      v: DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION,
      session_id: "sess_alpha",
      event_hash: result.intake.event.event_hash,
      account_id: alice.accountId,
      device_id: bob.deviceId,
      reason: "device_revoked",
      issued_at: issuedAt,
    });
  }
});

test("device lifecycle key-rotation fanout is not required for replay and rejected mutations", async () => {
  const replayPlan = buildDeviceLifecycleKeyRotationFanoutPlan(
    await storedReplayResult(),
    [session("sess_alpha", [101])],
    issuedAt,
  );
  assert.deepEqual(replayPlan, { status: "not_required" });

  const rejected: DeviceLifecycleMutationResult = {
    status: "invalid_envelope",
    intake: { status: "invalid_envelope" },
  };
  assert.deepEqual(
    buildDeviceLifecycleKeyRotationFanoutPlan(rejected, [session("sess_alpha", [101])], issuedAt),
    { status: "not_required" },
  );
});

test("device lifecycle key-rotation fanout match check rejects missing or mismatched fanout", async () => {
  const result = await storedActivationResult();
  const ready = buildDeviceLifecycleKeyRotationFanoutPlan(result, [session("sess_alpha", [101])], issuedAt);
  assert.equal(deviceLifecycleKeyRotationFanoutMatchesMutation(result, ready), true);
  assert.equal(deviceLifecycleKeyRotationFanoutMatchesMutation(result, { status: "not_required" }), false);
  assert.equal(
    deviceLifecycleKeyRotationFanoutMatchesMutation(
      result,
      deviceLifecycleKeyRotationFanoutUnavailable("delivery_failed"),
    ),
    false,
  );

  if (ready.status === "ready") {
    assert.equal(
      deviceLifecycleKeyRotationFanoutMatchesMutation(result, {
        ...ready,
        event_hash: "0".repeat(64),
      }),
      false,
    );
  }
});

test("device lifecycle key-rotation fanout delivery broadcasts ready session events", async () => {
  const result = await storedActivationResult();
  const ready = buildDeviceLifecycleKeyRotationFanoutPlan(result, [
    session("sess_alpha", [101, 202]),
    session("sess_beta", [101, 303]),
  ], issuedAt);
  assert.equal(ready.status, "ready");
  if (ready.status !== "ready") return;

  const delivered: Array<{ sessionId: string; eventHash: string }> = [];
  const delivery = await deliverDeviceLifecycleKeyRotationFanout(ready, (sessionId, event) => {
    delivered.push({ sessionId, eventHash: event.event_hash });
  });

  assert.deepEqual(delivery, { status: "delivered", delivered_sessions: 2 });
  assert.deepEqual(delivered, [
    { sessionId: "sess_alpha", eventHash: result.intake.event.event_hash },
    { sessionId: "sess_beta", eventHash: result.intake.event.event_hash },
  ]);
});

test("device lifecycle key-rotation fanout delivery preserves no-op and failure statuses", async () => {
  assert.deepEqual(
    await deliverDeviceLifecycleKeyRotationFanout({ status: "not_required" }, () => {
      throw new Error("must_not_broadcast");
    }),
    { status: "not_required" },
  );

  const unavailable = deviceLifecycleKeyRotationFanoutUnavailable("not_configured");
  assert.deepEqual(
    await deliverDeviceLifecycleKeyRotationFanout(unavailable, () => {
      throw new Error("must_not_broadcast");
    }),
    unavailable,
  );

  const result = await storedActivationResult();
  const ready = buildDeviceLifecycleKeyRotationFanoutPlan(result, [
    session("sess_alpha", [101, 202]),
  ], issuedAt);
  assert.equal(ready.status, "ready");
  if (ready.status !== "ready") return;

  assert.deepEqual(
    await deliverDeviceLifecycleKeyRotationFanout(ready, () => {
      throw new Error("delivery failed");
    }),
    { status: "unavailable", reason: "delivery_failed" },
  );
});

test("device lifecycle key-rotation fanout lookup uses affected user sessions", async () => {
  const result = await storedActivationResult();
  let lookedUpUserId: number | null = null;

  const plan = await buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(
    result,
    async (userId) => {
      lookedUpUserId = userId;
      return [
        session("sess_lookup_b", [101, 202]),
        session("sess_lookup_a", [303, 101]),
        session("sess_lookup_ignored", [202, 303]),
      ];
    },
    issuedAt,
  );

  assert.equal(lookedUpUserId, 101);
  assert.equal(plan.status, "ready");
  if (plan.status === "ready") {
    assert.deepEqual(plan.sessions.map((item) => item.session_id), ["sess_lookup_a", "sess_lookup_b"]);
  }

  let lookupCalledForReplay = false;
  assert.deepEqual(
    await buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(
      await storedReplayResult(),
      async () => {
        lookupCalledForReplay = true;
        return [];
      },
      issuedAt,
    ),
    { status: "not_required" },
  );
  assert.equal(lookupCalledForReplay, false);
});

test("device lifecycle key-rotation fanout lookup failures are typed", async () => {
  const result = await storedActivationResult();

  assert.deepEqual(
    await buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(
      result,
      async () => {
        throw new Error("redis unavailable");
      },
      issuedAt,
    ),
    { status: "unavailable", reason: "session_lookup_failed" },
  );
});

test("device lifecycle key-rotation fanout orchestration looks up and delivers sessions", async () => {
  const result = await storedActivationResult();
  const delivered: string[] = [];

  const orchestration = await orchestrateDeviceLifecycleKeyRotationFanout(result, {
    lookupUserSessions: async (userId) => {
      assert.equal(userId, 101);
      return [session("sess_orchestrated", [101, 202])];
    },
    broadcast: (sessionId, event) => {
      assert.equal(event.session_id, sessionId);
      assert.equal(event.event_hash, result.intake.status === "stored" ? result.intake.event.event_hash : "");
      delivered.push(sessionId);
    },
    issuedAt,
  });

  assert.equal(orchestration.status, "delivered");
  assert.deepEqual(delivered, ["sess_orchestrated"]);
  assert.equal(deviceLifecycleKeyRotationFanoutForApi(orchestration).status, "ready");
});

test("device lifecycle key-rotation fanout orchestration preserves lookup and delivery failures", async () => {
  const result = await storedActivationResult();
  const lookupFailed = await orchestrateDeviceLifecycleKeyRotationFanout(result, {
    lookupUserSessions: async () => {
      throw new Error("redis unavailable");
    },
    broadcast: () => {
      throw new Error("must_not_broadcast");
    },
    issuedAt,
  });

  assert.equal(lookupFailed.status, "unavailable");
  assert.equal(lookupFailed.status === "unavailable" ? lookupFailed.reason : "", "session_lookup_failed");
  assert.deepEqual(deviceLifecycleKeyRotationFanoutForApi(lookupFailed), {
    status: "unavailable",
    reason: "session_lookup_failed",
  });

  const deliveryFailed = await orchestrateDeviceLifecycleKeyRotationFanout(result, {
    lookupUserSessions: async () => [session("sess_delivery_failed", [101, 202])],
    broadcast: () => {
      throw new Error("ws unavailable");
    },
    issuedAt,
  });

  assert.equal(deliveryFailed.status, "unavailable");
  assert.equal(deliveryFailed.status === "unavailable" ? deliveryFailed.reason : "", "delivery_failed");
  assert.deepEqual(deviceLifecycleKeyRotationFanoutForApi(deliveryFailed), {
    status: "unavailable",
    reason: "delivery_failed",
  });
});

test("device lifecycle key-rotation fanout orchestration skips lookup and delivery for no-op results", async () => {
  const orchestration = await orchestrateDeviceLifecycleKeyRotationFanout(await storedReplayResult(), {
    lookupUserSessions: async () => {
      throw new Error("must_not_lookup");
    },
    broadcast: () => {
      throw new Error("must_not_broadcast");
    },
    issuedAt,
  });

  assert.deepEqual(orchestration, {
    status: "not_required",
    fanout: { status: "not_required" },
    delivery: { status: "not_required" },
  });
  assert.deepEqual(deviceLifecycleKeyRotationFanoutForApi(orchestration), { status: "not_required" });
});
