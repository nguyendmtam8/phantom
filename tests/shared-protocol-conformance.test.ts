import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  computeSharedIdentitySafetyNumber,
  encodeSharedIdentityVerificationQrPayload,
  parseSharedIdentityVerificationQrPayload,
  serializeSharedIdentitySafetyNumberMaterial,
  SHARED_IDENTITY_PROTOCOL_CORE_VERSION,
} from "../src/shared/identityProtocolCore.js";
import {
  evaluateSharedDeviceLifecycleApiContactWarningConsumption,
  normalizeSharedDeviceLifecycleContactWarning,
  sharedDeviceLifecycleContactWarningUiModel,
  SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION,
} from "../src/shared/contactWarningProtocolCore.js";
import {
  createSharedDeviceLifecycleSignatureEnvelope,
  createSharedDeviceLinkApprovalPayload,
  createSharedDeviceRevokeEventPayload,
  parseSharedDeviceLifecycleSignatureEnvelope,
  serializeSharedDeviceLifecycleSignatureEnvelope,
  serializeSharedDeviceLifecycleSigningMaterial,
  serializeSharedDeviceLinkApprovalPayload,
  serializeSharedDeviceRevokeEventPayload,
  SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION,
} from "../src/shared/deviceLifecycleProtocolCore.js";
import {
  parseSharedAttachmentCiphertextAad,
  parseSharedMessageCiphertextAad,
  parseSharedMessagePlaintext,
  serializeSharedAttachmentCiphertextAad,
  serializeSharedMessageCiphertextAad,
  serializeSharedMessagePlaintext,
  SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION,
} from "../src/shared/messageEnvelopeProtocolCore.js";
import {
  computeSharedCallSas,
  extractSharedDtlsFingerprint,
  SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION,
} from "../src/shared/callVerificationProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const commands = [
  "check:shared-identity-protocol-core",
  "check:shared-contact-warning-protocol-core",
  "check:shared-device-lifecycle-protocol-core",
  "check:shared-message-envelope-protocol-core",
  "check:shared-call-verification-protocol-core",
  "check:shared-protocol-conformance",
] as const;

test("shared protocol conformance gate pins all Phase 1 shared core versions", () => {
  assert.equal(SHARED_IDENTITY_PROTOCOL_CORE_VERSION, 1);
  assert.equal(SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION, 1);
  assert.equal(SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION, 1);
  assert.equal(SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION, 1);
  assert.equal(SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION, 1);
});

test("shared protocol conformance covers identity vectors through shared primitives", async () => {
  const { alice, bob } = vectors.identityDevice;
  assert.equal(
    await serializeSharedIdentitySafetyNumberMaterial(alice, bob),
    vectors.identityDevice.safetyMaterial,
  );

  const safety = await computeSharedIdentitySafetyNumber(alice, bob);
  assert.equal(safety.hash_hex, vectors.identityDevice.safetyHashHex);
  assert.equal(safety.digits, vectors.identityDevice.safetyDigits);
  assert.equal(safety.display, vectors.identityDevice.safetyDisplay);

  assert.equal(
    await encodeSharedIdentityVerificationQrPayload(alice),
    vectors.identityDevice.aliceVerificationQr,
  );
  assert.deepEqual(
    await parseSharedIdentityVerificationQrPayload(vectors.identityDevice.aliceVerificationQr),
    JSON.parse(vectors.identityDevice.aliceVerificationPayloadJson),
  );
});

test("shared protocol conformance covers lifecycle warning and signed-envelope vectors", async () => {
  const warning = vectors.deviceLifecycleContactWarning;
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(warning.activationSuccessResponse),
    {
      status: "must_surface",
      api_status: "device_activated",
      warning: warning.activationWarning,
      ui: warning.activationUiModel,
    },
  );
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(warning.replaySuccessResponse),
    { status: "no_warning_required", api_status: "replay" },
  );
  const lost = normalizeSharedDeviceLifecycleContactWarning(warning.lostDeviceWarning);
  assert.deepEqual(lost ? sharedDeviceLifecycleContactWarningUiModel(lost) : null, warning.lostDeviceUiModel);

  const { alice, bob, deviceLifecycleSigner } = vectors.identityDevice;
  const link = await createSharedDeviceLinkApprovalPayload({
    accountId: alice.accountId,
    approvingDeviceId: alice.deviceId,
    newDeviceId: bob.deviceId,
    newIdentityPublicKey: alice.identityPublicKey,
    newDevicePublicKey: bob.devicePublicKey,
    newSigningPublicKey: bob.signingPublicKey,
    nonce: "link_nonce_vector_01",
    issuedAt: "2026-05-22T00:00:00.000Z",
  });
  assert.equal(serializeSharedDeviceLinkApprovalPayload(link), vectors.identityDevice.deviceLinkApprovalJson);
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(link, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
    vectors.identityDevice.deviceLinkApprovalSigningMaterial,
  );

  const linkEnvelope = await createSharedDeviceLifecycleSignatureEnvelope(
    link,
    deviceLifecycleSigner,
    vectors.identityDevice.deviceLinkApprovalSignature,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.deepEqual(
    await parseSharedDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson),
    linkEnvelope,
  );

  const revoke = createSharedDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });
  assert.equal(serializeSharedDeviceRevokeEventPayload(revoke), vectors.identityDevice.deviceRevokeEventJson);
});

test("shared protocol conformance covers message envelope and call SAS vectors", async () => {
  const message = vectors.messagePlaintextV1;
  assert.equal(serializeSharedMessagePlaintext({ body: message.text.body }), message.text.serialized);
  assert.deepEqual(parseSharedMessagePlaintext(message.attachment.serialized), {
    body: message.attachment.body,
    attachment: {
      id: message.attachment.id,
      iv: message.attachment.iv,
      meta: message.attachment.meta,
    },
    version: 1,
  });

  assert.equal(
    serializeSharedMessageCiphertextAad({
      sessionId: vectors.messageCiphertextAadWithEpochV1.sessionId,
      messageId: vectors.messageCiphertextAadWithEpochV1.messageId,
      senderUserId: vectors.messageCiphertextAadWithEpochV1.senderUserId,
      senderKeyEpoch: vectors.messageCiphertextAadWithEpochV1.senderKeyEpoch,
    }),
    vectors.messageCiphertextAadWithEpochV1.aad,
  );
  assert.notEqual(parseSharedMessageCiphertextAad(vectors.messageCiphertextAadV1.aad), null);
  assert.equal(
    serializeSharedAttachmentCiphertextAad({
      sessionId: vectors.attachmentCiphertextAadWithEpochV1.sessionId,
      attachmentId: vectors.attachmentCiphertextAadWithEpochV1.attachmentId,
      senderUserId: vectors.attachmentCiphertextAadWithEpochV1.senderUserId,
      senderKeyEpoch: vectors.attachmentCiphertextAadWithEpochV1.senderKeyEpoch,
    }),
    vectors.attachmentCiphertextAadWithEpochV1.aad,
  );
  assert.notEqual(parseSharedAttachmentCiphertextAad(vectors.attachmentCiphertextAadV1.aad), null);

  assert.equal(extractSharedDtlsFingerprint(vectors.callSas.sdp), vectors.callSas.fingerprintA);
  assert.equal(
    await computeSharedCallSas({
      localFingerprint: vectors.callSas.fingerprintB,
      remoteFingerprint: vectors.callSas.fingerprintA,
      sessionId: vectors.callSas.sessionId,
    }),
    vectors.callSas.sas,
  );
});

test("shared protocol conformance gate is wired after individual shared core checks", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts?.["check:shared-protocol-conformance"],
    "node scripts/check-shared-protocol-conformance.js",
  );

  const verify = readFileSync("scripts/verify.js", "utf8");
  const ci = readFileSync(".github/workflows/verify.yml", "utf8");
  const deploy = readFileSync("scripts/deploy.sh", "utf8");
  for (const command of commands) {
    assert.match(verify, new RegExp(command));
    assert.match(ci, new RegExp(`npm run ${command}`));
    assert.match(deploy, new RegExp(command));
  }
  assert.ok(verify.indexOf("check:shared-call-verification-protocol-core") < verify.indexOf("check:shared-protocol-conformance"));
  assert.ok(deploy.indexOf("CHECK_SHARED_CALL_VERIFICATION_PROTOCOL_CORE") < deploy.indexOf("CHECK_SHARED_PROTOCOL_CONFORMANCE"));
  assert.match(
    readFileSync("docs/SHARED_PROTOCOL_CONFORMANCE.md", "utf8"),
    /shared_protocol_conformance_phase_1_gate/,
  );
});
