import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration,
  createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet,
  evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate,
} from "../src/services/nativeRegistrationAppOwnedAuthRuntimeCandidate.js";
import {
  loadNativeRegistrationAppOwnedAuthRuntimeCandidate,
  NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE,
} from "../native/shared/app-shell/nativeRegistrationAppOwnedAuthRuntimeCandidate.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-app-owned-auth-runtime-candidate.v1.json"));

test("native registration app-owned auth runtime candidate fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet());
});

test("native registration app-owned auth runtime candidate keeps runtime disabled", () => {
  const declaration = createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-app-owned-auth-runtime-candidate");
  assert.equal(declaration.status, "disabled_app_owned_auth_runtime_candidate");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.authScheme, "Phantom-App-Device-V1");
  assert.equal(declaration.contextPolicy, "app_owned_hash_only_auth_context");
  assert.equal(declaration.ownershipPolicy, "active_identity_device_and_active_app_account_required");
  assert.equal(declaration.failurePolicy, "fail_closed_before_registration_mutation");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.nativeRegistrationRouteMount, "forbidden");
  assert.equal(declaration.telegramAuthDependency, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration app-owned auth runtime candidate shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration();
  const shared = loadNativeRegistrationAppOwnedAuthRuntimeCandidate();

  assert.equal(shared, NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-app-owned-auth-runtime-candidate.v1.json");
  assert.equal(shared.contextPolicy, declaration.contextPolicy);
  assert.equal(shared.failurePolicy, declaration.failurePolicy);
});

test("native registration app-owned auth runtime candidate fixture exposes no plaintext auth", () => {
  assert.equal(fixture.authContext.scheme, "Phantom-App-Device-V1");
  assert.equal(fixture.authContext.telegram_init_data, null);
  assert.equal(fixture.authContext.plaintext_token, null);
  assert.equal(fixture.successContext.token, null);
  assert.equal(fixture.successContext.plaintext_token, null);
});

test("native registration app-owned auth runtime candidate evaluator accepts ready disabled candidate", () => {
  const evaluation = evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration(),
    fixture,
    sources: {
      runtimeSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_app_owned_auth_runtime_candidate_ready");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration app-owned auth runtime candidate evaluator rejects unsafe drift", () => {
  const declaration = createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration();

  const missingAuthCheck = evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: {
      ...declaration,
      requiredAuthChecks: declaration.requiredAuthChecks.filter((check) => check !== "hash_only_token_resolution"),
    },
    fixture,
  });
  assert.equal(missingAuthCheck.issues.some((issue) => issue.status === "missing_required_auth_check"), true);

  const telegramDependency = evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration: { ...declaration, telegramAuthDependency: "required" },
    fixture,
  });
  assert.equal(telegramDependency.issues.some((issue) => issue.status === "telegram_auth_dependency"), true);

  const mountedRuntime = evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate({
    declaration,
    fixture,
    sources: {
      runtimeSource: "mountNativeRegistrationRoute(app);",
    },
  });
  assert.equal(mountedRuntime.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration app-owned auth runtime candidate check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-app-owned-auth-runtime-candidate"],
    "node scripts/check-native-registration-app-owned-auth-runtime-candidate.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-app-owned-auth-runtime-candidate/);
  assert.match(read("docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md"), /native-registration-app-owned-auth-runtime-candidate/);
  assert.match(read("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"), /disabled_app_owned_auth_runtime_candidate/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-app-owned-auth-runtime-candidate.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
