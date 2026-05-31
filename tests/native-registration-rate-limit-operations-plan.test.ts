import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationRateLimitOperationsPlanDeclaration,
  createNativeRegistrationRateLimitOperationsPlanFixtureSet,
  evaluateNativeRegistrationRateLimitOperationsPlan,
} from "../src/services/nativeRegistrationRateLimitOperationsPlan.js";
import {
  loadNativeRegistrationRateLimitOperationsPlan,
  NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN,
} from "../native/shared/app-shell/nativeRegistrationRateLimitOperationsPlan.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-rate-limit-operations-plan.v1.json"));

test("native registration rate-limit operations fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationRateLimitOperationsPlanFixtureSet());
});

test("native registration rate-limit operations plan keeps runtime disabled", () => {
  const declaration = createNativeRegistrationRateLimitOperationsPlanDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-rate-limit-operations-plan");
  assert.equal(declaration.status, "disabled_rate_limit_operations_plan");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.nativeRegistrationRouteMount, "forbidden");
  assert.equal(declaration.serverRegistrationMutation, "forbidden");
  assert.equal(declaration.telegramAuthDependency, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.plaintextTokenStorage, "forbidden");
  assert.equal(declaration.rateLimitFailureMode, "fail_closed_before_registration_mutation");
  assert.equal(declaration.retryPolicy, "retry_after_metadata_only");
  assert.equal(declaration.diagnosticsPolicy, "redacted_metadata_only");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration rate-limit operations shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationRateLimitOperationsPlanDeclaration();
  const shared = loadNativeRegistrationRateLimitOperationsPlan();

  assert.equal(shared, NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-rate-limit-operations-plan.v1.json");
  assert.equal(shared.rateLimitFailureMode, declaration.rateLimitFailureMode);
  assert.equal(shared.retryPolicy, declaration.retryPolicy);
});

test("native registration rate-limit operations fixture carries required scopes and smoke checks", () => {
  for (const scope of fixture.declaration.requiredRateLimitScopes) {
    assert.equal(fixture.rateLimitPlan[scope].failClosed, true);
    assert.match(fixture.rateLimitPlan[scope].keyPrefix, /^native_registration_rate:v1:/);
  }

  assert.equal(fixture.smokePlan.rate_limit_returns_429_retry_after.expectedStatus, 429);
  assert.equal(fixture.smokePlan.success_without_plaintext_tokens.token, null);
  assert.equal(fixture.smokePlan.success_without_plaintext_tokens.plaintext_token, null);
});

test("native registration rate-limit operations evaluator accepts ready disabled plan", () => {
  const evaluation = evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: createNativeRegistrationRateLimitOperationsPlanDeclaration(),
    fixture,
    sources: {
      runtimeSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_rate_limit_operations_plan_ready");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration rate-limit operations evaluator rejects unsafe drift", () => {
  const declaration = createNativeRegistrationRateLimitOperationsPlanDeclaration();

  const missingScope = evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: {
      ...declaration,
      requiredRateLimitScopes: declaration.requiredRateLimitScopes.filter((scope) => scope !== "per_account_registration_attempt"),
    },
    fixture,
  });
  assert.equal(missingScope.issues.some((issue) => issue.status === "missing_rate_limit_scope"), true);

  const missingSmoke = evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration: {
      ...declaration,
      requiredSmokeChecks: declaration.requiredSmokeChecks.filter((name) => name !== "rate_limit_returns_429_retry_after"),
    },
    fixture,
  });
  assert.equal(missingSmoke.issues.some((issue) => issue.status === "missing_smoke_check"), true);

  const mountedRuntime = evaluateNativeRegistrationRateLimitOperationsPlan({
    declaration,
    fixture,
    sources: {
      runtimeSource: "mountNativeRegistrationRoute(app);",
    },
  });
  assert.equal(mountedRuntime.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration rate-limit operations check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-rate-limit-operations-plan"],
    "node scripts/check-native-registration-rate-limit-operations-plan.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-rate-limit-operations-plan/);
  assert.match(read("docs/NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN.md"), /native-registration-rate-limit-operations-plan/);
  assert.match(read("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"), /rate-limit operations plan/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-rate-limit-operations-plan.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
