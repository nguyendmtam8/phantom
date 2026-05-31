#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-protocol-package.v1.json";
const distPackageModule = "dist/services/deviceLifecycleTokenBootstrapNativeProtocolPackage.js";
const packageModule = "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs";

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

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [
      issue.component,
      issue.platform,
      issue.section,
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

async function loadSharedPackage() {
  const modulePath = projectPath(packageModule);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native protocol package module is missing.", [packageModule]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeProtocolPackage !== "function") {
    fail("Token-bootstrap native protocol package module must export loadTokenBootstrapNativeProtocolPackage().", [
      packageModule,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeProtocolPackage();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE) {
    fail("Token-bootstrap native protocol package loader must return TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE.", [
      packageModule,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distPackageModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-protocol-package check requires compiled dist output.", [
    `Missing ${distPackageModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-protocol-package.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-protocol-package fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet().`,
  ]);
}

const declaration = await loadSharedPackage();
const expectedDeclaration = createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration();
if (JSON.stringify(declaration) !== JSON.stringify(expectedDeclaration)) {
  fail("Token-bootstrap native protocol package declaration is not canonical.", [
    `${packageModule} must match createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration().`,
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  declaration,
  sources: sourceSnapshot,
  cross_platform_gate_evaluation: {
    status: "ready",
    issues: [],
  },
  native_ux_harness_evaluation: {
    status: "native_ux_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(readyInput),
  "native_protocol_package_ready",
  "Token-bootstrap native protocol package is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage({
    ...readyInput,
    declaration: {
      ...declaration,
      platformHarnesses: declaration.platformHarnesses.filter((harness) => harness.platform !== "ios"),
    },
  }),
  "platform_missing",
  "Native protocol package must reject missing platform harnesses.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage({
    ...readyInput,
    declaration: {
      ...declaration,
      publicTokenIssuance: "enabled",
    },
  }),
  "public_issuance_enabled",
  "Native protocol package must reject enabled public token issuance.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage({
    ...readyInput,
    native_ux_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "harness", status: "platform_missing", detail: "test" }],
    },
  }),
  "native_ux_harness_not_ready",
  "Native protocol package must depend on the native UX harness readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native protocol package must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-protocol-package check passed.");
