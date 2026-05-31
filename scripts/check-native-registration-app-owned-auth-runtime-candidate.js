#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-registration-app-owned-auth-runtime-candidate.v1.json";
const distModule = "dist/services/nativeRegistrationAppOwnedAuthRuntimeCandidate.js";
const sharedModule = "native/shared/app-shell/nativeRegistrationAppOwnedAuthRuntimeCandidate.mjs";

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
  fail("Native registration app-owned auth runtime candidate check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

const {
  createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration,
  createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet,
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate,
} = await import(pathToFileURL(projectPath(distModule)).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet(), null, 2)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Native registration app-owned auth runtime candidate fixture is not canonical.", [
    `${fixtureFile} must match createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet().`,
  ]);
}

const shared = await import(pathToFileURL(projectPath(sharedModule)).href);
const sharedDeclaration = shared.loadNativeRegistrationAppOwnedAuthRuntimeCandidate();
const expectedDeclaration = createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration();
if (JSON.stringify(sharedDeclaration) !== JSON.stringify({
  v: expectedDeclaration.v,
  kind: expectedDeclaration.kind,
  phase: expectedDeclaration.phase,
  status: expectedDeclaration.status,
  fixtureRef: fixtureFile,
  currentRuntimeState: expectedDeclaration.currentRuntimeState,
  futureEndpoint: expectedDeclaration.futureEndpoint,
  authScheme: expectedDeclaration.authScheme,
  contextPolicy: expectedDeclaration.contextPolicy,
  ownershipPolicy: expectedDeclaration.ownershipPolicy,
  bindingPolicy: expectedDeclaration.bindingPolicy,
  localConfirmationPolicy: expectedDeclaration.localConfirmationPolicy,
  failurePolicy: expectedDeclaration.failurePolicy,
  runtimeNetworkAccess: expectedDeclaration.runtimeNetworkAccess,
  nativeRegistrationRouteMount: expectedDeclaration.nativeRegistrationRouteMount,
  serverAuthMutation: expectedDeclaration.serverAuthMutation,
  serverRegistrationMutation: expectedDeclaration.serverRegistrationMutation,
  telegramAuthDependency: expectedDeclaration.telegramAuthDependency,
  tokenIssuance: expectedDeclaration.tokenIssuance,
  plaintextTokenReturn: expectedDeclaration.plaintextTokenReturn,
  plaintextTokenStorage: expectedDeclaration.plaintextTokenStorage,
  privateMaterialAccess: expectedDeclaration.privateMaterialAccess,
  privateKeyExport: expectedDeclaration.privateKeyExport,
  rawIdentifierDiagnostics: expectedDeclaration.rawIdentifierDiagnostics,
  persistentAuthLogs: expectedDeclaration.persistentAuthLogs,
  productionMutation: expectedDeclaration.productionMutation,
  requiredAuthChecks: expectedDeclaration.requiredAuthChecks,
  requiredFailures: expectedDeclaration.requiredFailures,
  requiredEvidence: expectedDeclaration.requiredEvidence,
  protocolRefs: expectedDeclaration.protocolRefs.filter((ref) => ref !== sharedModule && ref !== fixtureFile),
})) {
  fail("Shared native registration app-owned auth runtime candidate declaration drifted.", [sharedModule]);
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
    readText("docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md"),
    readText("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"),
    readText("docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md"),
  ].join("\n"),
  verifyScriptSource: readText("scripts/verify.js"),
  packageJsonSource: readText("package.json"),
};

assertStatus(
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: expectedDeclaration,
    fixture,
    sources,
  }),
  "native_registration_app_owned_auth_runtime_candidate_ready",
  "Native registration app-owned auth runtime candidate should be ready while runtime remains disabled.",
);

assertIssue(
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: {
      ...expectedDeclaration,
      requiredAuthChecks: expectedDeclaration.requiredAuthChecks.filter((check) => check !== "hash_only_token_resolution"),
    },
    fixture,
    sources,
  }),
  "missing_required_auth_check",
  "Native registration app-owned auth runtime candidate must reject missing hash-only token resolution.",
);

assertIssue(
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: { ...expectedDeclaration, telegramAuthDependency: "required" },
    fixture,
    sources,
  }),
  "telegram_auth_dependency",
  "Native registration app-owned auth runtime candidate must reject Telegram auth dependency.",
);

assertIssue(
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: { ...expectedDeclaration, plaintextTokenReturn: "allowed" },
    fixture,
    sources,
  }),
  "plaintext_token_exposed",
  "Native registration app-owned auth runtime candidate must reject plaintext token return.",
);

assertIssue(
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: expectedDeclaration,
    fixture,
    sources: {
      ...sources,
      runtimeSource: `${sources.runtimeSource}\nmountNativeRegistrationRoute(app);`,
    },
  }),
  "unsafe_source_marker",
  "Native registration app-owned auth runtime candidate must reject mounted runtime markers.",
);

for (const marker of [
  "native-registration-app-owned-auth-runtime-candidate",
  "app_owned_hash_only_auth_context",
  "active_identity_device_and_active_app_account_required",
  "fail_closed_before_registration_mutation",
  "telegram_artifacts_rejected_before_resolver",
]) {
  if (!sources.docsSource.includes(marker)) {
    fail("Native registration app-owned auth runtime candidate docs marker is missing.", [marker]);
  }
}

if (!sources.packageJsonSource.includes("check:native-registration-app-owned-auth-runtime-candidate")) {
  fail("Native registration app-owned auth runtime candidate check must be wired in package.json.");
}
if (!sources.verifyScriptSource.includes("check:native-registration-app-owned-auth-runtime-candidate")) {
  fail("Native registration app-owned auth runtime candidate check must be wired in verify.");
}

console.log("Native registration app-owned auth runtime candidate check passed.");
