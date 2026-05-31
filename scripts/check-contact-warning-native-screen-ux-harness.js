#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distActionHarnessModule = "dist/services/deviceLifecycleContactWarningNativeActionHarness.js";
const distUiStateModule = "dist/services/deviceLifecycleContactWarningNativeUiStateContract.js";
const distScenarioReducerModule = "dist/services/deviceLifecycleContactWarningNativeScenarioReducer.js";
const distScreenUxModule = "dist/services/deviceLifecycleContactWarningNativeScreenUxHarness.js";
const screenUxFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json";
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

const scenarioReducerModules = [
  "native/android/contact-warning/contactWarningNativeScenarioReducer.mjs",
  "native/ios/contact-warning/contactWarningNativeScenarioReducer.mjs",
  "native/desktop/contact-warning/contactWarningNativeScenarioReducer.mjs",
];

const screenUxModules = [
  "native/android/contact-warning/contactWarningNativeScreenUxHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeScreenUxHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeScreenUxHarness.mjs",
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
      issue.scenario,
      issue.screen,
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
  return module.runContactWarningNativeUiStateContract();
}

async function loadScenarioReducer(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning native scenario reducer module is missing.", [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeScenarioReducer !== "function") {
    fail("Contact-warning native scenario reducer module must export runContactWarningNativeScenarioReducer().", [
      relativePath,
    ]);
  }
  return module.runContactWarningNativeScenarioReducer();
}

async function loadScreenUx(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning native screen UX harness module is missing.", [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeScreenUxHarness !== "function") {
    fail("Contact-warning native screen UX harness module must export runContactWarningNativeScreenUxHarness().", [
      relativePath,
    ]);
  }

  const declaration = module.runContactWarningNativeScreenUxHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS) {
    fail("Contact-warning native screen UX harness runner must return CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS.", [
      relativePath,
    ]);
  }

  return declaration;
}

for (const distModule of [
  distActionHarnessModule,
  distUiStateModule,
  distScenarioReducerModule,
  distScreenUxModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native screen UX harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-screen-ux-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativeActionHarness,
} = await import(pathToFileURL(projectPath(distActionHarnessModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeUiStateContract,
} = await import(pathToFileURL(projectPath(distUiStateModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer,
} = await import(pathToFileURL(projectPath(distScenarioReducerModule)).href);
const {
  createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness,
} = await import(pathToFileURL(projectPath(distScreenUxModule)).href);

const screenUxFixtureRaw = readText(screenUxFixtureFile);
const expectedScreenUxFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (screenUxFixtureRaw !== expectedScreenUxFixtureRaw) {
  fail("Contact-warning native screen UX harness fixture is not canonical.", [
    `${screenUxFixtureFile} must match createDeviceLifecycleContactWarningNativeScreenUxHarnessFixtureSet().`,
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
  "Contact-warning native screen UX harness requires a ready native action harness.",
);

const uiStateDeclarations = [];
for (const modulePath of uiStateModules) {
  uiStateDeclarations.push(await loadUiStateDeclaration(modulePath));
}

const nativeUiStateContractEvaluation = evaluateDeviceLifecycleContactWarningNativeUiStateContract({
  declarations: uiStateDeclarations,
  native_action_harness_evaluation: nativeActionHarnessEvaluation,
});

assertStatus(
  nativeUiStateContractEvaluation,
  "native_contact_warning_ui_state_contract_ready",
  "Contact-warning native screen UX harness requires a ready native UI state contract.",
);

const scenarioReducerDeclarations = [];
for (const modulePath of scenarioReducerModules) {
  scenarioReducerDeclarations.push(await loadScenarioReducer(modulePath));
}

const nativeScenarioReducerEvaluation = evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
  declarations: scenarioReducerDeclarations,
  native_ui_state_contract_evaluation: nativeUiStateContractEvaluation,
});

assertStatus(
  nativeScenarioReducerEvaluation,
  "native_contact_warning_scenario_reducer_ready",
  "Contact-warning native screen UX harness requires a ready native scenario reducer.",
);

const screenUxDeclarations = [];
for (const modulePath of screenUxModules) {
  screenUxDeclarations.push(await loadScreenUx(modulePath));
}

const readyInput = {
  declarations: screenUxDeclarations,
  native_scenario_reducer_evaluation: nativeScenarioReducerEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness(readyInput),
  "native_contact_warning_screen_ux_harness_ready",
  "Contact-warning native screen UX harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    declarations: screenUxDeclarations,
  }),
  "native_scenario_reducer_missing",
  "Contact-warning native screen UX harness must require the native scenario reducer evaluation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    ...readyInput,
    declarations: screenUxDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native screen UX harness must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    ...readyInput,
    declarations: screenUxDeclarations.map((declaration) => declaration.platform === "android"
      ? {
          ...declaration,
          flows: declaration.flows.map((flow) => flow.scenario === "verify_new_device_seen_only"
            ? {
                ...flow,
                warningResolved: true,
                verificationSeenOnly: false,
                surfaces: [...flow.surfaces, "resolved_notice_surface"],
              }
            : flow),
        }
      : declaration),
  }),
  "verification_seen_only_missing",
  "Contact-warning native screen UX harness must reject verification UX that resolves on open.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    ...readyInput,
    declarations: screenUxDeclarations.map((declaration) => declaration.platform === "ios"
      ? {
          ...declaration,
          flows: declaration.flows.map((flow) => flow.scenario === "revoked_device_requires_confirmation"
            ? {
                ...flow,
                requiresExplicitConfirmation: false,
                surfaces: flow.surfaces.filter((surface) => surface !== "destructive_confirmation_surface"),
              }
            : flow),
        }
      : declaration),
  }),
  "confirmation_surface_missing",
  "Contact-warning native screen UX harness must reject destructive UX without confirmation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
    ...readyInput,
    declarations: screenUxDeclarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          flows: declaration.flows.map((flow) => flow.scenario === "revoked_device_storage_failure_blocks"
            ? {
                ...flow,
                showsBlockedStorageFailure: false,
                surfaces: flow.surfaces.filter((surface) => surface !== "blocked_storage_error_surface"),
              }
            : flow),
        }
      : declaration),
  }),
  "blocked_storage_failure_missing",
  "Contact-warning native screen UX harness must reject storage-failure UX without blocked screen.",
);

console.log("Contact-warning native screen UX harness check passed.");
