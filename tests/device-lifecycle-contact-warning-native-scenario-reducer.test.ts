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
  type DeviceLifecycleContactWarningNativeUiStateEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativeUiStateContract.js";
import {
  createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet,
  createDeviceLifecycleContactWarningNativeScenarioReducerReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer,
  runDeviceLifecycleContactWarningNativeScenarioTrace,
  type DeviceLifecycleContactWarningNativeScenarioReducerDeclaration,
  type DeviceLifecycleContactWarningNativeScenarioReducerEvaluation,
  type DeviceLifecycleContactWarningNativeScenarioReducerFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativeScenarioReducer.js";

const reducerFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-scenario-reducer.v1.json", import.meta.url),
  "utf8",
);
const reducerFixtures = JSON.parse(
  reducerFixtureRaw,
) as DeviceLifecycleContactWarningNativeScenarioReducerFixtureSet;

const actionFixture = JSON.parse(
  readFileSync(new URL("./fixtures/device-lifecycle-contact-warning-actions.v1.json", import.meta.url), "utf8"),
) as DeviceLifecycleContactWarningActionFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function loadActionHarness(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeActionHarnessDeclaration> {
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

async function loadUiStateDeclaration(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeUiStateContract, "function");
  return module.CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT as DeviceLifecycleContactWarningNativeUiStateDeclaration;
}

async function uiStateDeclarations(): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration[]> {
  return [
    await loadUiStateDeclaration("../native/android/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiStateDeclaration("../native/ios/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiStateDeclaration("../native/desktop/contact-warning/contactWarningNativeUiStateContract.mjs"),
  ];
}

async function loadScenarioReducerDeclaration(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScenarioReducer, "function");
  assert.equal(
    module.runContactWarningNativeScenarioReducer(),
    module.CONTACT_WARNING_NATIVE_SCENARIO_REDUCER,
  );
  return module.CONTACT_WARNING_NATIVE_SCENARIO_REDUCER as DeviceLifecycleContactWarningNativeScenarioReducerDeclaration;
}

async function scenarioReducerDeclarations():
  Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration[]> {
  return [
    await loadScenarioReducerDeclaration("../native/android/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadScenarioReducerDeclaration("../native/ios/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadScenarioReducerDeclaration("../native/desktop/contact-warning/contactWarningNativeScenarioReducer.mjs"),
  ];
}

async function readyUiStateEvaluation(): Promise<DeviceLifecycleContactWarningNativeUiStateEvaluation> {
  const nativeActionHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeActionHarness({
    harnesses: await actionHarnesses(),
    action_fixture: actionFixture,
  });

  return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    declarations: await uiStateDeclarations(),
    native_action_harness_evaluation: nativeActionHarnessEvaluation,
  });
}

async function readyInput() {
  return {
    declarations: await scenarioReducerDeclarations(),
    native_ui_state_contract_evaluation: await readyUiStateEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeScenarioReducerEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeReducerCase(name: string): Promise<DeviceLifecycleContactWarningNativeScenarioReducerEvaluation> {
  const input = await readyInput();

  if (name === "missing-ui-state-contract") {
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      declarations: input.declarations,
    });
  }

  if (name === "ui-state-contract-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      declarations: input.declarations,
      native_ui_state_contract_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-action-harness",
          status: "native_action_harness_not_ready",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-reducer") {
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      ...input,
      declarations: input.declarations.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "verification-resolves-on-open") {
    const declarations = clone(input.declarations);
    const trace = declarations[0]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "verify_new_device_seen_only",
    )!;
    trace.expectedFinalState = {
      ...trace.expectedFinalState,
      uiState: "warning_resolved",
      status: "resolved",
      warningResolved: true,
      seenOnly: false,
    };
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-skips-confirmation") {
    const declarations = clone(input.declarations);
    const trace = declarations[1]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "revoked_device_confirmed_removes_trust",
    )!;
    trace.events = ["warning_received", "local_trust_removed"];
    declarations[1]!.forbiddenBypassTraces = declarations[1]!.forbiddenBypassTraces.filter((traceCandidate) =>
      traceCandidate.name !== "revoked_no_confirmation_forbidden",
    );
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      ...input,
      declarations,
    });
  }

  if (name === "storage-failure-resolves") {
    const declarations = clone(input.declarations);
    const trace = declarations[2]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "revoked_device_storage_failure_blocks",
    )!;
    trace.expectedFinalState = {
      ...trace.expectedFinalState,
      uiState: "warning_resolved",
      status: "resolved",
      localTrust: "removed",
      warningResolved: true,
    };
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      ...input,
      declarations,
    });
  }

  if (name === "desktop-silent-trust") {
    const declarations = clone(input.declarations);
    declarations[2]!.scenarioResults[0]!.finalState.silentTrustUpdate = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
      ...input,
      declarations,
    });
  }

  throw new Error(`unknown negative contact-warning native scenario reducer fixture case: ${name}`);
}

test("contact-warning native scenario reducer fixture is canonical", () => {
  assert.equal(
    reducerFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    reducerFixtures,
    createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet(),
  );
});

test("contact-warning native scenario reducer accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeScenarioReducer(await readyInput()),
    {
      status: "native_contact_warning_scenario_reducer_ready",
      dependency_status: "native_contact_warning_ui_state_contract_ready",
      issues: [],
    },
  );
});

test("contact-warning native scenario reducer reference declarations match platform modules", async () => {
  assert.deepEqual(
    await scenarioReducerDeclarations(),
    createDeviceLifecycleContactWarningNativeScenarioReducerReferenceDeclarations(),
  );
});

test("contact-warning native scenario reducer runs canonical traces and rejects bypasses", () => {
  for (const trace of reducerFixtures.required_scenario_traces) {
    const result = runDeviceLifecycleContactWarningNativeScenarioTrace(trace);
    assert.deepEqual(result.finalState, trace.expectedFinalState, trace.scenario);
    assert.equal(result.rejectedEvents.length, 0, trace.scenario);
  }

  for (const bypass of reducerFixtures.required_forbidden_bypass_traces) {
    const result = runDeviceLifecycleContactWarningNativeScenarioTrace({
      scenario: "revoked_device_storage_failure_blocks",
      action: bypass.action,
      events: bypass.events,
      expectedFinalState: reducerFixtures.required_scenario_traces[0]!.expectedFinalState,
    });
    assert.equal(
      result.rejectedEvents.some((rejected) => rejected.event === bypass.expectedRejectedEvent),
      true,
      bypass.name,
    );
    assert.equal(result.finalState.warningResolved, false, bypass.name);
  }
});

test("contact-warning native scenario reducer preserves negative fixture issue statuses", async () => {
  for (const negative of reducerFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeReducerCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native scenario reducer rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const declarations = clone(input.declarations);
  declarations[0]!.v = 2 as never;
  declarations[0]!.kind = "wrong-kind";
  declarations[0]!.dependsOnUiStateContract = "wrong-dependency";
  declarations[0]!.actionFixtureRef = "wrong-fixture";
  declarations[0]!.networkAccess = "allowed";
  declarations[0]!.telegramInitData = "allowed";
  declarations[0]!.privateKeyMaterial = "allowed";
  declarations[0]!.scenarioTraces = declarations[0]!.scenarioTraces.slice(1);
  declarations[0]!.scenarioResults = declarations[0]!.scenarioResults.filter((result) =>
    result.scenario !== "reverify_account_seen_only",
  );
  declarations[0]!.forbiddenBypassTraces = declarations[0]!.forbiddenBypassTraces.slice(1);
  declarations[0]!.reducerSemantics = [];
  declarations[0]!.platformSignals = [];

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    ...input,
    declarations,
  }));

  assert.equal(statuses.includes("reducer_version_mismatch"), true);
  assert.equal(statuses.includes("reducer_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("scenario_result_missing"), true);
  assert.equal(statuses.includes("forbidden_bypass_trace_missing"), true);
  assert.equal(statuses.includes("reducer_semantic_missing"), true);
  assert.equal(statuses.includes("platform_signal_missing"), true);
});

test("contact-warning native scenario reducer script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-scenario-reducer"],
    "node scripts/check-contact-warning-native-scenario-reducer.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-scenario-reducer.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeScenarioReducer\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-scenario-reducer\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeScenarioReducer\.mjs/);
  assert.match(scriptSource, /native_contact_warning_scenario_reducer_ready/);
});

test("contact-warning native scenario reducer is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const actionHarnessIndex = verifySource.indexOf('["run", "check:contact-warning-native-action-harness"]');
  const uiStateIndex = verifySource.indexOf('["run", "check:contact-warning-native-ui-state-contract"]');
  const reducerIndex = verifySource.indexOf('["run", "check:contact-warning-native-scenario-reducer"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(actionHarnessIndex, -1);
  assert.notEqual(uiStateIndex, -1);
  assert.notEqual(reducerIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(actionHarnessIndex < uiStateIndex, true);
  assert.equal(uiStateIndex < reducerIndex, true);
  assert.equal(reducerIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-scenario-reducer preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-scenario-reducer/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_SCENARIO_REDUCER/);
  assert.match(deploySource, /Checking contact-warning native scenario reducer/);
  assert.equal(serverSource.includes("contact-warning-native-scenario-reducer"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeScenarioReducer"), false);
});
