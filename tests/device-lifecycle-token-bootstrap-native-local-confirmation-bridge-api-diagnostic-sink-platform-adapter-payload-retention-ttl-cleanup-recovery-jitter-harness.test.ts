import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet;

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

function ttlCleanupRecoveryJitterSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    retention_ttl_cleanup_recovery_jitter_sources: ttlCleanupRecoveryJitterSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyTtlCleanupRecoveryBackoffHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTtlCleanupRecoveryJitterHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration;
}

async function ttlCleanupRecoveryJitterHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[]> {
  return [
    await loadPlatformTtlCleanupRecoveryJitterHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryJitterHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
    await loadPlatformTtlCleanupRecoveryJitterHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    retentionTtlCleanupRecoveryJitterHarnesses: await ttlCleanupRecoveryJitterHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation: readyTtlCleanupRecoveryBackoffHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "ttl-cleanup-recovery-backoff-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "missing-desktop-ttl-cleanup-recovery-jitter-harness") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = input.retentionTtlCleanupRecoveryJitterHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-failure-order-drift") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases = [
      input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[1],
      input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0],
      ...input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[1].ttlCleanupRecoveryJitterCases[0].rollbackTargetState = "challenge_submit_public/enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "desktop-expired-payload-restored") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[2].ttlCleanupRecoveryJitterCases[0].expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-backoff-schedule-drift") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0].backoffScheduleMs = [1, 1, 1];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "ios-timer-spin-enabled") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[1].ttlCleanupRecoveryJitterCases[0].noTimerSpin = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "desktop-signal-amplification-enabled") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[2].ttlCleanupRecoveryJitterCases[0].noSignalAmplification = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-jitter-schedule-drift") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0].jitterScheduleMs = [17, 17, 17];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "ios-random-api-enabled") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[1].ttlCleanupRecoveryJitterCases[0].noRandomApi = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "desktop-wall-clock-fingerprint-enabled") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[2].ttlCleanupRecoveryJitterCases[0].noWallClockFingerprint = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-identifier-derived-jitter-enabled") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0].noIdentifierDerivedJitter = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-export-on-failure") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0].noExportOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "android-export-on-backoff") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases[0].noExportOnBackoff = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "ios-os-telemetry-on-failure") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[1].ttlCleanupRecoveryJitterCases[0].noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "ios-os-telemetry-on-backoff") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[1].ttlCleanupRecoveryJitterCases[0].noOsTelemetryOnBackoff = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "desktop-persistence-on-failure") {
    input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    input.retentionTtlCleanupRecoveryJitterHarnesses[2].ttlCleanupRecoveryJitterCases[0].noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.retention_ttl_cleanup_recovery_jitter_sources = input.sources.retention_ttl_cleanup_recovery_jitter_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "forbidden-failure-source-timer-handle") {
    input.sources.retention_ttl_cleanup_recovery_jitter_sources = `${input.sources.retention_ttl_cleanup_recovery_jitter_sources}
      timerHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter matches server reference", async () => {
  assert.deepEqual(
    await ttlCleanupRecoveryJitterHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter pins rollback safety", async () => {
  for (const declaration of await ttlCleanupRecoveryJitterHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness");
    assert.equal(declaration.ttlCleanupRecoveryBackoffHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness");
    assert.deepEqual(declaration.ttlCleanupRecoveryJitterCases, fixtures.required_ttl_cleanup_recovery_jitter_cases);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.retentionTtlMs === 300000), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.cleanupFailureTrigger === "retry_after_ttl_cleanup_recovery_backoff"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.cleanupBackoffTrigger === "bounded_backoff_after_ttl_cleanup_recovery_backoff"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.cleanupJitterTrigger === "deterministic_jitter_after_ttl_cleanup_recovery_backoff"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.backoffPolicy === "bounded_local_backoff_without_timer_spin"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.maxRetryAttempts === 3), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => JSON.stringify(caseItem.backoffScheduleMs) === JSON.stringify([250, 1000, 5000])), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.maxBackoffMs === 5000), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.jitterPolicy === "deterministic_local_jitter_without_fingerprintable_timing"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => JSON.stringify(caseItem.jitterScheduleMs) === JSON.stringify([0, 31, 83])), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.maxJitterMs === 125), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.jitterSource === "redacted_retention_case_index_only"), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.retrySuppressedDuringBackoff), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.cleanupFailureRejected && caseItem.rollbackRequired), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.rollbackIdempotent && caseItem.expiredPayloadNotRestored), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noExpiredPayloadReplay && caseItem.noQueueGrowthBeyondCap), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noCpuSpin && caseItem.noTimerSpin && caseItem.noSignalAmplification), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noRandomApi && caseItem.noWallClockFingerprint), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noDeviceFingerprintTiming && caseItem.noNetworkTimingSignal && caseItem.noIdentifierDerivedJitter), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noPersistentStorageWrites && caseItem.noExportOnFailure && caseItem.noExportOnBackoff), true);
    assert.equal(declaration.ttlCleanupRecoveryJitterCases.every((caseItem) => caseItem.noOsTelemetryOnFailure && caseItem.noOsTelemetryOnBackoff && caseItem.noTokenIssuance), true);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.retentionTtlCleanupRecoveryJitterHarnesses = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].v = 2 as never;
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].kind = "wrong-kind";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].harnessName = "wrong-name";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].publicTokenIssuance = "enabled";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].networkAccess = "allowed";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].productionMutation = "allowed";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].persistentStorageWrites = "allowed";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].bridgeTransport = "remote_bridge";
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryBackoffHarness = {} as never;
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].ttlCleanupRecoveryJitterCases = [];
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].sourceFiles = [];
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].bindings = {} as never;
  input.retentionTtlCleanupRecoveryJitterHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(input));
  assert.equal(statuses.includes("ttl_cleanup_recovery_jitter_harness_version_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_jitter_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_jitter_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("ttl_cleanup_recovery_backoff_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("recovery_backoff_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness"), false);

  for (const declaration of await ttlCleanupRecoveryJitterHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.deterministicTtlCleanupRecoveryJitter, true);
    assert.equal(declaration.guards.boundedLocalBackoff, true);
    assert.equal(declaration.guards.deterministicLocalJitter, true);
    assert.equal(declaration.guards.retrySuppressedDuringBackoff, true);
    assert.equal(declaration.guards.expiredPayloadNotRestored, true);
    assert.equal(declaration.guards.noExpiredPayloadReplay, true);
    assert.equal(declaration.guards.noQueueGrowthBeyondCap, true);
    assert.equal(declaration.guards.noCpuSpin, true);
    assert.equal(declaration.guards.noTimerSpin, true);
    assert.equal(declaration.guards.noSignalAmplification, true);
    assert.equal(declaration.guards.noRandomApi, true);
    assert.equal(declaration.guards.noWallClockFingerprint, true);
    assert.equal(declaration.guards.noDeviceFingerprintTiming, true);
    assert.equal(declaration.guards.noNetworkTimingSignal, true);
    assert.equal(declaration.guards.noIdentifierDerivedJitter, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});



