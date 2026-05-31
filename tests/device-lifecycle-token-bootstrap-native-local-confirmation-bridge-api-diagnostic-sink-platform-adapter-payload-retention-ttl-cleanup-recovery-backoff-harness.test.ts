import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet;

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

function ttlCleanupRecoveryBackoffSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_ttl_cleanup_recovery_backoff_sources: ttlCleanupRecoveryBackoffSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyTtlCleanupRecoveryRetryHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTtlCleanupRecoveryBackoffHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration;
}

async function ttlCleanupRecoveryBackoffHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[]> {
  return [
    await loadPlatformTtlCleanupRecoveryBackoffHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryBackoffHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryBackoffHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionTtlCleanupRecoveryBackoffHarnesses: await ttlCleanupRecoveryBackoffHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation: readyTtlCleanupRecoveryRetryHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "ttl-cleanup-recovery-retry-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "missing-desktop-ttl-cleanup-recovery-backoff-harness") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = input.retentionTtlCleanupRecoveryBackoffHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "android-failure-order-drift") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases = [
      input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases[1],
      input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases[0],
      ...input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[1].ttlCleanupRecoveryBackoffCases[0].rollbackTargetState = "challenge_submit_public/enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "desktop-expired-payload-restored") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[2].ttlCleanupRecoveryBackoffCases[0].expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "android-backoff-schedule-drift") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases[0].backoffScheduleMs = [1, 1, 1];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "ios-timer-spin-enabled") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[1].ttlCleanupRecoveryBackoffCases[0].noTimerSpin = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "desktop-signal-amplification-enabled") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[2].ttlCleanupRecoveryBackoffCases[0].noSignalAmplification = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "android-export-on-failure") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases[0].noExportOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "android-export-on-backoff") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases[0].noExportOnBackoff = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "ios-os-telemetry-on-failure") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[1].ttlCleanupRecoveryBackoffCases[0].noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "ios-os-telemetry-on-backoff") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[1].ttlCleanupRecoveryBackoffCases[0].noOsTelemetryOnBackoff = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "desktop-persistence-on-failure") {
    input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    input.retentionTtlCleanupRecoveryBackoffHarnesses[2].ttlCleanupRecoveryBackoffCases[0].noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.retention_ttl_cleanup_recovery_backoff_sources = input.sources.retention_ttl_cleanup_recovery_backoff_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "forbidden-failure-source-timer-handle") {
    input.sources.retention_ttl_cleanup_recovery_backoff_sources = `${input.sources.retention_ttl_cleanup_recovery_backoff_sources}
      timerHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff matches server reference", async () => {
  assert.deepEqual(
    await ttlCleanupRecoveryBackoffHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff pins rollback safety", async () => {
  for (const declaration of await ttlCleanupRecoveryBackoffHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness");
    assert.equal(declaration.ttlCleanupRecoveryRetryHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness");
    assert.deepEqual(declaration.ttlCleanupRecoveryBackoffCases, fixtures.required_ttl_cleanup_recovery_backoff_cases);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.retentionTtlMs === 300000), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.cleanupFailureTrigger === "retry_after_ttl_cleanup_recovery_retry"), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.cleanupBackoffTrigger === "bounded_backoff_after_ttl_cleanup_recovery_retry"), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.backoffPolicy === "bounded_local_backoff_without_timer_spin"), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.maxRetryAttempts === 3), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => JSON.stringify(caseItem.backoffScheduleMs) === JSON.stringify([250, 1000, 5000])), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.maxBackoffMs === 5000), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.retrySuppressedDuringBackoff), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.cleanupFailureRejected && caseItem.rollbackRequired), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.rollbackIdempotent && caseItem.expiredPayloadNotRestored), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.noExpiredPayloadReplay && caseItem.noQueueGrowthBeyondCap), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.noCpuSpin && caseItem.noTimerSpin && caseItem.noSignalAmplification), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExportOnFailure && caseItem.noExportOnBackoff), true);
    assert.equal(declaration.ttlCleanupRecoveryBackoffCases.every((caseItem) => caseItem.noOsTelemetryOnFailure && caseItem.noOsTelemetryOnBackoff && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionTtlCleanupRecoveryBackoffHarnesses = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].v = 2 as never;
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].kind = "wrong-kind";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].harnessName = "wrong-name";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].networkAccess = "allowed";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].productionMutation = "allowed";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryRetryHarness = {} as never;
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].ttlCleanupRecoveryBackoffCases = [];
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].sourceFiles = [];
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].bindings = {} as never;
  input.retentionTtlCleanupRecoveryBackoffHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(input));
  assert.equal(statuses.includes("ttl_cleanup_recovery_backoff_harness_version_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_backoff_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_backoff_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_retry_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("recovery_retry_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness"), false);

  for (const declaration of await ttlCleanupRecoveryBackoffHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.deterministicTtlCleanupRecoveryBackoff, true);
    assert.equal(declaration.guards.boundedLocalBackoff, true);
    assert.equal(declaration.guards.retrySuppressedDuringBackoff, true);
    assert.equal(declaration.guards.expiredPayloadNotRestored, true);
    assert.equal(declaration.guards.noExpiredPayloadReplay, true);
    assert.equal(declaration.guards.noQueueGrowthBeyondCap, true);
    assert.equal(declaration.guards.noCpuSpin, true);
    assert.equal(declaration.guards.noTimerSpin, true);
    assert.equal(declaration.guards.noSignalAmplification, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});



