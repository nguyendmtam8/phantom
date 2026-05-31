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
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureSourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.js";
import {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot,
} from "../src/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.js";

const fixtureRaw = readFileSync(
  new URL(
    "./fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.v1.json",
    import.meta.url,
  ),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as
  DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet;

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

async function loadReplay(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration> {
  const module = await import(path);
  assert.equal(
    typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness,
    "function",
  );
  assert.equal(
    module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(),
    module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS as
    DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration;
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

async function replayHarnesses():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[]> {
  return [
    await loadReplay("../native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs"),
    await loadReplay("../native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs"),
    await loadReplay("../native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs"),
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

function replaySourceSnapshot(
  overrides: Partial<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencySourceSnapshot {
  const replaySources = [
    "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  ].map(read).join("\n");

  return {
    replay_harness_sources: replaySources,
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

async function readyPayloadEvaluation():
  Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures({
    payloadFixtures: await payloadFixtures(),
    native_diagnostic_sink_platform_adapter_scenario_harness_evaluation: await readyScenarioEvaluation(),
    sources: payloadSourceSnapshot(),
  });
}

async function readyInput() {
  return {
    replayHarnesses: await replayHarnesses(),
    native_diagnostic_sink_platform_adapter_payload_fixtures_evaluation: await readyPayloadEvaluation(),
    sources: replaySourceSnapshot(),
  };
}

function issueStatuses(
  evaluation: DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation,
): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyEvaluation> {
  const input = await readyInput();

  if (name === "payload-fixtures-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      native_diagnostic_sink_platform_adapter_payload_fixtures_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-diagnostic-sink-platform-adapter-payload-fixtures",
          status: "payload_trace_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-replay-harness") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: input.replayHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-replay-order-drift") {
    const replayInput = clone(input.replayHarnesses);
    replayInput[0]!.replayCases = [
      replayInput[0]!.replayCases[1]!,
      replayInput[0]!.replayCases[0]!,
      ...replayInput[0]!.replayCases.slice(2),
    ];
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: replayInput,
    });
  }

  if (name === "ios-idempotency-key-drift") {
    const replayInput = clone(input.replayHarnesses);
    replayInput[1]!.replayCases[0]!.expectedIdempotencyKey = "wrong-key";
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: replayInput,
    });
  }

  if (name === "desktop-export-on-replay") {
    const replayInput = clone(input.replayHarnesses);
    replayInput[2]!.replayCases[0]!.noExportOnReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: replayInput,
    });
  }

  if (name === "android-os-telemetry-on-replay") {
    const replayInput = clone(input.replayHarnesses);
    replayInput[0]!.replayCases[0]!.noOsTelemetryOnReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: replayInput,
    });
  }

  if (name === "ios-identifier-on-replay") {
    const replayInput = clone(input.replayHarnesses);
    replayInput[1]!.replayCases[0]!.noIdentifierFieldsOnReplay = false;
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      replayHarnesses: replayInput,
    });
  }

  if (name === "missing-replay-source-marker") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      sources: replaySourceSnapshot({
        replay_harness_sources: replaySourceSnapshot().replay_harness_sources!.replaceAll(
          "drop_without_export",
          "drop_removed",
        ),
      }),
    });
  }

  if (name === "forbidden-replay-source-os-handle") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      sources: replaySourceSnapshot({
        replay_harness_sources: `${replaySourceSnapshot().replay_harness_sources}\nosTelemetryHandle:`,
      }),
    });
  }

  if (name === "public-server-marker-forbidden") {
    return evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
      ...input,
      sources: replaySourceSnapshot({
        current_public_server_source: `${replaySourceSnapshot().current_public_server_source}\nnative_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness`,
      }),
    });
  }

  throw new Error(`unknown contact-warning diagnostic sink platform adapter payload replay/idempotency negative case: ${name}`);
}

test("contact-warning native diagnostic sink platform adapter payload replay/idempotency fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    fixtures,
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyFixtureSet(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload replay/idempotency accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(await readyInput()),
    {
      status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures_ready",
      issues: [],
    },
  );
});

test("contact-warning native diagnostic sink platform adapter payload replay/idempotency references match platform modules", async () => {
  assert.deepEqual(
    await replayHarnesses(),
    createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations(),
  );
});

test("contact-warning native diagnostic sink platform adapter payload replay stays local/idempotent/drop-only", async () => {
  for (const declaration of await replayHarnesses()) {
    assert.deepEqual(declaration.replayCases, fixtures.required_replay_cases);
    for (const replay of declaration.replayCases) {
      assert.equal(replay.idempotent, true);
      assert.equal(replay.localOnly, true);
      assert.equal(replay.dropWithoutExport, true);
      assert.equal(replay.replaySafe, true);
      assert.equal(replay.noExportOnReplay, true);
      assert.equal(replay.noPlatformOutputOnReplay, true);
      assert.equal(replay.noOsTelemetryOnReplay, true);
      assert.equal(replay.noNetworkOnReplay, true);
      assert.equal(replay.noServerLifecycleMutationOnReplay, true);
      assert.equal(replay.noSilentTrustUpdateOnReplay, true);
      assert.equal(replay.sensitiveFieldsAbsent.includes("account_id"), true);
      assert.equal(replay.sensitiveFieldsAbsent.includes("os_telemetry_handle"), true);
      assert.match(replay.expectedIdempotencyKey, /^cw-diagnostic-sink-platform-adapter-payload-idem:/);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload replay preserves negative fixture statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native diagnostic sink platform adapter payload replay rejects shape drift and weak guards", async () => {
  const input = await readyInput();
  const replayInput = clone(input.replayHarnesses);
  replayInput[0]!.v = 2 as never;
  replayInput[0]!.kind = "wrong-kind";
  replayInput[0]!.harnessName = "wrong-name";
  replayInput[0]!.dependsOnPayloadFixtures = "wrong-dependency";
  replayInput[0]!.actionFixtureRef = "wrong-fixture";
  replayInput[0]!.networkAccess = "allowed";
  replayInput[0]!.productionMutation = "allowed";
  replayInput[0]!.persistentStorageWrites = "allowed";
  replayInput[0]!.payloadFixtures.kind = "wrong-kind";
  replayInput[0]!.replayCases = replayInput[0]!.replayCases.slice(1);
  replayInput[0]!.replayCases[0]!.expectedIdempotencyKey = "wrong-key";
  replayInput[0]!.replayCases[0]!.noPlatformOutputOnReplay = false;
  replayInput[0]!.replayCases[0]!.noServerLifecycleMutationOnReplay = false;
  replayInput[0]!.replayCases[0]!.noSilentTrustUpdateOnReplay = false;
  replayInput[0]!.replayCases[0]!.noSecretsOnReplay = false;
  replayInput[0]!.replayCases[0]!.sensitiveFieldsAbsent =
    replayInput[0]!.replayCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "account_id");
  replayInput[0]!.forbiddenReplayActions = [];
  replayInput[0]!.sourceFiles = [];
  replayInput[0]!.bindings.idempotencyContractRef = "wrong-ref";
  replayInput[0]!.guards.noNetworkRequests = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...input,
    replayHarnesses: replayInput,
  }));

  assert.equal(statuses.includes("replay_harness_version_mismatch"), true);
  assert.equal(statuses.includes("replay_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("replay_harness_name_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("payload_fixtures_mismatch"), true);
  assert.equal(statuses.includes("replay_case_missing"), true);
  assert.equal(statuses.includes("replay_case_order_mismatch"), true);
  assert.equal(statuses.includes("idempotency_key_mismatch"), true);
  assert.equal(statuses.includes("replay_platform_output_present"), true);
  assert.equal(statuses.includes("replay_server_lifecycle_mutation_present"), true);
  assert.equal(statuses.includes("replay_silent_trust_update_present"), true);
  assert.equal(statuses.includes("replay_secret_present"), true);
  assert.equal(statuses.includes("replay_identifier_present"), true);
  assert.equal(statuses.includes("forbidden_replay_action_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("replay_guard_missing"), true);
});

test("contact-warning native diagnostic sink platform adapter payload replay script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"],
    "node scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready/);
});

test("contact-warning native diagnostic sink platform adapter payload replay is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const payloadIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures"]');
  const replayIndex = verifySource.indexOf('["run", "check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(payloadIndex, -1);
  assert.notEqual(replayIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(payloadIndex < replayIndex, true);
  assert.equal(replayIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native diagnostic sink platform adapter payload replay\/idempotency harness/);
  assert.equal(serverSource.includes("contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness"), false);
});
