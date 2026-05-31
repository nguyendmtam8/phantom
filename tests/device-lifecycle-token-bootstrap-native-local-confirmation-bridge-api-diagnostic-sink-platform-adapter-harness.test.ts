import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet;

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

function platformAdapterSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    platform_adapter_sources: platformAdapterSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyDiagnosticSinkStubsEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformAdapterHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration;
}

async function platformAdapterHarnessDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessDeclaration[]> {
  return [
    await loadPlatformAdapterHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs"),
    await loadPlatformAdapterHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs"),
    await loadPlatformAdapterHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    platformAdapterHarnesses: await platformAdapterHarnessDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation: readyDiagnosticSinkStubsEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "diagnostic-sink-stubs-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-stubs", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "missing-desktop-platform-adapter-harness") {
    input.platformAdapterHarnesses = input.platformAdapterHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "android-platform-adapter-case-order-drift") {
    input.platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    input.platformAdapterHarnesses[0].adapterCases = [
      input.platformAdapterHarnesses[0].adapterCases[1],
      input.platformAdapterHarnesses[0].adapterCases[0],
      ...input.platformAdapterHarnesses[0].adapterCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "ios-platform-adapter-network-enabled") {
    input.platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    input.platformAdapterHarnesses[1].adapterCases[0].networkTelemetry = "allowed";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "desktop-crash-adapter-allowed") {
    input.platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    input.platformAdapterHarnesses[2].adapterCases[0].crashReportingAdapter = "allowed";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "android-sensitive-field-allowed") {
    input.platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    input.platformAdapterHarnesses[0].adapterCases[0].allowedFields = [
      ...input.platformAdapterHarnesses[0].adapterCases[0].allowedFields,
      "device_id",
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "missing-platform-adapter-source-marker") {
    input.sources.platform_adapter_sources = input.sources.platform_adapter_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_harness",
      "typed_bridge_diagnostic_sink_adapter",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "forbidden-platform-adapter-source-debug-export") {
    input.sources.platform_adapter_sources = `${input.sources.platform_adapter_sources}
      Sentry.captureException(error)
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input);
  }

  throw new Error(`unknown native bridge API diagnostic sink platform adapter harness negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter harness fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness matches server reference", async () => {
  assert.deepEqual(
    await platformAdapterHarnessDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness pins denied platform adapters", async () => {
  for (const declaration of await platformAdapterHarnessDeclarations()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness");
    assert.deepEqual(declaration.adapterCases, fixtures.required_platform_adapter_cases);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.adapterMode === "deny_by_default_platform_adapter"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.defaultAction === "drop_without_export"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.platformOutput === "none"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.networkTelemetry === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.crashReportingAdapter === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.consoleOutput === "forbidden" && caseItem.fileOutput === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.clipboardExport === "forbidden" && caseItem.debugExport === "forbidden"), true);
    assert.equal(declaration.deniedPlatformBindings.length >= 6, true);
    assert.equal(declaration.adapterCases[0].adapterEventName, "token_bootstrap.challenge_read_failure.redacted_sink.platform_adapter_denied");
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
  input.platformAdapterHarnesses[0].v = 2 as never;
  input.platformAdapterHarnesses[0].kind = "wrong-kind";
  input.platformAdapterHarnesses[0].harnessName = "wrong-name";
  input.platformAdapterHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.platformAdapterHarnesses[0].publicTokenIssuance = "enabled";
  input.platformAdapterHarnesses[0].networkAccess = "allowed";
  input.platformAdapterHarnesses[0].productionMutation = "allowed";
  input.platformAdapterHarnesses[0].persistentStorageWrites = "allowed";
  input.platformAdapterHarnesses[0].diagnosticSinkStubs = {} as never;
  input.platformAdapterHarnesses[0].adapterCases = [];
  input.platformAdapterHarnesses[0].deniedPlatformAdapterCategories = [];
  input.platformAdapterHarnesses[0].deniedPlatformBindings = [];
  input.platformAdapterHarnesses[0].sourceFiles = [];
  input.platformAdapterHarnesses[0].bindings = {} as never;
  input.platformAdapterHarnesses[0].guards.noDebugExportAdapter = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(input));
  assert.equal(statuses.includes("platform_adapter_harness_version_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("diagnostic_sink_stubs_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_case_missing"), true);
  assert.equal(statuses.includes("platform_adapter_category_missing"), true);
  assert.equal(statuses.includes("platform_binding_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("platform_adapter_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter harness remains private and denied by default", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = platformAdapterSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("Sentry."), false);
  assert.equal(sources.includes("console.log("), false);
  assert.equal(sources.includes("deviceId:"), false);

  for (const declaration of await platformAdapterHarnessDeclarations()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.adapterCases.some((caseItem) => caseItem.platformOutput !== "none"), false);
    assert.equal(declaration.adapterCases.some((caseItem) => caseItem.crashReportingAdapter !== "forbidden"), false);
  }
});
