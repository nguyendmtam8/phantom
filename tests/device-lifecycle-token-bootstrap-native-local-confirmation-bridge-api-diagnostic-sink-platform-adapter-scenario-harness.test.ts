import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet;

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

function scenarioHarnessSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    scenario_harness_sources: scenarioHarnessSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyPlatformAdapterHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadScenarioHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration;
}

async function scenarioHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[]> {
  return [
    await loadScenarioHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
    await loadScenarioHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
    await loadScenarioHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    scenarioHarnesses: await scenarioHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_evaluation: readyPlatformAdapterHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "platform-adapter-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "missing-ios-scenario-harness") {
    input.scenarioHarnesses = input.scenarioHarnesses.filter((declaration) => declaration.platform !== "ios");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "android-platform-adapter-harness-drift") {
    input.scenarioHarnesses = clone(input.scenarioHarnesses);
    input.scenarioHarnesses[0].platformAdapterHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "ios-scenario-trace-order-drift") {
    input.scenarioHarnesses = clone(input.scenarioHarnesses);
    input.scenarioHarnesses[1].scenarioTrace = [
      input.scenarioHarnesses[1].scenarioTrace[1],
      input.scenarioHarnesses[1].scenarioTrace[0],
      ...input.scenarioHarnesses[1].scenarioTrace.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "desktop-os-telemetry-side-effect") {
    input.scenarioHarnesses = clone(input.scenarioHarnesses);
    input.scenarioHarnesses[2].scenarioTrace[0].osTelemetrySideEffects = "allowed";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "android-sensitive-field-allowed") {
    input.scenarioHarnesses = clone(input.scenarioHarnesses);
    input.scenarioHarnesses[0].scenarioTrace[0].allowedFields = [
      ...input.scenarioHarnesses[0].scenarioTrace[0].allowedFields,
      "device_id",
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "missing-denied-scenario-output") {
    input.scenarioHarnesses = clone(input.scenarioHarnesses);
    input.scenarioHarnesses[0].deniedScenarioOutputs = input.scenarioHarnesses[0].deniedScenarioOutputs.filter(
      (output) => output !== "os_crash_reporting_call",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "missing-scenario-source-marker") {
    input.sources.scenario_harness_sources = input.sources.scenario_harness_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_scenario_harness",
      "typed_bridge_api_diagnostic_sink_adapter_trace",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "forbidden-scenario-crash-client") {
    input.sources.scenario_harness_sources = `${input.sources.scenario_harness_sources}
      Sentry.captureException(error)
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input);
  }

  throw new Error(`unknown native bridge API diagnostic sink platform adapter scenario harness negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness matches server reference", async () => {
  assert.deepEqual(
    await scenarioHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness pins drop-without-export trace", async () => {
  for (const declaration of await scenarioHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness");
    assert.equal(declaration.platformAdapterHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness");
    assert.deepEqual(declaration.scenarioTrace, fixtures.required_scenario_trace);
    assert.equal(declaration.scenarioTrace.every((step) => step.adapterCall === "accept_redacted_diagnostic_sink_event"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.outcome === "dropped_without_export"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.platformOutput === "none"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.osTelemetrySideEffects === "forbidden"), true);
    assert.equal(declaration.scenarioTrace[0].scenarioEventName.endsWith(".scenario_trace"), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.scenarioHarnesses = clone(input.scenarioHarnesses);
  input.scenarioHarnesses[0].v = 2 as never;
  input.scenarioHarnesses[0].kind = "wrong-kind";
  input.scenarioHarnesses[0].harnessName = "wrong-name";
  input.scenarioHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.scenarioHarnesses[0].publicTokenIssuance = "enabled";
  input.scenarioHarnesses[0].networkAccess = "allowed";
  input.scenarioHarnesses[0].productionMutation = "allowed";
  input.scenarioHarnesses[0].persistentStorageWrites = "allowed";
  input.scenarioHarnesses[0].platformAdapterHarness = {} as never;
  input.scenarioHarnesses[0].scenarioTrace = [];
  input.scenarioHarnesses[0].deniedScenarioOutputs = [];
  input.scenarioHarnesses[0].sourceFiles = [];
  input.scenarioHarnesses[0].bindings = {} as never;
  input.scenarioHarnesses[0].guards.noOsTelemetrySideEffects = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterScenarioHarness(input));
  assert.equal(statuses.includes("scenario_harness_version_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("platform_adapter_harness_mismatch"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("denied_scenario_output_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("scenario_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter scenario harness remains private and denied by default", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = scenarioHarnessSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("Sentry."), false);
  assert.equal(sources.includes("console.log("), false);
  assert.equal(sources.includes("deviceId:"), false);

  for (const declaration of await scenarioHarnesses()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.scenarioTrace.some((step) => step.platformOutput !== "none"), false);
    assert.equal(declaration.scenarioTrace.some((step) => step.osTelemetrySideEffects !== "forbidden"), false);
  }
});
