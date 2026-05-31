#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distActionHarnessModule = "dist/services/deviceLifecycleContactWarningNativeActionHarness.js";
const distUiStateModule = "dist/services/deviceLifecycleContactWarningNativeUiStateContract.js";
const distReducerModule = "dist/services/deviceLifecycleContactWarningNativeScenarioReducer.js";
const reducerFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-native-scenario-reducer.v1.json";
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

  const declaration = module.runContactWarningNativeScenarioReducer();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_SCENARIO_REDUCER) {
    fail("Contact-warning native scenario reducer runner must return CONTACT_WARNING_NATIVE_SCENARIO_REDUCER.", [
      relativePath,
    ]);
  }

  return declaration;
}

for (const distModule of [distActionHarnessModule, distUiStateModule, distReducerModule]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native scenario reducer check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-scenario-reducer.",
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
  createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer,
  runDeviceLifecycleContactWarningNativeScenarioTrace,
} = await import(pathToFileURL(projectPath(distReducerModule)).href);

const reducerFixtureRaw = readText(reducerFixtureFile);
const expectedReducerFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet(),
  null,
  2,
)}\n`;

if (reducerFixtureRaw !== expectedReducerFixtureRaw) {
  fail("Contact-warning native scenario reducer fixture is not canonical.", [
    `${reducerFixtureFile} must match createDeviceLifecycleContactWarningNativeScenarioReducerFixtureSet().`,
  ]);
}

const reducerFixture = JSON.parse(reducerFixtureRaw);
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
  "Contact-warning native scenario reducer requires a ready native action harness.",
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
  "Contact-warning native scenario reducer requires a ready native UI state contract.",
);

const reducerDeclarations = [];
for (const modulePath of scenarioReducerModules) {
  reducerDeclarations.push(await loadScenarioReducer(modulePath));
}

const readyInput = {
  declarations: reducerDeclarations,
  native_ui_state_contract_evaluation: nativeUiStateContractEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer(readyInput),
  "native_contact_warning_scenario_reducer_ready",
  "Contact-warning native scenario reducer is not ready.",
);

for (const trace of reducerFixture.required_scenario_traces) {
  const result = runDeviceLifecycleContactWarningNativeScenarioTrace(trace);
  if (JSON.stringify(result.finalState) !== JSON.stringify(trace.expectedFinalState)) {
    fail("Contact-warning native scenario reducer trace did not reach its expected final state.", [
      trace.scenario,
    ]);
  }
  if (result.rejectedEvents.length !== 0) {
    fail("Contact-warning native scenario reducer canonical trace was rejected.", [trace.scenario]);
  }
}

for (const bypass of reducerFixture.required_forbidden_bypass_traces) {
  const result = runDeviceLifecycleContactWarningNativeScenarioTrace({
    scenario: "revoked_device_storage_failure_blocks",
    action: bypass.action,
    events: bypass.events,
    expectedFinalState: reducerFixture.required_scenario_traces[0].expectedFinalState,
  });
  if (!result.rejectedEvents.some((rejected) => rejected.event === bypass.expectedRejectedEvent)) {
    fail("Contact-warning native scenario reducer allowed a forbidden bypass trace.", [bypass.name]);
  }
}

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    declarations: reducerDeclarations,
  }),
  "native_ui_state_contract_missing",
  "Contact-warning native scenario reducer must require UI state contract evaluation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    ...readyInput,
    declarations: reducerDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native scenario reducer must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    ...readyInput,
    declarations: reducerDeclarations.map((declaration) => declaration.platform === "android"
      ? {
          ...declaration,
          scenarioTraces: declaration.scenarioTraces.map((trace) => trace.scenario === "verify_new_device_seen_only"
            ? {
                ...trace,
                expectedFinalState: {
                  ...trace.expectedFinalState,
                  uiState: "warning_resolved",
                  status: "resolved",
                  warningResolved: true,
                  seenOnly: false,
                },
              }
            : trace),
        }
      : declaration),
  }),
  "verification_seen_only_missing",
  "Contact-warning native scenario reducer must reject verification traces that resolve on open.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
    ...readyInput,
    declarations: reducerDeclarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          scenarioResults: declaration.scenarioResults.map((result, index) => index === 0
            ? {
                ...result,
                finalState: {
                  ...result.finalState,
                  silentTrustUpdate: "allowed",
                },
              }
            : result),
        }
      : declaration),
  }),
  "silent_trust_allowed",
  "Contact-warning native scenario reducer must reject silent trust updates.",
);

console.log("Contact-warning native scenario reducer check passed.");
