import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  parseDeviceLifecycleSignatureEnvelope,
  serializeDeviceLifecycleSignatureEnvelope,
  serializeDeviceLifecycleSigningMaterial,
  verifyDeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));

test("server device lifecycle validator accepts signed link approval vector", async () => {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );

  assert.ok(envelope);
  assert.equal(
    serializeDeviceLifecycleSigningMaterial(envelope.payload, envelope.signer),
    vectors.identityDevice.deviceLinkApprovalSigningMaterial,
  );
  assert.equal(serializeDeviceLifecycleSignatureEnvelope(envelope), vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  assert.equal(await verifyDeviceLifecycleSignatureEnvelope(envelope), true);
});

test("server device lifecycle validator accepts signed revoke event vector", async () => {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );

  assert.ok(envelope);
  assert.equal(
    serializeDeviceLifecycleSigningMaterial(envelope.payload, envelope.signer),
    vectors.identityDevice.deviceRevokeEventSigningMaterial,
  );
  assert.equal(serializeDeviceLifecycleSignatureEnvelope(envelope), vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  assert.equal(await verifyDeviceLifecycleSignatureEnvelope(envelope), true);
});

test("server device lifecycle validator rejects tampered or non-canonical envelopes", async () => {
  const tamperedPayload = JSON.parse(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  tamperedPayload.payload.nonce = "link_nonce_tamper_01";
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(tamperedPayload)), null);

  const extraField = JSON.parse(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  extraField.extra = true;
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(extraField)), null);

  const badSignature = JSON.parse(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  badSignature.signature = `${badSignature.signature.slice(0, -1)}A`;
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(badSignature)), null);
});
