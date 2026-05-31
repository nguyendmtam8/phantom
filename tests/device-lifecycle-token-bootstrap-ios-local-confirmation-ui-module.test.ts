import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-ios-local-confirmation-ui-module.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet;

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

function iosModuleSource(): string {
  return readFileSync(
    new URL("../native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift", import.meta.url),
    "utf8",
  );
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    ios_module_source: iosModuleSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE.md", import.meta.url),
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

function readyIosScreenEvaluation() {
  return {
    status: "ios_local_confirmation_screen_prototype_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function iosUiModule(): Promise<DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration> {
  const module = await import("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs");
  assert.equal(typeof module.loadTokenBootstrapIosLocalConfirmationUiModule, "function");
  assert.equal(
    module.loadTokenBootstrapIosLocalConfirmationUiModule(),
    module.TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE,
  );
  return module.TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE as
    DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await iosUiModule(),
    sources: sourceSnapshot(),
    native_local_confirmation_sdk_boundary_evaluation: readySdkBoundaryEvaluation(),
    ios_local_confirmation_screen_evaluation: readyIosScreenEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "sdk-boundary-not-ready") {
    input.native_local_confirmation_sdk_boundary_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "sdk-boundary", status: "runtime_guard_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "ios-screen-not-ready") {
    input.ios_local_confirmation_screen_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "ios-local-confirmation-screen", status: "ios_la_context_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "missing-local-auth-controller") {
    input.declaration = clone(input.declaration);
    input.declaration.uiSurfaces = input.declaration.uiSurfaces.filter(
      (surface) => surface.iosClass !== "LocalAuthenticationController",
    );
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "forbidden-submit-sdk-action") {
    input.declaration = clone(input.declaration);
    input.declaration.uiSurfaces[0].sdkActions = [
      ...input.declaration.uiSurfaces[0].sdkActions,
      "submit_signed_envelope" as never,
    ];
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "missing-swift-marker") {
    input.sources.ios_module_source = input.sources.ios_module_source!.replaceAll(
      "NativeLocalConfirmationSdkBoundary",
      "NativeLocalConfirmationBoundary",
    );
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "forbidden-swift-network-client") {
    input.sources.ios_module_source = `${input.sources.ios_module_source}
      URLSession
    `;
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input);
  }

  throw new Error(`unknown iOS local-confirmation UI module negative fixture case: ${name}`);
}

test("token-bootstrap iOS local-confirmation UI module fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet());
});

test("token-bootstrap iOS local-confirmation UI module accepts iOS stub declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(await readyEvaluationInput()), {
    status: "ios_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap iOS local-confirmation UI module declaration matches server reference", async () => {
  assert.deepEqual(
    await iosUiModule(),
    createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration(),
  );
});

test("token-bootstrap iOS local-confirmation UI module binds Swift surfaces to local SDK actions", async () => {
  const declaration = await iosUiModule();
  assert.deepEqual(
    declaration.uiSurfaces.map((surface) => surface.iosClass),
    fixtures.required_ui_surfaces.map((surface) => surface.iosClass),
  );
  for (const surface of declaration.uiSurfaces) {
    assert.equal(surface.localOnly, true);
    assert.equal(surface.sdkActions.includes("network_request" as never), false);
    assert.equal(surface.sdkActions.includes("submit_signed_envelope" as never), false);
  }
});

test("token-bootstrap iOS local-confirmation UI module negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap iOS local-confirmation UI module rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.platform = "android";
  input.declaration.moduleName = "@phantom/wrong";
  input.declaration.moduleKind = "runtime";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.sdkBoundary = {} as never;
  input.declaration.iosScreen = {} as never;
  input.declaration.sourceFiles = [];
  input.declaration.uiSurfaces[0].localOnly = false;
  input.declaration.guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(input));
  assert.equal(statuses.includes("ios_ui_module_version_mismatch"), true);
  assert.equal(statuses.includes("ios_ui_module_kind_mismatch"), true);
  assert.equal(statuses.includes("ios_platform_mismatch"), true);
  assert.equal(statuses.includes("ios_ui_module_name_mismatch"), true);
  assert.equal(statuses.includes("ios_ui_module_kind_value_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("sdk_boundary_mismatch"), true);
  assert.equal(statuses.includes("ios_screen_mismatch"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("ui_surface_mismatch"), true);
  assert.equal(statuses.includes("runtime_guard_missing"), true);
});

test("token-bootstrap iOS local-confirmation UI module script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-ios-local-confirmation-ui-module"],
    "node scripts/check-token-bootstrap-ios-local-confirmation-ui-module.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-ios-local-confirmation-ui-module.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-ios-local-confirmation-ui-module\.v1\.json/);
  assert.match(scriptSource, /native\/ios\/token-bootstrap\/tokenBootstrapLocalConfirmationUiModule\.mjs/);
  assert.match(scriptSource, /native\/ios\/token-bootstrap\/TokenBootstrapLocalConfirmationModule\.swift/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule\.js/);
});

test("token-bootstrap iOS local-confirmation UI module is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-ios-local-confirmation-ui-module"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap ios-local-confirmation-ui-module preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-ios-local-confirmation-ui-module/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-ios-local-confirmation-ui-module/);
});

test("token-bootstrap iOS local-confirmation UI module remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/ios-local-confirmation-ui-module"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule"), false);

  const declaration = createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.guards.noSubmitAction, true);
  assert.equal(declaration.guards.noNetworkClient, true);
  assert.equal(declaration.guards.noPlaintextTokenRender, true);
  assert.equal(declaration.guards.laContextRequired, true);
  assert.equal(declaration.guards.keychainAccessControlRequired, true);
});
