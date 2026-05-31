#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distReplayIdempotencyHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.js";
const distFailureRollbackHarnessModule =
  "dist/services/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.js";
const failureFixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness.v1.json";

const platformAdapterReplayIdempotencyHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs",
];

const platformAdapterFailureRollbackHarnessModules = [
  "native/android/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs",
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
  distReplayIdempotencyHarnessModule,
  distFailureRollbackHarnessModule,
]) {
  if (!fs.existsSync(projectPath(distModule))) {
    fail("Contact-warning native platform adapter failure/rollback harness check requires compiled dist output.", [
      `Missing ${distModule}`,
      "Run npm run build before npm run check:contact-warning-native-platform-adapter-failure-rollback-harness.",
    ]);
  }
}

const {
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness,
} = await import(pathToFileURL(projectPath(distReplayIdempotencyHarnessModule)).href);
const {
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness,
} = await import(pathToFileURL(projectPath(distFailureRollbackHarnessModule)).href);

const failureFixtureRaw = readText(failureFixtureFile);
const expectedFailureFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet(),
  null,
  2,
)}\n`;

if (failureFixtureRaw !== expectedFailureFixtureRaw) {
  fail("Contact-warning native platform adapter failure/rollback fixture set is not canonical.", [
    `${failureFixtureFile} must match createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet().`,
  ]);
}

const replayDeclarations = [];
for (const modulePath of platformAdapterReplayIdempotencyHarnessModules) {
  replayDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterReplayIdempotencyHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS",
    "Contact-warning native platform adapter replay/idempotency harness",
  ));
}

const nativePlatformAdapterReplayIdempotencyEvaluation =
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness({
    replayHarnesses: replayDeclarations,
    native_platform_adapter_payload_fixtures_evaluation: {
      status: "native_contact_warning_platform_adapter_payload_fixtures_ready",
      dependency_status: "native_contact_warning_platform_adapter_scenario_harness_ready",
      issues: [],
    },
  });

assertStatus(
  nativePlatformAdapterReplayIdempotencyEvaluation,
  "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
  "Contact-warning native platform adapter failure/rollback harness requires ready replay/idempotency declarations.",
);

const failureRollbackDeclarations = [];
for (const modulePath of platformAdapterFailureRollbackHarnessModules) {
  failureRollbackDeclarations.push(await loadRunner(
    modulePath,
    "runContactWarningNativePlatformAdapterFailureRollbackHarness",
    "CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS",
    "Contact-warning native platform adapter failure/rollback harness",
  ));
}

const readyInput = {
  failureRollbackHarnesses: failureRollbackDeclarations,
  native_platform_adapter_replay_idempotency_harness_evaluation: nativePlatformAdapterReplayIdempotencyEvaluation,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness(readyInput),
  "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
  "Contact-warning native platform adapter failure/rollback harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    failureRollbackHarnesses: failureRollbackDeclarations,
  }),
  "native_platform_adapter_replay_idempotency_harness_missing",
  "Contact-warning native platform adapter failure/rollback harness must require replay/idempotency readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: failureRollbackDeclarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native platform adapter failure/rollback harness must reject missing desktop declarations.",
);

const verificationResolves = clone(failureRollbackDeclarations);
const verificationCase = verificationResolves[0].failureCases.find((failure) =>
  failure.scenario === "verify_new_device_seen_only"
);
if (!verificationCase) {
  fail("Contact-warning failure/rollback verification case is missing.", ["verify_new_device_seen_only"]);
}
verificationCase.failureFinalState.warningResolved = true;
verificationCase.failureFinalState.blocksSend = false;
verificationCase.seenOnlyDoesNotResolve = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: verificationResolves,
  }),
  "rollback_policy_mismatch",
  "Contact-warning native platform adapter failure/rollback harness must reject verification failure resolution.",
);

const idempotencyKeyDrift = clone(failureRollbackDeclarations);
idempotencyKeyDrift[1].failureCases[0].expectedIdempotencyKey = "wrong-key";

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: idempotencyKeyDrift,
  }),
  "idempotency_key_mismatch",
  "Contact-warning native platform adapter failure/rollback harness must reject idempotency-key drift.",
);

const guardDisabled = clone(failureRollbackDeclarations);
guardDisabled[2].guards.noPartialTrustRemovalCommit = false;

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: guardDisabled,
  }),
  "failure_rollback_guard_missing",
  "Contact-warning native platform adapter failure/rollback harness must reject disabled rollback guards.",
);

console.log("Contact-warning native platform adapter failure/rollback harness check passed.");
