#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distModule = "dist/shared/callVerificationProtocolCore.js";
const sourceModule = "src/shared/callVerificationProtocolCore.ts";
const miniAppModule = "mini-app/src/webrtc.ts";
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-call-verification-protocol-core";
const commandLine = "npm run check:shared-call-verification-protocol-core";
const contractMarker = "shared_call_verification_protocol_core_phase_1_gate";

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
  fail("Shared call verification protocol core check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:shared-call-verification-protocol-core.",
  ]);
}

const sharedCore = await import(pathToFileURL(distModulePath).href);
const requiredExports = [
  "SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION",
  "SHARED_CALL_SAS_VERSION",
  "extractSharedDtlsFingerprint",
  "normalizeSharedDtlsFingerprint",
  "formatSharedDtlsFingerprint",
  "serializeSharedCallSasMaterial",
  "buildSharedCallSasMaterial",
  "computeSharedCallSas",
  "buildSharedCallSasResult",
  "normalizeSharedCallSas",
];

for (const exportName of requiredExports) {
  if (!(exportName in sharedCore)) {
    fail("Shared call verification protocol core is missing a required export.", [exportName]);
  }
}

assertEqual(
  sharedCore.SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION,
  1,
  "Shared call verification protocol core version changed unexpectedly.",
);
assertEqual(
  sharedCore.SHARED_CALL_SAS_VERSION,
  "phantom-sas-v1",
  "Shared call SAS version changed unexpectedly.",
);

const vectors = readJson(protocolVectorsFile);
const callSas = vectors.callSas;
const expectedMaterial = `${sharedCore.SHARED_CALL_SAS_VERSION}|${callSas.fingerprintA}|${callSas.fingerprintB}|${callSas.sessionId}`;

assertEqual(
  sharedCore.extractSharedDtlsFingerprint(callSas.sdp),
  callSas.fingerprintA,
  "Shared call verification core failed to extract the canonical DTLS fingerprint.",
);
assertEqual(
  sharedCore.normalizeSharedDtlsFingerprint(callSas.fingerprintA.toLowerCase()),
  callSas.fingerprintA,
  "Shared call verification core failed to normalize the canonical fingerprint.",
);
assertEqual(
  sharedCore.serializeSharedCallSasMaterial({
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: callSas.fingerprintB,
    sessionId: callSas.sessionId,
  }),
  expectedMaterial,
  "Shared call SAS material serialization drifted.",
);
assertDeepEqual(
  sharedCore.buildSharedCallSasMaterial({
    local_fingerprint: callSas.fingerprintB,
    remote_fingerprint: callSas.fingerprintA,
    session_id: callSas.sessionId,
  }),
  {
    v: 1,
    kind: "call-sas-material",
    sas_version: sharedCore.SHARED_CALL_SAS_VERSION,
    fingerprint_a: callSas.fingerprintA,
    fingerprint_b: callSas.fingerprintB,
    session_id: callSas.sessionId,
    material: expectedMaterial,
  },
  "Shared call SAS material object drifted.",
);
assertEqual(
  await sharedCore.computeSharedCallSas({
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: callSas.fingerprintB,
    sessionId: callSas.sessionId,
  }),
  callSas.sas,
  "Shared call SAS computation drifted from the deterministic vector.",
);
assertEqual(
  await sharedCore.computeSharedCallSas({
    localFingerprint: callSas.fingerprintB,
    remoteFingerprint: callSas.fingerprintA,
    sessionId: callSas.sessionId,
  }),
  callSas.sas,
  "Shared call SAS computation must be order-independent.",
);
assertDeepEqual(
  await sharedCore.buildSharedCallSasResult({
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: callSas.fingerprintB,
    sessionId: callSas.sessionId,
  }),
  {
    v: 1,
    kind: "call-sas-material",
    sas_version: sharedCore.SHARED_CALL_SAS_VERSION,
    fingerprint_a: callSas.fingerprintA,
    fingerprint_b: callSas.fingerprintB,
    session_id: callSas.sessionId,
    material: expectedMaterial,
    sas: callSas.sas,
  },
  "Shared call SAS result drifted.",
);

assertEqual(sharedCore.extractSharedDtlsFingerprint("v=0\r\n"), null, "Parser accepted SDP without fingerprint.");
assertEqual(sharedCore.extractSharedDtlsFingerprint("a=fingerprint:sha-1 AA:BB\r\n"), null, "Parser accepted non-sha-256 fingerprint.");
assertEqual(sharedCore.normalizeSharedDtlsFingerprint("0011"), null, "Parser accepted too-short fingerprint.");
assertEqual(sharedCore.normalizeSharedCallSas(callSas.sas), callSas.sas, "SAS normalizer rejected canonical code.");
assertEqual(sharedCore.normalizeSharedCallSas("39-54515"), null, "SAS normalizer accepted malformed code.");
for (const invalid of [
  { localFingerprint: callSas.fingerprintA, remoteFingerprint: "nope", sessionId: callSas.sessionId },
  { localFingerprint: callSas.fingerprintA, remoteFingerprint: callSas.fingerprintB, sessionId: "../session" },
]) {
  try {
    await sharedCore.computeSharedCallSas(invalid);
    fail("Shared call SAS accepted malformed input.", [JSON.stringify(invalid)]);
  } catch {
    // Expected.
  }
}

const sharedSource = `${readText(sourceModule)}\n${readTextIfExists(distModule)}`;
assertNotMatches(
  sharedSource,
  /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram|RTCPeerConnection|MediaStream|getUserMedia|navigator|fetch|XMLHttpRequest|WebSocket|localStorage|indexedDB|device_lifecycle_auth_tokens/i,
  "Shared call verification protocol core source",
);
assertNotMatches(
  sharedSource,
  /createDeviceLifecycleTokenBootstrapRuntimeRouter|issueLifecycleDeviceToken|rotateLifecycleDeviceToken/i,
  "Shared call verification protocol core source",
);

const miniAppSource = readText(miniAppModule);
for (const miniAppMarker of [
  "computeSas",
  "extractDtlsFingerprint",
  "phantom-sas-v1",
]) {
  assertIncludes(miniAppSource, miniAppMarker, miniAppModule);
}

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-call-verification-protocol-core.js") {
  fail("package.json does not expose the shared call verification protocol core check.", [commandName]);
}

assertIncludes(readText(verifyScript), commandName, "scripts/verify.js");
assertIncludes(readText(ciWorkflow), commandLine, ".github/workflows/verify.yml");
assertIncludes(readText(deployScript), commandLine, "scripts/deploy.sh");
assertIncludes(readText(deployScript), "CHECK_SHARED_CALL_VERIFICATION_PROTOCOL_CORE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/INDEX.md"), "SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md", "docs/INDEX.md");
assertIncludes(readText("docs/DOCUMENTATION_MAINTENANCE.md"), "SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md", "docs/DOCUMENTATION_MAINTENANCE.md");
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), sourceModule, "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), sourceModule, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), sourceModule, "docs/PROTOCOL.md");
assertIncludes(readText("docs/ARCHITECTURE.md"), sourceModule, "docs/ARCHITECTURE.md");
assertIncludes(readText("docs/SECURITY_MODEL.md"), sourceModule, "docs/SECURITY_MODEL.md");
assertIncludes(readText("docs/IMPLEMENTATION_STATUS.md"), sourceModule, "docs/IMPLEMENTATION_STATUS.md");
assertIncludes(readText("README.md"), commandName, "README.md");
assertIncludes(readText("AGENTS.md"), sourceModule, "AGENTS.md");

console.log("Shared call verification protocol core check passed.");
