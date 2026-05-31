import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet;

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

function retentionBackpressureSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_backpressure_sources: retentionBackpressureSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyTelemetryRedactionHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformRetentionBackpressureHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration;
}

async function retentionBackpressureHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[]> {
  return [
    await loadPlatformRetentionBackpressureHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
    await loadPlatformRetentionBackpressureHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
    await loadPlatformRetentionBackpressureHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionBackpressureHarnesses: await retentionBackpressureHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation: readyTelemetryRedactionHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "payload-telemetry-redaction-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "missing-desktop-retention-backpressure-harness") {
    input.retentionBackpressureHarnesses = input.retentionBackpressureHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "android-retention-order-drift") {
    input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
    input.retentionBackpressureHarnesses[0].retentionCases = [
      input.retentionBackpressureHarnesses[0].retentionCases[1],
      input.retentionBackpressureHarnesses[0].retentionCases[0],
      ...input.retentionBackpressureHarnesses[0].retentionCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "ios-unbounded-payload-count") {
    input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
    input.retentionBackpressureHarnesses[1].retentionCases[0].maxBufferedPayloads = 999;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "desktop-persistent-storage-write") {
    input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
    input.retentionBackpressureHarnesses[2].retentionCases[0].noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "android-export-on-overflow") {
    input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
    input.retentionBackpressureHarnesses[0].retentionCases[0].noExport = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "ios-os-telemetry-on-overflow") {
    input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
    input.retentionBackpressureHarnesses[1].retentionCases[0].noOsTelemetry = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "missing-retention-source-marker") {
    input.sources.retention_backpressure_sources = input.sources.retention_backpressure_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "forbidden-retention-source-disk-queue") {
    input.sources.retention_backpressure_sources = `${input.sources.retention_backpressure_sources}
      diskQueue = "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention/backpressure negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure matches server reference", async () => {
  assert.deepEqual(
    await retentionBackpressureHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure pins bounded local queues", async () => {
  for (const declaration of await retentionBackpressureHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness");
    assert.equal(declaration.telemetryRedactionHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness");
    assert.deepEqual(declaration.retentionCases, fixtures.required_retention_cases);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.retentionScope === "volatile_in_memory_process_only"), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.maxBufferedPayloads === 8 && caseItem.maxPayloadBytes === 1024), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.retentionTtlMs === 300000), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.overflowPolicy === "drop_newest_without_export"), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.backpressureSignal === "deterministic_backpressure_signal"), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.inMemoryOnly && caseItem.boundedRetention), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExport), true);
    assert.equal(declaration.retentionCases.every((caseItem) => caseItem.noOsTelemetry && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionBackpressureHarnesses = clone(input.retentionBackpressureHarnesses);
  input.retentionBackpressureHarnesses[0].v = 2 as never;
  input.retentionBackpressureHarnesses[0].kind = "wrong-kind";
  input.retentionBackpressureHarnesses[0].harnessName = "wrong-name";
  input.retentionBackpressureHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionBackpressureHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionBackpressureHarnesses[0].networkAccess = "allowed";
  input.retentionBackpressureHarnesses[0].productionMutation = "allowed";
  input.retentionBackpressureHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionBackpressureHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionBackpressureHarnesses[0].telemetryRedactionHarness = {} as never;
  input.retentionBackpressureHarnesses[0].retentionCases = [];
  input.retentionBackpressureHarnesses[0].sourceFiles = [];
  input.retentionBackpressureHarnesses[0].bindings = {} as never;
  input.retentionBackpressureHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(input));
  assert.equal(statuses.includes("retention_backpressure_harness_version_mismatch"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_telemetry_redaction_harness_mismatch"), true);
  assert.equal(statuses.includes("retention_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("retention_backpressure_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention/backpressure remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness"), false);

  for (const declaration of await retentionBackpressureHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.boundedInMemoryRetention, true);
    assert.equal(declaration.guards.deterministicDropOnOverflow, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});
