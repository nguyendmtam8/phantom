#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_PROTOCOL_CONFORMANCE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-protocol-conformance";
const commandLine = "npm run check:shared-protocol-conformance";
const contractMarker = "shared_protocol_conformance_phase_1_gate";

const sharedModules = [
  "dist/shared/identityProtocolCore.js",
  "dist/shared/contactWarningProtocolCore.js",
  "dist/shared/deviceLifecycleProtocolCore.js",
  "dist/shared/messageEnvelopeProtocolCore.js",
  "dist/shared/callVerificationProtocolCore.js",
];

const sharedCommands = [
  "check:shared-identity-protocol-core",
  "check:shared-contact-warning-protocol-core",
  "check:shared-device-lifecycle-protocol-core",
  "check:shared-message-envelope-protocol-core",
  "check:shared-call-verification-protocol-core",
  commandName,
];

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    fail(message, [
      `Expected: ${expected}`,
      `Actual: ${actual}`,
    ]);
  }
}

function assertDeepEqual(actual, expected, message) {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    fail(message, [
      `Expected: ${expectedJson}`,
      `Actual: ${actualJson}`,
    ]);
  }
}

function assertIncludes(source, needle, label) {
  if (!source.includes(needle)) {
    fail(`${label} is missing required marker.`, [needle]);
  }
}

function assertOrder(source, before, after, label) {
  const beforeIndex = source.indexOf(before);
  const afterIndex = source.indexOf(after);
  if (beforeIndex === -1 || afterIndex === -1 || beforeIndex >= afterIndex) {
    fail(`${label} has unexpected shared protocol gate order.`, [`${before} must appear before ${after}`]);
  }
}

for (const distModule of sharedModules) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Shared protocol conformance check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:shared-protocol-conformance.",
    ]);
  }
}

const [
  identity,
  contactWarning,
  deviceLifecycle,
  messageEnvelope,
  callVerification,
] = await Promise.all(sharedModules.map((modulePath) => import(pathToFileURL(projectPath(modulePath)).href)));

assertEqual(identity.SHARED_IDENTITY_PROTOCOL_CORE_VERSION, 1, "Shared identity core version drifted.");
assertEqual(contactWarning.SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION, 1, "Shared contact-warning core version drifted.");
assertEqual(deviceLifecycle.SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION, 1, "Shared device lifecycle core version drifted.");
assertEqual(messageEnvelope.SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION, 1, "Shared message envelope core version drifted.");
assertEqual(callVerification.SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION, 1, "Shared call verification core version drifted.");

const vectors = readJson(protocolVectorsFile);
const { alice, bob, deviceLifecycleSigner } = vectors.identityDevice;

assertEqual(
  await identity.serializeSharedIdentitySafetyNumberMaterial(alice, bob),
  vectors.identityDevice.safetyMaterial,
  "Shared conformance identity safety material drifted.",
);
const safety = await identity.computeSharedIdentitySafetyNumber(alice, bob);
assertEqual(safety.digits, vectors.identityDevice.safetyDigits, "Shared conformance safety digits drifted.");
assertEqual(
  await identity.encodeSharedIdentityVerificationQrPayload(alice),
  vectors.identityDevice.aliceVerificationQr,
  "Shared conformance identity QR drifted.",
);

const contact = vectors.deviceLifecycleContactWarning;
assertDeepEqual(
  contactWarning.evaluateSharedDeviceLifecycleApiContactWarningConsumption(contact.activationSuccessResponse),
  {
    status: "must_surface",
    api_status: "device_activated",
    warning: contact.activationWarning,
    ui: contact.activationUiModel,
  },
  "Shared conformance contact-warning activation drifted.",
);
assertDeepEqual(
  contactWarning.evaluateSharedDeviceLifecycleApiContactWarningConsumption(contact.replaySuccessResponse),
  { status: "no_warning_required", api_status: "replay" },
  "Shared conformance contact-warning replay drifted.",
);

const link = await deviceLifecycle.createSharedDeviceLinkApprovalPayload({
  accountId: alice.accountId,
  approvingDeviceId: alice.deviceId,
  newDeviceId: bob.deviceId,
  newIdentityPublicKey: alice.identityPublicKey,
  newDevicePublicKey: bob.devicePublicKey,
  newSigningPublicKey: bob.signingPublicKey,
  nonce: "link_nonce_vector_01",
  issuedAt: "2026-05-22T00:00:00.000Z",
});
assertEqual(
  deviceLifecycle.serializeSharedDeviceLinkApprovalPayload(link),
  vectors.identityDevice.deviceLinkApprovalJson,
  "Shared conformance device-link payload drifted.",
);
assertEqual(
  deviceLifecycle.serializeSharedDeviceLifecycleSigningMaterial(link, {
    account_id: deviceLifecycleSigner.accountId,
    device_id: deviceLifecycleSigner.deviceId,
    signing_public_key: deviceLifecycleSigner.signingPublicKey,
  }),
  vectors.identityDevice.deviceLinkApprovalSigningMaterial,
  "Shared conformance device-link signing material drifted.",
);
const linkEnvelope = await deviceLifecycle.createSharedDeviceLifecycleSignatureEnvelope(
  link,
  deviceLifecycleSigner,
  vectors.identityDevice.deviceLinkApprovalSignature,
);
assertEqual(
  deviceLifecycle.serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
  vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  "Shared conformance device-link envelope drifted.",
);
if (!await deviceLifecycle.parseSharedDeviceLifecycleSignatureEnvelope(vectors.identityDevice.deviceLinkApprovalEnvelopeJson)) {
  fail("Shared conformance device-link envelope parser rejected the canonical vector.");
}

assertEqual(
  messageEnvelope.serializeSharedMessagePlaintext({ body: vectors.messagePlaintextV1.text.body }),
  vectors.messagePlaintextV1.text.serialized,
  "Shared conformance message plaintext drifted.",
);
assertEqual(
  messageEnvelope.serializeSharedMessageCiphertextAad({
    sessionId: vectors.messageCiphertextAadWithEpochV1.sessionId,
    messageId: vectors.messageCiphertextAadWithEpochV1.messageId,
    senderUserId: vectors.messageCiphertextAadWithEpochV1.senderUserId,
    senderKeyEpoch: vectors.messageCiphertextAadWithEpochV1.senderKeyEpoch,
  }),
  vectors.messageCiphertextAadWithEpochV1.aad,
  "Shared conformance message AAD drifted.",
);
assertEqual(
  messageEnvelope.serializeSharedAttachmentCiphertextAad({
    sessionId: vectors.attachmentCiphertextAadWithEpochV1.sessionId,
    attachmentId: vectors.attachmentCiphertextAadWithEpochV1.attachmentId,
    senderUserId: vectors.attachmentCiphertextAadWithEpochV1.senderUserId,
    senderKeyEpoch: vectors.attachmentCiphertextAadWithEpochV1.senderKeyEpoch,
  }),
  vectors.attachmentCiphertextAadWithEpochV1.aad,
  "Shared conformance attachment AAD drifted.",
);

assertEqual(
  callVerification.extractSharedDtlsFingerprint(vectors.callSas.sdp),
  vectors.callSas.fingerprintA,
  "Shared conformance call fingerprint extraction drifted.",
);
assertEqual(
  await callVerification.computeSharedCallSas({
    localFingerprint: vectors.callSas.fingerprintB,
    remoteFingerprint: vectors.callSas.fingerprintA,
    sessionId: vectors.callSas.sessionId,
  }),
  vectors.callSas.sas,
  "Shared conformance call SAS drifted.",
);

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-protocol-conformance.js") {
  fail("package.json does not expose the shared protocol conformance check.", [commandName]);
}

const verify = readText(verifyScript);
const ci = readText(ciWorkflow);
const deploy = readText(deployScript);
for (const command of sharedCommands) {
  assertIncludes(verify, command, "scripts/verify.js");
  assertIncludes(ci, `npm run ${command}`, ".github/workflows/verify.yml");
  assertIncludes(deploy, command, "scripts/deploy.sh");
}
assertIncludes(deploy, "CHECK_SHARED_PROTOCOL_CONFORMANCE", "scripts/deploy.sh");
assertOrder(verify, "check:shared-call-verification-protocol-core", commandName, "scripts/verify.js");
assertOrder(deploy, "CHECK_SHARED_CALL_VERIFICATION_PROTOCOL_CORE", "CHECK_SHARED_PROTOCOL_CONFORMANCE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/INDEX.md"), "SHARED_PROTOCOL_CONFORMANCE.md", "docs/INDEX.md");
assertIncludes(readText("docs/DOCUMENTATION_MAINTENANCE.md"), "SHARED_PROTOCOL_CONFORMANCE.md", "docs/DOCUMENTATION_MAINTENANCE.md");
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), commandName, "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), commandName, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), commandName, "docs/PROTOCOL.md");
assertIncludes(readText("docs/ARCHITECTURE.md"), "scripts/check-shared-protocol-conformance.js", "docs/ARCHITECTURE.md");
assertIncludes(readText("docs/SECURITY_MODEL.md"), commandName, "docs/SECURITY_MODEL.md");
assertIncludes(readText("docs/IMPLEMENTATION_STATUS.md"), commandName, "docs/IMPLEMENTATION_STATUS.md");
assertIncludes(readText("README.md"), commandName, "README.md");
assertIncludes(readText("AGENTS.md"), "scripts/check-shared-protocol-conformance.js", "AGENTS.md");

console.log("Shared protocol conformance check passed.");
