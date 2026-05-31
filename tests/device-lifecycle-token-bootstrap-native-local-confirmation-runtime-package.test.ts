import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-runtime-package.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    runtime_package_source: readFileSync(
      new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs", import.meta.url),
      "utf8",
    ),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readySdkBoundaryEvaluation() {
  return {
    status: "native_local_confirmation_sdk_boundary_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyAndroidUiModuleEvaluation() {
  return {
    status: "android_local_confirmation_ui_module_stub_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyIosUiModuleEvaluation() {
  return {
    status: "ios_local_confirmation_ui_module_stub_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyDesktopUiModuleEvaluation() {
  return {
    status: "desktop_local_confirmation_ui_module_stub_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function runtimePackage(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration> {
  const module = await import("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs");
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationRuntimePackage, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationRuntimePackage(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await runtimePackage(),
    sources: sourceSnapshot(),
    native_local_confirmation_sdk_boundary_evaluation: readySdkBoundaryEvaluation(),
    android_local_confirmation_ui_module_evaluation: readyAndroidUiModuleEvaluation(),
    ios_local_confirmation_ui_module_evaluation: readyIosUiModuleEvaluation(),
    desktop_local_confirmation_ui_module_evaluation: readyDesktopUiModuleEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "sdk-boundary-not-ready") {
    input.native_local_confirmation_sdk_boundary_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "sdk-boundary", status: "runtime_guard_missing", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "android-ui-module-not-ready") {
    input.android_local_confirmation_ui_module_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "android-ui-module", status: "runtime_guard_missing", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "missing-ios-runtime-module") {
    input.declaration = clone(input.declaration);
    input.declaration.platformUiModules = input.declaration.platformUiModules.filter(
      (binding) => binding.platform !== "ios",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "platform-ui-module-mismatch") {
    input.declaration = clone(input.declaration);
    input.declaration.platformUiModules[0].moduleRef = "native/android/token-bootstrap/wrong.mjs";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "missing-runtime-action") {
    input.declaration = clone(input.declaration);
    input.declaration.runtimeActions = input.declaration.runtimeActions.filter(
      (action) => action !== "rollback_to_disabled",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "forbidden-runtime-action") {
    input.declaration = clone(input.declaration);
    input.declaration.runtimeActions = [
      ...input.declaration.runtimeActions,
      "submit_signed_envelope" as never,
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "missing-runtime-package-marker") {
    input.sources.runtime_package_source = input.sources.runtime_package_source!.replaceAll(
      "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY",
      "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BOUNDARY",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "forbidden-runtime-package-network-client") {
    input.sources.runtime_package_source = `${input.sources.runtime_package_source}
      fetch("/token-bootstrap")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input);
  }

  throw new Error(`unknown native local-confirmation runtime package negative fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation runtime package fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet());
});

test("token-bootstrap native local-confirmation runtime package accepts shared declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(await readyEvaluationInput()), {
    status: "native_local_confirmation_runtime_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation runtime package declaration matches server reference", async () => {
  assert.deepEqual(
    await runtimePackage(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration(),
  );
});

test("token-bootstrap native local-confirmation runtime package binds Android iOS and desktop modules", async () => {
  const declaration = await runtimePackage();
  assert.deepEqual(
    declaration.platformUiModules.map((binding) => binding.platform),
    fixtures.required_platforms,
  );
  assert.deepEqual(declaration.runtimeActions, fixtures.required_runtime_actions);
  for (const binding of declaration.platformUiModules) {
    assert.equal(binding.declaration.publicTokenIssuance, "disabled");
    assert.equal(binding.declaration.networkAccess, "forbidden");
    assert.equal(binding.declaration.productionMutation, "forbidden");
    for (const surface of binding.declaration.uiSurfaces) {
      assert.equal(surface.localOnly, true);
      assert.equal(surface.sdkActions.includes("network_request" as never), false);
      assert.equal(surface.sdkActions.includes("submit_signed_envelope" as never), false);
    }
  }
});

test("token-bootstrap native local-confirmation runtime package negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation runtime package rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.packageName = "@phantom/wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.sdkBoundary = {} as never;
  input.declaration.sections = [];
  input.declaration.runtimeActions = [];
  input.declaration.sourceFiles = [];
  input.declaration.packageExports = [];
  input.declaration.platformUiModules[0].declaration = {} as never;
  input.declaration.guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(input));
  assert.equal(statuses.includes("runtime_package_version_mismatch"), true);
  assert.equal(statuses.includes("runtime_package_kind_mismatch"), true);
  assert.equal(statuses.includes("runtime_package_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("sdk_boundary_mismatch"), true);
  assert.equal(statuses.includes("section_missing"), true);
  assert.equal(statuses.includes("runtime_action_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("package_export_missing"), true);
  assert.equal(statuses.includes("platform_ui_module_mismatch"), true);
  assert.equal(statuses.includes("runtime_guard_missing"), true);
});

test("token-bootstrap native local-confirmation runtime package script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-runtime-package"],
    "node scripts/check-token-bootstrap-native-local-confirmation-runtime-package.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-runtime-package.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-runtime-package\.v1\.json/);
  assert.match(scriptSource, /native\/shared\/token-bootstrap\/tokenBootstrapLocalConfirmationRuntimePackage\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage\.js/);
});

test("token-bootstrap native local-confirmation runtime package is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-runtime-package"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-runtime-package preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-runtime-package/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-runtime-package/);
});

test("token-bootstrap native local-confirmation runtime package remains private and does not enable issuance", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-runtime-package"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage"), false);

  const declaration = await runtimePackage();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.guards.noSubmitAction, true);
  assert.equal(declaration.guards.noNetworkRequests, true);
  assert.equal(declaration.guards.noTokenIssuance, true);
  assert.equal(declaration.guards.noBackgroundSigning, true);
});
