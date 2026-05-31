#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-runtime-package.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.js";
const runtimePackageModule = "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs";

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

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native local-confirmation runtime package check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-runtime-package.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native local-confirmation runtime package fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet().`,
  ]);
}

const runtimePackagePath = projectPath(runtimePackageModule);
if (!fs.existsSync(runtimePackagePath)) {
  fail("Token-bootstrap native local-confirmation runtime package declaration is missing.", [runtimePackageModule]);
}
const runtimePackage = await import(pathToFileURL(runtimePackagePath).href);
if (typeof runtimePackage.loadTokenBootstrapNativeLocalConfirmationRuntimePackage !== "function") {
  fail("Token-bootstrap native local-confirmation runtime package must export loadTokenBootstrapNativeLocalConfirmationRuntimePackage().", [
    runtimePackageModule,
  ]);
}
const declaration = runtimePackage.loadTokenBootstrapNativeLocalConfirmationRuntimePackage();
if (!declaration || declaration !== runtimePackage.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE) {
  fail("Token-bootstrap native local-confirmation runtime package loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE.", [
    runtimePackageModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration())) {
  fail("Token-bootstrap native local-confirmation runtime package declaration is not canonical.", [
    "Runtime package must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration().",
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
  runtime_package_source: readText(runtimePackageModule),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE.md"),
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
  android_local_confirmation_ui_module_evaluation: {
    status: "android_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
  ios_local_confirmation_ui_module_evaluation: {
    status: "ios_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
  desktop_local_confirmation_ui_module_evaluation: {
    status: "desktop_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(readyInput),
  "native_local_confirmation_runtime_package_ready",
  "Token-bootstrap native local-confirmation runtime package is not ready while production remains disabled.",
);

const missingIos = clone(declaration);
missingIos.platformUiModules = missingIos.platformUiModules.filter((binding) => binding.platform !== "ios");
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage({
    ...readyInput,
    declaration: missingIos,
  }),
  "platform_missing",
  "Native local-confirmation runtime package must reject missing iOS UI module.",
);

const forbiddenAction = clone(declaration);
forbiddenAction.runtimeActions = [
  ...forbiddenAction.runtimeActions,
  "submit_signed_envelope",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage({
    ...readyInput,
    declaration: forbiddenAction,
  }),
  "forbidden_runtime_action_present",
  "Native local-confirmation runtime package must reject submit runtime actions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      runtime_package_source: `${sourceSnapshot.runtime_package_source}
        fetch("/token-bootstrap")
      `,
    },
  }),
  "runtime_package_forbidden_marker",
  "Native local-confirmation runtime package source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage({
    ...readyInput,
    android_local_confirmation_ui_module_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "android-ui-module", status: "runtime_guard_missing", detail: "test" }],
    },
  }),
  "platform_ui_module_not_ready",
  "Native local-confirmation runtime package must depend on Android UI module readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation runtime package must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-runtime-package check passed.");
