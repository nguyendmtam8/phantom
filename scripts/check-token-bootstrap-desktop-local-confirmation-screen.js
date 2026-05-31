#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-desktop-local-confirmation-screen.v1.json";
const distScreenModule = "dist/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.js";
const desktopScreenModule = "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs";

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
  fail("Token-bootstrap desktop local-confirmation screen check requires compiled dist output.", [
    `Missing ${distScreenModule}`,
    "Run npm run build before npm run check:token-bootstrap-desktop-local-confirmation-screen.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap desktop local-confirmation screen fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet().`,
  ]);
}

const desktopModulePath = projectPath(desktopScreenModule);
if (!fs.existsSync(desktopModulePath)) {
  fail("Token-bootstrap desktop local-confirmation screen module is missing.", [desktopScreenModule]);
}
const desktopModule = await import(pathToFileURL(desktopModulePath).href);
if (typeof desktopModule.loadTokenBootstrapDesktopLocalConfirmationScreen !== "function") {
  fail("Token-bootstrap desktop local-confirmation screen module must export loadTokenBootstrapDesktopLocalConfirmationScreen().", [
    desktopScreenModule,
  ]);
}
const declaration = desktopModule.loadTokenBootstrapDesktopLocalConfirmationScreen();
if (!declaration || declaration !== desktopModule.TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN) {
  fail("Token-bootstrap desktop local-confirmation screen loader must return TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN.", [
    desktopScreenModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration())) {
  fail("Token-bootstrap desktop local-confirmation screen declaration is not canonical.", [
    "Desktop module must match createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN.md"),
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
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(readyInput),
  "desktop_local_confirmation_screen_prototype_ready",
  "Token-bootstrap desktop local-confirmation screen prototype is not ready while production remains disabled.",
);

const missingLocalAuth = clone(declaration);
missingLocalAuth.localAuth.usesDesktopLocalAuthPrompt = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen({
    ...readyInput,
    declaration: missingLocalAuth,
  }),
  "desktop_local_auth_missing",
  "Desktop local-confirmation screen must reject missing local-auth policy.",
);

const missingReviewScreen = clone(declaration);
missingReviewScreen.screenBindings = missingReviewScreen.screenBindings.filter(
  (binding) => binding.screenState !== "challenge_context_review",
);
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen({
    ...readyInput,
    declaration: missingReviewScreen,
  }),
  "screen_binding_missing",
  "Desktop local-confirmation screen must reject missing challenge review screen.",
);

const submitAction = clone(declaration);
submitAction.screenBindings[2].reducerEvents = [
  ...submitAction.screenBindings[2].reducerEvents,
  "submit_challenge",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen({
    ...readyInput,
    declaration: submitAction,
  }),
  "submit_action_forbidden",
  "Desktop local-confirmation screen must reject submit actions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen({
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
  "Desktop local-confirmation screen must depend on native reducer readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Desktop local-confirmation screen must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap desktop-local-confirmation-screen check passed.");
