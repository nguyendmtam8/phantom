import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet;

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

function ttlCleanupFailureRollbackSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_ttl_cleanup_failure_rollback_sources: ttlCleanupFailureRollbackSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyTtlCleanupExpiryHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTtlCleanupFailureRollbackHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration;
}

async function ttlCleanupFailureRollbackHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[]> {
  return [
    await loadPlatformTtlCleanupFailureRollbackHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
    await loadPlatformTtlCleanupFailureRollbackHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
    await loadPlatformTtlCleanupFailureRollbackHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionTtlCleanupFailureRollbackHarnesses: await ttlCleanupFailureRollbackHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation: readyTtlCleanupExpiryHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "ttl-cleanup-expiry-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "missing-desktop-ttl-cleanup-failure-rollback-harness") {
    input.retentionTtlCleanupFailureRollbackHarnesses = input.retentionTtlCleanupFailureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "android-failure-order-drift") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases = [
      input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases[1],
      input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases[0],
      ...input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[1].ttlCleanupFailureRollbackCases[0].rollbackTargetState = "challenge_submit_public/enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "desktop-expired-payload-restored") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[2].ttlCleanupFailureRollbackCases[0].expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "android-export-on-failure") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases[0].noExportOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "ios-os-telemetry-on-failure") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[1].ttlCleanupFailureRollbackCases[0].noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "desktop-persistence-on-failure") {
    input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    input.retentionTtlCleanupFailureRollbackHarnesses[2].ttlCleanupFailureRollbackCases[0].noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.retention_ttl_cleanup_failure_rollback_sources = input.sources.retention_ttl_cleanup_failure_rollback_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "forbidden-failure-source-timer-handle") {
    input.sources.retention_ttl_cleanup_failure_rollback_sources = `${input.sources.retention_ttl_cleanup_failure_rollback_sources}
      timerHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention TTL cleanup failure/rollback negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback matches server reference", async () => {
  assert.deepEqual(
    await ttlCleanupFailureRollbackHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback pins rollback safety", async () => {
  for (const declaration of await ttlCleanupFailureRollbackHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness");
    assert.equal(declaration.ttlCleanupExpiryHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness");
    assert.deepEqual(declaration.ttlCleanupFailureRollbackCases, fixtures.required_ttl_cleanup_failure_rollback_cases);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.retentionTtlMs === 300000), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.cleanupFailureTrigger === "ttl_cleanup_expiry_failure_or_partial_cleanup_error"), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.cleanupFailureRejected && caseItem.rollbackRequired), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.rollbackIdempotent && caseItem.expiredPayloadNotRestored), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.noExpiredPayloadReplay && caseItem.noQueueGrowthBeyondCap), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExportOnFailure), true);
    assert.equal(declaration.ttlCleanupFailureRollbackCases.every((caseItem) => caseItem.noOsTelemetryOnFailure && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionTtlCleanupFailureRollbackHarnesses = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
  input.retentionTtlCleanupFailureRollbackHarnesses[0].v = 2 as never;
  input.retentionTtlCleanupFailureRollbackHarnesses[0].kind = "wrong-kind";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].harnessName = "wrong-name";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].networkAccess = "allowed";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].productionMutation = "allowed";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupExpiryHarness = {} as never;
  input.retentionTtlCleanupFailureRollbackHarnesses[0].ttlCleanupFailureRollbackCases = [];
  input.retentionTtlCleanupFailureRollbackHarnesses[0].sourceFiles = [];
  input.retentionTtlCleanupFailureRollbackHarnesses[0].bindings = {} as never;
  input.retentionTtlCleanupFailureRollbackHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(input));
  assert.equal(statuses.includes("ttl_cleanup_failure_rollback_harness_version_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_failure_rollback_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_failure_rollback_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness"), false);

  for (const declaration of await ttlCleanupFailureRollbackHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.deterministicTtlCleanupFailureRollback, true);
    assert.equal(declaration.guards.expiredPayloadNotRestored, true);
    assert.equal(declaration.guards.noExpiredPayloadReplay, true);
    assert.equal(declaration.guards.noQueueGrowthBeyondCap, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});
