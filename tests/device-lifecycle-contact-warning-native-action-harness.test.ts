import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet,
  createDeviceLifecycleContactWarningNativeActionReferenceHarnesses,
  evaluateDeviceLifecycleContactWarningNativeActionHarness,
  type DeviceLifecycleContactWarningActionFixtureSet,
  type DeviceLifecycleContactWarningNativeActionHarnessDeclaration,
  type DeviceLifecycleContactWarningNativeActionHarnessEvaluation,
  type DeviceLifecycleContactWarningNativeActionHarnessFixtureSet,
} from "../src/services/deviceLifecycleContactWarningNativeActionHarness.js";

const nativeHarnessFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-action-harness.v1.json", import.meta.url),
  "utf8",
);
const nativeHarnessFixtures = JSON.parse(
  nativeHarnessFixtureRaw,
) as DeviceLifecycleContactWarningNativeActionHarnessFixtureSet;

const actionFixture = JSON.parse(
  readFileSync(new URL("./fixtures/device-lifecycle-contact-warning-actions.v1.json", import.meta.url), "utf8"),
) as DeviceLifecycleContactWarningActionFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function loadPlatformHarness(
  path: string,
): Promise<DeviceLifecycleContactWarningNativeActionHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativeActionHarness, "function");
  assert.equal(
    module.runContactWarningNativeActionHarness(),
    module.CONTACT_WARNING_NATIVE_ACTION_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_ACTION_HARNESS as DeviceLifecycleContactWarningNativeActionHarnessDeclaration;
}

async function platformHarnesses():
  Promise<DeviceLifecycleContactWarningNativeActionHarnessDeclaration[]> {
  return [
    await loadPlatformHarness("../native/android/contact-warning/contactWarningNativeActionHarness.mjs"),
    await loadPlatformHarness("../native/ios/contact-warning/contactWarningNativeActionHarness.mjs"),
    await loadPlatformHarness("../native/desktop/contact-warning/contactWarningNativeActionHarness.mjs"),
  ];
}

async function readyInput() {
  return {
    harnesses: await platformHarnesses(),
    action_fixture: actionFixture,
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativeActionHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeHarnessCase(name: string): Promise<DeviceLifecycleContactWarningNativeActionHarnessEvaluation> {
  const input = await readyInput();

  if (name === "missing-action-fixture") {
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      harnesses: input.harnesses,
    });
  }

  if (name === "missing-desktop-harness") {
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      ...input,
      harnesses: input.harnesses.filter((harness) => harness.platform !== "desktop"),
    });
  }

  if (name === "ios-network-access") {
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      ...input,
      harnesses: input.harnesses.map((harness) => harness.platform === "ios"
        ? {
            ...harness,
            networkAccess: "allowed",
          }
        : harness),
    });
  }

  if (name === "android-silent-trust") {
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      ...input,
      harnesses: input.harnesses.map((harness) => harness.platform === "android"
        ? {
            ...harness,
            actions: {
              ...harness.actions,
              verify_new_device: {
                ...harness.actions.verify_new_device!,
                silentTrustUpdate: "allowed",
              },
            },
          }
        : harness),
    });
  }

  if (name === "revoked-without-confirmation") {
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      ...input,
      harnesses: input.harnesses.map((harness) => harness.platform === "desktop"
        ? {
            ...harness,
            actions: {
              ...harness.actions,
              stop_using_revoked_device: {
                ...harness.actions.stop_using_revoked_device!,
                requiresConfirmation: false,
              },
            },
          }
        : harness),
    });
  }

  if (name === "action-fixture-plan-drift") {
    const driftedActionFixture = clone(actionFixture);
    driftedActionFixture.action_plans = driftedActionFixture.action_plans.map((entry) => entry.name === "review_lost_device"
      ? {
          ...entry,
          plan: {
            ...entry.plan,
            resolution: "removed_revoked_device",
          },
        }
      : entry);
    return evaluateDeviceLifecycleContactWarningNativeActionHarness({
      ...input,
      action_fixture: driftedActionFixture,
    });
  }

  throw new Error(`unknown negative contact-warning native action harness fixture case: ${name}`);
}

test("contact-warning native action harness fixture is canonical", () => {
  assert.equal(
    nativeHarnessFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    nativeHarnessFixtures,
    createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet(),
  );
});

test("contact-warning native action harness accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativeActionHarness(await readyInput()),
    {
      status: "native_contact_warning_action_harness_ready",
      contract: "device_lifecycle_contact_warning_actions",
      fixture_ref: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
      issues: [],
    },
  );
});

test("contact-warning native action harness reference declarations match platform modules", async () => {
  assert.deepEqual(
    await platformHarnesses(),
    createDeviceLifecycleContactWarningNativeActionReferenceHarnesses(),
  );
});

test("contact-warning native action harness preserves negative fixture issue statuses", async () => {
  for (const negative of nativeHarnessFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeHarnessCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native action harness rejects shape drift and weak declarations", async () => {
  const input = await readyInput();
  const harnesses = clone(input.harnesses);
  harnesses[0]!.v = 2 as never;
  harnesses[0]!.kind = "wrong-kind";
  harnesses[0]!.fixtureRef = "wrong-fixture";
  harnesses[0]!.contract = "wrong-contract";
  harnesses[0]!.telegramInitData = "allowed";
  harnesses[0]!.privateKeyMaterial = "allowed";
  harnesses[0]!.requiredActionStatuses = ["resolved"];
  harnesses[0]!.scenarioTraces = ["revoked_device_confirmed_removes_trust"];
  harnesses[0]!.platformSignals = ["Android lifecycle warning UI"];
  delete harnesses[0]!.actions.reverify_account;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...input,
    harnesses,
  }));

  assert.equal(statuses.includes("harness_version_mismatch"), true);
  assert.equal(statuses.includes("harness_kind_mismatch"), true);
  assert.equal(statuses.includes("fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("contract_mismatch"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("action_status_missing"), true);
  assert.equal(statuses.includes("scenario_trace_missing"), true);
  assert.equal(statuses.includes("platform_signal_missing"), true);
  assert.equal(statuses.includes("action_missing"), true);
});

test("contact-warning native action harness rejects unsafe fixture drift", async () => {
  const input = await readyInput();
  const driftedActionFixture = clone(actionFixture);
  driftedActionFixture.contract = "wrong-contract";
  driftedActionFixture.required_action_statuses = ["resolved"];
  driftedActionFixture.scenario_traces = [];

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...input,
    action_fixture: driftedActionFixture,
  }));

  assert.equal(statuses.includes("action_fixture_contract_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_status_missing"), true);
  assert.equal(statuses.includes("action_fixture_scenario_missing"), true);
});

test("contact-warning native action harness script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-action-harness"],
    "node scripts/check-contact-warning-native-action-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-action-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativeActionHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-action-harness\.v1\.json/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-actions\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativeActionHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_action_harness_ready/);
});

test("contact-warning native action harness is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  assert.match(verifySource, /\["run", "check:contact-warning-native-action-harness"\]/);
  assert.match(ciSource, /Run contact-warning native-action-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-action-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_ACTION_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native action harness/);
  assert.equal(serverSource.includes("contact-warning-native-action-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativeActionHarness"), false);
});
