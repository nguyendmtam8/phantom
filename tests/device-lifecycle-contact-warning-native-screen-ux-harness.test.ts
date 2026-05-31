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
  type DeviceLifecycleContactWarningNativeScenarioReducerEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativeScenarioReducer.js";
import {
  createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeScreenUxHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativeScreenUxHarness.js";

const screenUxFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json", import.meta.url),
  "utf8",
);
const screenUxFixtures = JSON.parse(
  screenUxFixtureRaw,
) as DeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet;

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

async function loadScreenUxDeclaration(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScreenUxHarness, "function");
  assert.equal(
    module.runContactWarningNativeScreenUxHarness(),
    module.CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS as DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration;
}

async function screenUxDeclarations():
  Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration[]> {
  return [
    await loadScreenUxDeclaration("../native/android/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreenUxDeclaration("../native/ios/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreenUxDeclaration("../native/desktop/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
  ];
}

async function readyScenarioReducerEvaluation(): Promise<DeviceLifecycleContactWarningNativeScenarioReducerEvaluation> {
  const nativeActionHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeActionHarness({
    harnesses: await actionHarnesses(),
    action_fixture: actionFixture,
  });
  const nativeUiStateContractEvaluation = evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    declarations: await uiStateDeclarations(),
    native_action_harness_evaluation: nativeActionHarnessEvaluation,
  });

  return evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    declarations: await scenarioReducerDeclarations(),
    native_ui_state_contract_evaluation: nativeUiStateContractEvaluation,
  });
}

async function readyInput() {
  return {
    declarations: await screenUxDeclarations(),
    native_scenario_reducer_evaluation: await readyScenarioReducerEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeScreenUxCase(name: string): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation> {
  const input = await readyInput();

  if (name === "missing-scenario-reducer") {
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      declarations: input.declarations,
    });
  }

  if (name === "scenario-reducer-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      declarations: input.declarations,
      native_scenario_reducer_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-ui-state-contract",
          status: "native_ui_state_contract_not_ready",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-screen-ux") {
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      ...input,
      declarations: input.declarations.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "verification-resolves-on-open") {
    const declarations = clone(input.declarations);
    const flow = declarations[0]!.flows.find((candidate) => candidate.scenario === "verify_new_device_seen_only")!;
    flow.warningResolved = true;
    flow.verificationSeenOnly = false;
    flow.surfaces = [...flow.surfaces, "resolved_notice_surface"];
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-without-confirmation-screen") {
    const declarations = clone(input.declarations);
    const flow = declarations[1]!.flows.find((candidate) => candidate.scenario === "revoked_device_requires_confirmation")!;
    flow.requiresExplicitConfirmation = false;
    flow.surfaces = flow.surfaces.filter((surface) => surface !== "destructive_confirmation_surface");
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      ...input,
      declarations,
    });
  }

  if (name === "storage-failure-no-blocked-screen") {
    const declarations = clone(input.declarations);
    const flow = declarations[2]!.flows.find((candidate) => candidate.scenario === "revoked_device_storage_failure_blocks")!;
    flow.showsBlockedStorageFailure = false;
    flow.surfaces = flow.surfaces.filter((surface) => surface !== "blocked_storage_error_surface");
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      ...input,
      declarations,
    });
  }

  if (name === "desktop-silent-trust") {
    const declarations = clone(input.declarations);
    declarations[2]!.flows[0]!.silentTrustUpdate = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
      ...input,
      declarations,
    });
  }

  throw new Error(`unknown negative contact-warning native screen UX fixture case: ${name}`);
}

test("contact-warning native screen UX fixture is canonical", () => {
  assert.equal(
    screenUxFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    screenUxFixtures,
    createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet(),
  );
});

test("contact-warning native screen UX harness accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeScreenUxHarness(await readyInput()),
    {
      status: "native_contact_warning_screen_ux_harness_ready",
      dependency_status: "native_contact_warning_scenario_reducer_ready",
      issues: [],
    },
  );
});

test("contact-warning native screen UX reference declarations match platform modules", async () => {
  assert.deepEqual(
    await screenUxDeclarations(),
    createDeviceLifecycleContactWarningNativeScreenUxHarnessReferenceDeclarations(),
  );
});

test("contact-warning native screen UX binds every flow to canonical reducer output", async () => {
  const declarations = await screenUxDeclarations();
  for (const declaration of declarations) {
    for (const binding of declaration.reducerBindings) {
      assert.equal(binding.reducerResult.finalState.uiState, binding.expectedFlow.reducerTerminalState);
      assert.equal(binding.reducerResult.finalState.status, binding.expectedFlow.reducerStatus);
      assert.equal(binding.reducerResult.finalState.warningResolved, binding.expectedFlow.warningResolved);
      assert.equal(binding.reducerResult.finalState.serverLifecycleMutation, "forbidden");
      assert.equal(binding.reducerResult.finalState.silentTrustUpdate, "forbidden");
    }
  }
});

test("contact-warning native screen UX preserves negative fixture issue statuses", async () => {
  for (const negative of screenUxFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeScreenUxCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native screen UX rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const declarations = clone(input.declarations);
  declarations[0]!.v = 2 as never;
  declarations[0]!.kind = "wrong-kind";
  declarations[0]!.dependsOnScenarioReducer = "wrong-dependency";
  declarations[0]!.actionFixtureRef = "wrong-fixture";
  declarations[0]!.networkAccess = "allowed";
  declarations[0]!.telegramInitData = "allowed";
  declarations[0]!.privateKeyMaterial = "allowed";
  declarations[0]!.screens = declarations[0]!.screens.slice(1);
  declarations[0]!.flows = declarations[0]!.flows.slice(1);
  declarations[0]!.reducerBindings = declarations[0]!.reducerBindings.filter((binding) =>
    binding.scenario !== "reverify_account_seen_only",
  );
  declarations[0]!.uxSemantics = [];
  declarations[0]!.platformSurfaces = [];

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    ...input,
    declarations,
  }));

  assert.equal(statuses.includes("screen_ux_version_mismatch"), true);
  assert.equal(statuses.includes("screen_ux_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("screen_missing"), true);
  assert.equal(statuses.includes("flow_missing"), true);
  assert.equal(statuses.includes("reducer_binding_missing"), true);
  assert.equal(statuses.includes("ux_semantic_missing"), true);
  assert.equal(statuses.includes("platform_surface_missing"), true);
});

test("contact-warning native screen UX script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-screen-ux-harness"],
    "node scripts/check-contact-warning-native-screen-ux-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-screen-ux-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeScreenUxHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-screen-ux-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeScreenUxHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_screen_ux_harness_ready/);
});

test("contact-warning native screen UX is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const reducerIndex = verifySource.indexOf('["run", "check:contact-warning-native-scenario-reducer"]');
  const screenUxIndex = verifySource.indexOf('["run", "check:contact-warning-native-screen-ux-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(reducerIndex, -1);
  assert.notEqual(screenUxIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(reducerIndex < screenUxIndex, true);
  assert.equal(screenUxIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-screen-ux-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-screen-ux-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native screen UX harness/);
  assert.equal(serverSource.includes("contact-warning-native-screen-ux-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeScreenUxHarness"), false);
});
