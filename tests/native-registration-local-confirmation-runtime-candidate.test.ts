import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration,
  createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet,
  evaluateNativeRegistrationLocalConfirmationRuntimeCandidate,
} from "../src/services/nativeRegistrationLocalConfirmationRuntimeCandidate.js";
import {
  loadNativeRegistrationLocalConfirmationRuntimeCandidate,
  NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE,
} from "../native/shared/app-shell/nativeRegistrationLocalConfirmationRuntimeCandidate.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-local-confirmation-runtime-candidate.v1.json"));

test("native registration local-confirmation runtime candidate fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet());
});

test("native registration local-confirmation runtime candidate keeps runtime disabled", () => {
  const declaration = createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-local-confirmation-runtime-candidate");
  assert.equal(declaration.status, "disabled_local_confirmation_runtime_candidate");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.confirmationPolicy, "local_user_present_single_use_confirmation");
  assert.equal(declaration.bindingPolicy, "bind_confirmation_to_registration_intent_and_auth_context");
  assert.equal(declaration.freshnessPolicy, "fresh_confirmation_window_required");
  assert.equal(declaration.failurePolicy, "fail_closed_before_registration_mutation");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.nativeRegistrationRouteMount, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration local-confirmation shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration();
  const shared = loadNativeRegistrationLocalConfirmationRuntimeCandidate();

  assert.equal(shared, NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-local-confirmation-runtime-candidate.v1.json");
  assert.equal(shared.confirmationPolicy, declaration.confirmationPolicy);
  assert.equal(shared.failurePolicy, declaration.failurePolicy);
});

test("native registration local-confirmation fixture is local-only and token-free", () => {
  assert.equal(fixture.confirmationContext.user_presence, "local_user_present");
  assert.equal(fixture.confirmationContext.remote_confirmation, false);
  assert.equal(fixture.confirmationContext.background_confirmation, false);
  assert.equal(fixture.successContext.token, null);
  assert.equal(fixture.successContext.plaintext_token, null);
});

test("native registration local-confirmation evaluator accepts ready disabled candidate", () => {
  const evaluation = evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration(),
    fixture,
    sources: {
      runtimeSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_local_confirmation_runtime_candidate_ready");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration local-confirmation evaluator rejects unsafe drift", () => {
  const declaration = createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration();

  const missingCheck = evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration: {
      ...declaration,
      requiredConfirmationChecks: declaration.requiredConfirmationChecks.filter((check) => check !== "single_use_confirmation_ref"),
    },
    fixture,
  });
  assert.equal(missingCheck.issues.some((issue) => issue.status === "missing_required_confirmation_check"), true);

  const backgroundConfirmation = evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration,
    fixture: {
      ...fixture,
      confirmationContext: {
        ...fixture.confirmationContext,
        background_confirmation: true,
      },
    },
  });
  assert.equal(backgroundConfirmation.issues.some((issue) => issue.status === "missing_required_confirmation_check"), true);

  const mountedRuntime = evaluateNativeRegistrationLocalConfirmationRuntimeCandidate({
    declaration,
    fixture,
    sources: {
      runtimeSource: "mountNativeRegistrationRoute(app);",
    },
  });
  assert.equal(mountedRuntime.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration local-confirmation check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-local-confirmation-runtime-candidate"],
    "node scripts/check-native-registration-local-confirmation-runtime-candidate.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-local-confirmation-runtime-candidate/);
  assert.match(read("docs/NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE.md"), /native-registration-local-confirmation-runtime-candidate/);
  assert.match(read("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"), /disabled_local_confirmation_runtime_candidate/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-local-confirmation-runtime-candidate.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
