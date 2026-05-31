#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-android-local-confirmation-ui-module.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule.js";
const androidUiModule = "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
const androidKotlinModule = "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt";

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

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap Android local-confirmation UI module check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-android-local-confirmation-ui-module.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap Android local-confirmation UI module fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet().`,
  ]);
}

const androidUiModulePath = projectPath(androidUiModule);
if (!fs.existsSync(androidUiModulePath)) {
  fail("Token-bootstrap Android local-confirmation UI module declaration is missing.", [androidUiModule]);
}
const androidModule = await import(pathToFileURL(androidUiModulePath).href);
if (typeof androidModule.loadTokenBootstrapAndroidLocalConfirmationUiModule !== "function") {
  fail("Token-bootstrap Android local-confirmation UI module must export loadTokenBootstrapAndroidLocalConfirmationUiModule().", [
    androidUiModule,
  ]);
}
const declaration = androidModule.loadTokenBootstrapAndroidLocalConfirmationUiModule();
if (!declaration || declaration !== androidModule.TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE) {
  fail("Token-bootstrap Android local-confirmation UI module loader must return TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE.", [
    androidUiModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration())) {
  fail("Token-bootstrap Android local-confirmation UI module declaration is not canonical.", [
    "Android module must match createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration().",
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
  android_module_source: readText(androidKotlinModule),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  declaration,
  sources: sourceSnapshot,
  native_local_confirmation_sdk_boundary_evaluation: {
    status: "native_local_confirmation_sdk_boundary_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
  android_local_confirmation_screen_evaluation: {
    status: "android_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule(readyInput),
  "android_local_confirmation_ui_module_stub_ready",
  "Token-bootstrap Android local-confirmation UI module stub is not ready while production remains disabled.",
);

const missingBiometricController = clone(declaration);
missingBiometricController.uiSurfaces = missingBiometricController.uiSurfaces.filter(
  (surface) => surface.androidClass !== "BiometricPromptController",
);
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule({
    ...readyInput,
    declaration: missingBiometricController,
  }),
  "ui_surface_missing",
  "Android local-confirmation UI module must reject missing BiometricPrompt controller.",
);

const submitAction = clone(declaration);
submitAction.uiSurfaces[0].sdkActions = [
  ...submitAction.uiSurfaces[0].sdkActions,
  "submit_signed_envelope",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule({
    ...readyInput,
    declaration: submitAction,
  }),
  "forbidden_sdk_action_present",
  "Android local-confirmation UI module must reject submit SDK actions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      android_module_source: `${sourceSnapshot.android_module_source}
        OkHttpClient
      `,
    },
  }),
  "android_module_forbidden_marker",
  "Android local-confirmation UI module source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule({
    ...readyInput,
    native_local_confirmation_sdk_boundary_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "sdk-boundary", status: "runtime_guard_missing", detail: "test" }],
    },
  }),
  "native_local_confirmation_sdk_boundary_not_ready",
  "Android local-confirmation UI module must depend on shared SDK boundary readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Android local-confirmation UI module must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap android-local-confirmation-ui-module check passed.");
