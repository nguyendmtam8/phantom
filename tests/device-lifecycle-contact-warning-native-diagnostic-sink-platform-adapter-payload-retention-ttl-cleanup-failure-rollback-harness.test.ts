import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadFailureRollback(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration;
}

async function failureRollbackHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessDeclaration[]> {
  return [
    await loadFailureRollback("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
    await loadFailureRollback("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
    await loadFailureRollback("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs"),
  ];
}

function readyTtlCleanupExpiryEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackSourceSnapshot {
  const failureSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_ttl_cleanup_failure_rollback_sources: failureSources,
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
    retentionTtlCleanupFailureRollbackHarnesses: await failureRollbackHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation:
      readyTtlCleanupExpiryEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string) {
  const input = await readyInput();

  if (name === "ttl-cleanup-expiry-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{ component: "ttl-cleanup-expiry", status: "ttl_cleanup_expiry_case_mismatch", detail: "fixture negative" }],
      },
    });
  }
  if (name === "missing-desktop-ttl-cleanup-failure-rollback-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses:
        input.retentionTtlCleanupFailureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }
  if (name === "android-failure-order-drift") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[0]!.ttlCleanupFailureRollbackCases = [
      failureInput[0]!.ttlCleanupFailureRollbackCases[1]!,
      failureInput[0]!.ttlCleanupFailureRollbackCases[0]!,
      ...failureInput[0]!.ttlCleanupFailureRollbackCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "ios-partial-cleanup-not-rolled-back") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[1]!.ttlCleanupFailureRollbackCases[0]!.partialCleanupRolledBack = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "desktop-expired-payload-restored") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[2]!.ttlCleanupFailureRollbackCases[0]!.expiredPayloadNotRestored = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "android-export-on-failure") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[0]!.ttlCleanupFailureRollbackCases[0]!.noExportOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "ios-os-telemetry-on-failure") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[1]!.ttlCleanupFailureRollbackCases[0]!.noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "desktop-persistence-on-failure") {
    const failureInput = clone(input.retentionTtlCleanupFailureRollbackHarnesses);
    failureInput[2]!.ttlCleanupFailureRollbackCases[0]!.noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      retentionTtlCleanupFailureRollbackHarnesses: failureInput,
    });
  }
  if (name === "missing-failure-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_failure_rollback_sources: sourceSnapshot().retention_ttl_cleanup_failure_rollback_sources!.replaceAll(
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
        ),
      }),
    });
  }
  if (name === "forbidden-failure-source-timer-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_failure_rollback_sources:
          `${sourceSnapshot().retention_ttl_cleanup_failure_rollback_sources}\ntimerHandle: "forbidden"`,
      }),
    });
  }
  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source:
          `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness`,
      }),
    });
  }
  throw new Error(`unknown negative case ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback accepts platform declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback references match platform modules", async () => {
  assert.deepEqual(
    await failureRollbackHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback pins rollback safety", async () => {
  for (const declaration of await failureRollbackHarnesses()) {
    assert.deepEqual(declaration.ttlCleanupFailureRollbackCases, fixtures.required_ttl_cleanup_failure_rollback_cases);
    for (const failure of declaration.ttlCleanupFailureRollbackCases) {
      assert.equal(failure.cleanupFailureTrigger, "ttl_cleanup_expiry_failure_or_partial_cleanup_error");
      assert.equal(failure.failureResult, "cleanup_rejected_and_rolled_back_locally");
      assert.equal(failure.rollbackRequired, true);
      assert.equal(failure.rollbackIdempotent, true);
      assert.equal(failure.partialCleanupRolledBack, true);
      assert.equal(failure.expiredPayloadNotRestored, true);
      assert.equal(failure.noExpiredPayloadReplay, true);
      assert.equal(failure.noQueueGrowthBeyondCap, true);
      assert.equal(failure.noPersistentStorageWrites, true);
      assert.equal(failure.noExportOnFailure, true);
      assert.equal(failure.noPlatformOutputOnFailure, true);
      assert.equal(failure.noOsTelemetryOnFailure, true);
      assert.equal(failure.noServerLifecycleMutationOnFailure, true);
      assert.equal(failure.noSilentTrustUpdateOnFailure, true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const expiryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]');
  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(expiryIndex, -1);
  assert.notEqual(failureIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(expiryIndex < failureIndex, true);
  assert.equal(failureIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure\/rollback harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness"), false);
});
