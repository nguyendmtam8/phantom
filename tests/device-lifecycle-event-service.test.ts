import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  normalizeDeviceLifecycleEventForStorage,
  parseDeviceLifecycleEventForStorage,
  storeDeviceLifecycleEnvelope,
} from "../src/services/deviceLifecycleEventService.js";
import { parseDeviceLifecycleSignatureEnvelope } from "../src/services/deviceLifecycleEventValidation.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));

test("device lifecycle event storage metadata is stable for link approvals", async () => {
  const event = await parseDeviceLifecycleEventForStorage(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);

  assert.ok(event);
  assert.match(event.event_hash, /^[0-9a-f]{64}$/);
  assert.equal(event.account_id, "acct_alice_vector");
  assert.equal(event.event_kind, "device-link-approval");
  assert.equal(event.target_device_id, "dev_bob_laptop");
  assert.equal(event.signer_account_id, "acct_alice_vector");
  assert.equal(event.signer_device_id, "dev_alice_phone");
  assert.equal(event.signing_public_key, vectors.identityDevice.deviceLifecycleSigner.signingPublicKey);
  assert.equal(event.payload_json, vectors.identityDevice.deviceLinkApprovalJson);
  assert.equal(event.envelope_json, vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  assert.equal(event.signature, vectors.identityDevice.deviceLinkApprovalSignature);
});

test("device lifecycle event storage metadata is stable for revoke events", async () => {
  const event = await parseDeviceLifecycleEventForStorage(vectors.identityDevice.deviceRevokeEventEnvelopeJson);

  assert.ok(event);
  assert.match(event.event_hash, /^[0-9a-f]{64}$/);
  assert.equal(event.account_id, "acct_alice_vector");
  assert.equal(event.event_kind, "device-revoke");
  assert.equal(event.target_device_id, "dev_bob_laptop");
  assert.equal(event.payload_json, vectors.identityDevice.deviceRevokeEventJson);
  assert.equal(event.envelope_json, vectors.identityDevice.deviceRevokeEventEnvelopeJson);
});

test("device lifecycle event hash is idempotent for the same canonical envelope", async () => {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  assert.ok(envelope);

  const first = normalizeDeviceLifecycleEventForStorage(envelope);
  const second = await parseDeviceLifecycleEventForStorage(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  assert.ok(second);
  assert.equal(first.event_hash, second.event_hash);
});

test("device lifecycle event storage has an envelope storage entrypoint", async () => {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  assert.ok(envelope);

  assert.equal(typeof storeDeviceLifecycleEnvelope, "function");
  assert.equal(
    normalizeDeviceLifecycleEventForStorage(envelope).envelope_json,
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
});

test("device lifecycle event storage rejects tampered envelopes", async () => {
  const tampered = JSON.parse(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  tampered.payload.new_device.device_id = "dev_attacker_laptop";

  assert.equal(await parseDeviceLifecycleEventForStorage(JSON.stringify(tampered)), null);
});
