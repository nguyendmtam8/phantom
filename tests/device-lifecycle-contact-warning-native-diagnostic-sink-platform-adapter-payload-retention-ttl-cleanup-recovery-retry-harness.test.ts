import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetrySourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadRecoveryRetry(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration;
}

async function recoveryRetryHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessDeclaration[]> {
  return [
    await loadRecoveryRetry("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
    await loadRecoveryRetry("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
    await loadRecoveryRetry("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs"),
  ];
}

function readyFailureRollbackEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetrySourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetrySourceSnapshot {
  const recoverySources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_ttl_cleanup_recovery_retry_sources: recoverySources,
    current_public_server_source: read("src/api/server.ts"),
    protocol_document_source: read("docs/PROTOCOL.md"),
    security_model_source: read("docs/SECURITY_MODEL.md"),
    verify_script_source: read("scripts/verify.js"),
    ci_workflow_source: read(".github/workflows/verify.yml"),
    deploy_script_source: read("scripts/deploy.sh"),
    ...overrides,
  };
}

async function readyInput() {
  return {
    retentionTtlCleanupRecoveryRetryHarnesses: await recoveryRetryHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation:
      readyFailureRollbackEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string) {
  const input = await readyInput();

  if (name === "ttl-cleanup-failure-rollback-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{ component: "ttl-cleanup-failure-rollback", status: "failure_policy_mismatch", detail: "fixture negative" }],
      },
    });
  }
  if (name === "missing-desktop-ttl-cleanup-recovery-retry-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses:
        input.retentionTtlCleanupRecoveryRetryHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }
  if (name === "android-recovery-order-drift") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[0]!.ttlCleanupRecoveryRetryCases = [
      retryInput[0]!.ttlCleanupRecoveryRetryCases[1]!,
      retryInput[0]!.ttlCleanupRecoveryRetryCases[0]!,
      ...retryInput[0]!.ttlCleanupRecoveryRetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "ios-expired-payload-restored") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[1]!.ttlCleanupRecoveryRetryCases[0]!.expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "desktop-expired-payload-replay") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[2]!.ttlCleanupRecoveryRetryCases[0]!.noExpiredPayloadReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "android-export-on-retry-failure") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[0]!.ttlCleanupRecoveryRetryCases[0]!.noExportOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "ios-os-telemetry-on-retry-failure") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[1]!.ttlCleanupRecoveryRetryCases[0]!.noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "desktop-persistence-on-retry-failure") {
    const retryInput = clone(input.retentionTtlCleanupRecoveryRetryHarnesses);
    retryInput[2]!.ttlCleanupRecoveryRetryCases[0]!.noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      retentionTtlCleanupRecoveryRetryHarnesses: retryInput,
    });
  }
  if (name === "missing-recovery-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_retry_sources: sourceSnapshot().retention_ttl_cleanup_recovery_retry_sources!.replaceAll(
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
        ),
      }),
    });
  }
  if (name === "forbidden-recovery-source-timer-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_retry_sources:
          `${sourceSnapshot().retention_ttl_cleanup_recovery_retry_sources}\ntimerHandle: "forbidden"`,
      }),
    });
  }
  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source:
          `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness`,
      }),
    });
  }
  throw new Error(`unknown negative case ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry accepts platform declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry references match platform modules", async () => {
  assert.deepEqual(
    await recoveryRetryHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry pins retry safety", async () => {
  for (const declaration of await recoveryRetryHarnesses()) {
    assert.deepEqual(declaration.ttlCleanupRecoveryRetryCases, fixtures.required_ttl_cleanup_recovery_retry_cases);
    for (const retry of declaration.ttlCleanupRecoveryRetryCases) {
      assert.equal(retry.cleanupFailureTrigger, "retry_after_ttl_cleanup_failure_rollback");
      assert.equal(retry.failureResult, "cleanup_rejected_and_rolled_back_locally");
      assert.equal(retry.retryPolicy, "retry_only_after_reloading_ttl_expiry_case");
      assert.equal(retry.deterministicTtlCleanupRecoveryRetry, true);
      assert.equal(retry.rollbackRequired, true);
      assert.equal(retry.rollbackIdempotent, true);
      assert.equal(retry.expiredPayloadNotRestored, true);
      assert.equal(retry.noExpiredPayloadReplay, true);
      assert.equal(retry.noQueueGrowthBeyondCap, true);
      assert.equal(retry.noPersistentStorageWrites, true);
      assert.equal(retry.noExportOnFailure, true);
      assert.equal(retry.noPlatformOutputOnFailure, true);
      assert.equal(retry.noOsTelemetryOnFailure, true);
      assert.equal(retry.noServerLifecycleMutationOnFailure, true);
      assert.equal(retry.noSilentTrustUpdateOnFailure, true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const rollbackIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]');
  const retryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(rollbackIndex, -1);
  assert.notEqual(retryIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(rollbackIndex < retryIndex, true);
  assert.equal(retryIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery\/retry harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness"), false);
});
