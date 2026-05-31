#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-runtime-route-skeleton.v1.json";
const distModule = "dist/services/nativeRegistrationRuntimeRouteSkeleton.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationRuntimeRouteSkeleton.mjs";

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
  fail("Native registration runtime route skeleton check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationRuntimeRouteSkeletonDeclaration,
  createNativeRegistrationRuntimeRouteSkeletonFixtureSet,
  evaluateNativeRegistrationRuntimeRouteSkeleton,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationRuntimeRouteSkeletonFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration runtime route skeleton fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationRuntimeRouteSkeletonFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationRuntimeRouteSkeleton();
const expectedDeclaration = createNativeRegistrationRuntimeRouteSkeletonDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
  routeFactoryPolicy: expectedDeclaration.routeFactoryPolicy,
  handlerPolicy: expectedDeclaration.handlerPolicy,
  responsePolicy: expectedDeclaration.responsePolicy,
  diagnosticsPolicy: expectedDeclaration.diagnosticsPolicy,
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
  requiredHandlerStages: expectedDeclaration.requiredHandlerStages,
  requiredFailureMappings: expectedDeclaration.requiredFailureMappings,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== sharedModule && ref !== fixtureFile),
})) {
  fail("Shared native registration runtime route skeleton declaration drifted.", [sharedModule]);
}

const fixture = JSON.parse(fixtureRaw);
const sources = {
  runtimeSource: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/bot.ts"),
    readTextIfExists("dist/bot.js"),
  ].join("\n"),
  docsSource: [
    readText("docs/NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON.md"),
    readText("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"),
    readText("docs/NATIVE_PHASE_A_READINESS.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_runtime_route_skeleton_ready",
  "Native registration runtime route skeleton should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: {
      ...expectedDeclaration,
      requiredHandlerStages: expectedDeclaration.requiredHandlerStages.filter((stage) => stage !== "check_enablement_gate_before_mutation"),
    },
    fixture,
    sources,
  }),
  "missing_required_stage",
  "Native registration runtime route skeleton must reject missing enablement-gate stage.",
);

assertIssue(
  evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: { ...expectedDeclaration, tokenIssuance: "enabled" },
    fixture,
    sources,
  }),
  "token_issuance_enabled",
  "Native registration runtime route skeleton must reject token issuance.",
);

assertIssue(
  evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: expectedDeclaration,
    fixture: {
      ...fixture,
      routeSkeleton: {
        ...fixture.routeSkeleton,
        mutation_adapter: "identity-device-registration-writer",
      },
    },
    sources,
  }),
  "server_mutation_enabled",
  "Native registration runtime route skeleton must reject mutation adapters.",
);

assertIssue(
  evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      runtimeSource: `${sources.runtimeSource}\nmountNativeRegistrationRoute(app);`,
    },
  }),
  "unsafe_source_marker",
  "Native registration runtime route skeleton must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-runtime-route-skeleton",
  "factory_shape_only_no_mount",
  "fail_closed_before_registration_mutation",
  "disabled_503_without_token_or_mutation",
  "check_enablement_gate_before_mutation",
  "perform_no_registration_mutation",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration runtime route skeleton docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-runtime-route-skeleton")) {
  fail("Native registration runtime route skeleton check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-runtime-route-skeleton")) {
  fail("Native registration runtime route skeleton check must be wired in verify.");
}

console.log("Native registration runtime route skeleton check passed.");
