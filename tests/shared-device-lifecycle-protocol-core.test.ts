import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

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
} from "../mini-app/src/deviceLifecycle.ts";
import {
  parseDeviceLifecycleSignatureEnvelope as parseBackendDeviceLifecycleSignatureEnvelope,
  serializeDeviceLifecycleSigningMaterial as serializeBackendDeviceLifecycleSigningMaterial,
  verifyDeviceLifecycleSignatureEnvelope as verifyBackendDeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import {
  createSharedDeviceLifecycleSignatureEnvelope,
  createSharedDeviceLinkApprovalPayload,
  createSharedDeviceRevokeEventPayload,
  parseSharedDeviceLifecycleSignatureEnvelope,
  parseSharedDeviceLinkApprovalPayload,
  parseSharedDeviceRevokeEventPayload,
  serializeSharedDeviceLifecycleSignatureEnvelope,
  serializeSharedDeviceLifecycleSigningMaterial,
  serializeSharedDeviceLinkApprovalPayload,
  serializeSharedDeviceRevokeEventPayload,
  SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION,
} from "../src/shared/deviceLifecycleProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const { alice, bob, deviceLifecycleSigner } = vectors.identityDevice;

async function sharedLinkPayload() {
  return createSharedDeviceLinkApprovalPayload({
    accountId: alice.accountId,
    approvingDeviceId: alice.deviceId,
    newDeviceId: bob.deviceId,
    newIdentityPublicKey: alice.identityPublicKey,
    newDevicePublicKey: bob.devicePublicKey,
    newSigningPublicKey: bob.signingPublicKey,
    nonce: "link_nonce_vector_01",
    issuedAt: "2026-05-22T00:00:00.000Z",
  });
}

function sharedRevokePayload() {
  return createSharedDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });
}

test("shared device lifecycle protocol core has an explicit version", () => {
  assert.equal(SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION, 1);
});

test("shared device lifecycle core matches canonical link and revoke payload vectors", async () => {
  const link = await sharedLinkPayload();
  const miniLink = await createDeviceLinkApprovalPayload({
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
  assert.equal(serializeSharedDeviceLinkApprovalPayload(link), serializeDeviceLinkApprovalPayload(miniLink));
  assert.deepEqual(await parseSharedDeviceLinkApprovalPayload(vectors.identityDevice.deviceLinkApprovalJson), link);
  assert.deepEqual(await parseDeviceLinkApprovalPayload(vectors.identityDevice.deviceLinkApprovalJson), link);

  const revoke = sharedRevokePayload();
  const miniRevoke = createDeviceRevokeEventPayload({
    accountId: alice.accountId,
    deviceId: bob.deviceId,
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });
  assert.equal(serializeSharedDeviceRevokeEventPayload(revoke), vectors.identityDevice.deviceRevokeEventJson);
  assert.equal(serializeSharedDeviceRevokeEventPayload(revoke), serializeDeviceRevokeEventPayload(miniRevoke));
  assert.deepEqual(parseSharedDeviceRevokeEventPayload(vectors.identityDevice.deviceRevokeEventJson), revoke);
  assert.deepEqual(parseDeviceRevokeEventPayload(vectors.identityDevice.deviceRevokeEventJson), revoke);
});

test("shared device lifecycle signing material matches Mini App and backend validation", async () => {
  const link = await sharedLinkPayload();
  const revoke = sharedRevokePayload();

  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(link, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
    vectors.identityDevice.deviceLinkApprovalSigningMaterial,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(revoke, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
    vectors.identityDevice.deviceRevokeEventSigningMaterial,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(link, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
    await serializeDeviceLifecycleSigningMaterial(link, deviceLifecycleSigner),
  );
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(revoke, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
    serializeBackendDeviceLifecycleSigningMaterial(revoke, {
      account_id: deviceLifecycleSigner.accountId,
      device_id: deviceLifecycleSigner.deviceId,
      signing_public_key: deviceLifecycleSigner.signingPublicKey,
    }),
  );
});

test("shared device lifecycle envelopes parse and verify canonical vectors", async () => {
  const link = await sharedLinkPayload();
  const linkEnvelope = await createSharedDeviceLifecycleSignatureEnvelope(
    link,
    deviceLifecycleSigner,
    vectors.identityDevice.deviceLinkApprovalSignature,
  );
  const miniLinkEnvelope = await createDeviceLifecycleSignatureEnvelope(
    link,
    deviceLifecycleSigner,
    vectors.identityDevice.deviceLinkApprovalSignature,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
    serializeDeviceLifecycleSignatureEnvelope(miniLinkEnvelope),
  );
  assert.deepEqual(
    await parseSharedDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson),
    linkEnvelope,
  );
  assert.deepEqual(
    await parseBackendDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson),
    linkEnvelope,
  );

  const revoke = sharedRevokePayload();
  const revokeEnvelope = await createSharedDeviceLifecycleSignatureEnvelope(
    revoke,
    deviceLifecycleSigner,
    vectors.identityDevice.deviceRevokeEventSignature,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(revokeEnvelope),
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );
  assert.equal(await verifyBackendDeviceLifecycleSignatureEnvelope(revokeEnvelope), true);
  assert.deepEqual(
    await parseSharedDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceRevokeEventEnvelopeJson),
    revokeEnvelope,
  );
});

test("shared device lifecycle parser rejects non-canonical, unsafe, or tampered data", async () => {
  const link = JSON.parse(vectors.identityDevice.deviceLinkApprovalJson);
  link.extra = true;
  assert.equal(await parseSharedDeviceLinkApprovalPayload(JSON.stringify(link)), null);

  const unsafeLink = JSON.parse(vectors.identityDevice.deviceLinkApprovalJson);
  unsafeLink.approving_device_id = "../device";
  assert.equal(await parseSharedDeviceLinkApprovalPayload(JSON.stringify(unsafeLink)), null);

  const revoke = JSON.parse(vectors.identityDevice.deviceRevokeEventJson);
  revoke.reason = "server_reset";
  assert.equal(parseSharedDeviceRevokeEventPayload(JSON.stringify(revoke)), null);

  const tamperedEnvelope = JSON.parse(vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
  tamperedEnvelope.payload.nonce = "link_nonce_tamper_01";
  assert.equal(await parseSharedDeviceLifecycleSignatureEnvelope(JSON.stringify(tamperedEnvelope)), null);

  const extraEnvelope = JSON.parse(vectors.identityDevice.deviceRevokeEventEnvelopeJson);
  extraEnvelope.extra = true;
  assert.equal(await parseSharedDeviceLifecycleSignatureEnvelope(JSON.stringify(extraEnvelope)), null);
  assert.equal(await parseDeviceLifecycleSignatureEnvelope(JSON.stringify(extraEnvelope)), null);
});

test("shared device lifecycle protocol core remains public metadata only", () => {
  const source = readFileSync("src/shared/deviceLifecycleProtocolCore.ts", "utf8");

  assert.doesNotMatch(source, /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(source, /fetch|XMLHttpRequest|WebSocket|persistent write|device_lifecycle_auth_tokens/i);
  assert.doesNotMatch(source, /issueLifecycleDeviceToken|rotateLifecycleDeviceToken|createDeviceLifecycleTokenBootstrapRuntimeRouter/i);
  assert.doesNotMatch(source, /deviceLifecycleMutationService|deviceLifecycleAppAuth|deviceLifecycleAppToken/i);
});

test("shared device lifecycle protocol core gate is wired into release checks", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts?.["check:shared-device-lifecycle-protocol-core"],
    "node scripts/check-shared-device-lifecycle-protocol-core.js",
  );

  assert.match(readFileSync("scripts/verify.js", "utf8"), /check:shared-device-lifecycle-protocol-core/);
  assert.match(readFileSync(".github/workflows/verify.yml", "utf8"), /npm run check:shared-device-lifecycle-protocol-core/);
  assert.match(readFileSync("scripts/deploy.sh", "utf8"), /CHECK_SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE/);
  assert.match(
    readFileSync("docs/SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md", "utf8"),
    /shared_device_lifecycle_protocol_core_phase_1_gate/,
  );
});
