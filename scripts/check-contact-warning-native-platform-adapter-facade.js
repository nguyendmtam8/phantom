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
const platformAdapterFacadeFixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-facade.v1.json";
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
  return module.runContactWarningNativeScreenUxHarness();
}

async function loadPlatformAdapterFacade(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning native platform adapter facade module is missing.", [relativePath]);
  }

  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativePlatformAdapterFacade !== "function") {
    fail("Contact-warning native platform adapter facade module must export runContactWarningNativePlatformAdapterFacade().", [
      relativePath,
    ]);
  }

  const declaration = module.runContactWarningNativePlatformAdapterFacade();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE) {
    fail("Contact-warning native platform adapter facade runner must return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE.", [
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
  distPlatformAdapterFacadeModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native platform adapter facade check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-platform-adapter-facade.",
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
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade,
} = await import(pathToFileURL(projectPath(distPlatformAdapterFacadeModule)).href);

const platformAdapterFacadeFixtureRaw = readText(platformAdapterFacadeFixtureFile);
const expectedPlatformAdapterFacadeFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet(),
  null,
  2,
)}\n`;

if (platformAdapterFacadeFixtureRaw !== expectedPlatformAdapterFacadeFixtureRaw) {
  fail("Contact-warning native platform adapter facade fixture is not canonical.", [
    `${platformAdapterFacadeFixtureFile} must match createDeviceLifecycleContactWarningNativePlatformAdapterFacadeFixtureSet().`,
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
  "Contact-warning native platform adapter facade requires a ready native action harness.",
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
  "Contact-warning native platform adapter facade requires a ready native UI state contract.",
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
  "Contact-warning native platform adapter facade requires a ready native scenario reducer.",
);

const screenUxDeclarations = [];
for (const modulePath of screenUxModules) {
  screenUxDeclarations.push(await loadScreenUx(modulePath));
}

const nativeScreenUxHarnessEvaluation = evaluateDeviceLifecycleContactWarningNativeScreenUxHarness({
  declarations: screenUxDeclarations,
  native_scenario_reducer_evaluation: nativeScenarioReducerEvaluation,
});

assertStatus(
  nativeScreenUxHarnessEvaluation,
  "native_contact_warning_screen_ux_harness_ready",
  "Contact-warning native platform adapter facade requires a ready native screen UX harness.",
);

const platformAdapterFacadeDeclarations = [];
for (const modulePath of platformAdapterFacadeModules) {
  platformAdapterFacadeDeclarations.push(await loadPlatformAdapterFacade(modulePath));
}

const readyInput = {
  declarations: platformAdapterFacadeDeclarations,
  native_screen_ux_harness_evaluation: nativeScreenUxHarnessEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade(readyInput),
  "native_contact_warning_platform_adapter_facade_ready",
  "Contact-warning native platform adapter facade is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    declarations: platformAdapterFacadeDeclarations,
  }),
  "native_screen_ux_harness_missing",
  "Contact-warning native platform adapter facade must require the native screen UX harness evaluation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...readyInput,
    declarations: platformAdapterFacadeDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native platform adapter facade must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...readyInput,
    declarations: platformAdapterFacadeDeclarations.map((declaration) => declaration.platform === "android"
      ? {
          ...declaration,
          flowBindings: declaration.flowBindings.map((binding) => binding.scenario === "verify_new_device_seen_only"
            ? {
                ...binding,
                warningResolved: true,
                verificationSeenOnly: false,
                operations: [...binding.operations, "resolve_after_local_trust_removed_or_missing"],
              }
            : binding),
        }
      : declaration),
  }),
  "verification_seen_only_missing",
  "Contact-warning native platform adapter facade must reject verification flows that resolve warnings.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...readyInput,
    declarations: platformAdapterFacadeDeclarations.map((declaration) => declaration.platform === "ios"
      ? {
          ...declaration,
          flowBindings: declaration.flowBindings.map((binding) =>
            binding.scenario === "revoked_device_requires_confirmation"
              ? {
                  ...binding,
                  requiresExplicitConfirmation: false,
                  operations: binding.operations.filter((operation) => operation !== "request_destructive_confirmation"),
                }
              : binding),
        }
      : declaration),
  }),
  "confirmation_operation_missing",
  "Contact-warning native platform adapter facade must reject destructive flows without confirmation.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...readyInput,
    declarations: platformAdapterFacadeDeclarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          flowBindings: declaration.flowBindings.map((binding) =>
            binding.scenario === "revoked_device_confirmed_removes_trust"
              ? {
                  ...binding,
                  localTrustProof: "not_required",
                  operations: binding.operations.filter((operation) => operation !== "remove_local_trust"),
                }
              : binding),
        }
      : declaration),
  }),
  "local_trust_operation_missing",
  "Contact-warning native platform adapter facade must reject resolution before local trust removal.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFacade({
    ...readyInput,
    declarations: platformAdapterFacadeDeclarations.map((declaration) => declaration.platform === "desktop"
      ? {
          ...declaration,
          flowBindings: declaration.flowBindings.map((binding) =>
            binding.scenario === "revoked_device_storage_failure_blocks"
              ? {
                  ...binding,
                  warningResolved: true,
                  localTrustProof: "removed",
                  operations: binding.operations
                    .filter((operation) => operation !== "show_blocked_storage_error")
                    .concat("resolve_after_local_trust_removed_or_missing"),
                }
              : binding),
        }
      : declaration),
  }),
  "blocked_failure_operation_missing",
  "Contact-warning native platform adapter facade must keep storage failures blocked.",
);

console.log("Contact-warning native platform adapter facade check passed.");
