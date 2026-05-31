#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-rate-limit-operations-plan.v1.json";
const distModule = "dist/services/nativeRegistrationRateLimitOperationsPlan.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationRateLimitOperationsPlan.mjs";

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
  fail("Native registration rate-limit operations plan check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationRateLimitOperationsPlanDeclaration,
  createNativeRegistrationRateLimitOperationsPlanFixtureSet,
  evaluateNativeRegistrationRateLimitOperationsPlan,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationRateLimitOperationsPlanFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration rate-limit operations plan fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationRateLimitOperationsPlanFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationRateLimitOperationsPlan();
const expectedDeclaration = createNativeRegistrationRateLimitOperationsPlanDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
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
  rateLimitStore: expectedDeclaration.rateLimitStore,
  rateLimitFailureMode: expectedDeclaration.rateLimitFailureMode,
  retryPolicy: expectedDeclaration.retryPolicy,
  diagnosticsPolicy: expectedDeclaration.diagnosticsPolicy,
  requiredRateLimitScopes: expectedDeclaration.requiredRateLimitScopes,
  requiredSmokeChecks: expectedDeclaration.requiredSmokeChecks,
  requiredEvidence: expectedDeclaration.requiredEvidence,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== sharedModule && ref !== fixtureFile),
})) {
  fail("Shared native registration rate-limit operations plan declaration drifted.", [sharedModule]);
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
    readText("docs/NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN.md"),
    readText("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"),
    readText("docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md"),
    readText("docs/OPERATIONS_RUNBOOK.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_rate_limit_operations_plan_ready",
  "Native registration rate-limit operations plan should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: {
      ...expectedDeclaration,
      requiredRateLimitScopes: expectedDeclaration.requiredRateLimitScopes.filter((scope) => scope !== "per_account_registration_attempt"),
    },
    fixture,
    sources,
  }),
  "missing_rate_limit_scope",
  "Native registration rate-limit operations plan must reject missing account scope.",
);

assertIssue(
  evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: {
      ...expectedDeclaration,
      requiredSmokeChecks: expectedDeclaration.requiredSmokeChecks.filter((name) => name !== "rate_limit_returns_429_retry_after"),
    },
    fixture,
    sources,
  }),
  "missing_smoke_check",
  "Native registration rate-limit operations plan must reject missing rate-limit smoke check.",
);

assertIssue(
  evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: { ...expectedDeclaration, tokenIssuance: "enabled" },
    fixture,
    sources,
  }),
  "token_issuance_enabled",
  "Native registration rate-limit operations plan must reject token issuance.",
);

assertIssue(
  evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      runtimeSource: `${sources.runtimeSource}\nmountNativeRegistrationRoute(app);`,
    },
  }),
  "unsafe_source_marker",
  "Native registration rate-limit operations plan must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-rate-limit-operations-plan",
  "fail_closed_before_registration_mutation",
  "rate_limit_returns_429_retry_after",
  "success_without_plaintext_tokens",
  "redacted_diagnostics_only",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration rate-limit operations docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-rate-limit-operations-plan")) {
  fail("Native registration rate-limit operations check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-rate-limit-operations-plan")) {
  fail("Native registration rate-limit operations check must be wired in verify.");
}

console.log("Native registration rate-limit operations plan check passed.");
