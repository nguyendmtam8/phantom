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
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativeScreenUxHarness.js";
import {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.js";
import {
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness,
  runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";

const scenarioHarnessFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-scenario-harness.v1.json", import.meta.url),
  "utf8",
);
const scenarioHarnessFixtures = JSON.parse(
  scenarioHarnessFixtureRaw,
) as DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet;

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

async function loadUiStateDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration> {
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

async function loadScenarioReducerDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScenarioReducer, "function");
  return module.CONTACT_WARNING_NATIVE_SCENARIO_REDUCER as DeviceLifecycleContactWarningNativeScenarioReducerDeclaration;
}

async function scenarioReducerDeclarations(): Promise<DeviceLifecycleContactWarningNativeScenarioReducerDeclaration[]> {
  return [
    await loadScenarioReducerDeclaration("../native/android/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadScenarioReducerDeclaration("../native/ios/contact-warning/contactWarningNativeScenarioReducer.mjs"),
    await loadScenarioReducerDeclaration("../native/desktop/contact-warning/contactWarningNativeScenarioReducer.mjs"),
  ];
}

async function loadScreenUxDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeScreenUxHarness, "function");
  return module.CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS as DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration;
}

async function screenUxDeclarations(): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessDeclaration[]> {
  return [
    await loadScreenUxDeclaration("../native/android/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreenUxDeclaration("../native/ios/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
    await loadScreenUxDeclaration("../native/desktop/contact-warning/contactWarningNativeScreenUxHarness.mjs"),
  ];
}

async function loadPlatformAdapterFacadeDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterFacade, "function");
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE as DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration;
}

async function platformAdapterFacadeDeclarations(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration[]> {
  return [
    await loadPlatformAdapterFacadeDeclaration("../native/android/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadPlatformAdapterFacadeDeclaration("../native/ios/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadPlatformAdapterFacadeDeclaration("../native/desktop/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
  ];
}

async function loadScenarioHarnessDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterScenarioHarness, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterScenarioHarness(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS as
    DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration;
}

async function scenarioHarnessDeclarations(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration[]> {
  return [
    await loadScenarioHarnessDeclaration("../native/android/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
    await loadScenarioHarnessDeclaration("../native/ios/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
    await loadScenarioHarnessDeclaration("../native/desktop/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs"),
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

async function readyScreenUxEvaluation(): Promise<DeviceLifecycleContactWarningNativeScreenUxHarnessEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    declarations: await screenUxDeclarations(),
    native_scenario_reducer_evaluation: await readyScenarioReducerEvaluation(),
  });
}

async function readyPlatformAdapterFacadeEvaluation(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    declarations: await platformAdapterFacadeDeclarations(),
    native_screen_ux_harness_evaluation: await readyScreenUxEvaluation(),
  });
}

async function readyInput() {
  return {
    declarations: await scenarioHarnessDeclarations(),
    native_platform_adapter_facade_evaluation: await readyPlatformAdapterFacadeEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeScenarioHarnessCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-facade") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      declarations: input.declarations,
    });
  }

  if (name === "platform-adapter-facade-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      declarations: input.declarations,
      native_platform_adapter_facade_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-screen-ux-harness",
          status: "native_screen_ux_harness_not_ready",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-scenario-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations: input.declarations.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-platform-facade-drift") {
    const declarations = clone(input.declarations);
    declarations[0]!.platformAdapterFacade.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations,
    });
  }

  if (name === "verification-resolves") {
    const declarations = clone(input.declarations);
    const trace = declarations[0]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "verify_new_device_seen_only",
    )!;
    trace.operations = [...trace.operations, "resolve_after_local_trust_removed_or_missing"];
    trace.expectedFinalState.warningResolved = true;
    trace.expectedFinalState.verificationSeenOnly = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-removes-before-confirmation") {
    const declarations = clone(input.declarations);
    const trace = declarations[1]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "revoked_device_confirmed_removes_trust",
    )!;
    trace.operations = ["read_warning_inbox", "render_warning_detail", "remove_local_trust", "request_destructive_confirmation"];
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-resolves-before-local-trust") {
    const declarations = clone(input.declarations);
    const trace = declarations[2]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "revoked_device_confirmed_removes_trust",
    )!;
    trace.operations = ["read_warning_inbox", "request_destructive_confirmation", "resolve_after_local_trust_removed_or_missing"];
    trace.expectedFinalState.localTrustState = "present";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations,
    });
  }

  if (name === "storage-failure-resolves") {
    const declarations = clone(input.declarations);
    const trace = declarations[0]!.scenarioTraces.find((candidate) =>
      candidate.scenario === "revoked_device_storage_failure_blocks",
    )!;
    trace.operations = trace.operations
      .filter((operation) => operation !== "show_blocked_storage_error")
      .concat("resolve_after_local_trust_removed_or_missing");
    trace.expectedFinalState.warningResolved = true;
    trace.expectedFinalState.status = "resolved";
    trace.expectedFinalState.localTrustState = "removed";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
      ...input,
      declarations,
    });
  }

  throw new Error(`unknown negative contact-warning platform adapter scenario harness case: ${name}`);
}

test("contact-warning native platform adapter scenario harness fixture is canonical", () => {
  assert.equal(
    scenarioHarnessFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    scenarioHarnessFixtures,
    createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet(),
  );
});

test("contact-warning native platform adapter scenario harness accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_scenario_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_facade_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter scenario harness reference declarations match platform modules", async () => {
  assert.deepEqual(
    await scenarioHarnessDeclarations(),
    createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter scenario harness runs canonical traces and rejects bypasses", async () => {
  const declarations = await scenarioHarnessDeclarations();
  for (const declaration of declarations) {
    for (const trace of declaration.scenarioTraces) {
      const result = runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(trace);
      assert.deepEqual(result.finalState, trace.expectedFinalState);
      assert.equal(result.rejectedOperations.length, 0);
    }

    for (const bypass of declaration.forbiddenBypassTraces) {
      const result = runDeviceLifecycleContactWarningNativePlatformAdapterScenarioTrace(bypass);
      assert.equal(
        result.rejectedOperations.some((rejected) => rejected.operation === bypass.expectedRejectedOperation),
        true,
      );
      assert.equal(result.finalState.warningResolved, false);
    }
  }
});

test("contact-warning native platform adapter scenario harness preserves negative fixture issue statuses", async () => {
  for (const negative of scenarioHarnessFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeScenarioHarnessCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter scenario harness rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const declarations = clone(input.declarations);
  declarations[0]!.v = 2 as never;
  declarations[0]!.kind = "wrong-kind";
  declarations[0]!.dependsOnPlatformAdapterFacade = "wrong-dependency";
  declarations[0]!.actionFixtureRef = "wrong-fixture";
  declarations[0]!.networkAccess = "allowed";
  declarations[0]!.telegramInitData = "allowed";
  declarations[0]!.privateKeyMaterial = "allowed";
  declarations[0]!.scenarioTraces = declarations[0]!.scenarioTraces.slice(1);
  declarations[0]!.scenarioResults = declarations[0]!.scenarioResults.filter((result) =>
    result.scenario !== "reverify_account_seen_only",
  );
  declarations[0]!.forbiddenBypassTraces = declarations[0]!.forbiddenBypassTraces.slice(1);
  declarations[0]!.scenarioSemantics = [];
  declarations[0]!.platformScenarioAdapters = [];

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    ...input,
    declarations,
  }));

  assert.equal(statuses.includes("scenario_harness_version_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("scenario_result_missing"), true);
  assert.equal(statuses.includes("forbidden_bypass_trace_missing"), true);
  assert.equal(statuses.includes("scenario_semantic_missing"), true);
  assert.equal(statuses.includes("platform_scenario_adapter_missing"), true);
});

test("contact-warning native platform adapter scenario harness script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-scenario-harness"],
    "node scripts/check-contact-warning-native-platform-adapter-scenario-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-scenario-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-scenario-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterScenarioHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_scenario_harness_ready/);
});

test("contact-warning native platform adapter scenario harness is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const platformFacadeIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-facade"]');
  const scenarioHarnessIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-scenario-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(platformFacadeIndex, -1);
  assert.notEqual(scenarioHarnessIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(platformFacadeIndex < scenarioHarnessIndex, true);
  assert.equal(scenarioHarnessIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-scenario-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-scenario-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native platform adapter scenario harness/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-scenario-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness"), false);
});
