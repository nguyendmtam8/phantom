import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readyTelemetryRedactionEvaluation() {
  return {
    status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready" as const,
    dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready" as const,
    issues: [],
  };
}

async function loadSink(path: string): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration;
}

async function diagnosticSinks(): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration[]> {
  return [
    await loadSink("../native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
    await loadSink("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
    await loadSink("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
  ];
}

async function readyInput() {
  return {
    diagnosticSinkHarnesses: await diagnosticSinks(),
    native_platform_adapter_telemetry_redaction_harness_evaluation: readyTelemetryRedactionEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-telemetry-redaction") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      diagnosticSinkHarnesses: input.diagnosticSinkHarnesses,
    });
  }

  if (name === "platform-adapter-telemetry-redaction-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      diagnosticSinkHarnesses: input.diagnosticSinkHarnesses,
      native_platform_adapter_telemetry_redaction_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "platform-adapter-telemetry-redaction-harness",
          status: "telemetry_policy_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-diagnostic-sink-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses: input.diagnosticSinkHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-diagnostic-sink-order-drift") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[0]!.diagnosticSinkCases = [
      diagnosticSinkHarnesses[0]!.diagnosticSinkCases[1]!,
      diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!,
      ...diagnosticSinkHarnesses[0]!.diagnosticSinkCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "ios-diagnostic-sink-network-enabled") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[1]!.diagnosticSinkCases[0]!.transport = "network";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "desktop-sensitive-field-allowed") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[2]!.diagnosticSinkCases[0]!.allowedFields = [
      ...diagnosticSinkHarnesses[2]!.diagnosticSinkCases[0]!.allowedFields,
      "account_id",
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "android-crash-report-enabled") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.crashReporting = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "ios-private-key-redaction-missing") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[1]!.diagnosticSinkCases[0]!.noPrivateKeyMaterial = false;
    diagnosticSinkHarnesses[1]!.diagnosticSinkCases[0]!.forbiddenFields =
      diagnosticSinkHarnesses[1]!.diagnosticSinkCases[0]!.forbiddenFields.filter((field) => field !== "private_key");
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "telemetry-redaction-harness-drift") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[0]!.telemetryRedactionHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  if (name === "guard-disabled") {
    const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
    diagnosticSinkHarnesses[0]!.guards.noCrashReportPayload = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
      ...input,
      diagnosticSinkHarnesses,
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink negative case: ${name}`);
}

test("contact-warning native diagnostic sink fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet());
});

test("contact-warning native diagnostic sink accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink references match platform modules", async () => {
  assert.deepEqual(
    await diagnosticSinks(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink pins local sink behavior", async () => {
  for (const declaration of await diagnosticSinks()) {
    assert.equal(declaration.dependsOnTelemetryRedactionHarness, "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness");
    assert.deepEqual(declaration.diagnosticSinkCases, fixtures.required_diagnostic_sink_cases);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.sinkMode === "local_in_memory_redacted_sink"), true);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.transport === "none" && caseItem.persistence === "none"), true);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.osTelemetry === "forbidden" && caseItem.crashReporting === "forbidden"), true);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.consoleOutput === "forbidden" && caseItem.fileOutput === "forbidden"), true);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.clipboardOutput === "forbidden" && caseItem.debugOutput === "forbidden"), true);
    assert.equal(declaration.diagnosticSinkCases.every((caseItem) => caseItem.noRawIdentifiers && caseItem.noPrivateKeyMaterial), true);
    assert.equal(JSON.stringify(declaration.diagnosticSinkCases).includes("failure_payload\":\""), false);
  }
});

test("contact-warning native diagnostic sink preserves negative fixture issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const diagnosticSinkHarnesses = clone(input.diagnosticSinkHarnesses);
  diagnosticSinkHarnesses[0]!.v = 2 as never;
  diagnosticSinkHarnesses[0]!.kind = "wrong-kind";
  diagnosticSinkHarnesses[0]!.dependsOnTelemetryRedactionHarness = "wrong-dependency";
  diagnosticSinkHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  diagnosticSinkHarnesses[0]!.networkAccess = "allowed";
  diagnosticSinkHarnesses[0]!.productionMutation = "allowed";
  diagnosticSinkHarnesses[0]!.persistentStorageWrites = "allowed";
  diagnosticSinkHarnesses[0]!.telemetryRedactionHarness.kind = "wrong-kind";
  diagnosticSinkHarnesses[0]!.diagnosticSinkCases = diagnosticSinkHarnesses[0]!.diagnosticSinkCases.slice(1);
  diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.transport = "network";
  diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.allowedFields = [
    ...diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.allowedFields,
    "account_id",
  ];
  diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.forbiddenFields =
    diagnosticSinkHarnesses[0]!.diagnosticSinkCases[0]!.forbiddenFields.filter((field) => field !== "account_id");
  diagnosticSinkHarnesses[0]!.forbiddenSinkApis = [];
  diagnosticSinkHarnesses[0]!.sinkSemantics = [];
  diagnosticSinkHarnesses[0]!.platformDiagnosticSinkAdapters = [];
  diagnosticSinkHarnesses[0]!.bindings.diagnosticSinkContractRef = "wrong-ref";
  diagnosticSinkHarnesses[0]!.guards.noCrashReportPayload = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    ...input,
    diagnosticSinkHarnesses,
  }));

  assert.equal(statuses.includes("diagnostic_sink_harness_version_mismatch"), true);
  assert.equal(statuses.includes("diagnostic_sink_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_mismatch"), true);
  assert.equal(statuses.includes("diagnostic_sink_case_missing"), true);
  assert.equal(statuses.includes("diagnostic_sink_policy_mismatch"), true);
  assert.equal(statuses.includes("diagnostic_sink_sensitive_field_present"), true);
  assert.equal(statuses.includes("diagnostic_sink_redaction_missing"), true);
  assert.equal(statuses.includes("forbidden_sink_api_missing"), true);
  assert.equal(statuses.includes("sink_semantic_missing"), true);
  assert.equal(statuses.includes("platform_diagnostic_sink_adapter_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("diagnostic_sink_guard_missing"), true);
});

test("contact-warning native diagnostic sink script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_harness_ready/);
});

test("contact-warning native diagnostic sink is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const telemetryIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-telemetry-redaction-harness"]');
  const sinkIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(telemetryIndex, -1);
  assert.notEqual(sinkIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(telemetryIndex < sinkIndex, true);
  assert.equal(sinkIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkHarness"), false);
});
