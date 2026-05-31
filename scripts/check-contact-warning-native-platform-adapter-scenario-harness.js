#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distActionHarnessModule = "dist/services/deviceLifecycleContactWarningNativeActionHarness.js";
const distUiStateModule = "dist/services/deviceLifecycleContactWarningNativeUiStateContract.js";
const distScenarioReducerModule = "dist/services/deviceLifecycleContactWarningNativeScenarioReducer.js";
const distScreenUxModule = "dist/services/deviceLifecycleContactWarningNativeScreenUxHarness.js";
const distPlatformAdapterFacadeModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.js";
const distPlatformAdapterScenarioHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.js";
const scenarioHarnessFixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-scenario-harness.v1.json";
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

const platformAdapterFacadeModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterFacade.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterFacade.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterFacade.mjs",
];

const platformAdapterScenarioHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs",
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
      issue.operation,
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

async function loadRunner(relativePath, runnerName, exportName, label) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail(`${label} module is missing.`, [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module[runnerName] !== "function") {
    fail(`${label} module must export ${runnerName}().`, [relativePath]);
  }

  const declaration = module[runnerName]();
  if (exportName && declaration !== module[exportName]) {
    fail(`${label} runner must return ${exportName}.`, [relativePath]);
  }

  return declaration;
}

for (const distModule of [
  distActionHarnessModule,
  distUiStateModule,
  distScenarioReducerModule,
  distScreenUxModule,
  distPlatformAdapterFacadeModule,
  distPlatformAdapterScenarioHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native platform adapter scenario harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-platform-adapter-scenario-harness.",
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
  evaluateDeviceLifecycleContactWarningNativeScreenUxHarness,
} = await import(pathToFileURL(projectPath(distScreenUxModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade,
} = await import(pathToFileURL(projectPath(distPlatformAdapterFacadeModule)).href);
const {
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness,
} = await import(pathToFileURL(projectPath(distPlatformAdapterScenarioHarnessModule)).href);

const scenarioHarnessFixtureRaw = readText(scenarioHarnessFixtureFile);
const expectedScenarioHarnessFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (scenarioHarnessFixtureRaw !== expectedScenarioHarnessFixtureRaw) {
  fail("Contact-warning native platform adapter scenario harness fixture is not canonical.", [
    `${scenarioHarnessFixtureFile} must match createDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarnessFixtureSet().`,
  ]);
}

const actionFixture = JSON.parse(readText(actionFixtureFile));
const actionHarnesses = [];
for (const modulePath of actionHarnessModules) {
  actionHarnesses.push(await loadRunner(
    modulePath,
    "runContactWarningNativeActionHarness",
    "CONTACT_WARNING_NATIVE_ACTION_HARNESS",
    "Contact-warning native action harness",
  ));
}

const nativeActionHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeActionHarness({
  harnesses: actionHarnesses,
  action_fixture: actionFixture,
});

assertStatus(
  nativeActionHarnessEvaluation,
  "native_contact_warning_action_harness_ready",
  "Contact-warning native platform adapter scenario harness requires a ready native action harness.",
);

const uiStateDeclarations = [];
for (const modulePath of uiStateModules) {
  uiStateDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeUiStateContract",
    "CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT",
    "Contact-warning native UI state contract",
  ));
}

const nativeUiStateContractEvaluation = evaluateDeviceLifecycleContactWarningNativeUiStateContract({
  declarations: uiStateDeclarations,
  native_action_harness_evaluation: nativeActionHarnessEvaluation,
});

assertStatus(
  nativeUiStateContractEvaluation,
  "native_contact_warning_ui_state_contract_ready",
  "Contact-warning native platform adapter scenario harness requires a ready native UI state contract.",
);

const scenarioReducerDeclarations = [];
for (const modulePath of scenarioReducerModules) {
  scenarioReducerDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeScenarioReducer",
    "CONTACT_WARNING_NATIVE_SCENARIO_REDUCER",
    "Contact-warning native scenario reducer",
  ));
}

const nativeScenarioReducerEvaluation = evaluateDeviceLifecycleContactWarningNativeScenarioReducer({
  declarations: scenarioReducerDeclarations,
  native_ui_state_contract_evaluation: nativeUiStateContractEvaluation,
});

assertStatus(
  nativeScenarioReducerEvaluation,
  "native_contact_warning_scenario_reducer_ready",
  "Contact-warning native platform adapter scenario harness requires a ready native scenario reducer.",
);

const screenUxDeclarations = [];
for (const modulePath of screenUxModules) {
  screenUxDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativeScreenUxHarness",
    "CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS",
    "Contact-warning native screen UX harness",
  ));
}

const nativeScreenUxHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
  declarations: screenUxDeclarations,
  native_scenario_reducer_evaluation: nativeScenarioReducerEvaluation,
});

assertStatus(
  nativeScreenUxHarnessEvaluation,
  "native_contact_warning_screen_ux_harness_ready",
  "Contact-warning native platform adapter scenario harness requires a ready native screen UX harness.",
);

const platformAdapterFacadeDeclarations = [];
for (const modulePath of platformAdapterFacadeModules) {
  platformAdapterFacadeDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterFacade",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE",
    "Contact-warning native platform adapter facade",
  ));
}

const nativePlatformAdapterFacadeEvaluation = evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
  declarations: platformAdapterFacadeDeclarations,
  native_screen_ux_harness_evaluation: nativeScreenUxHarnessEvaluation,
});

assertStatus(
  nativePlatformAdapterFacadeEvaluation,
  "native_contact_warning_platform_adapter_facade_ready",
  "Contact-warning native platform adapter scenario harness requires a ready native platform adapter facade.",
);

const scenarioHarnessDeclarations = [];
for (const modulePath of platformAdapterScenarioHarnessModules) {
  scenarioHarnessDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterScenarioHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS",
    "Contact-warning native platform adapter scenario harness",
  ));
}

const readyInput = {
  declarations: scenarioHarnessDeclarations,
  native_platform_adapter_facade_evaluation: nativePlatformAdapterFacadeEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness(readyInput),
  "native_contact_warning_platform_adapter_scenario_harness_ready",
  "Contact-warning native platform adapter scenario harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    declarations: scenarioHarnessDeclarations,
  }),
  "native_platform_adapter_facade_missing",
  "Contact-warning native platform adapter scenario harness must require the platform adapter facade evaluation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    ...readyInput,
    declarations: scenarioHarnessDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native platform adapter scenario harness must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    ...readyInput,
    declarations: scenarioHarnessDeclarations.map((declaration) => declaration.platform === "android"
      ? {
          ...declaration,
          scenarioTraces: declaration.scenarioTraces.map((trace) => trace.scenario === "verify_new_device_seen_only"
            ? {
                ...trace,
                operations: [...trace.operations, "resolve_after_local_trust_removed_or_missing"],
                expectedFinalState: {
                  ...trace.expectedFinalState,
                  warningResolved: true,
                  verificationSeenOnly: false,
                },
              }
            : trace),
        }
      : declaration),
  }),
  "verification_seen_only_missing",
  "Contact-warning native platform adapter scenario harness must reject verification resolution.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    ...readyInput,
    declarations: scenarioHarnessDeclarations.map((declaration) => declaration.platform === "ios"
      ? {
          ...declaration,
          scenarioTraces: declaration.scenarioTraces.map((trace) => trace.scenario === "revoked_device_confirmed_removes_trust"
            ? {
                ...trace,
                operations: ["read_warning_inbox", "render_warning_detail", "remove_local_trust", "request_destructive_confirmation"],
              }
            : trace),
        }
      : declaration),
  }),
  "confirmation_order_missing",
  "Contact-warning native platform adapter scenario harness must reject local trust removal before confirmation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    ...readyInput,
    declarations: scenarioHarnessDeclarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          scenarioTraces: declaration.scenarioTraces.map((trace) => trace.scenario === "revoked_device_storage_failure_blocks"
            ? {
                ...trace,
                operations: trace.operations
                  .filter((operation) => operation !== "show_blocked_storage_error")
                  .concat("resolve_after_local_trust_removed_or_missing"),
                expectedFinalState: {
                  ...trace.expectedFinalState,
                  warningResolved: true,
                  status: "resolved",
                  localTrustState: "removed",
                },
              }
            : trace),
        }
      : declaration),
  }),
  "blocked_failure_result_missing",
  "Contact-warning native platform adapter scenario harness must keep storage failures blocked.",
);

console.log("Contact-warning native platform adapter scenario harness check passed.");
