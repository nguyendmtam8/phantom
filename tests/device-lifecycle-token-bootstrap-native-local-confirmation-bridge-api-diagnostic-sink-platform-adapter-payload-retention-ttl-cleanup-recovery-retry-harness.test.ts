import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet;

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

function ttlCleanupRecoveryRetrySources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_ttl_cleanup_recovery_retry_sources: ttlCleanupRecoveryRetrySources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyTtlCleanupFailureRollbackHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTtlCleanupRecoveryRetryHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration;
}

async function ttlCleanupRecoveryRetryHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration[]> {
  return [
    await loadPlatformTtlCleanupRecoveryRetryHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryRetryHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryRetryHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionTtlCleanupRecoveryRetryHarnesses: await ttlCleanupRecoveryRetryHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: readyTtlCleanupFailureRollbackHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "ttl-cleanup-failure-rollback-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "missing-desktop-ttl-cleanup-recovery-retry-harness") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = input.retentionTtlCleanupRecoveryRetryHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "android-failure-order-drift") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases = [
      input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases[1],
      input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases[0],
      ...input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[1].ttlCleanupRecoveryRetryCases[0].rollbackTargetState = "challenge_submit_public/enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "desktop-expired-payload-restored") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[2].ttlCleanupRecoveryRetryCases[0].expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "android-export-on-failure") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases[0].noExportOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "ios-os-telemetry-on-failure") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[1].ttlCleanupRecoveryRetryCases[0].noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "desktop-persistence-on-failure") {
    input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    input.retentionTtlCleanupRecoveryRetryHarnesses[2].ttlCleanupRecoveryRetryCases[0].noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.retention_ttl_cleanup_recovery_retry_sources = input.sources.retention_ttl_cleanup_recovery_retry_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "forbidden-failure-source-timer-handle") {
    input.sources.retention_ttl_cleanup_recovery_retry_sources = `${input.sources.retention_ttl_cleanup_recovery_retry_sources}
      timerHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention TTL cleanup recovery/retry negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry matches server reference", async () => {
  assert.deepEqual(
    await ttlCleanupRecoveryRetryHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry pins rollback safety", async () => {
  for (const declaration of await ttlCleanupRecoveryRetryHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness");
    assert.equal(declaration.ttlCleanupFailureRollbackHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness");
    assert.deepEqual(declaration.ttlCleanupRecoveryRetryCases, fixtures.required_ttl_cleanup_recovery_retry_cases);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.retentionTtlMs === 300000), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.cleanupFailureTrigger === "retry_after_ttl_cleanup_failure_rollback"), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.cleanupFailureRejected && caseItem.rollbackRequired), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.rollbackIdempotent && caseItem.expiredPayloadNotRestored), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.noExpiredPayloadReplay && caseItem.noQueueGrowthBeyondCap), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExportOnFailure), true);
    assert.equal(declaration.ttlCleanupRecoveryRetryCases.every((caseItem) => caseItem.noOsTelemetryOnFailure && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionTtlCleanupRecoveryRetryHarnesses = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].v = 2 as never;
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].kind = "wrong-kind";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].harnessName = "wrong-name";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].networkAccess = "allowed";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].productionMutation = "allowed";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupFailureRollbackHarness = {} as never;
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].ttlCleanupRecoveryRetryCases = [];
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].sourceFiles = [];
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].bindings = {} as never;
  input.retentionTtlCleanupRecoveryRetryHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(input));
  assert.equal(statuses.includes("ttl_cleanup_recovery_retry_harness_version_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_retry_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_retry_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("ttl_cleanup_failure_rollback_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness"), false);

  for (const declaration of await ttlCleanupRecoveryRetryHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.deterministicTtlCleanupRecoveryRetry, true);
    assert.equal(declaration.guards.expiredPayloadNotRestored, true);
    assert.equal(declaration.guards.noExpiredPayloadReplay, true);
    assert.equal(declaration.guards.noQueueGrowthBeyondCap, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});



