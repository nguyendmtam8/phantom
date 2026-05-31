#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distActionHarnessModule = "dist/services/deviceLifecycleContactWarningNativeActionHarness.js";
const distUiStateModule = "dist/services/deviceLifecycleContactWarningNativeUiStateContract.js";
const uiStateFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-native-ui-state-contract.v1.json";
const actionFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json";

const actionHarnessModules = [
  "native/android/contact-warning/contactWarningNativeActionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeActionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeActionHarness.mjs",
];

const uiStateModules = [
  "native/android/contact-warning/contactWarningNativeUiStateContract.mjs",
  "native/ios/contact-warning/contactWarningNativeUiStateContract.mjs",
  "native/desktop/contact-warning/contactWarningNativeUiStateContract.mjs",
];

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [
      issue.component,
      issue.platform,
      issue.action,
      issue.state,
      issue.scenario,
    ].filter(Boolean).join("/");
    return `${scope}: ${issue.status}: ${issue.detail}`;
  });
}

function assertStatus(evaluation, expectedStatus, message) {
  if (evaluation.status !== expectedStatus) {
    fail(message, formatIssues(evaluation));
  }
}

function assertIncludesIssue(evaluation, expectedIssueStatus, message) {
  if (!issueStatuses(evaluation).includes(expectedIssueStatus)) {
    fail(message, [
      `Expected ${expectedIssueStatus}`,
      `Actual statuses: ${issueStatuses(evaluation).join(", ") || "none"}`,
    ]);
  }
}

async function loadActionHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning native action harness module is missing.", [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeActionHarness !== "function") {
    fail("Contact-warning native action harness module must export runContactWarningNativeActionHarness().", [
      relativePath,
    ]);
  }
  return module.runContactWarningNativeActionHarness();
}

async function loadUiStateDeclaration(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning native UI state contract module is missing.", [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeUiStateContract !== "function") {
    fail("Contact-warning native UI state contract module must export runContactWarningNativeUiStateContract().", [
      relativePath,
    ]);
  }

  const declaration = module.runContactWarningNativeUiStateContract();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT) {
    fail("Contact-warning native UI state contract runner must return CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT.", [
      relativePath,
    ]);
  }

  return declaration;
}

for (const distModule of [distActionHarnessModule, distUiStateModule]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native UI state contract check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-ui-state-contract.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeActionHarness,
} = await import(pathToFileURL(projectPath(distActionHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativeUiStateFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeUiStateContract,
} = await import(pathToFileURL(projectPath(distUiStateModule)).href);

const uiStateFixtureRaw = readText(uiStateFixtureFile);
const expectedUiStateFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeUiStateFixtureSet(),
  null,
  2,
)}\n`;

if (uiStateFixtureRaw !== expectedUiStateFixtureRaw) {
  fail("Contact-warning native UI state contract fixture is not canonical.", [
    `${uiStateFixtureFile} must match createDeviceLifecycleContactWarningNativeUiStateFixtureSet().`,
  ]);
}

const actionFixture = JSON.parse(readText(actionFixtureFile));
const actionHarnesses = [];
for (const modulePath of actionHarnessModules) {
  actionHarnesses.push(await loadActionHarness(modulePath));
}

const nativeActionHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeActionHarness({
  harnesses: actionHarnesses,
  action_fixture: actionFixture,
});

assertStatus(
  nativeActionHarnessEvaluation,
  "native_contact_warning_action_harness_ready",
  "Contact-warning native UI state contract requires a ready native action harness.",
);

const declarations = [];
for (const modulePath of uiStateModules) {
  declarations.push(await loadUiStateDeclaration(modulePath));
}

const readyInput = {
  declarations,
  native_action_harness_evaluation: nativeActionHarnessEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract(readyInput),
  "native_contact_warning_ui_state_contract_ready",
  "Contact-warning native UI state contract is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    declarations,
  }),
  "native_action_harness_missing",
  "Contact-warning native UI state contract must require the native action harness evaluation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    ...readyInput,
    declarations: declarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native UI state contract must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    ...readyInput,
    declarations: declarations.map((declaration) => declaration.platform === "android"
      ? {
          ...declaration,
          actions: {
            ...declaration.actions,
            stop_using_revoked_device: {
              ...declaration.actions.stop_using_revoked_device,
              requiresExplicitConfirmation: false,
            },
          },
        }
      : declaration),
  }),
  "confirmation_state_missing",
  "Contact-warning native UI state contract must reject destructive actions without explicit confirmation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    ...readyInput,
    declarations: declarations.map((declaration) => declaration.platform === "ios"
      ? {
          ...declaration,
          actions: {
            ...declaration.actions,
            verify_new_device: {
              ...declaration.actions.verify_new_device,
              resolvesOnTap: true,
            },
          },
        }
      : declaration),
  }),
  "verification_seen_only_missing",
  "Contact-warning native UI state contract must reject verification actions that resolve on tap.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeUiStateContract({
    ...readyInput,
    declarations: declarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          actions: {
            ...declaration.actions,
            reverify_account: {
              ...declaration.actions.reverify_account,
              silentTrustUpdate: "allowed",
            },
          },
        }
      : declaration),
  }),
  "silent_trust_allowed",
  "Contact-warning native UI state contract must reject silent trust updates.",
);

console.log("Contact-warning native UI state contract check passed.");
