#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-request-response-contract.v1.json";
const distModule = "dist/services/nativeRegistrationRequestResponseContract.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationRequestResponseContract.mjs";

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

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function assertStatus(evaluation, expected, message) {
  if (evaluation.status !== expected) {
    fail(message, evaluation.issues.map((issue) => `${issue.status}: ${issue.detail}`));
  }
}

function assertIssue(evaluation, expected, message) {
  if (!issueStatuses(evaluation).includes(expected)) {
    fail(message, [
      `Expected ${expected}`,
      `Actual ${issueStatuses(evaluation).join(", ") || "none"}`,
    ]);
  }
}

if (!fs.existsSync(projectPath(distModule))) {
  fail("Native registration request/response contract check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationRequestResponseContractDeclaration,
  createNativeRegistrationRequestResponseFixtureSet,
  evaluateNativeRegistrationRequestResponseContract,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationRequestResponseFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration request/response fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationRequestResponseFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationRequestResponseContract();
const expectedDeclaration = createNativeRegistrationRequestResponseContractDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
  currentBridgeEndpoint: expectedDeclaration.currentBridgeEndpoint,
  targetNativeAuth: expectedDeclaration.targetNativeAuth,
  requestPolicy: expectedDeclaration.requestPolicy,
  responsePolicy: expectedDeclaration.responsePolicy,
  retryPolicy: expectedDeclaration.retryPolicy,
  diagnosticsPolicy: expectedDeclaration.diagnosticsPolicy,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== fixtureFile),
  runtimeNetworkAccess: expectedDeclaration.runtimeNetworkAccess,
  serverRegistrationMutation: expectedDeclaration.serverRegistrationMutation,
  telegramAuthDependency: expectedDeclaration.telegramAuthDependency,
  tokenIssuance: expectedDeclaration.tokenIssuance,
  plaintextTokenReturn: expectedDeclaration.plaintextTokenReturn,
  plaintextTokenStorage: expectedDeclaration.plaintextTokenStorage,
  privateMaterialAccess: expectedDeclaration.privateMaterialAccess,
  privateKeyExport: expectedDeclaration.privateKeyExport,
  rawIdentifierDiagnostics: expectedDeclaration.rawIdentifierDiagnostics,
  persistentRegistrationLogs: expectedDeclaration.persistentRegistrationLogs,
  productionMutation: expectedDeclaration.productionMutation,
})) {
  fail("Shared native registration request/response declaration drifted.", [sharedModule]);
}

const fixture = JSON.parse(fixtureRaw);
const sources = {
  currentPublicServerSource: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/wsServer.ts"),
    readTextIfExists("dist/api/wsServer.js"),
  ].join("\n"),
  docsSource: [
    readText("docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md"),
    readText("docs/NATIVE_PHASE_A_READINESS.md"),
    readText("docs/PROTOCOL.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationRequestResponseContract({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_request_response_contract_ready",
  "Native registration request/response contract should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationRequestResponseContract({
    declaration: { ...expectedDeclaration, tokenIssuance: "enabled" },
    fixture,
    sources,
  }),
  "token_issuance_enabled",
  "Native registration request/response contract must reject token issuance.",
);

assertIssue(
  evaluateNativeRegistrationRequestResponseContract({
    declaration: { ...expectedDeclaration, plaintextTokenReturn: "allowed" },
    fixture,
    sources,
  }),
  "plaintext_token_exposed",
  "Native registration request/response contract must reject plaintext token return.",
);

assertIssue(
  evaluateNativeRegistrationRequestResponseContract({
    declaration: {
      ...expectedDeclaration,
      requiredResponseCases: expectedDeclaration.requiredResponseCases.filter((name) => name !== "account_ownership_conflict"),
    },
    fixture,
    sources,
  }),
  "missing_response_case",
  "Native registration request/response contract must reject missing conflict mappings.",
);

assertIssue(
  evaluateNativeRegistrationRequestResponseContract({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      currentPublicServerSource: `${sources.currentPublicServerSource}\ncreateNativeRegistrationRuntimeRouter({});`,
    },
  }),
  "unsafe_source_marker",
  "Native registration request/response contract must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-request-response-contract",
  "public_registration_intent_plus_hash_only_auth_context",
  "success_without_tokens_and_typed_errors",
  "retry_after_metadata_only",
  "redacted_metadata_only",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration request/response docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-request-response-contract")) {
  fail("Native registration request/response check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-request-response-contract")) {
  fail("Native registration request/response check must be wired in verify.");
}

console.log("Native registration request/response contract check passed.");
