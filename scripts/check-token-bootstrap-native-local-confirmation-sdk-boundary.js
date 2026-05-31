#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-sdk-boundary.v1.json";
const distSdkBoundaryModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";
const nativeSdkBoundaryModule = "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs";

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
      issue.platform,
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

const distModulePath = projectPath(distSdkBoundaryModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native local-confirmation SDK boundary check requires compiled dist output.", [
    `Missing ${distSdkBoundaryModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-sdk-boundary.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native local-confirmation SDK boundary fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet().`,
  ]);
}

const nativeModulePath = projectPath(nativeSdkBoundaryModule);
if (!fs.existsSync(nativeModulePath)) {
  fail("Token-bootstrap native local-confirmation SDK boundary module is missing.", [nativeSdkBoundaryModule]);
}
const nativeModule = await import(pathToFileURL(nativeModulePath).href);
if (typeof nativeModule.loadTokenBootstrapNativeLocalConfirmationSdkBoundary !== "function") {
  fail("Token-bootstrap native local-confirmation SDK boundary module must export loadTokenBootstrapNativeLocalConfirmationSdkBoundary().", [
    nativeSdkBoundaryModule,
  ]);
}
const declaration = nativeModule.loadTokenBootstrapNativeLocalConfirmationSdkBoundary();
if (!declaration || declaration !== nativeModule.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY) {
  fail("Token-bootstrap native local-confirmation SDK boundary loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY.", [
    nativeSdkBoundaryModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration())) {
  fail("Token-bootstrap native local-confirmation SDK boundary declaration is not canonical.", [
    "Shared native module must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY.md"),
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
  android_local_confirmation_screen_evaluation: {
    status: "android_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
  ios_local_confirmation_screen_evaluation: {
    status: "ios_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
  desktop_local_confirmation_screen_evaluation: {
    status: "desktop_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(readyInput),
  "native_local_confirmation_sdk_boundary_ready",
  "Token-bootstrap native local-confirmation SDK boundary is not ready while production remains disabled.",
);

const missingAndroid = clone(declaration);
missingAndroid.platformScreens = missingAndroid.platformScreens.filter((binding) => binding.platform !== "android");
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary({
    ...readyInput,
    declaration: missingAndroid,
  }),
  "platform_missing",
  "Native local-confirmation SDK boundary must reject missing Android screen binding.",
);

const submitAction = clone(declaration);
submitAction.sdkActions = [
  ...submitAction.sdkActions,
  "submit_signed_envelope",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary({
    ...readyInput,
    declaration: submitAction,
  }),
  "forbidden_sdk_api_action_present",
  "Native local-confirmation SDK boundary must reject submit API actions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary({
    ...readyInput,
    desktop_local_confirmation_screen_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "desktop-screen", status: "desktop_local_auth_missing", detail: "test" }],
    },
  }),
  "platform_screen_not_ready",
  "Native local-confirmation SDK boundary must depend on desktop screen readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation SDK boundary must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-sdk-boundary check passed.");
