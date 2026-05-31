import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationRuntimeRouteSkeletonDeclaration,
  createNativeRegistrationRuntimeRouteSkeletonFixtureSet,
  evaluateNativeRegistrationRuntimeRouteSkeleton,
} from "../src/services/nativeRegistrationRuntimeRouteSkeleton.js";
import {
  loadNativeRegistrationRuntimeRouteSkeleton,
  NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON,
} from "../native/shared/app-shell/nativeRegistrationRuntimeRouteSkeleton.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-runtime-route-skeleton.v1.json"));

test("native registration runtime route skeleton fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationRuntimeRouteSkeletonFixtureSet());
});

test("native registration runtime route skeleton keeps route unmounted", () => {
  const declaration = createNativeRegistrationRuntimeRouteSkeletonDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-runtime-route-skeleton");
  assert.equal(declaration.status, "disabled_runtime_route_skeleton");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.routeFactoryPolicy, "factory_shape_only_no_mount");
  assert.equal(declaration.handlerPolicy, "fail_closed_before_registration_mutation");
  assert.equal(declaration.responsePolicy, "disabled_503_without_token_or_mutation");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.nativeRegistrationRouteMount, "forbidden");
  assert.equal(declaration.serverRegistrationMutation, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration runtime route skeleton shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationRuntimeRouteSkeletonDeclaration();
  const shared = loadNativeRegistrationRuntimeRouteSkeleton();

  assert.equal(shared, NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-runtime-route-skeleton.v1.json");
  assert.equal(shared.routeFactoryPolicy, declaration.routeFactoryPolicy);
  assert.equal(shared.handlerPolicy, declaration.handlerPolicy);
  assert.deepEqual(shared.requiredHandlerStages, declaration.requiredHandlerStages);
});

test("native registration runtime route skeleton fixture is mutation-free and token-free", () => {
  assert.equal(fixture.routeSkeleton.mount_state, "unmounted_disabled");
  assert.equal(fixture.routeSkeleton.mutation_adapter, null);
  assert.equal(fixture.routeSkeleton.token_issuer, null);
  assert.equal(fixture.disabledResponse.token, null);
  assert.equal(fixture.disabledResponse.plaintext_token, null);
});

test("native registration runtime route skeleton evaluator accepts ready disabled skeleton", () => {
  const evaluation = evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: createNativeRegistrationRuntimeRouteSkeletonDeclaration(),
    fixture,
    sources: {
      runtimeSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_runtime_route_skeleton_ready");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration runtime route skeleton evaluator rejects unsafe drift", () => {
  const declaration = createNativeRegistrationRuntimeRouteSkeletonDeclaration();

  const missingStage = evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration: {
      ...declaration,
      requiredHandlerStages: declaration.requiredHandlerStages.filter((stage) => stage !== "check_enablement_gate_before_mutation"),
    },
    fixture,
  });
  assert.equal(missingStage.issues.some((issue) => issue.status === "missing_required_stage"), true);

  const mutationAdapter = evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration,
    fixture: {
      ...fixture,
      routeSkeleton: {
        ...fixture.routeSkeleton,
        mutation_adapter: "identity-device-registration-writer",
      },
    },
  });
  assert.equal(mutationAdapter.issues.some((issue) => issue.status === "server_mutation_enabled"), true);

  const mountedRuntime = evaluateNativeRegistrationRuntimeRouteSkeleton({
    declaration,
    fixture,
    sources: {
      runtimeSource: "mountNativeRegistrationRoute(app);",
    },
  });
  assert.equal(mountedRuntime.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration runtime route skeleton check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-runtime-route-skeleton"],
    "node scripts/check-native-registration-runtime-route-skeleton.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-runtime-route-skeleton/);
  assert.match(read("docs/NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON.md"), /native-registration-runtime-route-skeleton/);
  assert.match(read("docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md"), /disabled_runtime_route_skeleton/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-runtime-route-skeleton.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
