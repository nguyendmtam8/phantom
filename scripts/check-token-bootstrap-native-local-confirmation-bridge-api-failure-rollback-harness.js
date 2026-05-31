#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness.js";

const failureRollbackHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
];

const failureRollbackHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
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

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function loadFailureRollbackHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API failure/rollback harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness !== "function") {
    fail("Token-bootstrap native bridge API failure/rollback harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS) {
    fail("Token-bootstrap native bridge API failure/rollback harness loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-failure-rollback-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.",
  ]);
}

for (const sourceFile of failureRollbackHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API failure/rollback harness source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API failure/rollback harness fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet().`,
  ]);
}

const failureRollbackHarnesses = [];
for (const failureRollbackHarnessModule of failureRollbackHarnessModules) {
  failureRollbackHarnesses.push(await loadFailureRollbackHarness(failureRollbackHarnessModule));
}

if (JSON.stringify(failureRollbackHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API failure/rollback harness declarations are not canonical.", [
    "Platform bridge API failure/rollback harness modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations().",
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
  failure_rollback_sources: failureRollbackHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  failureRollbackHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(readyInput),
  "native_local_confirmation_bridge_api_failure_rollback_harness_ready",
  "Token-bootstrap native bridge API failure/rollback harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API failure/rollback harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-replay-idempotency-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_replay_idempotency_harness_not_ready",
  "Native bridge API failure/rollback harness must depend on replay/idempotency harness readiness.",
);

const orderDrift = clone(failureRollbackHarnesses);
orderDrift[0].failureCases = [
  orderDrift[0].failureCases[1],
  orderDrift[0].failureCases[0],
  ...orderDrift[0].failureCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: orderDrift,
  }),
  "failure_case_order_mismatch",
  "Native bridge API failure/rollback harness must reject failure case order drift.",
);

const rollbackTargetDrift = clone(failureRollbackHarnesses);
rollbackTargetDrift[1].failureCases[0].rollbackTargetState = "unsafe_intermediate_state";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: rollbackTargetDrift,
  }),
  "rollback_target_mismatch",
  "Native bridge API failure/rollback harness must reject rollback target drift.",
);

const submitOnFailure = clone(failureRollbackHarnesses);
submitOnFailure[2].failureCases[8].submitBlocked = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: submitOnFailure,
  }),
  "failure_submit_present",
  "Native bridge API failure/rollback harness must reject submit-capable failure paths.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      failure_rollback_sources: sourceSnapshot.failure_rollback_sources.replaceAll("typed_bridge_api_failure_rollback_harness", "typed_bridge_failure_harness"),
    },
  }),
  "failure_source_marker_missing",
  "Native bridge API failure/rollback harness source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      failure_rollback_sources: `${sourceSnapshot.failure_rollback_sources}\nfetch("/token-bootstrap")`,
    },
  }),
  "failure_source_forbidden_marker",
  "Native bridge API failure/rollback harness source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while failure/rollback harness work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-failure-rollback-harness check passed.");
