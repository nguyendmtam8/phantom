#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-local-confirmation-runtime-candidate.v1.json";
const distModule = "dist/services/nativeRegistrationLocalConfirmationRuntimeCandidate.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationLocalConfirmationRuntimeCandidate.mjs";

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
  fail("Native registration local-confirmation runtime candidate check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration,
  createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet,
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration local-confirmation runtime candidate fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationLocalConfirmationRuntimeCandidate();
const expectedDeclaration = createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
  confirmationPolicy: expectedDeclaration.confirmationPolicy,
  bindingPolicy: expectedDeclaration.bindingPolicy,
  freshnessPolicy: expectedDeclaration.freshnessPolicy,
  failurePolicy: expectedDeclaration.failurePolicy,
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
  persistentConfirmationLogs: expectedDeclaration.persistentConfirmationLogs,
  productionMutation: expectedDeclaration.productionMutation,
  requiredConfirmationChecks: expectedDeclaration.requiredConfirmationChecks,
  requiredFailures: expectedDeclaration.requiredFailures,
  requiredEvidence: expectedDeclaration.requiredEvidence,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== sharedModule && ref !== fixtureFile),
})) {
  fail("Shared native registration local-confirmation runtime candidate declaration drifted.", [sharedModule]);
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
    readText("docs/NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE.md"),
    readText("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"),
    readText("docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_local_confirmation_runtime_candidate_ready",
  "Native registration local-confirmation runtime candidate should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: {
      ...expectedDeclaration,
      requiredConfirmationChecks: expectedDeclaration.requiredConfirmationChecks.filter((check) => check !== "single_use_confirmation_ref"),
    },
    fixture,
    sources,
  }),
  "missing_required_confirmation_check",
  "Native registration local-confirmation runtime candidate must reject missing single-use confirmation.",
);

assertIssue(
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: { ...expectedDeclaration, tokenIssuance: "enabled" },
    fixture,
    sources,
  }),
  "token_issuance_enabled",
  "Native registration local-confirmation runtime candidate must reject token issuance.",
);

assertIssue(
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: expectedDeclaration,
    fixture: {
      ...fixture,
      confirmationContext: {
        ...fixture.confirmationContext,
        background_confirmation: true,
      },
    },
    sources,
  }),
  "missing_required_confirmation_check",
  "Native registration local-confirmation runtime candidate must reject background confirmation.",
);

assertIssue(
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      runtimeSource: `${sources.runtimeSource}\nmountNativeRegistrationRoute(app);`,
    },
  }),
  "unsafe_source_marker",
  "Native registration local-confirmation runtime candidate must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-local-confirmation-runtime-candidate",
  "local_user_present_single_use_confirmation",
  "bind_confirmation_to_registration_intent_and_auth_context",
  "fresh_confirmation_window_required",
  "background_remote_bypass_rejected",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration local-confirmation runtime candidate docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-local-confirmation-runtime-candidate")) {
  fail("Native registration local-confirmation runtime candidate check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-local-confirmation-runtime-candidate")) {
  fail("Native registration local-confirmation runtime candidate check must be wired in verify.");
}

console.log("Native registration local-confirmation runtime candidate check passed.");
