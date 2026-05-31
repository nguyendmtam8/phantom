#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distModule = "dist/shared/identityProtocolCore.js";
const sourceModule = "src/shared/identityProtocolCore.ts";
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_IDENTITY_PROTOCOL_CORE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-identity-protocol-core";
const commandLine = "npm run check:shared-identity-protocol-core";
const contractMarker = "shared_identity_protocol_core_phase_1_gate";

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

function replaceQrPayloadJson(rawQr, json, prefix) {
  return `${prefix}${Buffer.from(json, "utf8").toString("base64url")}`;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Shared identity protocol core check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:shared-identity-protocol-core.",
  ]);
}

const sharedCore = await import(pathToFileURL(distModulePath).href);
const requiredExports = [
  "SHARED_IDENTITY_PROTOCOL_CORE_VERSION",
  "serializeSharedIdentitySafetyNumberMaterial",
  "computeSharedIdentitySafetyNumber",
  "createSharedIdentityVerificationQrPayload",
  "serializeSharedIdentityVerificationQrPayload",
  "encodeSharedIdentityVerificationQrPayload",
  "parseSharedIdentityVerificationQrPayload",
  "computeSharedIdentitySafetyNumberFromQrPayload",
];

for (const exportName of requiredExports) {
  if (!(exportName in sharedCore)) {
    fail("Shared identity protocol core is missing a required export.", [exportName]);
  }
}

assertEqual(
  sharedCore.SHARED_IDENTITY_PROTOCOL_CORE_VERSION,
  1,
  "Shared identity protocol core version changed unexpectedly.",
);

const vectors = readJson(protocolVectorsFile);
const identityDevice = vectors.identityDevice;
const { alice, bob } = identityDevice;

const safetyMaterial = await sharedCore.serializeSharedIdentitySafetyNumberMaterial(alice, bob);
assertEqual(
  safetyMaterial,
  identityDevice.safetyMaterial,
  "Shared identity safety-number material does not match protocol vectors.",
);

const safety = await sharedCore.computeSharedIdentitySafetyNumber(alice, bob);
assertEqual(safety.hash_hex, identityDevice.safetyHashHex, "Shared identity safety hash drifted.");
assertEqual(safety.digits, identityDevice.safetyDigits, "Shared identity safety digits drifted.");
assertEqual(safety.display, identityDevice.safetyDisplay, "Shared identity safety display drifted.");

const snakeCaseSafety = await sharedCore.computeSharedIdentitySafetyNumber(
  {
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
  },
  {
    account_id: bob.accountId,
    device_id: bob.deviceId,
    identity_public_key: bob.identityPublicKey,
    device_public_key: bob.devicePublicKey,
  },
);
assertEqual(
  snakeCaseSafety.digits,
  identityDevice.safetyDigits,
  "Shared identity core must accept canonical snake_case native parties.",
);

const qrPayload = await sharedCore.createSharedIdentityVerificationQrPayload(alice);
assertEqual(
  sharedCore.serializeSharedIdentityVerificationQrPayload(qrPayload),
  identityDevice.aliceVerificationPayloadJson,
  "Shared identity QR payload JSON does not match protocol vectors.",
);
assertEqual(
  await sharedCore.encodeSharedIdentityVerificationQrPayload(alice),
  identityDevice.aliceVerificationQr,
  "Shared identity QR payload encoding does not match protocol vectors.",
);

const parsedQr = await sharedCore.parseSharedIdentityVerificationQrPayload(identityDevice.aliceVerificationQr);
if (!parsedQr) {
  fail("Shared identity QR parser rejected the canonical protocol vector.");
}
assertEqual(parsedQr.account_id, alice.accountId, "Shared identity QR parser returned wrong account id.");
assertEqual(parsedQr.device_id, alice.deviceId, "Shared identity QR parser returned wrong device id.");

const qrSafety = await sharedCore.computeSharedIdentitySafetyNumberFromQrPayload(
  bob,
  identityDevice.aliceVerificationQr,
);
assertEqual(
  qrSafety?.digits,
  identityDevice.safetyDigits,
  "Shared identity QR safety-number derivation drifted.",
);

const payloadWithExtraField = JSON.stringify({
  ...JSON.parse(identityDevice.aliceVerificationPayloadJson),
  verified_at: "must-not-be-accepted",
});
const nonCanonicalQr = replaceQrPayloadJson(
  identityDevice.aliceVerificationQr,
  payloadWithExtraField,
  identityDevice.verificationQrPrefix,
);
if (await sharedCore.parseSharedIdentityVerificationQrPayload(nonCanonicalQr)) {
  fail("Shared identity QR parser accepted a non-canonical payload with trust state.");
}

if (await sharedCore.parseSharedIdentityVerificationQrPayload(`${identityDevice.verificationQrPrefix}***`)) {
  fail("Shared identity QR parser accepted malformed base64url input.");
}

const sharedSource = `${readText(sourceModule)}\n${readTextIfExists(distModule)}`;
assertNotMatches(
  sharedSource,
  /private[_-]?key|secret|lifecycle[_ -]?token|init_data|x-init-data|telegram|fetch|XMLHttpRequest|WebSocket|server lifecycle|network request|persistent write/i,
  "Shared identity protocol core source",
);

assertNotMatches(
  sharedSource,
  /createDeviceLifecycleTokenBootstrapRuntimeRouter|issueLifecycleDeviceToken|rotateLifecycleDeviceToken|device_lifecycle_auth_tokens/i,
  "Shared identity protocol core source",
);

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-identity-protocol-core.js") {
  fail("package.json does not expose the shared identity protocol core check.", [commandName]);
}

assertIncludes(readText(verifyScript), commandName, "scripts/verify.js");
assertIncludes(readText(ciWorkflow), commandLine, ".github/workflows/verify.yml");
assertIncludes(readText(deployScript), commandLine, "scripts/deploy.sh");
assertIncludes(readText(deployScript), "CHECK_SHARED_IDENTITY_PROTOCOL_CORE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), "Phase 1: Shared Protocol Core", "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), sourceModule, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), sourceModule, "docs/PROTOCOL.md");
assertIncludes(readText("docs/INDEX.md"), "SHARED_IDENTITY_PROTOCOL_CORE.md", "docs/INDEX.md");

console.log("Shared identity protocol core check passed.");
