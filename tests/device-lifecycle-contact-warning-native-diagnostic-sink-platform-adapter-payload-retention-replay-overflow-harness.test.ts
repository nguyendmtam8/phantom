import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadReplayOverflow(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration;
}

async function replayOverflowHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessDeclaration[]> {
  return [
    await loadReplayOverflow("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
    await loadReplayOverflow("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
    await loadReplayOverflow("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs"),
  ];
}

function readyRetentionBackpressureEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowSourceSnapshot {
  const replayOverflowSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_replay_overflow_sources: replayOverflowSources,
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
    retentionReplayOverflowHarnesses: await replayOverflowHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation:
      readyRetentionBackpressureEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowEvaluation> {
  const input = await readyInput();

  if (name === "retention-backpressure-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness",
          status: "retention_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-retention-replay-overflow-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: input.retentionReplayOverflowHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-overflow-order-drift") {
    const replayInput = clone(input.retentionReplayOverflowHarnesses);
    replayInput[0]!.replayOverflowCases = [
      replayInput[0]!.replayOverflowCases[1]!,
      replayInput[0]!.replayOverflowCases[0]!,
      ...replayInput[0]!.replayOverflowCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: replayInput,
    });
  }

  if (name === "ios-overflow-signal-amplification") {
    const replayInput = clone(input.retentionReplayOverflowHarnesses);
    replayInput[1]!.replayOverflowCases[0]!.noSignalAmplification = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: replayInput,
    });
  }

  if (name === "desktop-queue-growth-beyond-cap") {
    const replayInput = clone(input.retentionReplayOverflowHarnesses);
    replayInput[2]!.replayOverflowCases[0]!.noQueueGrowthBeyondCap = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: replayInput,
    });
  }

  if (name === "android-export-on-overflow-replay") {
    const replayInput = clone(input.retentionReplayOverflowHarnesses);
    replayInput[0]!.replayOverflowCases[0]!.noExportOnOverflowReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: replayInput,
    });
  }

  if (name === "ios-os-telemetry-on-overflow-replay") {
    const replayInput = clone(input.retentionReplayOverflowHarnesses);
    replayInput[1]!.replayOverflowCases[0]!.noOsTelemetryOnOverflowReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      retentionReplayOverflowHarnesses: replayInput,
    });
  }

  if (name === "missing-replay-overflow-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      sources: sourceSnapshot({
        retention_replay_overflow_sources: sourceSnapshot().retention_replay_overflow_sources!.replaceAll(
          "same_backpressure_result",
          "same_backpressure_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-replay-overflow-source-log-amplification") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      sources: sourceSnapshot({
        retention_replay_overflow_sources: `${sourceSnapshot().retention_replay_overflow_sources}\nreplayLogFile:`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload retention replay/overflow negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow references match platform modules", async () => {
  assert.deepEqual(
    await replayOverflowHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow stays deterministic and bounded", async () => {
  for (const declaration of await replayOverflowHarnesses()) {
    assert.deepEqual(declaration.replayOverflowCases, fixtures.required_replay_overflow_cases);
    for (const replayOverflow of declaration.replayOverflowCases) {
      assert.equal(replayOverflow.localOnly, true);
      assert.equal(replayOverflow.replaySafe, true);
      assert.equal(replayOverflow.overflowReplaySafe, true);
      assert.equal(replayOverflow.deterministicReplayOverflow, true);
      assert.equal(replayOverflow.maxRetainedPayloads, 32);
      assert.equal(replayOverflow.overflowReplayCount, 3);
      assert.equal(replayOverflow.overflowPolicy, "drop_oldest_redacted_payload");
      assert.equal(replayOverflow.firstOverflowResult, replayOverflow.replayedOverflowResult);
      assert.equal(replayOverflow.sameBackpressureResult, true);
      assert.equal(replayOverflow.noSignalAmplification, true);
      assert.equal(replayOverflow.noQueueGrowthBeyondCap, true);
      assert.equal(replayOverflow.noPersistentStorageWrites, true);
      assert.equal(replayOverflow.noExportOnOverflowReplay, true);
      assert.equal(replayOverflow.noPlatformOutputOnOverflowReplay, true);
      assert.equal(replayOverflow.noOsTelemetryOnOverflowReplay, true);
      assert.equal(replayOverflow.noServerLifecycleMutationOnOverflowReplay, true);
      assert.equal(replayOverflow.noSilentTrustUpdateOnOverflowReplay, true);
      assert.equal(replayOverflow.sensitiveFieldsAbsent.includes("account_id"), true);
      assert.equal(replayOverflow.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const replayInput = clone(input.retentionReplayOverflowHarnesses);
  replayInput[0]!.v = 2 as never;
  replayInput[0]!.kind = "wrong-kind";
  replayInput[0]!.harnessName = "wrong-name";
  replayInput[0]!.dependsOnRetentionBackpressureHarness = "wrong-dependency";
  replayInput[0]!.actionFixtureRef = "wrong-fixture";
  replayInput[0]!.networkAccess = "allowed";
  replayInput[0]!.productionMutation = "allowed";
  replayInput[0]!.persistentStorageWrites = "allowed";
  replayInput[0]!.bridgeTransport = "os_telemetry_bridge";
  replayInput[0]!.retentionBackpressureHarness.kind = "wrong-kind";
  replayInput[0]!.replayOverflowCases = replayInput[0]!.replayOverflowCases.slice(1);
  replayInput[0]!.replayOverflowCases[0]!.noPlatformOutputOnOverflowReplay = false;
  replayInput[0]!.replayOverflowCases[0]!.noServerLifecycleMutationOnOverflowReplay = false;
  replayInput[0]!.replayOverflowCases[0]!.noSilentTrustUpdateOnOverflowReplay = false;
  replayInput[0]!.replayOverflowCases[0]!.noSecrets = false;
  replayInput[0]!.replayOverflowCases[0]!.noSignalAmplification = false;
  replayInput[0]!.replayOverflowCases[0]!.sensitiveFieldsAbsent =
    replayInput[0]!.replayOverflowCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "device_id");
  replayInput[0]!.forbiddenReplayOverflowActions = [];
  replayInput[0]!.forbiddenReplayOverflowFields = [];
  replayInput[0]!.sourceFiles = [];
  replayInput[0]!.bindings.replayOverflowContractRef = "wrong-ref";
  replayInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...input,
    retentionReplayOverflowHarnesses: replayInput,
  }));

  assert.equal(statuses.includes("retention_replay_overflow_harness_version_mismatch"), true);
  assert.equal(statuses.includes("retention_replay_overflow_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("retention_replay_overflow_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_mismatch"), true);
  assert.equal(statuses.includes("overflow_case_missing"), true);
  assert.equal(statuses.includes("overflow_case_order_mismatch"), true);
  assert.equal(statuses.includes("overflow_platform_output_present"), true);
  assert.equal(statuses.includes("overflow_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("overflow_silent_trust_update_present"), true);
  assert.equal(statuses.includes("overflow_secret_present"), true);
  assert.equal(statuses.includes("overflow_amplification_present"), true);
  assert.equal(statuses.includes("overflow_redaction_missing"), true);
  assert.equal(statuses.includes("retention_replay_overflow_guard_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload retention replay/overflow is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const backpressureIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]');
  const replayOverflowIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(backpressureIndex, -1);
  assert.notEqual(replayOverflowIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(backpressureIndex < replayOverflowIndex, true);
  assert.equal(replayOverflowIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention replay\/overflow harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness"), false);
});
