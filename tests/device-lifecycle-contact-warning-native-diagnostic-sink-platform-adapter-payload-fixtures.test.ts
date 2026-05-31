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
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";
import {
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.js";
import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureReferenceDeclarations,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet;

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

async function loadPayload(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration;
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

async function payloadFixtures():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration[]> {
  return [
    await loadPayload("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
    await loadPayload("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
    await loadPayload("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs"),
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

function payloadSourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot {
  const payloadSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ].map(read).join("\n");

  return {
    payload_fixture_sources: payloadSources,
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

async function readyScenarioEvaluation():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarnessEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness({
    scenarioHarnesses: await scenarioHarnesses(),
    native_diagnostic_sink_platform_adapter_harness_evaluation: await readyPlatformAdapterEvaluation(),
    sources: scenarioSourceSnapshot(),
  });
}

async function readyInput() {
  return {
    payloadFixtures: await payloadFixtures(),
    native_diagnostic_sink_platform_adapter_scenario_harness_evaluation: await readyScenarioEvaluation(),
    sources: payloadSourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation> {
  const input = await readyInput();

  if (name === "scenario-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      native_diagnostic_sink_platform_adapter_scenario_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-scenario-harness",
          status: "scenario_trace_missing",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-payload-fixtures") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: input.payloadFixtures.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-payload-order-drift") {
    const payloadInput = clone(input.payloadFixtures);
    payloadInput[0]!.payloadTrace = [
      payloadInput[0]!.payloadTrace[1]!,
      payloadInput[0]!.payloadTrace[0]!,
      ...payloadInput[0]!.payloadTrace.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadInput,
    });
  }

  if (name === "ios-adapter-payload-kind-drift") {
    const payloadInput = clone(input.payloadFixtures);
    payloadInput[1]!.payloadTrace[0]!.request.kind = "wrong_request_kind";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadInput,
    });
  }

  if (name === "desktop-identifier-leak") {
    const payloadInput = clone(input.payloadFixtures);
    payloadInput[2]!.payloadTrace[0]!.request.canonical.account_id = "acct_leak";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadInput,
    });
  }

  if (name === "android-os-handle-leak") {
    const payloadInput = clone(input.payloadFixtures);
    payloadInput[0]!.payloadTrace[0]!.response.canonical.os_telemetry_handle = "os_handle_leak";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadInput,
    });
  }

  if (name === "missing-denied-payload-field") {
    const payloadInput = clone(input.payloadFixtures);
    payloadInput[0]!.deniedPayloadFields = payloadInput[0]!.deniedPayloadFields
      .filter((field) => field !== "account_id");
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadInput,
    });
  }

  if (name === "missing-payload-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      sources: payloadSourceSnapshot({
        payload_fixture_sources: payloadSourceSnapshot().payload_fixture_sources!.replaceAll(
          "redacted_adapter_payload",
          "redacted_adapter_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-payload-source-os-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      sources: payloadSourceSnapshot({
        payload_fixture_sources: `${payloadSourceSnapshot().payload_fixture_sources}\nosTelemetryHandle:`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
      ...input,
      sources: payloadSourceSnapshot({
        current_public_server_source: `${payloadSourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload fixture negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload fixtures accept Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload references match platform modules", async () => {
  assert.deepEqual(
    await payloadFixtures(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payloads stay local-only and redacted", async () => {
  for (const declaration of await payloadFixtures()) {
    assert.deepEqual(declaration.payloadTrace, fixtures.required_payload_trace);
    for (const step of declaration.payloadTrace) {
      assert.equal(step.localOnly, true);
      assert.equal(step.request.canonical.local_only, true);
      assert.equal(step.dropWithoutExport, true);
      assert.equal(step.platformOutput, "none");
      assert.equal(step.response.canonical.platform_output, "none");
      assert.equal(step.sensitiveFieldsAbsent.includes("telegram_init_data"), true);
      assert.equal(step.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
      assert.equal("account_id" in step.request.canonical, false);
      assert.equal("device_id" in step.response.canonical, false);
      assert.equal("failure_payload" in step.request.canonical, false);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload fixtures preserve negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload fixtures reject shape drift and weak guards", async () => {
  const input = await readyInput();
  const payloadInput = clone(input.payloadFixtures);
  payloadInput[0]!.v = 2 as never;
  payloadInput[0]!.kind = "wrong-kind";
  payloadInput[0]!.fixtureName = "wrong-name";
  payloadInput[0]!.dependsOnScenarioHarness = "wrong-dependency";
  payloadInput[0]!.actionFixtureRef = "wrong-fixture";
  payloadInput[0]!.networkAccess = "allowed";
  payloadInput[0]!.productionMutation = "allowed";
  payloadInput[0]!.persistentStorageWrites = "allowed";
  payloadInput[0]!.scenarioHarness.kind = "wrong-kind";
  payloadInput[0]!.payloadTrace = payloadInput[0]!.payloadTrace.slice(1);
  payloadInput[0]!.payloadTrace[0]!.localOnly = false;
  payloadInput[0]!.payloadTrace[0]!.request.kind = "wrong-kind";
  delete payloadInput[0]!.payloadTrace[0]!.request.canonical.payload_kind;
  payloadInput[0]!.payloadTrace[0]!.request.canonical.device_id = "device_leak";
  payloadInput[0]!.deniedPayloadFields = [];
  payloadInput[0]!.sourceFiles = [];
  payloadInput[0]!.bindings.payloadSchemaRef = "wrong-ref";
  payloadInput[0]!.guards.noServerLifecycleMutation = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...input,
    payloadFixtures: payloadInput,
  }));

  assert.equal(statuses.includes("payload_fixtures_version_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_kind_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("scenario_harness_mismatch"), true);
  assert.equal(statuses.includes("payload_trace_order_mismatch"), true);
  assert.equal(statuses.includes("payload_trace_policy_mismatch"), true);
  assert.equal(statuses.includes("adapter_payload_kind_mismatch"), true);
  assert.equal(statuses.includes("adapter_payload_required_field_missing"), true);
  assert.equal(statuses.includes("forbidden_payload_field_present"), true);
  assert.equal(statuses.includes("denied_payload_field_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("payload_guard_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload fixture script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload fixtures are visible in verify, CI, deploy, and remain unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const scenarioIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-scenario-harness"]');
  const payloadIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(scenarioIndex, -1);
  assert.notEqual(payloadIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(scenarioIndex < payloadIndex, true);
  assert.equal(payloadIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-fixtures preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload fixtures/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures"), false);
});
