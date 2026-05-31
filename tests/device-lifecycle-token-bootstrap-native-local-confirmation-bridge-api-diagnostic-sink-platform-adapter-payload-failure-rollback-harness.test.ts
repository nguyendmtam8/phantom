import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet;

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

function failureRollbackSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    failure_rollback_sources: failureRollbackSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyPayloadReplayEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformFailureRollbackHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration;
}

async function failureRollbackHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration[]> {
  return [
    await loadPlatformFailureRollbackHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
    await loadPlatformFailureRollbackHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
    await loadPlatformFailureRollbackHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    failureRollbackHarnesses: await failureRollbackHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: readyPayloadReplayEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "payload-replay-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "missing-desktop-failure-rollback-harness") {
    input.failureRollbackHarnesses = input.failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "android-failure-order-drift") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[0].failureCases = [
      input.failureRollbackHarnesses[0].failureCases[1],
      input.failureRollbackHarnesses[0].failureCases[0],
      ...input.failureRollbackHarnesses[0].failureCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[1].failureCases[0].rollbackTargetState = "challenge_submit_public/enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "desktop-export-on-failure") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[2].failureCases[0].noExportOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "android-os-telemetry-on-failure") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[0].failureCases[0].noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "ios-identifier-on-failure") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[1].failureCases[0].noIdentifierFieldsOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.failure_rollback_sources = input.sources.failure_rollback_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_failure",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "forbidden-failure-source-os-handle") {
    input.sources.failure_rollback_sources = `${input.sources.failure_rollback_sources}
      osTelemetryHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload failure/rollback negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback matches server reference", async () => {
  assert.deepEqual(
    await failureRollbackHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback pins rollback-only duplicate behavior", async () => {
  for (const declaration of await failureRollbackHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness");
    assert.equal(declaration.replayHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness");
    assert.deepEqual(declaration.failureCases, fixtures.required_failure_cases);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.malformedPayloadRejected), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.failedDuplicateRollback), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.rollbackIdempotent), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.dropWithoutExport), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.noOsTelemetryOnFailure), true);
    assert.equal(declaration.failureCases[0].expectedIdempotencyKey.startsWith("tb-diagnostic-sink-payload-idem:"), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
  input.failureRollbackHarnesses[0].v = 2 as never;
  input.failureRollbackHarnesses[0].kind = "wrong-kind";
  input.failureRollbackHarnesses[0].harnessName = "wrong-name";
  input.failureRollbackHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.failureRollbackHarnesses[0].publicTokenIssuance = "enabled";
  input.failureRollbackHarnesses[0].networkAccess = "allowed";
  input.failureRollbackHarnesses[0].productionMutation = "allowed";
  input.failureRollbackHarnesses[0].persistentStorageWrites = "allowed";
  input.failureRollbackHarnesses[0].bridgeTransport = "remote_bridge";
  input.failureRollbackHarnesses[0].replayHarness = {} as never;
  input.failureRollbackHarnesses[0].failureCases = [];
  input.failureRollbackHarnesses[0].sourceFiles = [];
  input.failureRollbackHarnesses[0].bindings = {} as never;
  input.failureRollbackHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(input));
  assert.equal(statuses.includes("failure_rollback_harness_version_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_replay_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness"), false);

  for (const declaration of await failureRollbackHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.malformedPayloadRejected, true);
    assert.equal(declaration.guards.failedDuplicateRollback, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});
