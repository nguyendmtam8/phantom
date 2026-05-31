#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-android-local-confirmation-screen.v1.json";
const distScreenModule = "dist/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.js";
const androidScreenModule = "native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs";

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readTextIfExists(relativePath) {
  const fullPath = projectPath(relativePath);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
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

const distModulePath = projectPath(distScreenModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap Android local-confirmation screen check requires compiled dist output.", [
    `Missing ${distScreenModule}`,
    "Run npm run build before npm run check:token-bootstrap-android-local-confirmation-screen.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap Android local-confirmation screen fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet().`,
  ]);
}

const androidModulePath = projectPath(androidScreenModule);
if (!fs.existsSync(androidModulePath)) {
  fail("Token-bootstrap Android local-confirmation screen module is missing.", [androidScreenModule]);
}
const androidModule = await import(pathToFileURL(androidModulePath).href);
if (typeof androidModule.loadTokenBootstrapAndroidLocalConfirmationScreen !== "function") {
  fail("Token-bootstrap Android local-confirmation screen module must export loadTokenBootstrapAndroidLocalConfirmationScreen().", [
    androidScreenModule,
  ]);
}
const declaration = androidModule.loadTokenBootstrapAndroidLocalConfirmationScreen();
if (!declaration || declaration !== androidModule.TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN) {
  fail("Token-bootstrap Android local-confirmation screen loader must return TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN.", [
    androidScreenModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration())) {
  fail("Token-bootstrap Android local-confirmation screen declaration is not canonical.", [
    "Android module must match createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration().",
  ]);
}

const sourceSnapshot = {
  current_public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapApiContract.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapApiContract.js"),
  ].join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  declaration,
  sources: sourceSnapshot,
  native_local_confirmation_reducer_evaluation: {
    status: "native_local_confirmation_reducer_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen(readyInput),
  "android_local_confirmation_screen_prototype_ready",
  "Token-bootstrap Android local-confirmation screen prototype is not ready while production remains disabled.",
);

const missingBiometricPrompt = clone(declaration);
missingBiometricPrompt.localAuth.usesBiometricPrompt = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen({
    ...readyInput,
    declaration: missingBiometricPrompt,
  }),
  "android_biometric_prompt_missing",
  "Android local-confirmation screen must reject missing BiometricPrompt policy.",
);

const missingReviewScreen = clone(declaration);
missingReviewScreen.screenBindings = missingReviewScreen.screenBindings.filter(
  (binding) => binding.screenState !== "challenge_context_review",
);
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen({
    ...readyInput,
    declaration: missingReviewScreen,
  }),
  "screen_binding_missing",
  "Android local-confirmation screen must reject missing challenge review screen.",
);

const submitAction = clone(declaration);
submitAction.screenBindings[2].reducerEvents = [
  ...submitAction.screenBindings[2].reducerEvents,
  "submit_challenge",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen({
    ...readyInput,
    declaration: submitAction,
  }),
  "submit_action_forbidden",
  "Android local-confirmation screen must reject submit actions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen({
    ...readyInput,
    native_local_confirmation_reducer_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "local-confirmation-reducer-harness", status: "reducer_guard_missing", detail: "test" }],
    },
  }),
  "native_local_confirmation_reducer_not_ready",
  "Android local-confirmation screen must depend on native reducer readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Android local-confirmation screen must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap android-local-confirmation-screen check passed.");
