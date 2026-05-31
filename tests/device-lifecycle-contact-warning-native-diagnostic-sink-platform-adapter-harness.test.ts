import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkHarness.js";
import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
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

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

function sourceSnapshot(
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

async function readyDiagnosticSinkEvaluation():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness({
    diagnosticSinkHarnesses: await diagnosticSinks(),
    native_platform_adapter_telemetry_redaction_harness_evaluation: {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      issues: [],
    },
  });
}

async function readyInput() {
  return {
    platformAdapterHarnesses: await platformAdapters(),
    native_diagnostic_sink_harness_evaluation: await readyDiagnosticSinkEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation):
  string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessEvaluation> {
  const input = await readyInput();

  if (name === "diagnostic-sink-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      native_diagnostic_sink_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-harness",
          status: "diagnostic_sink_policy_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-platform-adapter-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      platformAdapterHarnesses: input.platformAdapterHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-platform-adapter-case-order-drift") {
    const platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    platformAdapterHarnesses[0]!.adapterCases = [
      platformAdapterHarnesses[0]!.adapterCases[1]!,
      platformAdapterHarnesses[0]!.adapterCases[0]!,
      ...platformAdapterHarnesses[0]!.adapterCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      platformAdapterHarnesses,
    });
  }

  if (name === "ios-platform-adapter-network-enabled") {
    const platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    platformAdapterHarnesses[1]!.adapterCases[0]!.networkTelemetry = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      platformAdapterHarnesses,
    });
  }

  if (name === "desktop-crash-adapter-allowed") {
    const platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    platformAdapterHarnesses[2]!.adapterCases[0]!.crashReportingAdapter = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      platformAdapterHarnesses,
    });
  }

  if (name === "android-sensitive-field-allowed") {
    const platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
    platformAdapterHarnesses[0]!.adapterCases[0]!.allowedFields = [
      ...platformAdapterHarnesses[0]!.adapterCases[0]!.allowedFields,
      "account_id",
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      platformAdapterHarnesses,
    });
  }

  if (name === "missing-platform-adapter-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      sources: sourceSnapshot({
        platform_adapter_sources: sourceSnapshot().platform_adapter_sources!.replaceAll(
          "deny_by_default_platform_adapter",
          "deny_by_default_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-platform-adapter-source-debug-export") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      sources: sourceSnapshot({
        platform_adapter_sources: `${sourceSnapshot().platform_adapter_sources}\nconsole.error(`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessFixtureSet());
});

test("contact-warning native diagnostic sink platform adapter accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter references match platform modules", async () => {
  assert.deepEqual(
    await platformAdapters(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations(),
  );
  assert.deepEqual(
    await diagnosticSinks(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter pins deny-by-default behavior", async () => {
  for (const declaration of await platformAdapters()) {
    assert.equal(declaration.dependsOnDiagnosticSinkHarness, "device-lifecycle-contact-warning-native-diagnostic-sink-harness");
    assert.deepEqual(declaration.adapterCases, fixtures.required_platform_adapter_cases);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.adapterMode === "deny_by_default_platform_adapter"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.defaultAction === "drop_without_export"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.platformOutput === "none"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.networkTelemetry === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.osTelemetryAdapter === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.crashReportingAdapter === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.consoleOutput === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.fileOutput === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.clipboardExport === "forbidden"), true);
    assert.equal(declaration.adapterCases.every((caseItem) => caseItem.debugExport === "forbidden"), true);
    assert.equal(JSON.stringify(declaration.adapterCases).includes("failure_payload\":\""), false);
  }
});

test("contact-warning native diagnostic sink platform adapter preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const platformAdapterHarnesses = clone(input.platformAdapterHarnesses);
  platformAdapterHarnesses[0]!.v = 2 as never;
  platformAdapterHarnesses[0]!.kind = "wrong-kind";
  platformAdapterHarnesses[0]!.harnessName = "wrong-name";
  platformAdapterHarnesses[0]!.dependsOnDiagnosticSinkHarness = "wrong-dependency";
  platformAdapterHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  platformAdapterHarnesses[0]!.networkAccess = "allowed";
  platformAdapterHarnesses[0]!.productionMutation = "allowed";
  platformAdapterHarnesses[0]!.persistentStorageWrites = "allowed";
  platformAdapterHarnesses[0]!.diagnosticSinkHarness.kind = "wrong-kind";
  platformAdapterHarnesses[0]!.adapterCases = platformAdapterHarnesses[0]!.adapterCases.slice(1);
  platformAdapterHarnesses[0]!.adapterCases[0]!.networkTelemetry = "allowed";
  platformAdapterHarnesses[0]!.adapterCases[0]!.allowedFields = [
    ...platformAdapterHarnesses[0]!.adapterCases[0]!.allowedFields,
    "account_id",
  ];
  platformAdapterHarnesses[0]!.adapterCases[0]!.forbiddenFields =
    platformAdapterHarnesses[0]!.adapterCases[0]!.forbiddenFields.filter((field) => field !== "account_id");
  platformAdapterHarnesses[0]!.deniedPlatformAdapterCategories = [];
  platformAdapterHarnesses[0]!.deniedPlatformBindings = [];
  platformAdapterHarnesses[0]!.sourceFiles = [];
  platformAdapterHarnesses[0]!.bindings.platformAdapterContractRef = "wrong-ref";
  platformAdapterHarnesses[0]!.guards.noCrashReportingAdapter = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness({
    ...input,
    platformAdapterHarnesses,
  }));

  assert.equal(statuses.includes("platform_adapter_harness_version_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("diagnostic_sink_harness_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_case_missing"), true);
  assert.equal(statuses.includes("platform_adapter_policy_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_sensitive_field_present"), true);
  assert.equal(statuses.includes("platform_adapter_redaction_missing"), true);
  assert.equal(statuses.includes("platform_adapter_category_missing"), true);
  assert.equal(statuses.includes("platform_binding_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("platform_adapter_guard_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const sinkIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-harness"]');
  const adapterIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(sinkIndex, -1);
  assert.notEqual(adapterIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(sinkIndex < adapterIndex, true);
  assert.equal(adapterIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterHarness"), false);
});
