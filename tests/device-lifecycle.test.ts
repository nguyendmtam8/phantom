import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  createDeviceLinkApprovalPayload,
  createDeviceLifecycleSignatureEnvelope,
  createDeviceRevokeEventPayload,
  parseDeviceLifecycleSignatureEnvelope,
  parseDeviceLinkApprovalPayload,
  parseDeviceRevokeEventPayload,
  serializeDeviceLifecycleSignatureEnvelope,
  serializeDeviceLifecycleSigningMaterial,
  serializeDeviceLinkApprovalPayload,
  serializeDeviceRevokeEventPayload,
  verifyDeviceLifecyclePayloadSignature,
} from "../mini-app/src/deviceLifecycle.ts";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const alice = vectors.identityDevice.alice;
const bob = vectors.identityDevice.bob;
const lifecycleSigner = vectors.identityDevice.deviceLifecycleSigner;

test("device lifecycle signer uses a separate signing key", () => {
  assert.notEqual(lifecycleSigner.signingPublicKey, alice.identityPublicKey);
  assert.equal(lifecycleSigner.signingPublicKey, alice.signingPublicKey);
});

test("device lifecycle link approval payload is canonical", async () => {
  const payload = await createDeviceLinkApprovalPayload({
    accountId: alice.accountId,
    approvingDeviceId: alice.deviceId,
    newDeviceId: bob.deviceId,
    newIdentityPublicKey: alice.identityPublicKey,
    newDevicePublicKey: bob.devicePublicKey,
    newSigningPublicKey: bob.signingPublicKey,
    nonce: "link_nonce_vector_01",
    issuedAt: "2026-05-22T00:00:00.000Z",
  });

  assert.equal(serializeDeviceLinkApprovalPayload(payload), vectors.identityDevice.deviceLinkApprovalJson);
  assert.deepEqual(await parseDeviceLinkApprovalPayload(vectors.identityDevice.deviceLinkApprovalJson), payload);
});

test("device lifecycle revoke event payload is canonical", () => {
  const payload = createDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });

  assert.equal(serializeDeviceRevokeEventPayload(payload), vectors.identityDevice.deviceRevokeEventJson);
  assert.deepEqual(parseDeviceRevokeEventPayload(vectors.identityDevice.deviceRevokeEventJson), payload);
});

test("device lifecycle link approval signature vector verifies", async () => {
  const payload = await createDeviceLinkApprovalPayload({
    accountId: alice.accountId,
    approvingDeviceId: alice.deviceId,
    newDeviceId: bob.deviceId,
    newIdentityPublicKey: alice.identityPublicKey,
    newDevicePublicKey: bob.devicePublicKey,
    newSigningPublicKey: bob.signingPublicKey,
    nonce: "link_nonce_vector_01",
    issuedAt: "2026-05-22T00:00:00.000Z",
  });

  assert.equal(
    await serializeDeviceLifecycleSigningMaterial(payload, lifecycleSigner),
    vectors.identityDevice.deviceLinkApprovalSigningMaterial,
  );
  assert.equal(
    await verifyDeviceLifecyclePayloadSignature(
      payload,
      lifecycleSigner,
      vectors.identityDevice.deviceLinkApprovalSignature,
    ),
    true,
  );

  const envelope = await createDeviceLifecycleSignatureEnvelope(
    payload,
    lifecycleSigner,
    vectors.identityDevice.deviceLinkApprovalSignature,
  );
  assert.equal(
    serializeDeviceLifecycleSignatureEnvelope(envelope),
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.deepEqual(
    await parseDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson),
    envelope,
  );
});

test("device lifecycle revoke event signature vector verifies", async () => {
  const payload = createDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });

  assert.equal(
    await serializeDeviceLifecycleSigningMaterial(payload, lifecycleSigner),
    vectors.identityDevice.deviceRevokeEventSigningMaterial,
  );
  assert.equal(
    await verifyDeviceLifecyclePayloadSignature(
      payload,
      lifecycleSigner,
      vectors.identityDevice.deviceRevokeEventSignature,
    ),
    true,
  );

  const envelope = await createDeviceLifecycleSignatureEnvelope(
    payload,
    lifecycleSigner,
    vectors.identityDevice.deviceRevokeEventSignature,
  );
  assert.equal(
    serializeDeviceLifecycleSignatureEnvelope(envelope),
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );
  assert.deepEqual(
    await parseDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceRevokeEventEnvelopeJson),
    envelope,
  );
});

test("device lifecycle parsers reject non-canonical or unsafe payloads", async () => {
  const link = JSON.parse(vectors.identityDevice.deviceLinkApprovalJson);
  link.extra = true;
  assert.equal(await parseDeviceLinkApprovalPayload(JSON.stringify(link)), null);

  const unsafeLink = JSON.parse(vectors.identityDevice.deviceLinkApprovalJson);
  unsafeLink.approving_device_id = "../device";
  assert.equal(await parseDeviceLinkApprovalPayload(JSON.stringify(unsafeLink)), null);

  const revoke = JSON.parse(vectors.identityDevice.deviceRevokeEventJson);
  revoke.reason = "server_reset";
  assert.equal(parseDeviceRevokeEventPayload(JSON.stringify(revoke)), null);
});

test("device lifecycle signature parser rejects tampered envelopes", async () => {
  const link = JSON.parse(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  link.payload.nonce = "link_nonce_tamper_01";
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(link)), null);

  const revoke = JSON.parse(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  revoke.extra = true;
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(revoke)), null);

  const payload = createDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });
  assert.equal(
    await verifyDeviceLifecyclePayloadSignature(
      payload,
      { ...lifecycleSigner, signingPublicKey: bob.identityPublicKey },
      vectors.identityDevice.deviceRevokeEventSignature,
    ),
    false,
  );
});
