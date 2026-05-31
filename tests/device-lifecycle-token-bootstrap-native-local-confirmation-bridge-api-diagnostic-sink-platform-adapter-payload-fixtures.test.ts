import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet;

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

function payloadFixtureSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    payload_fixture_sources: payloadFixtureSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyScenarioHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformPayloadFixtures(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration;
}

async function payloadDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[]> {
  return [
    await loadPlatformPayloadFixtures("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
    await loadPlatformPayloadFixtures("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
    await loadPlatformPayloadFixtures("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    payloadFixtures: await payloadDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation: readyScenarioHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "scenario-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-scenario-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "missing-desktop-payload-fixtures") {
    input.payloadFixtures = input.payloadFixtures.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "android-payload-order-drift") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[0].payloadTrace = [
      input.payloadFixtures[0].payloadTrace[1],
      input.payloadFixtures[0].payloadTrace[0],
      ...input.payloadFixtures[0].payloadTrace.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "ios-adapter-payload-kind-drift") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[1].payloadTrace[0].request.kind = "wrong_request_kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "desktop-identifier-leak") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[2].payloadTrace[0].request.canonical.device_id = "forbidden";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "android-os-handle-leak") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[0].payloadTrace[0].response.canonical.os_telemetry_handle = "forbidden";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "missing-denied-payload-field") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[0].deniedPayloadFields = input.payloadFixtures[0].deniedPayloadFields.filter(
      (field) => field !== "account_id",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "missing-payload-source-marker") {
    input.sources.payload_fixture_sources = input.sources.payload_fixture_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures",
      "typed_bridge_api_diagnostic_sink_adapter_payloads",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "forbidden-payload-source-os-handle") {
    input.sources.payload_fixture_sources = `${input.sources.payload_fixture_sources}
      osTelemetryHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload fixture negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures accept platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures match server reference", async () => {
  assert.deepEqual(
    await payloadDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures preserve redacted drop trace", async () => {
  for (const declaration of await payloadDeclarations()) {
    assert.equal(declaration.fixtureMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures");
    assert.equal(declaration.scenarioHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness");
    assert.deepEqual(declaration.payloadTrace, fixtures.required_payload_trace);
    assert.equal(declaration.payloadTrace.every((step) => step.localOnly), true);
    assert.equal(declaration.payloadTrace.every((step) => step.dropWithoutExport), true);
    assert.equal(declaration.payloadTrace.every((step) => step.platformOutput === "none"), true);
    assert.equal(declaration.payloadTrace[0].request.kind, "redacted_diagnostic_sink_platform_adapter_request");
    assert.equal(declaration.payloadTrace[0].response.kind, "redacted_diagnostic_sink_platform_adapter_drop_response");
    assert.equal(JSON.stringify(declaration.payloadTrace).includes("\"account_id\":"), false);
    assert.equal(JSON.stringify(declaration.payloadTrace).includes("\"os_telemetry_handle\":"), false);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixture negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures reject shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.payloadFixtures = clone(input.payloadFixtures);
  input.payloadFixtures[0].v = 2 as never;
  input.payloadFixtures[0].kind = "wrong-kind";
  input.payloadFixtures[0].fixtureName = "wrong-name";
  input.payloadFixtures[0].currentServerState = "challenge_submit_public/enabled";
  input.payloadFixtures[0].publicTokenIssuance = "enabled";
  input.payloadFixtures[0].networkAccess = "allowed";
  input.payloadFixtures[0].productionMutation = "allowed";
  input.payloadFixtures[0].persistentStorageWrites = "allowed";
  input.payloadFixtures[0].scenarioHarness = {} as never;
  input.payloadFixtures[0].payloadTrace = [];
  input.payloadFixtures[0].deniedPayloadFields = [];
  input.payloadFixtures[0].sourceFiles = [];
  input.payloadFixtures[0].bindings = {} as never;
  input.payloadFixtures[0].guards.noOsTelemetryHandles = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(input));
  assert.equal(statuses.includes("payload_fixtures_version_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_kind_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("scenario_harness_mismatch"), true);
  assert.equal(statuses.includes("payload_trace_missing"), true);
  assert.equal(statuses.includes("denied_payload_field_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("payload_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixture script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures are visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures remain private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures"), false);

  for (const declaration of await payloadDeclarations()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.noNetworkRequests, true);
    assert.equal(declaration.guards.noTokenIssuance, true);
    assert.equal(declaration.guards.noSecrets, true);
    assert.equal(declaration.guards.noIdentifiers, true);
    assert.equal(declaration.guards.noOsTelemetryHandles, true);
  }
});
