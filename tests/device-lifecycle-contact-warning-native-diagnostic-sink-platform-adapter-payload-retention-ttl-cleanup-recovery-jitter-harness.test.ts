import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadRecoveryJitter(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration;
}

async function recoveryBackoffHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessDeclaration[]> {
  return [
    await loadRecoveryJitter("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
    await loadRecoveryJitter("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
    await loadRecoveryJitter("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs"),
  ];
}

function readyRecoveryBackoffEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterSourceSnapshot {
  const backoffSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_ttl_cleanup_recovery_jitter_sources: backoffSources,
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
    retentionTtlCleanupRecoveryJitterHarnesses: await recoveryBackoffHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation:
      readyRecoveryBackoffEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string) {
  const input = await readyInput();

  if (name === "ttl-cleanup-recovery-backoff-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{ component: "ttl-cleanup-recovery-backoff", status: "failure_policy_mismatch", detail: "fixture negative" }],
      },
    });
  }
  if (name === "missing-desktop-ttl-cleanup-recovery-jitter-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses:
        input.retentionTtlCleanupRecoveryJitterHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }
  if (name === "android-backoff-order-drift") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryJitterCases = [
      backoffInput[0]!.ttlCleanupRecoveryJitterCases[1]!,
      backoffInput[0]!.ttlCleanupRecoveryJitterCases[0]!,
      ...backoffInput[0]!.ttlCleanupRecoveryJitterCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "ios-expired-payload-restored") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[1]!.ttlCleanupRecoveryJitterCases[0]!.expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "desktop-timer-spin-enabled") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[2]!.ttlCleanupRecoveryJitterCases[0]!.noTimerSpin = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "android-backoff-schedule-drift") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryJitterCases[0]!.backoffScheduleMs = [1, 1, 1];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "android-jitter-schedule-drift") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryJitterCases[0]!.jitterScheduleMs = [17, 17, 17];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "ios-random-api-enabled") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[1]!.ttlCleanupRecoveryJitterCases[0]!.noRandomApi = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "desktop-wall-clock-fingerprint-enabled") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[2]!.ttlCleanupRecoveryJitterCases[0]!.noWallClockFingerprint = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "android-identifier-derived-jitter-enabled") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryJitterCases[0]!.noIdentifierDerivedJitter = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "android-export-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[0]!.ttlCleanupRecoveryJitterCases[0]!.noExportOnBackoff = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "ios-os-telemetry-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[1]!.ttlCleanupRecoveryJitterCases[0]!.noOsTelemetryOnBackoff = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "desktop-persistence-on-backoff") {
    const backoffInput = clone(input.retentionTtlCleanupRecoveryJitterHarnesses);
    backoffInput[2]!.ttlCleanupRecoveryJitterCases[0]!.noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      retentionTtlCleanupRecoveryJitterHarnesses: backoffInput,
    });
  }
  if (name === "missing-backoff-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_jitter_sources: sourceSnapshot().retention_ttl_cleanup_recovery_jitter_sources!.replaceAll(
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
        ),
      }),
    });
  }
  if (name === "forbidden-backoff-source-timer-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_recovery_jitter_sources:
          `${sourceSnapshot().retention_ttl_cleanup_recovery_jitter_sources}\ntimerHandle: "forbidden"`,
      }),
    });
  }
  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source:
          `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness`,
      }),
    });
  }
  throw new Error(`unknown negative case ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter accepts platform declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter references match platform modules", async () => {
  assert.deepEqual(
    await recoveryBackoffHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter pins bounded backoff safety", async () => {
  for (const declaration of await recoveryBackoffHarnesses()) {
    assert.deepEqual(declaration.ttlCleanupRecoveryJitterCases, fixtures.required_ttl_cleanup_recovery_jitter_cases);
    for (const backoff of declaration.ttlCleanupRecoveryJitterCases) {
      assert.equal(backoff.cleanupFailureTrigger, "retry_after_ttl_cleanup_recovery_backoff");
      assert.equal(backoff.cleanupBackoffTrigger, "bounded_backoff_after_ttl_cleanup_recovery_backoff");
      assert.equal(backoff.cleanupJitterTrigger, "deterministic_jitter_after_ttl_cleanup_recovery_backoff");
      assert.equal(backoff.backoffPolicy, "bounded_local_backoff_without_timer_spin");
      assert.deepEqual(backoff.backoffScheduleMs, [250, 1000, 5000]);
      assert.equal(backoff.maxBackoffMs, 5000);
      assert.equal(backoff.retrySuppressedDuringBackoff, true);
      assert.equal(backoff.noCpuSpin, true);
      assert.equal(backoff.noTimerSpin, true);
      assert.equal(backoff.noSignalAmplification, true);
      assert.equal(backoff.jitterPolicy, "deterministic_local_jitter_without_fingerprintable_timing");
      assert.deepEqual(backoff.jitterScheduleMs, [0, 31, 83]);
      assert.equal(backoff.maxJitterMs, 125);
      assert.equal(backoff.jitterSource, "redacted_retention_case_index_only");
      assert.equal(backoff.noRandomApi, true);
      assert.equal(backoff.noWallClockFingerprint, true);
      assert.equal(backoff.noDeviceFingerprintTiming, true);
      assert.equal(backoff.noNetworkTimingSignal, true);
      assert.equal(backoff.noIdentifierDerivedJitter, true);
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

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const retryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness"]');
  const backoffIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(retryIndex, -1);
  assert.notEqual(backoffIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(retryIndex < backoffIndex, true);
  assert.equal(backoffIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery\/jitter harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness"), false);
});
