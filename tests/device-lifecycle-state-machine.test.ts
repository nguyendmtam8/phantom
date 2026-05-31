import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  parseDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import {
  evaluateDeviceLifecycleStateTransition,
} from "../src/services/deviceLifecycleStateMachine.js";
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

async function revokeEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

function targetRecord(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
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
    ...overrides,
  };
}

test("device lifecycle state machine plans activation for a missing linked device", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await linkEnvelope(), null, {
    signerDevice: targetRecord({
      id: 1,
      device_id: alice.deviceId,
      device_public_key: alice.devicePublicKey,
      signing_public_key: alice.signingPublicKey,
    }),
  });

  assert.equal(decision.status, "activate_device");
  assert.equal(decision.target_device_id, bob.deviceId);
  assert.equal(decision.keyRotation.required, true);
  assert.equal(decision.keyRotation.reason, "device_linked");
  assert.equal(decision.activation.account_id, alice.accountId);
  assert.equal(decision.activation.device_id, bob.deviceId);
  assert.equal(decision.activation.identity_public_key, alice.identityPublicKey);
  assert.equal(decision.activation.device_public_key, bob.devicePublicKey);
  assert.equal(decision.activation.signing_public_key, bob.signingPublicKey);
  assert.equal(decision.activation.approved_by_device_id, alice.deviceId);
});

test("device lifecycle state machine rejects link approval as account identity mismatch", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await linkEnvelope(), null, {
    signerDevice: targetRecord({
      id: 1,
      device_id: alice.deviceId,
      identity_public_key: bob.identityPublicKey,
      device_public_key: alice.devicePublicKey,
      signing_public_key: alice.signingPublicKey,
    }),
  });

  assert.equal(decision.status, "account_identity_key_mismatch");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine rejects link approval outside signer payload", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await linkEnvelope(), null, {
    signerDevice: targetRecord({
      id: 1,
      device_id: "dev_wrong_approver",
      device_public_key: alice.devicePublicKey,
      signing_public_key: alice.signingPublicKey,
    }),
  });

  assert.equal(decision.status, "target_payload_mismatch");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine treats identical link approval as replay", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await linkEnvelope(), targetRecord());

  assert.equal(decision.status, "replay");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine rejects link approval key replacement", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(
    await linkEnvelope(),
    targetRecord({ signing_public_key: alice.signingPublicKey }),
  );

  assert.equal(decision.status, "target_key_mismatch");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine rejects link approval over a revoked target", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(
    await linkEnvelope(),
    targetRecord({ revoked_at: "2026-05-22T00:10:00.000Z" }),
  );

  assert.equal(decision.status, "target_revoked");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine plans revocation for an active target", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await revokeEnvelope(), targetRecord());

  assert.equal(decision.status, "revoke_device");
  assert.equal(decision.target_device_id, bob.deviceId);
  assert.equal(decision.keyRotation.required, true);
  assert.equal(decision.keyRotation.reason, "device_revoked");
  assert.equal(decision.revocation.account_id, alice.accountId);
  assert.equal(decision.revocation.device_id, bob.deviceId);
  assert.equal(decision.revocation.reason, "user_removed");
  assert.equal(decision.revocation.revoked_at, "2026-05-22T00:05:00.000Z");
});

test("device lifecycle state machine treats already revoked target as replay", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(
    await revokeEnvelope(),
    targetRecord({ revoked_at: "2026-05-22T00:10:00.000Z" }),
  );

  assert.equal(decision.status, "replay");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine rejects revoke for missing target", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(await revokeEnvelope(), null);

  assert.equal(decision.status, "target_not_found");
  assert.equal(decision.keyRotation.required, false);
});

test("device lifecycle state machine rejects target rows outside the payload account", async () => {
  const decision = evaluateDeviceLifecycleStateTransition(
    await revokeEnvelope(),
    targetRecord({ account_id: "acct_wrong" }),
  );

  assert.equal(decision.status, "target_payload_mismatch");
  assert.equal(decision.keyRotation.required, false);
});
