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
  createDeviceLifecycleContactWarningNativeUiStateFixtureSet,
  createDeviceLifecycleContactWarningNativeUiStateReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeUiStateContract,
  type DeviceLifecycleContactWarningNativeUiStateDeclaration,
  type DeviceLifecycleContactWarningNativeUiStateEvaluation,
  type DeviceLifecycleContactWarningNativeUiStateFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativeUiStateContract.js";

const uiStateFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-ui-state-contract.v1.json", import.meta.url),
  "utf8",
);
const uiStateFixtures = JSON.parse(
  uiStateFixtureRaw,
) as DeviceLifecycleContactWarningNativeUiStateFixtureSet;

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
  assert.equal(
    module.runContactWarningNativeUiStateContract(),
    module.CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT,
  );
  return module.CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT as DeviceLifecycleContactWarningNativeUiStateDeclaration;
}

async function uiStateDeclarations(): Promise<DeviceLifecycleContactWarningNativeUiStateDeclaration[]> {
  return [
    await loadUiStateDeclaration("../native/android/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiStateDeclaration("../native/ios/contact-warning/contactWarningNativeUiStateContract.mjs"),
    await loadUiStateDeclaration("../native/desktop/contact-warning/contactWarningNativeUiStateContract.mjs"),
  ];
}

async function readyActionHarnessEvaluation() {
  return evaluateDeviceLifecycleContactWarningNativeActionHarness({
    harnesses: await actionHarnesses(),
    action_fixture: actionFixture,
  });
}

async function readyInput() {
  return {
    declarations: await uiStateDeclarations(),
    native_action_harness_evaluation: await readyActionHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeUiStateEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeUiStateCase(name: string): Promise<DeviceLifecycleContactWarningNativeUiStateEvaluation> {
  const input = await readyInput();

  if (name === "missing-action-harness") {
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      declarations: input.declarations,
    });
  }

  if (name === "action-harness-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      declarations: input.declarations,
      native_action_harness_evaluation: {
        status: "not_ready",
        contract: "device_lifecycle_contact_warning_actions",
        fixture_ref: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
        issues: [{
          component: "platform-harness",
          status: "platform_missing",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-ui") {
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      ...input,
      declarations: input.declarations.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-missing-confirmation-state") {
    const declarations = clone(input.declarations);
    declarations[0]!.actions.stop_using_revoked_device!.requiresExplicitConfirmation = false;
    declarations[0]!.actions.stop_using_revoked_device!.transitions =
      declarations[0]!.actions.stop_using_revoked_device!.transitions.filter((transition) =>
        transition.to !== "confirmation_prompt_visible",
      );
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      ...input,
      declarations,
    });
  }

  if (name === "ios-verification-resolves-on-tap") {
    const declarations = clone(input.declarations);
    declarations[1]!.actions.verify_new_device!.resolvesOnTap = true;
    declarations[1]!.actions.verify_new_device!.seenOnlyUntilVerified = false;
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      ...input,
      declarations,
    });
  }

  if (name === "desktop-silent-trust") {
    const declarations = clone(input.declarations);
    declarations[2]!.actions.reverify_account!.silentTrustUpdate = "allowed";
    return evaluateDeviceLifecycleContactWarningNativeUiStateContract({
      ...input,
      declarations,
    });
  }

  throw new Error(`unknown negative contact-warning native UI state fixture case: ${name}`);
}

test("contact-warning native UI state fixture is canonical", () => {
  assert.equal(
    uiStateFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeUiStateFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    uiStateFixtures,
    createDeviceLifecycleContactWarningNativeUiStateFixtureSet(),
  );
});

test("contact-warning native UI state contract accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeUiStateContract(await readyInput()),
    {
      status: "native_contact_warning_ui_state_contract_ready",
      dependency_status: "native_contact_warning_action_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native UI state reference declarations match platform modules", async () => {
  assert.deepEqual(
    await uiStateDeclarations(),
    createDeviceLifecycleContactWarningNativeUiStateReferenceDeclarations(),
  );
});

test("contact-warning native UI state preserves negative fixture issue statuses", async () => {
  for (const negative of uiStateFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeUiStateCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native UI state rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const declarations = clone(input.declarations);
  declarations[0]!.v = 2 as never;
  declarations[0]!.kind = "wrong-kind";
  declarations[0]!.dependsOnActionHarness = "wrong-dependency";
  declarations[0]!.actionFixtureRef = "wrong-fixture";
  declarations[0]!.networkAccess = "allowed";
  declarations[0]!.telegramInitData = "allowed";
  declarations[0]!.privateKeyMaterial = "allowed";
  declarations[0]!.states = ["inbox_warning_visible"];
  declarations[0]!.platformSurfaces = ["AndroidWarningInboxSurface"];
  declarations[0]!.scenarioTraces = [];
  delete declarations[0]!.actions.review_lost_device;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    ...input,
    declarations,
  }));

  assert.equal(statuses.includes("ui_state_version_mismatch"), true);
  assert.equal(statuses.includes("ui_state_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("state_missing"), true);
  assert.equal(statuses.includes("platform_surface_missing"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("action_missing"), true);
});

test("contact-warning native UI state script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-ui-state-contract"],
    "node scripts/check-contact-warning-native-ui-state-contract.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-ui-state-contract.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeUiStateContract\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-ui-state-contract\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeUiStateContract\.mjs/);
  assert.match(scriptSource, /native_contact_warning_ui_state_contract_ready/);
});

test("contact-warning native UI state contract is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const actionHarnessIndex = verifySource.indexOf('["run", "check:contact-warning-native-action-harness"]');
  const uiStateIndex = verifySource.indexOf('["run", "check:contact-warning-native-ui-state-contract"]');
  assert.notEqual(actionHarnessIndex, -1);
  assert.notEqual(uiStateIndex, -1);
  assert.equal(actionHarnessIndex < uiStateIndex, true);

  assert.match(ciSource, /Run contact-warning native-ui-state-contract preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-ui-state-contract/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT/);
  assert.match(deploySource, /Checking contact-warning native UI state contract/);
  assert.equal(serverSource.includes("contact-warning-native-ui-state-contract"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeUiStateContract"), false);
});
