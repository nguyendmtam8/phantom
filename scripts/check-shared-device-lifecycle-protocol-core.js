#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distModule = "dist/shared/deviceLifecycleProtocolCore.js";
const distValidationModule = "dist/services/deviceLifecycleEventValidation.js";
const sourceModule = "src/shared/deviceLifecycleProtocolCore.ts";
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-device-lifecycle-protocol-core";
const commandLine = "npm run check:shared-device-lifecycle-protocol-core";
const contractMarker = "shared_device_lifecycle_protocol_core_phase_1_gate";

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readTextIfExists(relativePath) {
  const fullPath = projectPath(relativePath);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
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

function assertNotMatches(source, pattern, label) {
  const match = source.match(pattern);
  if (match) {
    fail(`${label} contains a forbidden marker.`, [match[0]]);
  }
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Shared device lifecycle protocol core check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:shared-device-lifecycle-protocol-core.",
  ]);
}

const distValidationModulePath = projectPath(distValidationModule);
if (!fs.existsSync(distValidationModulePath)) {
  fail("Shared device lifecycle protocol core check requires compiled backend validation output.", [
    `Missing ${distValidationModule}`,
    "Run npm run build before npm run check:shared-device-lifecycle-protocol-core.",
  ]);
}

const sharedCore = await import(pathToFileURL(distModulePath).href);
const backendValidation = await import(pathToFileURL(distValidationModulePath).href);
const requiredExports = [
  "SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION",
  "createSharedDeviceLinkApprovalPayload",
  "createSharedDeviceRevokeEventPayload",
  "serializeSharedDeviceLinkApprovalPayload",
  "serializeSharedDeviceRevokeEventPayload",
  "serializeSharedDeviceLifecycleSigningMaterial",
  "createSharedDeviceLifecycleSignatureEnvelope",
  "serializeSharedDeviceLifecycleSignatureEnvelope",
  "parseSharedDeviceLinkApprovalPayload",
  "parseSharedDeviceRevokeEventPayload",
  "parseSharedDeviceLifecycleSignatureEnvelope",
  "verifySharedDeviceLifecycleSignatureEnvelope",
];

for (const exportName of requiredExports) {
  if (!(exportName in sharedCore)) {
    fail("Shared device lifecycle protocol core is missing a required export.", [exportName]);
  }
}

assertEqual(
  sharedCore.SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE_VERSION,
  1,
  "Shared device lifecycle protocol core version changed unexpectedly.",
);

const vectors = readJson(protocolVectorsFile);
const identityDevice = vectors.identityDevice;
const { alice, bob, deviceLifecycleSigner } = identityDevice;
const signer = {
  account_id: deviceLifecycleSigner.accountId,
  device_id: deviceLifecycleSigner.deviceId,
  signing_public_key: deviceLifecycleSigner.signingPublicKey,
};

const linkPayload = await sharedCore.createSharedDeviceLinkApprovalPayload({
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
  sharedCore.serializeSharedDeviceLinkApprovalPayload(linkPayload),
  identityDevice.deviceLinkApprovalJson,
  "Shared device lifecycle link approval payload drifted.",
);
assertDeepEqual(
  await sharedCore.parseSharedDeviceLinkApprovalPayload(identityDevice.deviceLinkApprovalJson),
  linkPayload,
  "Shared device lifecycle link approval parser rejected the canonical vector.",
);

const revokePayload = sharedCore.createSharedDeviceRevokeEventPayload({
  account_id: alice.accountId,
  device_id: bob.deviceId,
  revoked_at: "2026-05-22T00:05:00.000Z",
  reason: "user_removed",
});
assertEqual(
  sharedCore.serializeSharedDeviceRevokeEventPayload(revokePayload),
  identityDevice.deviceRevokeEventJson,
  "Shared device lifecycle revoke payload drifted.",
);
assertDeepEqual(
  sharedCore.parseSharedDeviceRevokeEventPayload(identityDevice.deviceRevokeEventJson),
  revokePayload,
  "Shared device lifecycle revoke parser rejected the canonical vector.",
);

assertEqual(
  sharedCore.serializeSharedDeviceLifecycleSigningMaterial(linkPayload, signer),
  identityDevice.deviceLinkApprovalSigningMaterial,
  "Shared device lifecycle link approval signing material drifted.",
);
assertEqual(
  sharedCore.serializeSharedDeviceLifecycleSigningMaterial(revokePayload, signer),
  identityDevice.deviceRevokeEventSigningMaterial,
  "Shared device lifecycle revoke signing material drifted.",
);
assertEqual(
  sharedCore.serializeSharedDeviceLifecycleSigningMaterial(revokePayload, signer),
  backendValidation.serializeDeviceLifecycleSigningMaterial(revokePayload, signer),
  "Shared device lifecycle signing material drifted from backend validation.",
);

const linkEnvelope = await sharedCore.createSharedDeviceLifecycleSignatureEnvelope(
  linkPayload,
  deviceLifecycleSigner,
  identityDevice.deviceLinkApprovalSignature,
);
assertEqual(
  sharedCore.serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
  identityDevice.deviceLinkApprovalEnvelopeJson,
  "Shared device lifecycle link approval envelope drifted.",
);
assertDeepEqual(
  await sharedCore.parseSharedDeviceLifecycleSignatureEnvelope(identityDevice.deviceLinkApprovalEnvelopeJson),
  linkEnvelope,
  "Shared device lifecycle link approval envelope parser rejected the canonical vector.",
);
assertDeepEqual(
  await backendValidation.parseDeviceLifecycleSignatureEnvelope(identityDevice.deviceLinkApprovalEnvelopeJson),
  linkEnvelope,
  "Shared device lifecycle link approval envelope drifted from backend parser.",
);

const revokeEnvelope = await sharedCore.createSharedDeviceLifecycleSignatureEnvelope(
  revokePayload,
  deviceLifecycleSigner,
  identityDevice.deviceRevokeEventSignature,
);
assertEqual(
  sharedCore.serializeSharedDeviceLifecycleSignatureEnvelope(revokeEnvelope),
  identityDevice.deviceRevokeEventEnvelopeJson,
  "Shared device lifecycle revoke envelope drifted.",
);
assertDeepEqual(
  await sharedCore.parseSharedDeviceLifecycleSignatureEnvelope(identityDevice.deviceRevokeEventEnvelopeJson),
  revokeEnvelope,
  "Shared device lifecycle revoke envelope parser rejected the canonical vector.",
);
assertEqual(
  await sharedCore.verifySharedDeviceLifecycleSignatureEnvelope(revokeEnvelope),
  true,
  "Shared device lifecycle revoke envelope signature did not verify.",
);

const nonCanonicalLink = JSON.parse(identityDevice.deviceLinkApprovalJson);
nonCanonicalLink.extra = true;
if (await sharedCore.parseSharedDeviceLinkApprovalPayload(JSON.stringify(nonCanonicalLink))) {
  fail("Shared device lifecycle link parser accepted a non-canonical payload.");
}

const unsafeLink = JSON.parse(identityDevice.deviceLinkApprovalJson);
unsafeLink.approving_device_id = "../device";
if (await sharedCore.parseSharedDeviceLinkApprovalPayload(JSON.stringify(unsafeLink))) {
  fail("Shared device lifecycle link parser accepted an unsafe device id.");
}

const invalidRevoke = JSON.parse(identityDevice.deviceRevokeEventJson);
invalidRevoke.reason = "server_reset";
if (sharedCore.parseSharedDeviceRevokeEventPayload(JSON.stringify(invalidRevoke))) {
  fail("Shared device lifecycle revoke parser accepted an unknown reason.");
}

const tamperedEnvelope = JSON.parse(identityDevice.deviceLinkApprovalEnvelopeJson);
tamperedEnvelope.payload.nonce = "link_nonce_tamper_01";
if (await sharedCore.parseSharedDeviceLifecycleSignatureEnvelope(JSON.stringify(tamperedEnvelope))) {
  fail("Shared device lifecycle envelope parser accepted tampered signed material.");
}

const envelopeWithExtraField = JSON.parse(identityDevice.deviceRevokeEventEnvelopeJson);
envelopeWithExtraField.extra = true;
if (await sharedCore.parseSharedDeviceLifecycleSignatureEnvelope(JSON.stringify(envelopeWithExtraField))) {
  fail("Shared device lifecycle envelope parser accepted a non-canonical envelope.");
}

const sharedSource = `${readText(sourceModule)}\n${readTextIfExists(distModule)}`;
assertNotMatches(
  sharedSource,
  /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram|fetch|XMLHttpRequest|WebSocket|persistent write|device_lifecycle_auth_tokens/i,
  "Shared device lifecycle protocol core source",
);

assertNotMatches(
  sharedSource,
  /createDeviceLifecycleTokenBootstrapRuntimeRouter|issueLifecycleDeviceToken|rotateLifecycleDeviceToken|deviceLifecycleMutationService|deviceLifecycleAppAuth|deviceLifecycleAppToken/i,
  "Shared device lifecycle protocol core source",
);

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-device-lifecycle-protocol-core.js") {
  fail("package.json does not expose the shared device lifecycle protocol core check.", [commandName]);
}

assertIncludes(readText(verifyScript), commandName, "scripts/verify.js");
assertIncludes(readText(ciWorkflow), commandLine, ".github/workflows/verify.yml");
assertIncludes(readText(deployScript), commandLine, "scripts/deploy.sh");
assertIncludes(readText(deployScript), "CHECK_SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/INDEX.md"), "SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md", "docs/INDEX.md");
assertIncludes(readText("docs/DOCUMENTATION_MAINTENANCE.md"), "SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md", "docs/DOCUMENTATION_MAINTENANCE.md");
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), sourceModule, "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), sourceModule, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), sourceModule, "docs/PROTOCOL.md");
assertIncludes(readText("docs/ARCHITECTURE.md"), sourceModule, "docs/ARCHITECTURE.md");
assertIncludes(readText("docs/SECURITY_MODEL.md"), sourceModule, "docs/SECURITY_MODEL.md");
assertIncludes(readText("docs/IMPLEMENTATION_STATUS.md"), sourceModule, "docs/IMPLEMENTATION_STATUS.md");
assertIncludes(readText("README.md"), commandName, "README.md");
assertIncludes(readText("AGENTS.md"), sourceModule, "AGENTS.md");

console.log("Shared device lifecycle protocol core check passed.");
