import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness.js";

const telemetryFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness.v1.json", import.meta.url),
  "utf8",
);
const telemetryFixtures = JSON.parse(telemetryFixtureRaw) as
  DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readyFailureRollbackEvaluation() {
  return {
    status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready" as const,
    dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready" as const,
    issues: [],
  };
}

async function loadTelemetry(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterTelemetryRedactionHarness, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterTelemetryRedactionHarness(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS as
    DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration;
}

async function telemetryHarnesses(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration[]> {
  return [
    await loadTelemetry("../native/android/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs"),
    await loadTelemetry("../native/ios/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs"),
    await loadTelemetry("../native/desktop/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs"),
  ];
}

async function readyInput() {
  return {
    telemetryRedactionHarnesses: await telemetryHarnesses(),
    native_platform_adapter_failure_rollback_harness_evaluation: readyFailureRollbackEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeTelemetryCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-failure-rollback") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      telemetryRedactionHarnesses: input.telemetryRedactionHarnesses,
    });
  }

  if (name === "platform-adapter-failure-rollback-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      telemetryRedactionHarnesses: input.telemetryRedactionHarnesses,
      native_platform_adapter_failure_rollback_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "platform-adapter-failure-rollback-harness",
          status: "rollback_policy_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-telemetry-redaction-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses: input.telemetryRedactionHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-telemetry-order-drift") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[0]!.telemetryCases = [
      telemetryRedactionHarnesses[0]!.telemetryCases[1]!,
      telemetryRedactionHarnesses[0]!.telemetryCases[0]!,
      ...telemetryRedactionHarnesses[0]!.telemetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "ios-sensitive-field-allowed") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[1]!.telemetryCases[0]!.safeFields = [
      ...telemetryRedactionHarnesses[1]!.telemetryCases[0]!.safeFields,
      "device_id",
    ];
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "desktop-export-on-telemetry") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[2]!.telemetryCases[0]!.noExport = false;
    telemetryRedactionHarnesses[2]!.telemetryCases[0]!.noFailurePayloadExport = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "android-os-telemetry-on-telemetry") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[0]!.telemetryCases[0]!.noOsTelemetry = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "ios-private-key-redaction-missing") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[1]!.telemetryCases[0]!.noPrivateKeyMaterial = false;
    telemetryRedactionHarnesses[1]!.telemetryCases[0]!.redactedFields =
      telemetryRedactionHarnesses[1]!.telemetryCases[0]!.redactedFields.filter((field) => field !== "private_key");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "failure-rollback-harness-drift") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[0]!.failureRollbackHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  if (name === "guard-disabled") {
    const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    telemetryRedactionHarnesses[0]!.guards.noFailurePayloadExport = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
      ...input,
      telemetryRedactionHarnesses,
    });
  }

  throw new Error(`unknown telemetry/redaction negative case: ${name}`);
}

test("contact-warning native platform adapter telemetry/redaction fixture is canonical", () => {
  assert.equal(
    telemetryFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(telemetryFixtures, createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet());
});

test("contact-warning native platform adapter telemetry/redaction accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter telemetry/redaction references match platform modules", async () => {
  assert.deepEqual(
    await telemetryHarnesses(),
    createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter telemetry/redaction pins local redaction invariants", async () => {
  for (const declaration of await telemetryHarnesses()) {
    assert.equal(declaration.dependsOnFailureRollbackHarness, "device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness");
    assert.deepEqual(declaration.telemetryCases, telemetryFixtures.required_telemetry_cases);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.diagnosticPayloadKind === "redacted_local_contact_warning_failure_diagnostic"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.idempotencyKeyHandling === "redacted_local_hash_ref_only"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.diagnosticEnvelopeHandling === "metadata_only_no_failure_payload_export"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.localOnly && caseItem.deterministicEvent && caseItem.boundedPayload), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noExport && caseItem.noOsTelemetry), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noIdentifierFields && caseItem.noPrivateKeyMaterial), true);
    assert.equal(JSON.stringify(declaration.telemetryCases).includes("raw_account_id\":\""), false);
    assert.equal(JSON.stringify(declaration.telemetryCases).includes("failure_payload\":\""), false);
  }
});

test("contact-warning native platform adapter telemetry/redaction preserves negative fixture issue statuses", async () => {
  for (const negative of telemetryFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeTelemetryCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter telemetry/redaction rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
  telemetryRedactionHarnesses[0]!.v = 2 as never;
  telemetryRedactionHarnesses[0]!.kind = "wrong-kind";
  telemetryRedactionHarnesses[0]!.dependsOnFailureRollbackHarness = "wrong-dependency";
  telemetryRedactionHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  telemetryRedactionHarnesses[0]!.networkAccess = "allowed";
  telemetryRedactionHarnesses[0]!.productionMutation = "allowed";
  telemetryRedactionHarnesses[0]!.persistentStorageWrites = "allowed";
  telemetryRedactionHarnesses[0]!.telegramInitData = "allowed";
  telemetryRedactionHarnesses[0]!.privateKeyMaterial = "allowed";
  telemetryRedactionHarnesses[0]!.failureRollbackHarness.kind = "wrong-kind";
  telemetryRedactionHarnesses[0]!.telemetryCases = telemetryRedactionHarnesses[0]!.telemetryCases.slice(1);
  telemetryRedactionHarnesses[0]!.telemetryCases[0]!.noNetworkRequests = false;
  telemetryRedactionHarnesses[0]!.telemetryCases[0]!.safeFields = [
    ...telemetryRedactionHarnesses[0]!.telemetryCases[0]!.safeFields,
    "account_id",
  ];
  telemetryRedactionHarnesses[0]!.telemetryCases[0]!.redactedFields =
    telemetryRedactionHarnesses[0]!.telemetryCases[0]!.redactedFields.filter((field) => field !== "account_id");
  telemetryRedactionHarnesses[0]!.forbiddenTelemetryActions = [];
  telemetryRedactionHarnesses[0]!.forbiddenTelemetryFields = [];
  telemetryRedactionHarnesses[0]!.telemetrySemantics = [];
  telemetryRedactionHarnesses[0]!.platformTelemetryAdapters = [];
  telemetryRedactionHarnesses[0]!.bindings.telemetryContractRef = "wrong-ref";
  telemetryRedactionHarnesses[0]!.guards.noBackgroundUpload = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness({
    ...input,
    telemetryRedactionHarnesses,
  }));

  assert.equal(statuses.includes("telemetry_redaction_harness_version_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("failure_rollback_harness_mismatch"), true);
  assert.equal(statuses.includes("telemetry_case_missing"), true);
  assert.equal(statuses.includes("telemetry_policy_mismatch"), true);
  assert.equal(statuses.includes("telemetry_mutation_present"), true);
  assert.equal(statuses.includes("telemetry_sensitive_field_present"), true);
  assert.equal(statuses.includes("telemetry_redaction_missing"), true);
  assert.equal(statuses.includes("forbidden_telemetry_action_missing"), true);
  assert.equal(statuses.includes("telemetry_semantic_missing"), true);
  assert.equal(statuses.includes("platform_telemetry_adapter_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("telemetry_redaction_guard_missing"), true);
});

test("contact-warning native platform adapter telemetry/redaction script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-telemetry-redaction-harness"],
    "node scripts/check-contact-warning-native-platform-adapter-telemetry-redaction-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-telemetry-redaction-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterTelemetryRedactionHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_telemetry_redaction_harness_ready/);
});

test("contact-warning native platform adapter telemetry/redaction is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-failure-rollback-harness"]');
  const telemetryIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-telemetry-redaction-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(failureIndex, -1);
  assert.notEqual(telemetryIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(failureIndex < telemetryIndex, true);
  assert.equal(telemetryIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-telemetry-redaction-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-telemetry-redaction-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native platform adapter telemetry\/redaction harness/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-telemetry-redaction-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness"), false);
});
