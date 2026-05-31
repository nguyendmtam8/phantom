import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadRecoveryBackoff(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration;
}

async function recoveryBackoffHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessDeclaration[]> {
  return [
    await loadRecoveryBackoff("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
    await loadRecoveryBackoff("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
    await loadRecoveryBackoff("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs"),
  ];
}

function readyRecoveryRetryEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffSourceSnapshot {
  const backoffSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_ttl_cleanup_recovery_backoff_sources: backoffSources,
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
    retentionTtlCleanupRecoveryBackoffHarnesses: await recoveryBackoffHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation:
      readyRecoveryRetryEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string) {
  const input = await readyInput();

  if (name === "ttl-cleanup-recovery-retry-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{ component: "ttl-cleanup-recovery-retry", status: "failure_policy_mismatch", detail: "fixture negative" }],
      },
    });
  }
  if (name === "missing-desktop-ttl-cleanup-recovery-backoff-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses:
        input.retentionTtlCleanupRecoveryBackoffHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }
  if (name === "android-backoff-order-drift") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryBackoffCases = [
      backoffInput[0]!.ttlCleanupRecoveryBackoffCases[1]!,
      backoffInput[0]!.ttlCleanupRecoveryBackoffCases[0]!,
      ...backoffInput[0]!.ttlCleanupRecoveryBackoffCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "ios-expired-payload-restored") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[1]!.ttlCleanupRecoveryBackoffCases[0]!.expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "desktop-timer-spin-enabled") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[2]!.ttlCleanupRecoveryBackoffCases[0]!.noTimerSpin = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "android-backoff-schedule-drift") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryBackoffCases[0]!.backoffScheduleMs = [1, 1, 1];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "android-export-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryBackoffCases[0]!.noExportOnBackoff = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "ios-os-telemetry-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[1]!.ttlCleanupRecoveryBackoffCases[0]!.noOsTelemetryOnBackoff = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "desktop-persistence-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryBackoffHarnesses);
    backoffInput[2]!.ttlCleanupRecoveryBackoffCases[0]!.noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      retentionTtlCleanupRecoveryBackoffHarnesses: backoffInput,
    });
  }
  if (name === "missing-backoff-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_backoff_sources: sourceSnapshot().retention_ttl_cleanup_recovery_backoff_sources!.replaceAll(
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
        ),
      }),
    });
  }
  if (name === "forbidden-backoff-source-timer-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_backoff_sources:
          `${sourceSnapshot().retention_ttl_cleanup_recovery_backoff_sources}\ntimerHandle: "forbidden"`,
      }),
    });
  }
  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source:
          `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness`,
      }),
    });
  }
  throw new Error(`unknown negative case ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff accepts platform declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff references match platform modules", async () => {
  assert.deepEqual(
    await recoveryBackoffHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff pins bounded backoff safety", async () => {
  for (const declaration of await recoveryBackoffHarnesses()) {
    assert.deepEqual(declaration.ttlCleanupRecoveryBackoffCases, fixtures.required_ttl_cleanup_recovery_backoff_cases);
    for (const backoff of declaration.ttlCleanupRecoveryBackoffCases) {
      assert.equal(backoff.cleanupFailureTrigger, "retry_after_ttl_cleanup_recovery_retry");
      assert.equal(backoff.cleanupBackoffTrigger, "bounded_backoff_after_ttl_cleanup_recovery_retry");
      assert.equal(backoff.backoffPolicy, "bounded_local_backoff_without_timer_spin");
      assert.deepEqual(backoff.backoffScheduleMs, [250, 1000, 5000]);
      assert.equal(backoff.maxBackoffMs, 5000);
      assert.equal(backoff.retrySuppressedDuringBackoff, true);
      assert.equal(backoff.noCpuSpin, true);
      assert.equal(backoff.noTimerSpin, true);
      assert.equal(backoff.noSignalAmplification, true);
      assert.equal(backoff.noPersistentStorageWrites, true);
      assert.equal(backoff.noExportOnFailure, true);
      assert.equal(backoff.noExportOnBackoff, true);
      assert.equal(backoff.noPlatformOutputOnBackoff, true);
      assert.equal(backoff.noOsTelemetryOnBackoff, true);
      assert.equal(backoff.noServerLifecycleMutationOnBackoff, true);
      assert.equal(backoff.noSilentTrustUpdateOnBackoff, true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const retryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness"]');
  const backoffIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(retryIndex, -1);
  assert.notEqual(backoffIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(retryIndex < backoffIndex, true);
  assert.equal(backoffIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery\/backoff harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness"), false);
});
