import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";
import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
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

async function loadAdapter(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration;
}

async function loadScenario(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration;
}

async function diagnosticSinks(): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration[]> {
  return [
    await loadSink("../native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
    await loadSink("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
    await loadSink("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs"),
  ];
}

async function platformAdapters():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration[]> {
  return [
    await loadAdapter("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs"),
    await loadAdapter("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs"),
    await loadAdapter("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs"),
  ];
}

async function scenarioHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration[]> {
  return [
    await loadScenario("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
    await loadScenario("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
    await loadScenario("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs"),
  ];
}

function platformAdapterSourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot {
  const platformSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs",
  ].map(read).join("\n");

  return {
    platform_adapter_sources: platformSources,
    current_public_server_source: read("src/api/server.ts"),
    protocol_document_source: read("docs/PROTOCOL.md"),
    security_model_source: read("docs/SECURITY_MODEL.md"),
    verify_script_source: read("scripts/verify.js"),
    ci_workflow_source: read(".github/workflows/verify.yml"),
    deploy_script_source: read("scripts/deploy.sh"),
    ...overrides,
  };
}

function scenarioSourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot {
  const scenarioSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs",
  ].map(read).join("\n");

  return {
    scenario_harness_sources: scenarioSources,
    current_public_server_source: read("src/api/server.ts"),
    protocol_document_source: read("docs/PROTOCOL.md"),
    security_model_source: read("docs/SECURITY_MODEL.md"),
    verify_script_source: read("scripts/verify.js"),
    ci_workflow_source: read(".github/workflows/verify.yml"),
    deploy_script_source: read("scripts/deploy.sh"),
    ...overrides,
  };
}

async function readyPlatformAdapterEvaluation():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation> {
  const diagnosticSinkEvaluation = evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    diagnosticSinkHarnesses: await diagnosticSinks(),
    native_platform_adapter_telemetry_redaction_harness_evaluation: {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      issues: [],
    },
  });

  return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    platformAdapterHarnesses: await platformAdapters(),
    native_diagnostic_sink_harness_evaluation: diagnosticSinkEvaluation,
    sources: platformAdapterSourceSnapshot(),
  });
}

async function readyInput() {
  return {
    scenarioHarnesses: await scenarioHarnesses(),
    native_diagnostic_sink_platform_adapter_harness_evaluation: await readyPlatformAdapterEvaluation(),
    sources: scenarioSourceSnapshot(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation):
  string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation> {
  const input = await readyInput();

  if (name === "platform-adapter-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-harness",
          status: "platform_adapter_policy_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-ios-scenario-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses: input.scenarioHarnesses.filter((declaration) => declaration.platform !== "ios"),
    });
  }

  if (name === "android-platform-adapter-harness-drift") {
    const scenarioHarnesses = clone(input.scenarioHarnesses);
    scenarioHarnesses[0]!.platformAdapterHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses,
    });
  }

  if (name === "ios-scenario-trace-order-drift") {
    const scenarioHarnesses = clone(input.scenarioHarnesses);
    scenarioHarnesses[1]!.scenarioTrace = [
      scenarioHarnesses[1]!.scenarioTrace[1]!,
      scenarioHarnesses[1]!.scenarioTrace[0]!,
      ...scenarioHarnesses[1]!.scenarioTrace.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses,
    });
  }

  if (name === "desktop-os-telemetry-side-effect") {
    const scenarioHarnesses = clone(input.scenarioHarnesses);
    scenarioHarnesses[2]!.scenarioTrace[0]!.osTelemetrySideEffects = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses,
    });
  }

  if (name === "android-sensitive-field-allowed") {
    const scenarioHarnesses = clone(input.scenarioHarnesses);
    scenarioHarnesses[0]!.scenarioTrace[0]!.allowedFields = [
      ...scenarioHarnesses[0]!.scenarioTrace[0]!.allowedFields,
      "account_id",
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses,
    });
  }

  if (name === "missing-denied-scenario-output") {
    const scenarioHarnesses = clone(input.scenarioHarnesses);
    scenarioHarnesses[0]!.deniedScenarioOutputs = [];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      scenarioHarnesses,
    });
  }

  if (name === "missing-scenario-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      sources: scenarioSourceSnapshot({
        scenario_harness_sources: scenarioSourceSnapshot().scenario_harness_sources!.replaceAll(
          "deterministic_adapter_trace",
          "deterministic_adapter_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-scenario-crash-client") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      sources: scenarioSourceSnapshot({
        scenario_harness_sources: `${scenarioSourceSnapshot().scenario_harness_sources}\nCrashlytics.`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
      ...input,
      sources: scenarioSourceSnapshot({
        current_public_server_source: `${scenarioSourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_scenario_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter scenario negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter scenario fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessFixtureSet());
});

test("contact-warning native diagnostic sink platform adapter scenario accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter scenario references match platform modules", async () => {
  assert.deepEqual(
    await scenarioHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessReferenceDeclarations(),
  );
  assert.deepEqual(
    await platformAdapters(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter scenario pins drop-without-export traces", async () => {
  for (const declaration of await scenarioHarnesses()) {
    assert.equal(declaration.dependsOnPlatformAdapterHarness, "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness");
    assert.deepEqual(declaration.scenarioTrace, fixtures.required_scenario_trace);
    assert.equal(declaration.scenarioTrace.every((step) => step.adapterCall === "accept_redacted_diagnostic_sink_event"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.outcome === "dropped_without_export"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.localOnly && step.dropWithoutExport), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.platformOutput === "none"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.networkTelemetry === "forbidden"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.osTelemetrySideEffects === "forbidden"), true);
    assert.equal(declaration.scenarioTrace.every((step) => step.noServerLifecycleMutation && step.noSilentTrustUpdate), true);
  }
});

test("contact-warning native diagnostic sink platform adapter scenario preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter scenario rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const scenarioHarnesses = clone(input.scenarioHarnesses);
  scenarioHarnesses[0]!.v = 2 as never;
  scenarioHarnesses[0]!.kind = "wrong-kind";
  scenarioHarnesses[0]!.harnessName = "wrong-name";
  scenarioHarnesses[0]!.dependsOnPlatformAdapterHarness = "wrong-dependency";
  scenarioHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  scenarioHarnesses[0]!.networkAccess = "allowed";
  scenarioHarnesses[0]!.productionMutation = "allowed";
  scenarioHarnesses[0]!.persistentStorageWrites = "allowed";
  scenarioHarnesses[0]!.platformAdapterHarness.kind = "wrong-kind";
  scenarioHarnesses[0]!.scenarioTrace = scenarioHarnesses[0]!.scenarioTrace.slice(1);
  scenarioHarnesses[0]!.scenarioTrace[0]!.networkTelemetry = "allowed";
  scenarioHarnesses[0]!.scenarioTrace[0]!.allowedFields = [
    ...scenarioHarnesses[0]!.scenarioTrace[0]!.allowedFields,
    "account_id",
  ];
  scenarioHarnesses[0]!.scenarioTrace[0]!.forbiddenFields =
    scenarioHarnesses[0]!.scenarioTrace[0]!.forbiddenFields.filter((field) => field !== "account_id");
  scenarioHarnesses[0]!.deniedScenarioOutputs = [];
  scenarioHarnesses[0]!.sourceFiles = [];
  scenarioHarnesses[0]!.bindings.scenarioContractRef = "wrong-ref";
  scenarioHarnesses[0]!.guards.noCrashReportingAdapter = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    ...input,
    scenarioHarnesses,
  }));

  assert.equal(statuses.includes("scenario_harness_version_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("platform_adapter_harness_mismatch"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("scenario_trace_policy_mismatch"), true);
  assert.equal(statuses.includes("scenario_trace_sensitive_field_present"), true);
  assert.equal(statuses.includes("scenario_trace_redaction_missing"), true);
  assert.equal(statuses.includes("denied_scenario_output_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("scenario_guard_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter scenario script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter scenario is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const adapterIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-harness"]');
  const scenarioIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(adapterIndex, -1);
  assert.notEqual(scenarioIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(adapterIndex < scenarioIndex, true);
  assert.equal(scenarioIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-scenario-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter scenario harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness"), false);
});
