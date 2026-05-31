import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

async function loadFailure(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness, "function");
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration;
}

async function failureHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration[]> {
  return [
    await loadFailure("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
    await loadFailure("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
    await loadFailure("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs"),
  ];
}

function readyReplayEvaluation() {
  return {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready" as const,
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready" as const,
    issues: [],
  };
}

function sourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackSourceSnapshot {
  const failureSources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ].map(read).join("\n");

  return {
    failure_rollback_sources: failureSources,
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
    failureRollbackHarnesses: await failureHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: readyReplayEvaluation(),
    sources: sourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackEvaluation> {
  const input = await readyInput();

  if (name === "payload-replay-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
          status: "replay_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-failure-rollback-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: input.failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-failure-order-drift") {
    const failureInput = clone(input.failureRollbackHarnesses);
    failureInput[0]!.failureCases = [
      failureInput[0]!.failureCases[1]!,
      failureInput[0]!.failureCases[0]!,
      ...failureInput[0]!.failureCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: failureInput,
    });
  }

  if (name === "ios-rollback-target-drift") {
    const failureInput = clone(input.failureRollbackHarnesses);
    failureInput[1]!.failureCases[0]!.rollbackTargetState = "silent_trust_update";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: failureInput,
    });
  }

  if (name === "desktop-export-on-failure") {
    const failureInput = clone(input.failureRollbackHarnesses);
    failureInput[2]!.failureCases[0]!.noExportOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: failureInput,
    });
  }

  if (name === "android-os-telemetry-on-failure") {
    const failureInput = clone(input.failureRollbackHarnesses);
    failureInput[0]!.failureCases[0]!.noOsTelemetryOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: failureInput,
    });
  }

  if (name === "ios-identifier-on-failure") {
    const failureInput = clone(input.failureRollbackHarnesses);
    failureInput[1]!.failureCases[0]!.noIdentifierFieldsOnFailure = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: failureInput,
    });
  }

  if (name === "missing-failure-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        failure_rollback_sources: sourceSnapshot().failure_rollback_sources!.replaceAll(
          "drop_without_export",
          "drop_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-failure-source-os-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        failure_rollback_sources: `${sourceSnapshot().failure_rollback_sources}\nosTelemetryHandle:`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
      ...input,
      sources: sourceSnapshot({
        current_public_server_source: `${sourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload failure/rollback negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload failure/rollback fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback references match platform modules", async () => {
  assert.deepEqual(
    await failureHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback stays local rollback-only", async () => {
  for (const declaration of await failureHarnesses()) {
    assert.deepEqual(declaration.failureCases, fixtures.required_failure_cases);
    for (const failure of declaration.failureCases) {
      assert.equal(failure.localOnly, true);
      assert.equal(failure.dropWithoutExport, true);
      assert.equal(failure.rollbackRequired, true);
      assert.equal(failure.rollbackIdempotent, true);
      assert.equal(failure.malformedPayloadRejected, true);
      assert.equal(failure.failedDuplicateRollback, true);
      assert.equal(failure.noExportOnFailure, true);
      assert.equal(failure.noPlatformOutputOnFailure, true);
      assert.equal(failure.noOsTelemetryOnFailure, true);
      assert.equal(failure.noNetworkOnFailure, true);
      assert.equal(failure.noServerLifecycleMutationOnFailure, true);
      assert.equal(failure.noSilentTrustUpdateOnFailure, true);
      assert.equal(failure.sensitiveFieldsAbsent.includes("account_id"), true);
      assert.equal(failure.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
      assert.match(failure.expectedIdempotencyKey, /^cw-diagnostic-sink-platform-adapter-payload-idem:/);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const failureInput = clone(input.failureRollbackHarnesses);
  failureInput[0]!.v = 2 as never;
  failureInput[0]!.kind = "wrong-kind";
  failureInput[0]!.harnessName = "wrong-name";
  failureInput[0]!.dependsOnReplayIdempotencyHarness = "wrong-dependency";
  failureInput[0]!.actionFixtureRef = "wrong-fixture";
  failureInput[0]!.networkAccess = "allowed";
  failureInput[0]!.productionMutation = "allowed";
  failureInput[0]!.persistentStorageWrites = "allowed";
  failureInput[0]!.replayHarness.kind = "wrong-kind";
  failureInput[0]!.failureCases = failureInput[0]!.failureCases.slice(1);
  failureInput[0]!.failureCases[0]!.expectedIdempotencyKey = "wrong-key";
  failureInput[0]!.failureCases[0]!.noPlatformOutputOnFailure = false;
  failureInput[0]!.failureCases[0]!.noServerLifecycleMutationOnFailure = false;
  failureInput[0]!.failureCases[0]!.noSilentTrustUpdateOnFailure = false;
  failureInput[0]!.failureCases[0]!.noSecretsOnFailure = false;
  failureInput[0]!.failureCases[0]!.sensitiveFieldsAbsent =
    failureInput[0]!.failureCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "account_id");
  failureInput[0]!.forbiddenFailureActions = [];
  failureInput[0]!.sourceFiles = [];
  failureInput[0]!.bindings.rollbackContractRef = "wrong-ref";
  failureInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...input,
    failureRollbackHarnesses: failureInput,
  }));

  assert.equal(statuses.includes("failure_rollback_harness_version_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("payload_replay_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("failure_case_order_mismatch"), true);
  assert.equal(statuses.includes("idempotency_key_mismatch"), true);
  assert.equal(statuses.includes("failure_platform_output_present"), true);
  assert.equal(statuses.includes("failure_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("failure_silent_trust_update_present"), true);
  assert.equal(statuses.includes("failure_secret_present"), true);
  assert.equal(statuses.includes("failure_identifier_present"), true);
  assert.equal(statuses.includes("forbidden_failure_action_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload failure/rollback is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const replayIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]');
  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(replayIndex, -1);
  assert.notEqual(failureIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(replayIndex < failureIndex, true);
  assert.equal(failureIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload failure\/rollback harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness"), false);
});
