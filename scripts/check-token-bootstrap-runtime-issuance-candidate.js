#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-runtime-issuance-candidate-plan.v1.json";
const distPlanModule = "dist/services/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.js";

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
  fail("Token-bootstrap runtime-issuance-candidate check requires compiled dist output.", [
    `Missing ${distPlanModule}`,
    "Run npm run build before npm run check:token-bootstrap-runtime-issuance-candidate.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap runtime-issuance-candidate fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet().`,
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
  candidate_runtime_issuance_source: [
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapRoutes.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapRoutes.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapRuntimeWiring.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapApiExecutor.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapApiExecutor.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapChallengeService.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapChallengeService.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapTransactionService.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapTransactionService.js"),
    readTextIfExists("src/services/deviceLifecycleAppTokenService.ts"),
    readTextIfExists("dist/services/deviceLifecycleAppTokenService.js"),
    readTextIfExists("src/services/deviceLifecycleTokenDeliveryEnvelope.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenDeliveryEnvelope.js"),
  ].join("\n"),
  smoke_script_source: readText("scripts/smoke-token-bootstrap-endpoint.js"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const plan = createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan();
const readyInput = {
  plan,
  sources: sourceSnapshot,
  implementation_evidence_evaluation: { status: "ready", issues: [] },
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

const currentEvaluation = evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(readyInput);
assertStatus(
  currentEvaluation,
  "runtime_issuance_candidate_plan_ready",
  "Token-bootstrap runtime-issuance-candidate plan is not ready while production remains disabled.",
);

const currentPublicMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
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
  "Runtime issuance candidate check must reject runtime router markers in current public server source.",
);

const missingCandidateMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    candidate_runtime_issuance_source: sourceSnapshot.candidate_runtime_issuance_source.replaceAll(
      "encryptDeviceLifecycleTokenDeliveryEnvelope",
      "",
    ),
  },
});
assertIncludesIssue(
  missingCandidateMarkerEvaluation,
  "candidate_runtime_marker_missing",
  "Runtime issuance candidate check must require encrypted linked-device delivery markers.",
);

const bridgeAuthEvaluation = evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    candidate_runtime_issuance_source: `${sourceSnapshot.candidate_runtime_issuance_source}
      const initData = req.query.initData || "X-Init-Data";
    `,
  },
});
assertIncludesIssue(
  bridgeAuthEvaluation,
  "candidate_bridge_auth_marker_forbidden",
  "Runtime issuance candidate check must reject Telegram bridge auth markers.",
);

const missingDisabledStateEvaluation = evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
  ...readyInput,
  disabled_public_state_evaluation: undefined,
});
assertIncludesIssue(
  missingDisabledStateEvaluation,
  "disabled_public_state_missing",
  "Runtime issuance candidate check must require the disabled-public-state guard.",
);

console.log("Token-bootstrap runtime-issuance-candidate check passed.");
