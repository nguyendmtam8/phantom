import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadTtlCleanupExpiry(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration;
}

async function ttlCleanupExpiryHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessDeclaration[]> {
  return [
    await loadTtlCleanupExpiry("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs"),
    await loadTtlCleanupExpiry("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs"),
    await loadTtlCleanupExpiry("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs"),
  ];
}

function readyRetentionReplayOverflowEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpirySourceSnapshot {
  const ttlCleanupExpirySources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_ttl_cleanup_expiry_sources: ttlCleanupExpirySources,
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
    retentionTtlCleanupExpiryHarnesses: await ttlCleanupExpiryHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation:
      readyRetentionReplayOverflowEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryEvaluation> {
  const input = await readyInput();

  if (name === "retention-replay-overflow-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
          status: "overflow_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-retention-ttl-cleanup-expiry-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: input.retentionTtlCleanupExpiryHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-cleanup-order-drift") {
    const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
    cleanupInput[0]!.ttlCleanupExpiryCases = [
      cleanupInput[0]!.ttlCleanupExpiryCases[1]!,
      cleanupInput[0]!.ttlCleanupExpiryCases[0]!,
      ...cleanupInput[0]!.ttlCleanupExpiryCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: cleanupInput,
    });
  }

  if (name === "ios-cleanup-before-ttl") {
    const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
    cleanupInput[1]!.ttlCleanupExpiryCases[0]!.cleanupAfterTtlOnly = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: cleanupInput,
    });
  }

  if (name === "desktop-expired-payload-replay") {
    const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
    cleanupInput[2]!.ttlCleanupExpiryCases[0]!.noExpiredPayloadReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: cleanupInput,
    });
  }

  if (name === "android-export-on-cleanup") {
    const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
    cleanupInput[0]!.ttlCleanupExpiryCases[0]!.noExportOnCleanup = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: cleanupInput,
    });
  }

  if (name === "ios-os-telemetry-on-cleanup") {
    const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
    cleanupInput[1]!.ttlCleanupExpiryCases[0]!.noOsTelemetryOnCleanup = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      retentionTtlCleanupExpiryHarnesses: cleanupInput,
    });
  }

  if (name === "missing-ttl-cleanup-expiry-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_expiry_sources: sourceSnapshot().retention_ttl_cleanup_expiry_sources!.replaceAll(
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
          "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay",
        ),
      }),
    });
  }

  if (name === "forbidden-ttl-cleanup-expiry-source-timer-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      sources: sourceSnapshot({
        retention_ttl_cleanup_expiry_sources: `${sourceSnapshot().retention_ttl_cleanup_expiry_sources}\ntimerHandle: "forbidden"`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry references match platform modules", async () => {
  assert.deepEqual(
    await ttlCleanupExpiryHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry pins deterministic expiry cleanup", async () => {
  for (const declaration of await ttlCleanupExpiryHarnesses()) {
    assert.deepEqual(declaration.ttlCleanupExpiryCases, fixtures.required_ttl_cleanup_expiry_cases);
    for (const cleanup of declaration.ttlCleanupExpiryCases) {
      assert.equal(cleanup.localOnly, true);
      assert.equal(cleanup.boundedInMemory, true);
      assert.equal(cleanup.volatileRetentionOnly, true);
      assert.equal(cleanup.retentionTtlMs, 300000);
      assert.equal(cleanup.ttlClock, "monotonic_local_clock");
      assert.equal(cleanup.cleanupPolicy, "drop_expired_without_export");
      assert.equal(cleanup.cleanupResult, "removed_from_in_memory_ring");
      assert.equal(cleanup.repeatedCleanupResult, "no_op_expired_payload_absent");
      assert.equal(cleanup.deterministicTtlCleanupExpiry, true);
      assert.equal(cleanup.cleanupAfterTtlOnly, true);
      assert.equal(cleanup.expiredPayloadRemoved, true);
      assert.equal(cleanup.repeatedCleanupIdempotent, true);
      assert.equal(cleanup.noExpiredPayloadReplay, true);
      assert.equal(cleanup.noQueueGrowthBeyondCap, true);
      assert.equal(cleanup.noPersistentStorageWrites, true);
      assert.equal(cleanup.noExportOnCleanup, true);
      assert.equal(cleanup.noPlatformOutputOnCleanup, true);
      assert.equal(cleanup.noOsTelemetryOnCleanup, true);
      assert.equal(cleanup.noServerLifecycleMutationOnCleanup, true);
      assert.equal(cleanup.noSilentTrustUpdateOnCleanup, true);
      assert.equal(cleanup.sensitiveFieldsAbsent.includes("account_id"), true);
      assert.equal(cleanup.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const cleanupInput = clone(input.retentionTtlCleanupExpiryHarnesses);
  cleanupInput[0]!.v = 2 as never;
  cleanupInput[0]!.kind = "wrong-kind";
  cleanupInput[0]!.harnessName = "wrong-name";
  cleanupInput[0]!.dependsOnRetentionReplayOverflowHarness = "wrong-dependency";
  cleanupInput[0]!.actionFixtureRef = "wrong-fixture";
  cleanupInput[0]!.networkAccess = "allowed";
  cleanupInput[0]!.productionMutation = "allowed";
  cleanupInput[0]!.persistentStorageWrites = "allowed";
  cleanupInput[0]!.bridgeTransport = "os_telemetry_bridge";
  cleanupInput[0]!.retentionReplayOverflowHarness.kind = "wrong-kind";
  cleanupInput[0]!.ttlCleanupExpiryCases = cleanupInput[0]!.ttlCleanupExpiryCases.slice(1);
  cleanupInput[0]!.ttlCleanupExpiryCases[0]!.noPlatformOutputOnCleanup = false;
  cleanupInput[0]!.ttlCleanupExpiryCases[0]!.noServerLifecycleMutationOnCleanup = false;
  cleanupInput[0]!.ttlCleanupExpiryCases[0]!.noSilentTrustUpdateOnCleanup = false;
  cleanupInput[0]!.ttlCleanupExpiryCases[0]!.noSecrets = false;
  cleanupInput[0]!.ttlCleanupExpiryCases[0]!.sensitiveFieldsAbsent =
    cleanupInput[0]!.ttlCleanupExpiryCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "device_id");
  cleanupInput[0]!.forbiddenTtlCleanupExpiryActions = [];
  cleanupInput[0]!.forbiddenTtlCleanupExpiryFields = [];
  cleanupInput[0]!.sourceFiles = [];
  cleanupInput[0]!.bindings.ttlCleanupExpiryContractRef = "wrong-ref";
  cleanupInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...input,
    retentionTtlCleanupExpiryHarnesses: cleanupInput,
  }));

  assert.equal(statuses.includes("retention_ttl_cleanup_expiry_harness_version_mismatch"), true);
  assert.equal(statuses.includes("retention_ttl_cleanup_expiry_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("retention_ttl_cleanup_expiry_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("retention_replay_overflow_harness_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_case_missing"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_case_order_mismatch"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_platform_output_present"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_silent_trust_update_present"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_secret_present"), true);
  assert.equal(statuses.includes("ttl_cleanup_expiry_redaction_missing"), true);
  assert.equal(statuses.includes("retention_ttl_cleanup_expiry_guard_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const replayOverflowIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]');
  const ttlCleanupIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(replayOverflowIndex, -1);
  assert.notEqual(ttlCleanupIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(replayOverflowIndex < ttlCleanupIndex, true);
  assert.equal(ttlCleanupIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention TTL cleanup\/expiry harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness"), false);
});
