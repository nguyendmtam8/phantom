import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet;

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

function retentionReplayOverflowSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_replay_overflow_sources: retentionReplayOverflowSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyRetentionBackpressureHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformRetentionReplayOverflowHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration;
}

async function retentionReplayOverflowHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[]> {
  return [
    await loadPlatformRetentionReplayOverflowHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
    await loadPlatformRetentionReplayOverflowHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
    await loadPlatformRetentionReplayOverflowHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionReplayOverflowHarnesses: await retentionReplayOverflowHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation: readyRetentionBackpressureHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "retention-backpressure-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "missing-desktop-retention-replay-overflow-harness") {
    input.retentionReplayOverflowHarnesses = input.retentionReplayOverflowHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "android-overflow-order-drift") {
    input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
    input.retentionReplayOverflowHarnesses[0].replayOverflowCases = [
      input.retentionReplayOverflowHarnesses[0].replayOverflowCases[1],
      input.retentionReplayOverflowHarnesses[0].replayOverflowCases[0],
      ...input.retentionReplayOverflowHarnesses[0].replayOverflowCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "ios-overflow-signal-amplification") {
    input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
    input.retentionReplayOverflowHarnesses[1].replayOverflowCases[0].noSignalAmplification = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "desktop-queue-growth-beyond-cap") {
    input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
    input.retentionReplayOverflowHarnesses[2].replayOverflowCases[0].noQueueGrowthBeyondCap = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "android-export-on-overflow-replay") {
    input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
    input.retentionReplayOverflowHarnesses[0].replayOverflowCases[0].noExport = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "ios-os-telemetry-on-overflow-replay") {
    input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
    input.retentionReplayOverflowHarnesses[1].replayOverflowCases[0].noOsTelemetry = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "missing-replay-overflow-source-marker") {
    input.sources.retention_replay_overflow_sources = input.sources.retention_replay_overflow_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "forbidden-replay-overflow-source-log-amplification") {
    input.sources.retention_replay_overflow_sources = `${input.sources.retention_replay_overflow_sources}
      replayLogFile: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention replay/overflow negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow matches server reference", async () => {
  assert.deepEqual(
    await retentionReplayOverflowHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow pins deterministic overflow replay", async () => {
  for (const declaration of await retentionReplayOverflowHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness");
    assert.equal(declaration.retentionBackpressureHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness");
    assert.deepEqual(declaration.replayOverflowCases, fixtures.required_replay_overflow_cases);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.overflowReplayCount === 3), true);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.firstOverflowResult === caseItem.replayedOverflowResult), true);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.sameBackpressureResult), true);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.noSignalAmplification && caseItem.noQueueGrowthBeyondCap), true);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExport), true);
    assert.equal(declaration.replayOverflowCases.every((caseItem) => caseItem.noOsTelemetry && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionReplayOverflowHarnesses = clone(input.retentionReplayOverflowHarnesses);
  input.retentionReplayOverflowHarnesses[0].v = 2 as never;
  input.retentionReplayOverflowHarnesses[0].kind = "wrong-kind";
  input.retentionReplayOverflowHarnesses[0].harnessName = "wrong-name";
  input.retentionReplayOverflowHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionReplayOverflowHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionReplayOverflowHarnesses[0].networkAccess = "allowed";
  input.retentionReplayOverflowHarnesses[0].productionMutation = "allowed";
  input.retentionReplayOverflowHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionReplayOverflowHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionReplayOverflowHarnesses[0].retentionBackpressureHarness = {} as never;
  input.retentionReplayOverflowHarnesses[0].replayOverflowCases = [];
  input.retentionReplayOverflowHarnesses[0].sourceFiles = [];
  input.retentionReplayOverflowHarnesses[0].bindings = {} as never;
  input.retentionReplayOverflowHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(input));
  assert.equal(statuses.includes("retention_replay_overflow_harness_version_mismatch"), true);
  assert.equal(statuses.includes("retention_replay_overflow_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("retention_replay_overflow_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_mismatch"), true);
  assert.equal(statuses.includes("overflow_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("retention_replay_overflow_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness"), false);

  for (const declaration of await retentionReplayOverflowHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.repeatedOverflowDeterministic, true);
    assert.equal(declaration.guards.noSignalAmplification, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});
