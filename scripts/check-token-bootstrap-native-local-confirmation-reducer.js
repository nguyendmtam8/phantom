#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-reducer.v1.json";
const distReducerModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";
const sharedReducerModule = "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs";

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

const distModulePath = projectPath(distReducerModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-reducer check requires compiled dist output.", [
    `Missing ${distReducerModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-reducer.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer,
  runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-local-confirmation-reducer fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet().`,
  ]);
}

const sharedModulePath = projectPath(sharedReducerModule);
if (!fs.existsSync(sharedModulePath)) {
  fail("Token-bootstrap native local-confirmation reducer module is missing.", [sharedReducerModule]);
}
const sharedModule = await import(pathToFileURL(sharedModulePath).href);
if (typeof sharedModule.loadTokenBootstrapNativeLocalConfirmationReducerHarness !== "function") {
  fail("Token-bootstrap native local-confirmation reducer module must export loadTokenBootstrapNativeLocalConfirmationReducerHarness().", [
    sharedReducerModule,
  ]);
}
const declaration = sharedModule.loadTokenBootstrapNativeLocalConfirmationReducerHarness();
if (!declaration || declaration !== sharedModule.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS) {
  fail("Token-bootstrap native local-confirmation reducer loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS.", [
    sharedReducerModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration())) {
  fail("Token-bootstrap native local-confirmation reducer declaration is not canonical.", [
    "Shared module must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  declaration,
  sources: sourceSnapshot,
  native_local_confirmation_state_machine_evaluation: {
    status: "native_local_confirmation_state_machine_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(readyInput),
  "native_local_confirmation_reducer_harness_ready",
  "Token-bootstrap native local-confirmation reducer harness is not ready while production remains disabled.",
);

const happyPathRun = runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(
  declaration.stateMachine,
  declaration.scenarioTraces.find((scenario) => scenario.name === "happy-path-preview-then-rollback"),
);
if (happyPathRun.status !== "scenario_passed" || happyPathRun.finalSdkState !== "rollback_to_disabled") {
  fail("Native local-confirmation reducer must run the happy-path scenario to rollback_to_disabled.", [
    JSON.stringify(happyPathRun),
  ]);
}

const withoutHappyPath = clone(declaration);
withoutHappyPath.scenarioTraces = withoutHappyPath.scenarioTraces.filter(
  (scenario) => scenario.name !== "happy-path-preview-then-rollback",
);
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    declaration: withoutHappyPath,
  }),
  "scenario_missing",
  "Native local-confirmation reducer must reject missing required scenarios.",
);

const bypassScenario = clone(declaration);
bypassScenario.scenarioTraces[0].sdkTrace = [
  { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
  { from: "challenge_loaded_readonly", event: "build_signed_envelope", to: "signing_envelope_local_only" },
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    declaration: bypassScenario,
  }),
  "scenario_step_not_allowed",
  "Native local-confirmation reducer must reject scenario steps that bypass local auth and approval.",
);

const nonRollbackScenario = clone(declaration);
nonRollbackScenario.scenarioTraces[0].expectedFinalSdkState = "awaiting_encrypted_delivery";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    declaration: nonRollbackScenario,
  }),
  "scenario_final_state_not_rollback",
  "Native local-confirmation reducer must reject scenarios that do not declare rollback final state.",
);

const submitScenario = clone(declaration);
submitScenario.scenarioTraces[0].sdkTrace = [
  ...submitScenario.scenarioTraces[0].sdkTrace,
  { from: "rollback_to_disabled", event: "submit_challenge", to: "awaiting_encrypted_delivery" },
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    declaration: submitScenario,
  }),
  "submit_step_forbidden",
  "Native local-confirmation reducer must reject submit actions in reducer scenarios.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    native_local_confirmation_state_machine_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "local-confirmation-state-machine", status: "guard_missing", detail: "test" }],
    },
  }),
  "native_local_confirmation_state_machine_not_ready",
  "Native local-confirmation reducer must depend on native local-confirmation state-machine readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation reducer must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-reducer check passed.");
