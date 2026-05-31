import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadTelemetry(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration;
}

async function telemetryHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[]> {
  return [
    await loadTelemetry("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
    await loadTelemetry("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
    await loadTelemetry("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
  ];
}

function readyFailureRollbackEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionSourceSnapshot {
  const telemetrySources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ].map(read).join("\n");

  return {
    telemetry_redaction_sources: telemetrySources,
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
    telemetryRedactionHarnesses: await telemetryHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation: readyFailureRollbackEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionEvaluation> {
  const input = await readyInput();

  if (name === "payload-failure-rollback-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
          status: "failure_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-telemetry-redaction-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: input.telemetryRedactionHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-telemetry-order-drift") {
    const telemetryInput = clone(input.telemetryRedactionHarnesses);
    telemetryInput[0]!.telemetryCases = [
      telemetryInput[0]!.telemetryCases[1]!,
      telemetryInput[0]!.telemetryCases[0]!,
      ...telemetryInput[0]!.telemetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: telemetryInput,
    });
  }

  if (name === "ios-sensitive-field-allowed") {
    const telemetryInput = clone(input.telemetryRedactionHarnesses);
    telemetryInput[1]!.telemetryCases[0]!.safeFields = [
      ...telemetryInput[1]!.telemetryCases[0]!.safeFields,
      "account_id",
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: telemetryInput,
    });
  }

  if (name === "desktop-export-on-telemetry") {
    const telemetryInput = clone(input.telemetryRedactionHarnesses);
    telemetryInput[2]!.telemetryCases[0]!.noExport = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: telemetryInput,
    });
  }

  if (name === "android-os-telemetry-on-telemetry") {
    const telemetryInput = clone(input.telemetryRedactionHarnesses);
    telemetryInput[0]!.telemetryCases[0]!.noOsTelemetry = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: telemetryInput,
    });
  }

  if (name === "ios-failure-payload-redaction-missing") {
    const telemetryInput = clone(input.telemetryRedactionHarnesses);
    telemetryInput[1]!.telemetryCases[0]!.redactedFields =
      telemetryInput[1]!.telemetryCases[0]!.redactedFields.filter((field) => field !== "failure_payload");
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: telemetryInput,
    });
  }

  if (name === "missing-telemetry-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      sources: sourceSnapshot({
        telemetry_redaction_sources: sourceSnapshot().telemetry_redaction_sources!.replaceAll(
          "metadata_only_no_payload_export",
          "metadata_only_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-telemetry-source-os-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      sources: sourceSnapshot({
        telemetry_redaction_sources: `${sourceSnapshot().telemetry_redaction_sources}\nosTelemetryHandle:`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload telemetry/redaction negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction references match platform modules", async () => {
  assert.deepEqual(
    await telemetryHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction stays local and redacted", async () => {
  for (const declaration of await telemetryHarnesses()) {
    assert.deepEqual(declaration.telemetryCases, fixtures.required_telemetry_cases);
    for (const telemetry of declaration.telemetryCases) {
      assert.equal(telemetry.localOnly, true);
      assert.equal(telemetry.deterministicEvent, true);
      assert.equal(telemetry.boundedPayload, true);
      assert.equal(telemetry.redactionRequired, true);
      assert.equal(telemetry.noExport, true);
      assert.equal(telemetry.noPlatformOutput, true);
      assert.equal(telemetry.noOsTelemetry, true);
      assert.equal(telemetry.noServerLifecycleMutation, true);
      assert.equal(telemetry.noSilentTrustUpdate, true);
      assert.equal(telemetry.safeFields.includes("account_id"), false);
      assert.equal(telemetry.redactedFields.includes("account_id"), true);
      assert.equal(telemetry.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
      assert.equal(telemetry.idempotencyKeyHandling, "redacted_local_hash_ref_only");
      assert.equal(telemetry.diagnosticEnvelopeHandling, "metadata_only_no_payload_export");
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const telemetryInput = clone(input.telemetryRedactionHarnesses);
  telemetryInput[0]!.v = 2 as never;
  telemetryInput[0]!.kind = "wrong-kind";
  telemetryInput[0]!.harnessName = "wrong-name";
  telemetryInput[0]!.dependsOnFailureRollbackHarness = "wrong-dependency";
  telemetryInput[0]!.actionFixtureRef = "wrong-fixture";
  telemetryInput[0]!.networkAccess = "allowed";
  telemetryInput[0]!.productionMutation = "allowed";
  telemetryInput[0]!.persistentStorageWrites = "allowed";
  telemetryInput[0]!.bridgeTransport = "os_telemetry_bridge";
  telemetryInput[0]!.failureRollbackHarness.kind = "wrong-kind";
  telemetryInput[0]!.telemetryCases = telemetryInput[0]!.telemetryCases.slice(1);
  telemetryInput[0]!.telemetryCases[0]!.noPlatformOutput = false;
  telemetryInput[0]!.telemetryCases[0]!.noServerLifecycleMutation = false;
  telemetryInput[0]!.telemetryCases[0]!.noSilentTrustUpdate = false;
  telemetryInput[0]!.telemetryCases[0]!.noSecrets = false;
  telemetryInput[0]!.telemetryCases[0]!.redactionRequired = false;
  telemetryInput[0]!.telemetryCases[0]!.safeFields = [
    ...telemetryInput[0]!.telemetryCases[0]!.safeFields,
    "device_id",
  ];
  telemetryInput[0]!.forbiddenTelemetryActions = [];
  telemetryInput[0]!.forbiddenTelemetryFields = [];
  telemetryInput[0]!.sourceFiles = [];
  telemetryInput[0]!.bindings.telemetryContractRef = "wrong-ref";
  telemetryInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness({
    ...input,
    telemetryRedactionHarnesses: telemetryInput,
  }));

  assert.equal(statuses.includes("telemetry_redaction_harness_version_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_failure_rollback_harness_mismatch"), true);
  assert.equal(statuses.includes("telemetry_case_missing"), true);
  assert.equal(statuses.includes("telemetry_case_order_mismatch"), true);
  assert.equal(statuses.includes("telemetry_platform_output_present"), true);
  assert.equal(statuses.includes("telemetry_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("telemetry_silent_trust_update_present"), true);
  assert.equal(statuses.includes("telemetry_secret_present"), true);
  assert.equal(statuses.includes("telemetry_redaction_missing"), true);
  assert.equal(statuses.includes("telemetry_sensitive_field_present"), true);
  assert.equal(statuses.includes("telemetry_redaction_guard_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload telemetry/redaction is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]');
  const telemetryIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(failureIndex, -1);
  assert.notEqual(telemetryIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(failureIndex < telemetryIndex, true);
  assert.equal(telemetryIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload telemetry\/redaction harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness"), false);
});
