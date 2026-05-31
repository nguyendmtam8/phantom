import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadRetention(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration;
}

async function retentionHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessDeclaration[]> {
  return [
    await loadRetention("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
    await loadRetention("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
    await loadRetention("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs"),
  ];
}

function readyTelemetryRedactionEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureSourceSnapshot {
  const retentionSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.mjs",
  ].map(read).join("\n");

  return {
    retention_backpressure_sources: retentionSources,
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
    retentionBackpressureHarnesses: await retentionHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation:
      readyTelemetryRedactionEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureEvaluation> {
  const input = await readyInput();

  if (name === "payload-telemetry-redaction-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
          status: "telemetry_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-retention-backpressure-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: input.retentionBackpressureHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-retention-order-drift") {
    const retentionInput = clone(input.retentionBackpressureHarnesses);
    retentionInput[0]!.retentionCases = [
      retentionInput[0]!.retentionCases[1]!,
      retentionInput[0]!.retentionCases[0]!,
      ...retentionInput[0]!.retentionCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: retentionInput,
    });
  }

  if (name === "ios-cap-missing") {
    const retentionInput = clone(input.retentionBackpressureHarnesses);
    retentionInput[1]!.retentionCases[0]!.maxRetainedPayloads = 0;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: retentionInput,
    });
  }

  if (name === "desktop-persistent-write") {
    const retentionInput = clone(input.retentionBackpressureHarnesses);
    retentionInput[2]!.retentionCases[0]!.noPersistentStorageWrites = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: retentionInput,
    });
  }

  if (name === "android-export-on-retention") {
    const retentionInput = clone(input.retentionBackpressureHarnesses);
    retentionInput[0]!.retentionCases[0]!.noExportOnRetention = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: retentionInput,
    });
  }

  if (name === "ios-os-telemetry-on-retention") {
    const retentionInput = clone(input.retentionBackpressureHarnesses);
    retentionInput[1]!.retentionCases[0]!.noOsTelemetryOnRetention = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      retentionBackpressureHarnesses: retentionInput,
    });
  }

  if (name === "missing-retention-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      sources: sourceSnapshot({
        retention_backpressure_sources: sourceSnapshot().retention_backpressure_sources!.replaceAll(
          "drop_oldest_on_overflow",
          "drop_oldest_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-retention-source-persistent-storage") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      sources: sourceSnapshot({
        retention_backpressure_sources: `${sourceSnapshot().retention_backpressure_sources}\nlocalStorage`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload retention/backpressure negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure references match platform modules", async () => {
  assert.deepEqual(
    await retentionHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure stays bounded and local", async () => {
  for (const declaration of await retentionHarnesses()) {
    assert.deepEqual(declaration.retentionCases, fixtures.required_retention_cases);
    for (const retention of declaration.retentionCases) {
      assert.equal(retention.localOnly, true);
      assert.equal(retention.boundedInMemory, true);
      assert.equal(retention.volatileRetentionOnly, true);
      assert.equal(retention.retentionCapEnforced, true);
      assert.equal(retention.maxRetainedPayloads, 32);
      assert.equal(retention.dropOldestOnOverflow, true);
      assert.equal(retention.overflowPolicy, "drop_oldest_redacted_payload");
      assert.equal(retention.overflowResult, "dropped_locally_with_backpressure_signal");
      assert.equal(retention.backpressureSignal, "deterministic_backpressure_signal");
      assert.equal(retention.noQueueGrowthBeyondCap, true);
      assert.equal(retention.noPersistentStorageWrites, true);
      assert.equal(retention.noExportOnRetention, true);
      assert.equal(retention.noPlatformOutputOnRetention, true);
      assert.equal(retention.noOsTelemetryOnRetention, true);
      assert.equal(retention.noServerLifecycleMutationOnRetention, true);
      assert.equal(retention.noSilentTrustUpdateOnRetention, true);
      assert.equal(retention.sensitiveFieldsAbsent.includes("account_id"), true);
      assert.equal(retention.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const retentionInput = clone(input.retentionBackpressureHarnesses);
  retentionInput[0]!.v = 2 as never;
  retentionInput[0]!.kind = "wrong-kind";
  retentionInput[0]!.harnessName = "wrong-name";
  retentionInput[0]!.dependsOnTelemetryRedactionHarness = "wrong-dependency";
  retentionInput[0]!.actionFixtureRef = "wrong-fixture";
  retentionInput[0]!.networkAccess = "allowed";
  retentionInput[0]!.productionMutation = "allowed";
  retentionInput[0]!.persistentStorageWrites = "allowed";
  retentionInput[0]!.bridgeTransport = "os_telemetry_bridge";
  retentionInput[0]!.telemetryRedactionHarness.kind = "wrong-kind";
  retentionInput[0]!.retentionCases = retentionInput[0]!.retentionCases.slice(1);
  retentionInput[0]!.retentionCases[0]!.noPlatformOutputOnRetention = false;
  retentionInput[0]!.retentionCases[0]!.noServerLifecycleMutationOnRetention = false;
  retentionInput[0]!.retentionCases[0]!.noSilentTrustUpdateOnRetention = false;
  retentionInput[0]!.retentionCases[0]!.noSecretsOnRetention = false;
  retentionInput[0]!.retentionCases[0]!.dropOldestOnOverflow = false;
  retentionInput[0]!.retentionCases[0]!.sensitiveFieldsAbsent =
    retentionInput[0]!.retentionCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "device_id");
  retentionInput[0]!.forbiddenRetentionActions = [];
  retentionInput[0]!.forbiddenRetentionFields = [];
  retentionInput[0]!.sourceFiles = [];
  retentionInput[0]!.bindings.retentionContractRef = "wrong-ref";
  retentionInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness({
    ...input,
    retentionBackpressureHarnesses: retentionInput,
  }));

  assert.equal(statuses.includes("retention_backpressure_harness_version_mismatch"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("retention_backpressure_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_telemetry_redaction_harness_mismatch"), true);
  assert.equal(statuses.includes("retention_case_missing"), true);
  assert.equal(statuses.includes("retention_case_order_mismatch"), true);
  assert.equal(statuses.includes("retention_platform_output_present"), true);
  assert.equal(statuses.includes("retention_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("retention_silent_trust_update_present"), true);
  assert.equal(statuses.includes("retention_secret_present"), true);
  assert.equal(statuses.includes("retention_case_policy_mismatch"), true);
  assert.equal(statuses.includes("retention_redaction_missing"), true);
  assert.equal(statuses.includes("retention_backpressure_guard_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload retention/backpressure is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]');
  const telemetryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]');
  const retentionIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(failureIndex, -1);
  assert.notEqual(telemetryIndex, -1);
  assert.notEqual(retentionIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(failureIndex < telemetryIndex, true);
  assert.equal(telemetryIndex < retentionIndex, true);
  assert.equal(retentionIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload retention\/backpressure harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness"), false);
});
