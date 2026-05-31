#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json";
const distPlanModule = "dist/services/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.js";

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

function assertStatus(evaluation, expectedStatus, message) {
  if (evaluation.status !== expectedStatus) {
    fail(message, evaluation.issues.map((issue) => `${issue.component}: ${issue.status}: ${issue.detail}`));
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

const distModulePath = projectPath(distPlanModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap production-issuance-smoke-plan check requires compiled dist output.", [
    `Missing ${distPlanModule}`,
    "Run npm run build before npm run check:token-bootstrap-production-issuance-smoke-plan.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap production-issuance-smoke-plan fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet().`,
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
  disabled_smoke_script_source: readText("scripts/smoke-token-bootstrap-endpoint.js"),
  smoke_contract_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const plan = createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan();
const readyInput = {
  plan,
  sources: sourceSnapshot,
  runtime_issuance_candidate_evaluation: {
    status: "runtime_issuance_candidate_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_candidate_issuance_mode: "enabled",
    issues: [],
  },
  disabled_public_state_evaluation: {
    status: "current_disabled_public_mount_ready",
    target_public_mount_state: "challenge_submit_public",
    target_issuance_mode: "disabled",
    issues: [],
  },
  issuance_state_evaluation: {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  },
};

const currentEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(readyInput);
assertStatus(
  currentEvaluation,
  "production_issuance_smoke_plan_ready",
  "Token-bootstrap production-issuance-smoke-plan is not ready while production remains disabled.",
);

const currentPublicMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    current_public_server_source: `${sourceSnapshot.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `,
  },
});
assertIncludesIssue(
  currentPublicMarkerEvaluation,
  "current_public_issuance_marker_forbidden",
  "Production issuance smoke plan must reject runtime router markers in current public server source.",
);

const missingRuntimeCandidateEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
  ...readyInput,
  runtime_issuance_candidate_evaluation: undefined,
});
assertIncludesIssue(
  missingRuntimeCandidateEvaluation,
  "runtime_candidate_missing",
  "Production issuance smoke plan must require the runtime issuance candidate guard.",
);

const nonReadyRuntimeCandidateEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
  ...readyInput,
  runtime_issuance_candidate_evaluation: { status: "not_ready", issues: [] },
});
assertIncludesIssue(
  nonReadyRuntimeCandidateEvaluation,
  "runtime_candidate_not_ready",
  "Production issuance smoke plan must reject a non-ready runtime issuance candidate guard.",
);

const missingSmokeContractEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    smoke_contract_source: sourceSnapshot.smoke_contract_source.replaceAll(
      "linked-device token delivery is encrypted to the target device and validates AAD",
      "",
    ),
  },
});
assertIncludesIssue(
  missingSmokeContractEvaluation,
  "smoke_contract_marker_missing",
  "Production issuance smoke plan must require linked-device encrypted delivery smoke coverage.",
);

const missingDisabledSmokeEvaluation = evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    disabled_smoke_script_source: sourceSnapshot.disabled_smoke_script_source.replaceAll(
      "assertServerBundleHasNoTokenBootstrapRuntime",
      "",
    ),
  },
});
assertIncludesIssue(
  missingDisabledSmokeEvaluation,
  "disabled_smoke_marker_missing",
  "Production issuance smoke plan must keep the disabled baseline smoke guard.",
);

console.log("Token-bootstrap production-issuance-smoke-plan check passed.");
