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
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
import {
  createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureReferenceDeclarations,
  createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.js";

const payloadFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures.v1.json", import.meta.url),
  "utf8",
);
const payloadFixtures = JSON.parse(payloadFixtureRaw) as
  DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet;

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
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE as
    DeviceLifecycleContactWarningNativePlatformAdapterFacadeDeclaration;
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

async function loadPayloadFixtureDeclaration(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterPayloadFixtures, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterPayloadFixtures(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES as
    DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration;
}

async function payloadFixtureDeclarations(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureDeclaration[]> {
  return [
    await loadPayloadFixtureDeclaration("../native/android/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
    await loadPayloadFixtureDeclaration("../native/ios/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
    await loadPayloadFixtureDeclaration("../native/desktop/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs"),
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

async function readyScenarioHarnessEvaluation(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessEvaluation> {
  return evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    declarations: await scenarioHarnessDeclarations(),
    native_platform_adapter_facade_evaluation: await readyPlatformAdapterFacadeEvaluation(),
  });
}

async function readyInput() {
  return {
    payloadFixtures: await payloadFixtureDeclarations(),
    native_platform_adapter_scenario_harness_evaluation: await readyScenarioHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativePayloadFixtureCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-scenario-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      payloadFixtures: input.payloadFixtures,
    });
  }

  if (name === "platform-adapter-scenario-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      payloadFixtures: input.payloadFixtures,
      native_platform_adapter_scenario_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "platform-adapter-scenario-harness",
          status: "scenario_trace_missing",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-payload-fixtures") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: input.payloadFixtures.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-scenario-harness-drift") {
    const payloadFixturesInput = clone(input.payloadFixtures);
    payloadFixturesInput[0]!.scenarioHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadFixturesInput,
    });
  }

  if (name === "missing-operation-payload-schema") {
    const payloadFixturesInput = clone(input.payloadFixtures);
    payloadFixturesInput[0]!.operationPayloadSchemas = payloadFixturesInput[0]!.operationPayloadSchemas.slice(1);
    payloadFixturesInput[0]!.scenarioPayloadTraces[0]!.operationPayloads =
      payloadFixturesInput[0]!.scenarioPayloadTraces[0]!.operationPayloads.slice(1);
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadFixturesInput,
    });
  }

  if (name === "forbidden-identifier-field") {
    const payloadFixturesInput = clone(input.payloadFixtures);
    payloadFixturesInput[1]!.operationPayloadSchemas[0]!.request.canonical.account_id = "acct_leak";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadFixturesInput,
    });
  }

  if (name === "missing-denied-payload-field") {
    const payloadFixturesInput = clone(input.payloadFixtures);
    payloadFixturesInput[2]!.deniedPayloadFields = payloadFixturesInput[2]!.deniedPayloadFields
      .filter((field) => field !== "account_id");
    payloadFixturesInput[2]!.operationPayloadSchemas[0]!.sensitiveFieldsAbsent =
      payloadFixturesInput[2]!.operationPayloadSchemas[0]!.sensitiveFieldsAbsent
        .filter((field) => field !== "account_id");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadFixturesInput,
    });
  }

  if (name === "guard-disabled") {
    const payloadFixturesInput = clone(input.payloadFixtures);
    payloadFixturesInput[0]!.guards.noNetworkRequests = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
      ...input,
      payloadFixtures: payloadFixturesInput,
    });
  }

  throw new Error(`unknown contact-warning platform adapter payload fixture negative case: ${name}`);
}

test("contact-warning native platform adapter payload fixtures are canonical", () => {
  assert.equal(
    payloadFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(payloadFixtures, createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureSet());
});

test("contact-warning native platform adapter payload fixtures accept Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter payload fixture references match platform modules", async () => {
  assert.deepEqual(
    await payloadFixtureDeclarations(),
    createDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtureReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter payload schemas stay local-only and identifier-free", async () => {
  const declarations = await payloadFixtureDeclarations();
  for (const declaration of declarations) {
    for (const schema of declaration.operationPayloadSchemas) {
      assert.equal(schema.localOnly, true);
      assert.equal(schema.request.canonical.local_only, true);
      assert.equal(schema.response.canonical.local_only, true);
      assert.equal(schema.request.forbiddenFields.includes("telegram_init_data"), true);
      assert.equal(schema.response.forbiddenFields.includes("private_key_material"), true);
      assert.equal("account_id" in schema.request.canonical, false);
      assert.equal("device_id" in schema.response.canonical, false);
    }

    const storageFailureTrace = declaration.scenarioPayloadTraces.find((trace) =>
      trace.scenario === "revoked_device_storage_failure_blocks"
    )!;
    assert.equal(storageFailureTrace.finalPayloadState.warningResolved, false);
    assert.equal(storageFailureTrace.finalPayloadState.blocksSend, true);
    assert.equal(storageFailureTrace.finalPayloadState.storageFailureBlocked, true);
  }
});

test("contact-warning native platform adapter payload fixtures preserve negative fixture issue statuses", async () => {
  for (const negative of payloadFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativePayloadFixtureCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter payload fixtures reject shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const payloadFixturesInput = clone(input.payloadFixtures);
  payloadFixturesInput[0]!.v = 2 as never;
  payloadFixturesInput[0]!.kind = "wrong-kind";
  payloadFixturesInput[0]!.dependsOnPlatformAdapterScenarioHarness = "wrong-dependency";
  payloadFixturesInput[0]!.actionFixtureRef = "wrong-fixture";
  payloadFixturesInput[0]!.networkAccess = "allowed";
  payloadFixturesInput[0]!.telegramInitData = "allowed";
  payloadFixturesInput[0]!.privateKeyMaterial = "allowed";
  payloadFixturesInput[0]!.scenarioHarness.kind = "wrong-kind";
  payloadFixturesInput[0]!.operationPayloadSchemas = payloadFixturesInput[0]!.operationPayloadSchemas.slice(1);
  delete payloadFixturesInput[0]!.operationPayloadSchemas[0]!.request.canonical.payload_kind;
  payloadFixturesInput[0]!.operationPayloadSchemas[0]!.request.canonical.device_id = "device_leak";
  payloadFixturesInput[0]!.deniedPayloadFields = [];
  payloadFixturesInput[0]!.scenarioPayloadTraces = payloadFixturesInput[0]!.scenarioPayloadTraces.slice(1);
  payloadFixturesInput[0]!.payloadSemantics = [];
  payloadFixturesInput[0]!.platformPayloadAdapters = [];
  payloadFixturesInput[0]!.bindings.payloadSchemaRef = "wrong-ref";
  payloadFixturesInput[0]!.guards.noServerLifecycleMutation = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
    ...input,
    payloadFixtures: payloadFixturesInput,
  }));

  assert.equal(statuses.includes("payload_fixtures_version_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("scenario_harness_mismatch"), true);
  assert.equal(statuses.includes("operation_payload_schema_missing"), true);
  assert.equal(statuses.includes("payload_required_field_missing"), true);
  assert.equal(statuses.includes("forbidden_payload_field_present"), true);
  assert.equal(statuses.includes("denied_payload_field_missing"), true);
  assert.equal(statuses.includes("scenario_payload_trace_mismatch"), true);
  assert.equal(statuses.includes("payload_semantic_missing"), true);
  assert.equal(statuses.includes("platform_payload_adapter_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("payload_guard_missing"), true);
});

test("contact-warning native platform adapter payload fixtures script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-payload-fixtures"],
    "node scripts/check-contact-warning-native-platform-adapter-payload-fixtures.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-payload-fixtures.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterPayloadFixtures\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_payload_fixtures_ready/);
});

test("contact-warning native platform adapter payload fixtures are visible in verify, CI, deploy, and remain unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const scenarioHarnessIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-scenario-harness"]');
  const payloadFixturesIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-payload-fixtures"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(scenarioHarnessIndex, -1);
  assert.notEqual(payloadFixturesIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(scenarioHarnessIndex < payloadFixturesIndex, true);
  assert.equal(payloadFixturesIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-payload-fixtures preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-payload-fixtures/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES/);
  assert.match(deploySource, /Checking contact-warning native platform adapter payload fixtures/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-payload-fixtures"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures"), false);
});
