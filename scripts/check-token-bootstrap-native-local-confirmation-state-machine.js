#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-state-machine.v1.json";
const distStateMachineModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.js";
const sharedStateMachineModule = "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs";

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

const distModulePath = projectPath(distStateMachineModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-state-machine check requires compiled dist output.", [
    `Missing ${distStateMachineModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-state-machine.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-local-confirmation-state-machine fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet().`,
  ]);
}

const sharedModulePath = projectPath(sharedStateMachineModule);
if (!fs.existsSync(sharedModulePath)) {
  fail("Token-bootstrap native local-confirmation state-machine module is missing.", [sharedStateMachineModule]);
}
const sharedModule = await import(pathToFileURL(sharedModulePath).href);
if (typeof sharedModule.loadTokenBootstrapNativeLocalConfirmationStateMachine !== "function") {
  fail("Token-bootstrap native local-confirmation state-machine module must export loadTokenBootstrapNativeLocalConfirmationStateMachine().", [
    sharedStateMachineModule,
  ]);
}
const declaration = sharedModule.loadTokenBootstrapNativeLocalConfirmationStateMachine();
if (!declaration || declaration !== sharedModule.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE) {
  fail("Token-bootstrap native local-confirmation state-machine loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE.", [
    sharedStateMachineModule,
  ]);
}

if (JSON.stringify(declaration) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration())) {
  fail("Token-bootstrap native local-confirmation state-machine declaration is not canonical.", [
    "Shared module must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  declaration,
  sources: sourceSnapshot,
  native_local_confirmation_prototype_evaluation: {
    status: "native_local_confirmation_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(readyInput),
  "native_local_confirmation_state_machine_ready",
  "Token-bootstrap native local-confirmation state machine is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine({
    ...readyInput,
    declaration: {
      ...declaration,
      screenTransitions: declaration.screenTransitions.filter((transition) => transition.event !== "review_challenge"),
    },
  }),
  "screen_transition_missing",
  "Native local-confirmation state machine must reject missing screen transitions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine({
    ...readyInput,
    native_local_confirmation_prototype_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "platform-prototype", status: "signing_gate_missing", detail: "test" }],
    },
  }),
  "native_local_confirmation_prototype_not_ready",
  "Native local-confirmation state machine must depend on native local-confirmation prototype readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine({
    ...readyInput,
    declaration: {
      ...declaration,
      sdkTransitions: [
        ...declaration.sdkTransitions,
        { from: "challenge_loaded_readonly", to: "signing_envelope_local_only", event: "build_signed_envelope" },
      ],
    },
  }),
  "forbidden_transition_allowed",
  "Native local-confirmation state machine must reject signing bypass transitions.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation state machine must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-state-machine check passed.");
