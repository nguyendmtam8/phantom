#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const disabledPlanFixtureFile = "tests/fixtures/native-token-bootstrap-disabled-public-state-plan.v1.json";
const distDisabledPlanModule = "dist/services/deviceLifecycleTokenBootstrapDisabledPublicStatePlan.js";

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

function disabledCandidatePublicSource() {
  return `
    import { createDeviceLifecycleTokenBootstrapAuthPreflightRouter } from "./deviceLifecycleTokenBootstrapAuthPreflightRoutes.js";
    // /api/me/device-lifecycle/token-bootstrap/challenges
    // /api/me/device-lifecycle/token-bootstrap
    // bootstrap_not_enabled
    app.use(
      "/api/me/device-lifecycle/token-bootstrap",
      createDeviceLifecycleTokenBootstrapAuthPreflightRouter(deps),
    );
  `;
}

const distModulePath = projectPath(distDisabledPlanModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap disabled-public-state check requires compiled dist output.", [
    `Missing ${distDisabledPlanModule}`,
    "Run npm run build before npm run check:token-bootstrap-disabled-public-state.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
} = await import(pathToFileURL(distModulePath).href);

const disabledPlanFixtureRaw = readText(disabledPlanFixtureFile);
const expectedDisabledPlanFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet(),
  null,
  2,
)}\n`;

if (disabledPlanFixtureRaw !== expectedDisabledPlanFixtureRaw) {
  fail("Token-bootstrap disabled-public-state fixture is not canonical.", [
    `${disabledPlanFixtureFile} must match createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet().`,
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
  smoke_script_source: readText("scripts/smoke-token-bootstrap-endpoint.js"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const plan = createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan();

const currentPlanEvaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
  plan,
  sources: sourceSnapshot,
  issuance_state_evaluation: {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  },
});
assertStatus(
  currentPlanEvaluation,
  "current_disabled_public_mount_ready",
  "Token-bootstrap disabled-public-state plan is not ready for current disabled public mount.",
);

const candidateEvaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
  plan,
  sources: {
    ...sourceSnapshot,
    candidate_public_disabled_source: disabledCandidatePublicSource(),
  },
  issuance_state_evaluation: {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  },
});
assertStatus(
  candidateEvaluation,
  "candidate_ready_for_disabled_public_mount",
  "Reference disabled public candidate failed the plan contract.",
);

const runtimeCandidateEvaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
  plan,
  sources: {
    ...sourceSnapshot,
    candidate_public_disabled_source: `${disabledCandidatePublicSource()}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      executeDeviceLifecycleTokenBootstrapTransactionForUser(userId, envelope);
    `,
  },
  issuance_state_evaluation: {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  },
});
assertIncludesIssue(
  runtimeCandidateEvaluation,
  "candidate_issuance_marker_forbidden",
  "Disabled public candidate must reject runtime issuance markers.",
);

const missingIssuanceStateEvaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
  plan,
  sources: {
    ...sourceSnapshot,
    candidate_public_disabled_source: disabledCandidatePublicSource(),
  },
});
assertIncludesIssue(
  missingIssuanceStateEvaluation,
  "issuance_state_missing",
  "Disabled public candidate must require issuance-state evaluation.",
);

const missingSmokeMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
  plan,
  sources: {
    ...sourceSnapshot,
    smoke_script_source: sourceSnapshot.smoke_script_source.replace("PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED", ""),
  },
});
assertIncludesIssue(
  missingSmokeMarkerEvaluation,
  "smoke_marker_missing",
  "Disabled public plan must require mounted-disabled smoke coverage.",
);

console.log("Token-bootstrap disabled-public-state check passed.");
