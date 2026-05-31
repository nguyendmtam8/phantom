import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationEnablementGateDeclaration,
  createNativeRegistrationEnablementGateFixtureSet,
  evaluateNativeRegistrationEnablementGate,
} from "../src/services/nativeRegistrationEnablementGate.js";
import {
  loadNativeRegistrationEnablementGate,
  NATIVE_REGISTRATION_ENABLEMENT_GATE,
} from "../native/shared/app-shell/nativeRegistrationEnablementGate.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-enablement-gate.v1.json"));

test("native registration enablement gate fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationEnablementGateFixtureSet());
});

test("native registration enablement gate keeps runtime disabled", () => {
  const declaration = createNativeRegistrationEnablementGateDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-enablement-gate");
  assert.equal(declaration.status, "disabled_enablement_gate");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.targetRuntimeState, "native_registration_runtime_candidate");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.publicEndpointEnablement, "forbidden_until_gate_ready");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.nativeRegistrationRouteMount, "forbidden");
  assert.equal(declaration.serverRegistrationMutation, "forbidden");
  assert.equal(declaration.telegramAuthDependency, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.plaintextTokenStorage, "forbidden");
  assert.equal(declaration.privateMaterialAccess, "forbidden");
  assert.equal(declaration.privateKeyExport, "forbidden");
  assert.equal(declaration.rawIdentifierDiagnostics, "forbidden");
  assert.equal(declaration.persistentRegistrationLogs, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration enablement gate shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationEnablementGateDeclaration();
  const shared = loadNativeRegistrationEnablementGate();

  assert.equal(shared, NATIVE_REGISTRATION_ENABLEMENT_GATE);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-enablement-gate.v1.json");
  assert.equal(shared.publicEndpointEnablement, declaration.publicEndpointEnablement);
  assert.equal(shared.tokenIssuance, "disabled");
  assert.equal(shared.productionMutation, "forbidden");
});

test("native registration enablement gate evaluator accepts ready disabled gate", () => {
  const evaluation = evaluateNativeRegistrationEnablementGate({
    declaration: createNativeRegistrationEnablementGateDeclaration(),
    fixture,
    sources: {
      runtimeSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_enablement_gate_ready_but_runtime_disabled");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration enablement gate evaluator rejects unsafe dependency drift", () => {
  const declaration = createNativeRegistrationEnablementGateDeclaration();

  const missingLocalConfirmation = evaluateNativeRegistrationEnablementGate({
    declaration,
    fixture,
    dependencyStatusSnapshot: {
      ...fixture.dependencyStatusSnapshot,
      localConfirmation: "missing",
    },
  });
  assert.equal(missingLocalConfirmation.issues.some((issue) => issue.status === "dependency_not_ready"), true);

  const missingEvidence = evaluateNativeRegistrationEnablementGate({
    declaration,
    fixture,
    evidenceSnapshot: fixture.evidenceSnapshot.filter((name: string) => name !== "operations_smoke_plan_checked"),
  });
  assert.equal(missingEvidence.issues.some((issue) => issue.status === "missing_required_evidence"), true);
});

test("native registration enablement gate evaluator rejects runtime enablement drift", () => {
  const declaration = createNativeRegistrationEnablementGateDeclaration();

  const tokenEvaluation = evaluateNativeRegistrationEnablementGate({
    declaration: { ...declaration, tokenIssuance: "enabled" },
    fixture,
  });
  assert.equal(tokenEvaluation.issues.some((issue) => issue.status === "token_issuance_enabled"), true);

  const productionEvaluation = evaluateNativeRegistrationEnablementGate({
    declaration: { ...declaration, productionMutation: "enabled" },
    fixture,
  });
  assert.equal(productionEvaluation.issues.some((issue) => issue.status === "production_mutation_enabled"), true);

  const mountedRuntimeEvaluation = evaluateNativeRegistrationEnablementGate({
    declaration,
    fixture,
    sources: {
      runtimeSource: "createNativeRegistrationRuntimeRouter({});",
    },
  });
  assert.equal(mountedRuntimeEvaluation.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration enablement gate check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-enablement-gate"],
    "node scripts/check-native-registration-enablement-gate.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-enablement-gate/);
  assert.match(read("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"), /native-registration-enablement-gate/);
  assert.match(read("docs/NATIVE_PHASE_A_READINESS.md"), /native registration enablement gate/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-enablement-gate.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
