import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  evaluateDeviceLifecycleContactWarningNativeActionHarness,
  type DeviceLifecycleContactWarningActionFixtureSet,
  type DeviceLifecycleContactWarningNativeActionHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeActionHarness.js";
import {
  evaluateDeviceLifecycleContactWarningNativeUiStateContract,
  type DeviceLifecycleContactWarningNativeUiStateDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeUiStateContract.js";
import {
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer,
  type DeviceLifecycleContactWarningNativeScenarioReducerDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeScenarioReducer.js";
import {
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativeScreenUxHarness.js";
import {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.js";
import {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.js";
import {
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet,
  type DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.js";

const replayFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness.v1.json", import.meta.url),
  "utf8",
);
const replayFixtures = JSON.parse(replayFixtureRaw) as
  DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet;

const actionFixture = JSON.parse(
  readFileSync(new URL("./fixtures/device-lifecycle-contact-warning-actions.v1.json", import.meta.url), "utf8"),
) as DeviceLifecycleContactWarningActionFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function loadActionHarness(path: string): Promise<DeviceLifecycleContactWarningNativeActionHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeActionHarness, "function");
  return module.CONTACT_WARNING_NATIVE_ACTION_HARNESS as DeviceLifecycleContactWarningNativeActionHarnessDeclaration;
}

async function actionHarnesses(): Promise<DeviceLifecycleContactWarningNativeActionHarnessDeclaration[]> {
  return [
    await loadActionHarness("../native/android/contact-warning/contactWarningNativeActionHarness.mjs"),
    await loadActionHarness("../native/ios/contact-warning/contactWarningNativeActionHarness.mjs"),
    await loadActionHarness("../native/desktop/contact-warning/contactWarningNativeActionHarness.mjs"),
  ];
}

async function loadUiState(path: string): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeUiStateContract, "function");
  return module.CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT as DeviceLifecycleContactWarningNativeUiStateDeclaration;
}

async function uiStates(): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration[]> {
  return [
    await loadUiState("../native/android/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiState("../native/ios/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiState("../native/desktop/contact-warning/contactWarningNativeUiStateContract.mjs"),
  ];
}

async function loadReducer(path: string): Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScenarioReducer, "function");
  return module.CONTACT_WARNING_NATIVE_SCENARIO_REDUCER as DeviceLifecycleContactWarningNativeScenarioReducerDeclaration;
}

async function reducers(): Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration[]> {
  return [
    await loadReducer("../native/android/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadReducer("../native/ios/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadReducer("../native/desktop/contact-warning/contactWarningNativeScenarioReducer.mjs"),
  ];
}

async function loadScreen(path: string): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScreenUxHarness, "function");
  return module.CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS as DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration;
}

async function screens(): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration[]> {
  return [
    await loadScreen("../native/android/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreen("../native/ios/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreen("../native/desktop/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
  ];
}

async function loadFacade(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterFacade, "function");
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE as
    DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration;
}

async function facades(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration[]> {
  return [
    await loadFacade("../native/android/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadFacade("../native/ios/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadFacade("../native/desktop/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
  ];
}

async function loadScenario(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterScenarioHarness, "function");
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS as
    DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration;
}

async function scenarios(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration[]> {
  return [
    await loadScenario("../native/android/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
    await loadScenario("../native/ios/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
    await loadScenario("../native/desktop/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
  ];
}

async function loadPayload(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterPayloadFixtures, "function");
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES as
    DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration;
}

async function payloads(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration[]> {
  return [
    await loadPayload("../native/android/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
    await loadPayload("../native/ios/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
    await loadPayload("../native/desktop/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
  ];
}

async function loadReplay(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterReplayIdempotencyHarness, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterReplayIdempotencyHarness(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS as
    DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration;
}

async function replays(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessDeclaration[]> {
  return [
    await loadReplay("../native/android/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs"),
    await loadReplay("../native/ios/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs"),
    await loadReplay("../native/desktop/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs"),
  ];
}

async function readyPayloadEvaluation(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation> {
  const actionEvaluation = evaluateDeviceLifecycleContactWarningNativeActionHarness({
    harnesses: await actionHarnesses(),
    action_fixture: actionFixture,
  });
  const uiEvaluation = evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    declarations: await uiStates(),
    native_action_harness_evaluation: actionEvaluation,
  });
  const reducerEvaluation = evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    declarations: await reducers(),
    native_ui_state_contract_evaluation: uiEvaluation,
  });
  const screenEvaluation = evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    declarations: await screens(),
    native_scenario_reducer_evaluation: reducerEvaluation,
  });
  const facadeEvaluation = evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    declarations: await facades(),
    native_screen_ux_harness_evaluation: screenEvaluation,
  });
  const scenarioEvaluation = evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    declarations: await scenarios(),
    native_platform_adapter_facade_evaluation: facadeEvaluation,
  });
  return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
    payloadFixtures: await payloads(),
    native_platform_adapter_scenario_harness_evaluation: scenarioEvaluation,
  });
}

async function readyInput() {
  return {
    replayHarnesses: await replays(),
    native_platform_adapter_payload_fixtures_evaluation: await readyPayloadEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeReplayCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-payload-fixtures") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      replayHarnesses: input.replayHarnesses,
    });
  }

  if (name === "platform-adapter-payload-fixtures-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      replayHarnesses: input.replayHarnesses,
      native_platform_adapter_payload_fixtures_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "platform-adapter-payload-fixtures",
          status: "scenario_payload_trace_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-replay-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses: input.replayHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-payload-fixtures-drift") {
    const replayHarnesses = clone(input.replayHarnesses);
    replayHarnesses[0]!.payloadFixtures.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  if (name === "missing-replay-case") {
    const replayHarnesses = clone(input.replayHarnesses);
    replayHarnesses[0]!.replayCases = replayHarnesses[0]!.replayCases.slice(1);
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  if (name === "verification-replay-resolves") {
    const replayHarnesses = clone(input.replayHarnesses);
    const replay = replayHarnesses[1]!.replayCases.find((candidate) =>
      candidate.scenario === "verify_new_device_seen_only"
    )!;
    replay.replayFinalState.warningResolved = true;
    replay.replayFinalState.blocksSend = false;
    replay.seenOnlyDoesNotResolve = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  if (name === "storage-failure-replay-resolves") {
    const replayHarnesses = clone(input.replayHarnesses);
    const replay = replayHarnesses[2]!.replayCases.find((candidate) =>
      candidate.scenario === "revoked_device_storage_failure_blocks"
    )!;
    replay.replayFinalState.warningResolved = true;
    replay.replayFinalState.blocksSend = false;
    replay.storageFailureDoesNotResolve = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  if (name === "forbidden-replay-action-missing") {
    const replayHarnesses = clone(input.replayHarnesses);
    replayHarnesses[0]!.forbiddenReplayActions = replayHarnesses[0]!.forbiddenReplayActions
      .filter((action) => action !== "network_retry");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  if (name === "guard-disabled") {
    const replayHarnesses = clone(input.replayHarnesses);
    replayHarnesses[0]!.guards.noServerLifecycleMutation = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
      ...input,
      replayHarnesses,
    });
  }

  throw new Error(`unknown replay/idempotency negative case: ${name}`);
}

test("contact-warning native platform adapter replay/idempotency fixture is canonical", () => {
  assert.equal(
    replayFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(replayFixtures, createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet());
});

test("contact-warning native platform adapter replay/idempotency accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter replay/idempotency references match platform modules", async () => {
  assert.deepEqual(
    await replays(),
    createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarnessReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter replay/idempotency preserves replay invariants", async () => {
  for (const declaration of await replays()) {
    for (const replay of declaration.replayCases) {
      assert.equal(replay.idempotent, true);
      assert.equal(replay.localOnly, true);
      assert.equal(replay.noNetworkOnReplay, true);
      assert.equal(replay.noServerLifecycleMutationOnReplay, true);
      assert.equal(replay.noSilentTrustUpdateOnReplay, true);
      assert.equal(replay.sensitiveFieldsAbsent.includes("account_id"), true);
      if (replay.firstFinalState.verificationSeenOnly) {
        assert.equal(replay.replayFinalState.warningResolved, false);
        assert.equal(replay.replayFinalState.blocksSend, true);
      }
      if (replay.firstFinalState.storageFailureBlocked) {
        assert.equal(replay.replayFinalState.warningResolved, false);
        assert.equal(replay.replayFinalState.blocksSend, true);
      }
      if (replay.firstFinalState.warningResolved) {
        assert.equal(replay.replayFinalState.uiState, "warning_resolved");
        assert.equal(replay.replayFinalState.blocksSend, false);
      }
    }
  }
});

test("contact-warning native platform adapter replay/idempotency preserves negative fixture issue statuses", async () => {
  for (const negative of replayFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeReplayCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter replay/idempotency rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const replayHarnesses = clone(input.replayHarnesses);
  replayHarnesses[0]!.v = 2 as never;
  replayHarnesses[0]!.kind = "wrong-kind";
  replayHarnesses[0]!.dependsOnPlatformAdapterPayloadFixtures = "wrong-dependency";
  replayHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  replayHarnesses[0]!.networkAccess = "allowed";
  replayHarnesses[0]!.telegramInitData = "allowed";
  replayHarnesses[0]!.privateKeyMaterial = "allowed";
  replayHarnesses[0]!.payloadFixtures.kind = "wrong-kind";
  replayHarnesses[0]!.replayCases = replayHarnesses[0]!.replayCases.slice(1);
  replayHarnesses[0]!.replayCases[0]!.expectedIdempotencyKey = "wrong-key";
  replayHarnesses[0]!.replayCases[0]!.noNetworkOnReplay = false;
  replayHarnesses[0]!.replayCases[0]!.sensitiveFieldsAbsent =
    replayHarnesses[0]!.replayCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "account_id");
  replayHarnesses[0]!.forbiddenReplayActions = [];
  replayHarnesses[0]!.replaySemantics = [];
  replayHarnesses[0]!.platformReplayAdapters = [];
  replayHarnesses[0]!.bindings.replayContractRef = "wrong-ref";
  replayHarnesses[0]!.guards.noRawIdentifiers = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    ...input,
    replayHarnesses,
  }));

  assert.equal(statuses.includes("replay_harness_version_mismatch"), true);
  assert.equal(statuses.includes("replay_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("payload_fixtures_mismatch"), true);
  assert.equal(statuses.includes("replay_case_missing"), true);
  assert.equal(statuses.includes("idempotency_key_mismatch"), true);
  assert.equal(statuses.includes("replay_policy_mismatch"), true);
  assert.equal(statuses.includes("replay_identifier_present"), true);
  assert.equal(statuses.includes("forbidden_replay_action_missing"), true);
  assert.equal(statuses.includes("replay_semantic_missing"), true);
  assert.equal(statuses.includes("platform_replay_adapter_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("replay_guard_missing"), true);
});

test("contact-warning native platform adapter replay/idempotency script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-replay-idempotency-harness"],
    "node scripts/check-contact-warning-native-platform-adapter-replay-idempotency-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-replay-idempotency-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterReplayIdempotencyHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_replay_idempotency_harness_ready/);
});

test("contact-warning native platform adapter replay/idempotency is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const payloadFixturesIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-payload-fixtures"]');
  const replayIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-replay-idempotency-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(payloadFixturesIndex, -1);
  assert.notEqual(replayIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(payloadFixturesIndex < replayIndex, true);
  assert.equal(replayIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-replay-idempotency-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-replay-idempotency-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native platform adapter replay\/idempotency harness/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-replay-idempotency-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness"), false);
});
