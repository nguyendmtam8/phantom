#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-ux-harness.v1.json";
const distHarnessModule = "dist/services/deviceLifecycleTokenBootstrapNativeUxHarness.js";

const harnessModules = [
  "native/android/token-bootstrap/tokenBootstrapUxHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapUxHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapUxHarness.mjs",
];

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
      issue.category,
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
    fail("Token-bootstrap native UX harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runTokenBootstrapNativeUxHarness !== "function") {
    fail("Token-bootstrap native UX harness module must export runTokenBootstrapNativeUxHarness().", [relativePath]);
  }
  const declaration = module.runTokenBootstrapNativeUxHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS) {
    fail("Token-bootstrap native UX harness runner must return TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.", [relativePath]);
  }
  return declaration;
}

const distModulePath = projectPath(distHarnessModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-ux-harness check requires compiled dist output.", [
    `Missing ${distHarnessModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-ux-harness.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-ux-harness fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet().`,
  ]);
}

const harnesses = [];
for (const harnessModule of harnessModules) {
  harnesses.push(await loadHarness(harnessModule));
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  harnesses,
  sources: sourceSnapshot,
  native_ux_artifacts_evaluation: {
    status: "native_ux_artifacts_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(readyInput),
  "native_ux_harness_ready",
  "Token-bootstrap native UX harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness({
    ...readyInput,
    harnesses: harnesses.filter((harness) => harness.platform !== "desktop"),
  }),
  "platform_missing",
  "Native UX harness must reject missing platform runners.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness({
    ...readyInput,
    native_ux_artifacts_evaluation: undefined,
  }),
  "native_ux_artifacts_missing",
  "Native UX harness must depend on the native UX artifact-set guard.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness({
    ...readyInput,
    harnesses: harnesses.map((harness) => harness.platform === "ios"
      ? { ...harness, publicTokenIssuance: "enabled" }
      : harness),
  }),
  "public_issuance_enabled",
  "Native UX harness must reject enabled public token issuance declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native UX harness must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-ux-harness check passed.");
