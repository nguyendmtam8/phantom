#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distHarnessModule = "dist/services/deviceLifecycleContactWarningNativeActionHarness.js";
const nativeHarnessFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-native-action-harness.v1.json";
const actionFixtureFile = "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json";

const harnessModules = [
  "native/android/contact-warning/contactWarningNativeActionHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeActionHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeActionHarness.mjs",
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

async function loadHarness(relativePath) {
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

  const declaration = module.runContactWarningNativeActionHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_ACTION_HARNESS) {
    fail("Contact-warning native action harness runner must return CONTACT_WARNING_NATIVE_ACTION_HARNESS.", [
      relativePath,
    ]);
  }

  return declaration;
}

const distModulePath = projectPath(distHarnessModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning native action harness check requires compiled dist output.", [
    `Missing ${distHarnessModule}`,
    "Run npm run build before npm run check:contact-warning-native-action-harness.",
  ]);
}

const {
  createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet,
  evaluateDeviceLifecycleContactWarningNativeActionHarness,
} = await import(pathToFileURL(distModulePath).href);

const nativeHarnessFixtureRaw = readText(nativeHarnessFixtureFile);
const expectedNativeHarnessFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (nativeHarnessFixtureRaw !== expectedNativeHarnessFixtureRaw) {
  fail("Contact-warning native action harness fixture is not canonical.", [
    `${nativeHarnessFixtureFile} must match createDeviceLifecycleContactWarningNativeActionHarnessFixtureSet().`,
  ]);
}

const actionFixture = JSON.parse(readText(actionFixtureFile));
const harnesses = [];
for (const harnessModule of harnessModules) {
  harnesses.push(await loadHarness(harnessModule));
}

const readyInput = {
  harnesses,
  action_fixture: actionFixture,
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeActionHarness(readyInput),
  "native_contact_warning_action_harness_ready",
  "Contact-warning native action harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...readyInput,
    action_fixture: undefined,
  }),
  "action_fixture_missing",
  "Contact-warning native action harness must require the canonical action fixture.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...readyInput,
    harnesses: harnesses.filter((harness) => harness.platform !== "desktop"),
  }),
  "platform_missing",
  "Contact-warning native action harness must reject missing desktop declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...readyInput,
    harnesses: harnesses.map((harness) => harness.platform === "ios"
      ? { ...harness, networkAccess: "allowed" }
      : harness),
  }),
  "network_or_mutation_allowed",
  "Contact-warning native action harness must reject network access.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...readyInput,
    harnesses: harnesses.map((harness) => harness.platform === "android"
      ? {
          ...harness,
          actions: {
            ...harness.actions,
            verify_new_device: {
              ...harness.actions.verify_new_device,
              silentTrustUpdate: "allowed",
            },
          },
        }
      : harness),
  }),
  "silent_trust_allowed",
  "Contact-warning native action harness must reject silent trust updates.",
);

const driftedActionFixture = {
  ...actionFixture,
  action_plans: actionFixture.action_plans.map((entry) => entry.name === "review_lost_device"
    ? {
        ...entry,
        plan: {
          ...entry.plan,
          resolution: "removed_revoked_device",
        },
      }
    : entry),
};

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeActionHarness({
    ...readyInput,
    action_fixture: driftedActionFixture,
  }),
  "action_fixture_plan_mismatch",
  "Contact-warning native action harness must reject action fixture plan drift.",
);

console.log("Contact-warning native action harness check passed.");
