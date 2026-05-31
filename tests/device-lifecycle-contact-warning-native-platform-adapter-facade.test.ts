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
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.js";

const platformAdapterFacadeFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-facade.v1.json", import.meta.url),
  "utf8",
);
const platformAdapterFacadeFixtures = JSON.parse(
  platformAdapterFacadeFixtureRaw,
) as DeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet;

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

async function loadPlatformAdapterFacadeDeclaration(
  path: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterFacade, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterFacade(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE as DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration;
}

async function platformAdapterFacadeDeclarations():
  Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration[]> {
  return [
    await loadPlatformAdapterFacadeDeclaration("../native/android/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadPlatformAdapterFacadeDeclaration("../native/ios/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
    await loadPlatformAdapterFacadeDeclaration("../native/desktop/contact-warning/contactWarningNativePlatformAdapterFacade.mjs"),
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

async function readyInput() {
  return {
    declarations: await platformAdapterFacadeDeclarations(),
    native_screen_ux_harness_evaluation: await readyScreenUxEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativePlatformAdapterFacadeCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFacadeEvaluation> {
  const input = await readyInput();

  if (name === "missing-screen-ux-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      declarations: input.declarations,
    });
  }

  if (name === "screen-ux-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      declarations: input.declarations,
      native_screen_ux_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "native-scenario-reducer",
          status: "native_scenario_reducer_not_ready",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-platform-adapter") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations: input.declarations.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "verification-resolves-through-adapter") {
    const declarations = clone(input.declarations);
    const binding = declarations[0]!.flowBindings.find((candidate) =>
      candidate.scenario === "verify_new_device_seen_only",
    )!;
    binding.warningResolved = true;
    binding.verificationSeenOnly = false;
    binding.operations = [...binding.operations, "resolve_after_local_trust_removed_or_missing"];
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-without-confirmation-operation") {
    const declarations = clone(input.declarations);
    const binding = declarations[1]!.flowBindings.find((candidate) =>
      candidate.scenario === "revoked_device_requires_confirmation",
    )!;
    binding.requiresExplicitConfirmation = false;
    binding.operations = binding.operations.filter((operation) => operation !== "request_destructive_confirmation");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations,
    });
  }

  if (name === "revoked-resolves-without-local-trust-operation") {
    const declarations = clone(input.declarations);
    const binding = declarations[2]!.flowBindings.find((candidate) =>
      candidate.scenario === "revoked_device_confirmed_removes_trust",
    )!;
    binding.localTrustProof = "not_required";
    binding.operations = binding.operations.filter((operation) => operation !== "remove_local_trust");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations,
    });
  }

  if (name === "storage-failure-resolves") {
    const declarations = clone(input.declarations);
    const binding = declarations[0]!.flowBindings.find((candidate) =>
      candidate.scenario === "revoked_device_storage_failure_blocks",
    )!;
    binding.warningResolved = true;
    binding.localTrustProof = "removed";
    binding.operations = binding.operations
      .filter((operation) => operation !== "show_blocked_storage_error")
      .concat("resolve_after_local_trust_removed_or_missing");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations,
    });
  }

  if (name === "android-network-enabled") {
    const declarations = clone(input.declarations);
    declarations[0]!.networkAccess = "allowed";
    declarations[0]!.operationContracts[0]!.networkAccess = "allowed";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
      ...input,
      declarations,
    });
  }

  throw new Error(`unknown negative contact-warning native platform adapter facade fixture case: ${name}`);
}

test("contact-warning native platform adapter facade fixture is canonical", () => {
  assert.equal(
    platformAdapterFacadeFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    platformAdapterFacadeFixtures,
    createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet(),
  );
});

test("contact-warning native platform adapter facade accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_facade_ready",
      dependency_status: "native_contact_warning_screen_ux_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter facade reference declarations match platform modules", async () => {
  assert.deepEqual(
    await platformAdapterFacadeDeclarations(),
    createDeviceLifecycleContactWarningNativePlatformAdapterFacadeReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter facade binds every adapter flow to screen UX", async () => {
  const declarations = await platformAdapterFacadeDeclarations();
  for (const declaration of declarations) {
    for (const binding of declaration.flowBindings) {
      assert.equal(binding.reducerTerminalState, binding.screenUxFlow.reducerTerminalState);
      assert.equal(binding.reducerStatus, binding.screenUxFlow.reducerStatus);
      assert.equal(binding.warningResolved, binding.screenUxFlow.warningResolved);
      assert.equal(binding.serverLifecycleMutation, "forbidden");
      assert.equal(binding.silentTrustUpdate, "forbidden");
      assert.equal(binding.operations[0], "read_warning_inbox");
      assert.equal(binding.operations.includes("refresh_send_blockers"), true);
    }
  }
});

test("contact-warning native platform adapter facade preserves negative fixture issue statuses", async () => {
  for (const negative of platformAdapterFacadeFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativePlatformAdapterFacadeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter facade rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const declarations = clone(input.declarations);
  declarations[0]!.v = 2 as never;
  declarations[0]!.kind = "wrong-kind";
  declarations[0]!.dependsOnScreenUxHarness = "wrong-dependency";
  declarations[0]!.actionFixtureRef = "wrong-fixture";
  declarations[0]!.networkAccess = "allowed";
  declarations[0]!.telegramInitData = "allowed";
  declarations[0]!.privateKeyMaterial = "allowed";
  declarations[0]!.operationContracts = declarations[0]!.operationContracts.slice(1);
  declarations[0]!.flowBindings = declarations[0]!.flowBindings.slice(1);
  declarations[0]!.facadeSemantics = [];
  declarations[0]!.platformAdapters = [];

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...input,
    declarations,
  }));

  assert.equal(statuses.includes("platform_adapter_facade_version_mismatch"), true);
  assert.equal(statuses.includes("platform_adapter_facade_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("operation_contract_missing"), true);
  assert.equal(statuses.includes("flow_binding_missing"), true);
  assert.equal(statuses.includes("facade_semantic_missing"), true);
  assert.equal(statuses.includes("platform_adapter_missing"), true);
});

test("contact-warning native platform adapter facade script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-facade"],
    "node scripts/check-contact-warning-native-platform-adapter-facade.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-facade.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterFacade\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-facade\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterFacade\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_facade_ready/);
});

test("contact-warning native platform adapter facade is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const screenUxIndex = verifySource.indexOf('["run", "check:contact-warning-native-screen-ux-harness"]');
  const platformFacadeIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-facade"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(screenUxIndex, -1);
  assert.notEqual(platformFacadeIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(screenUxIndex < platformFacadeIndex, true);
  assert.equal(platformFacadeIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-facade preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-facade/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE/);
  assert.match(deploySource, /Checking contact-warning native platform adapter facade/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-facade"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterFacade"), false);
});
