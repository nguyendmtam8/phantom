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
const distPlatformAdapterPayloadFixturesModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.js";
const distPlatformAdapterReplayIdempotencyHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.js";
const replayFixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness.v1.json";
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

const platformAdapterPayloadFixtureModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs",
];

const platformAdapterReplayIdempotencyHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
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

function clone(value) {
  return JSON.parse(JSON.stringify(value));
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
      issue.ref,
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
  distPlatformAdapterPayloadFixturesModule,
  distPlatformAdapterReplayIdempotencyHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native platform adapter replay/idempotency harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-platform-adapter-replay-idempotency-harness.",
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
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness,
} = await import(pathToFileURL(projectPath(distPlatformAdapterScenarioHarnessModule)).href);
const {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures,
} = await import(pathToFileURL(projectPath(distPlatformAdapterPayloadFixturesModule)).href);
const {
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness,
} = await import(pathToFileURL(projectPath(distPlatformAdapterReplayIdempotencyHarnessModule)).href);

const replayFixtureRaw = readText(replayFixtureFile);
const expectedReplayFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet(),
  null,
  2,
)}\n`;

if (replayFixtureRaw !== expectedReplayFixtureRaw) {
  fail("Contact-warning native platform adapter replay/idempotency fixture set is not canonical.", [
    `${replayFixtureFile} must match createDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyFixtureSet().`,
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
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native action harness.",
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
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native UI state contract.",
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
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native scenario reducer.",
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
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native screen UX harness.",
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
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native platform adapter facade.",
);

const platformAdapterScenarioHarnessDeclarations = [];
for (const modulePath of platformAdapterScenarioHarnessModules) {
  platformAdapterScenarioHarnessDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterScenarioHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS",
    "Contact-warning native platform adapter scenario harness",
  ));
}

const nativePlatformAdapterScenarioHarnessEvaluation =
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterScenarioHarness({
    declarations: platformAdapterScenarioHarnessDeclarations,
    native_platform_adapter_facade_evaluation: nativePlatformAdapterFacadeEvaluation,
  });

assertStatus(
  nativePlatformAdapterScenarioHarnessEvaluation,
  "native_contact_warning_platform_adapter_scenario_harness_ready",
  "Contact-warning native platform adapter replay/idempotency harness requires a ready native platform adapter scenario harness.",
);

const payloadFixtureDeclarations = [];
for (const modulePath of platformAdapterPayloadFixtureModules) {
  payloadFixtureDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterPayloadFixtures",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES",
    "Contact-warning native platform adapter payload fixtures",
  ));
}

const nativePlatformAdapterPayloadFixtureEvaluation =
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures({
    payloadFixtures: payloadFixtureDeclarations,
    native_platform_adapter_scenario_harness_evaluation: nativePlatformAdapterScenarioHarnessEvaluation,
  });

assertStatus(
  nativePlatformAdapterPayloadFixtureEvaluation,
  "native_contact_warning_platform_adapter_payload_fixtures_ready",
  "Contact-warning native platform adapter replay/idempotency harness requires ready payload fixtures.",
);

const replayDeclarations = [];
for (const modulePath of platformAdapterReplayIdempotencyHarnessModules) {
  replayDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterReplayIdempotencyHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS",
    "Contact-warning native platform adapter replay/idempotency harness",
  ));
}

const readyInput = {
  replayHarnesses: replayDeclarations,
  native_platform_adapter_payload_fixtures_evaluation: nativePlatformAdapterPayloadFixtureEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness(readyInput),
  "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
  "Contact-warning native platform adapter replay/idempotency harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    replayHarnesses: replayDeclarations,
  }),
  "native_platform_adapter_payload_fixtures_missing",
  "Contact-warning native platform adapter replay/idempotency harness must require payload fixtures.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: replayDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native platform adapter replay/idempotency harness must reject missing desktop declarations.",
);

const verificationResolves = clone(replayDeclarations);
const verificationCase = verificationResolves[0].replayCases.find((replay) =>
  replay.scenario === "verify_new_device_seen_only"
);
if (!verificationCase) {
  fail("Contact-warning replay/idempotency verification case is missing.", ["verify_new_device_seen_only"]);
}
verificationCase.replayFinalState.warningResolved = true;
verificationCase.replayFinalState.blocksSend = false;
verificationCase.seenOnlyDoesNotResolve = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: verificationResolves,
  }),
  "replay_policy_mismatch",
  "Contact-warning native platform adapter replay/idempotency harness must reject verification replay resolution.",
);

const idempotencyKeyDrift = clone(replayDeclarations);
idempotencyKeyDrift[1].replayCases[0].expectedIdempotencyKey = "wrong-key";

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: idempotencyKeyDrift,
  }),
  "idempotency_key_mismatch",
  "Contact-warning native platform adapter replay/idempotency harness must reject idempotency-key drift.",
);

const guardDisabled = clone(replayDeclarations);
guardDisabled[2].guards.noNetworkRequests = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: guardDisabled,
  }),
  "replay_guard_missing",
  "Contact-warning native platform adapter replay/idempotency harness must reject disabled replay guards.",
);

console.log("Contact-warning native platform adapter replay/idempotency harness check passed.");
