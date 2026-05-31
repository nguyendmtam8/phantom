#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-enablement-gate.v1.json";
const distModule = "dist/services/nativeRegistrationEnablementGate.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationEnablementGate.mjs";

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
  fail("Native registration enablement gate check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationEnablementGateDeclaration,
  createNativeRegistrationEnablementGateFixtureSet,
  evaluateNativeRegistrationEnablementGate,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationEnablementGateFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration enablement gate fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationEnablementGateFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationEnablementGate();
const expectedDeclaration = createNativeRegistrationEnablementGateDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  targetRuntimeState: expectedDeclaration.targetRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
  publicEndpointEnablement: expectedDeclaration.publicEndpointEnablement,
  runtimeNetworkAccess: expectedDeclaration.runtimeNetworkAccess,
  nativeRegistrationRouteMount: expectedDeclaration.nativeRegistrationRouteMount,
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
  requiredDependencyStatuses: expectedDeclaration.requiredDependencyStatuses,
  requiredEvidence: expectedDeclaration.requiredEvidence,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== sharedModule && ref !== fixtureFile),
})) {
  fail("Shared native registration enablement gate declaration drifted.", [sharedModule]);
}

const fixture = JSON.parse(fixtureRaw);
const sources = {
  runtimeSource: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/wsServer.ts"),
    readTextIfExists("dist/api/wsServer.js"),
  ].join("\n"),
  docsSource: [
    readText("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"),
    readText("docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md"),
    readText("docs/NATIVE_PHASE_A_READINESS.md"),
    readText("docs/OPERATIONS_RUNBOOK.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationEnablementGate({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_enablement_gate_ready_but_runtime_disabled",
  "Native registration enablement gate should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationEnablementGate({
    declaration: expectedDeclaration,
    fixture,
    dependencyStatusSnapshot: {
      ...fixture.dependencyStatusSnapshot,
      localConfirmation: "missing",
    },
    sources,
  }),
  "dependency_not_ready",
  "Native registration enablement gate must reject missing local confirmation readiness.",
);

assertIssue(
  evaluateNativeRegistrationEnablementGate({
    declaration: { ...expectedDeclaration, tokenIssuance: "enabled" },
    fixture,
    sources,
  }),
  "token_issuance_enabled",
  "Native registration enablement gate must reject token issuance.",
);

assertIssue(
  evaluateNativeRegistrationEnablementGate({
    declaration: { ...expectedDeclaration, productionMutation: "enabled" },
    fixture,
    sources,
  }),
  "production_mutation_enabled",
  "Native registration enablement gate must reject production mutation.",
);

assertIssue(
  evaluateNativeRegistrationEnablementGate({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      runtimeSource: `${sources.runtimeSource}\ncreateNativeRegistrationRuntimeRouter({});`,
    },
  }),
  "unsafe_source_marker",
  "Native registration enablement gate must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-enablement-gate",
  "forbidden_until_gate_ready",
  "native_registration_enablement_gate_ready_but_runtime_disabled",
  "runtime_mount_absent",
  "operations_smoke_plan_checked",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration enablement gate docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-enablement-gate")) {
  fail("Native registration enablement gate check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-enablement-gate")) {
  fail("Native registration enablement gate check must be wired in verify.");
}

console.log("Native registration enablement gate check passed.");
