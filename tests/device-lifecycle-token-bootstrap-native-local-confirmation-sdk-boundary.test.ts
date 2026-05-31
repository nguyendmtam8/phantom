import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundarySourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-sdk-boundary.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundarySourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeLocalConfirmationReducerEvaluation() {
  return {
    status: "native_local_confirmation_reducer_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyAndroidLocalConfirmationScreenEvaluation() {
  return {
    status: "android_local_confirmation_screen_prototype_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyIosLocalConfirmationScreenEvaluation() {
  return {
    status: "ios_local_confirmation_screen_prototype_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyDesktopLocalConfirmationScreenEvaluation() {
  return {
    status: "desktop_local_confirmation_screen_prototype_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function nativeSdkBoundary(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration> {
  const module = await import("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs");
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationSdkBoundary, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationSdkBoundary(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await nativeSdkBoundary(),
    sources: sourceSnapshot(),
    native_local_confirmation_reducer_evaluation: readyNativeLocalConfirmationReducerEvaluation(),
    android_local_confirmation_screen_evaluation: readyAndroidLocalConfirmationScreenEvaluation(),
    ios_local_confirmation_screen_evaluation: readyIosLocalConfirmationScreenEvaluation(),
    desktop_local_confirmation_screen_evaluation: readyDesktopLocalConfirmationScreenEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-android-platform-screen") {
    input.declaration = clone(input.declaration);
    input.declaration.platformScreens = input.declaration.platformScreens.filter(
      (binding) => binding.platform !== "android",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  if (name === "desktop-screen-not-ready") {
    input.desktop_local_confirmation_screen_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "desktop-screen", status: "desktop_local_auth_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  if (name === "forbidden-submit-api-action") {
    input.declaration = clone(input.declaration);
    input.declaration.sdkActions = [
      ...input.declaration.sdkActions,
      "submit_signed_envelope" as never,
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  if (name === "reducer-harness-mismatch") {
    input.declaration = clone(input.declaration);
    input.declaration.reducerHarness = {} as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  if (name === "missing-sdk-action") {
    input.declaration = clone(input.declaration);
    input.declaration.sdkActions = input.declaration.sdkActions.filter((action) => action !== "reduce_sdk_event");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input);
  }

  throw new Error(`unknown native local-confirmation SDK boundary negative fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation SDK boundary fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet());
});

test("token-bootstrap native local-confirmation SDK boundary accepts shared declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(await readyEvaluationInput()), {
    status: "native_local_confirmation_sdk_boundary_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation SDK boundary declaration matches server reference", async () => {
  assert.deepEqual(
    await nativeSdkBoundary(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration(),
  );
});

test("token-bootstrap native local-confirmation SDK boundary binds platform screens and reducer scenarios", async () => {
  const declaration = await nativeSdkBoundary();
  assert.deepEqual(declaration.platformScreens.map((binding) => binding.platform).sort(), ["android", "desktop", "ios"]);

  for (const scenario of declaration.reducerHarness.scenarioTraces) {
    assert.equal(declaration.scenarioNames.includes(scenario.name), true, scenario.name);
  }
});

test("token-bootstrap native local-confirmation SDK boundary negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation SDK boundary rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.boundaryName = "@phantom/wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.reducerHarness.harnessName = "@phantom/wrong-reducer";
  input.declaration.platformScreens = [
    ...input.declaration.platformScreens,
    input.declaration.platformScreens[0],
  ];
  input.declaration.sdkActions = input.declaration.sdkActions.filter((action) => action !== "load_challenge_readonly");
  input.declaration.scenarioNames = [];
  input.declaration.guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(input));
  assert.equal(statuses.includes("sdk_boundary_version_mismatch"), true);
  assert.equal(statuses.includes("sdk_boundary_kind_mismatch"), true);
  assert.equal(statuses.includes("sdk_boundary_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("reducer_harness_mismatch"), true);
  assert.equal(statuses.includes("duplicate_platform"), true);
  assert.equal(statuses.includes("sdk_api_action_missing"), true);
  assert.equal(statuses.includes("runtime_guard_missing"), true);
  assert.equal(statuses.includes("scenario_binding_mismatch"), true);
});

test("token-bootstrap native local-confirmation SDK boundary script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-sdk-boundary"],
    "node scripts/check-token-bootstrap-native-local-confirmation-sdk-boundary.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-sdk-boundary.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-sdk-boundary\.v1\.json/);
  assert.match(scriptSource, /native\/shared\/token-bootstrap\/tokenBootstrapLocalConfirmationSdkBoundary\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary\.js/);
});

test("token-bootstrap native local-confirmation SDK boundary is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-sdk-boundary"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-sdk-boundary preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-sdk-boundary/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-sdk-boundary/);
});

test("token-bootstrap native local-confirmation SDK boundary remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-sdk-boundary"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary"), false);

  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.guards.noSubmitAction, true);
  assert.equal(declaration.guards.noNetworkRequests, true);
  assert.equal(declaration.guards.noTokenIssuance, true);
  assert.equal(declaration.forbiddenSdkActions.includes("submit_signed_envelope"), true);
  assert.equal((declaration.sdkActions as readonly string[]).includes("submit_signed_envelope"), false);
});
