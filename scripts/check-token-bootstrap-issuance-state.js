#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const issuanceFixtureFile = "tests/fixtures/native-token-bootstrap-issuance-state.v1.json";
const distIssuanceStateModule = "dist/services/deviceLifecycleTokenBootstrapIssuanceState.js";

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

const distModulePath = projectPath(distIssuanceStateModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap issuance-state check requires compiled dist output.", [
    `Missing ${distIssuanceStateModule}`,
    "Run npm run build before npm run check:token-bootstrap-issuance-state.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration,
  createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence,
  createDeviceLifecycleTokenBootstrapIssuanceEnabledReviewEvidence,
  createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapIssuanceState,
} = await import(pathToFileURL(distModulePath).href);

const issuanceFixtureRaw = readText(issuanceFixtureFile);
const expectedIssuanceFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet(),
  null,
  2,
)}\n`;

if (issuanceFixtureRaw !== expectedIssuanceFixtureRaw) {
  fail("Token-bootstrap issuance-state fixture is not canonical.", [
    `${issuanceFixtureFile} must match createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet().`,
  ]);
}

const sourceSnapshot = {
  public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapApiContract.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapApiContract.js"),
  ].join("\n"),
  auth_preflight_harness_source: readText("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const currentEvaluation = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
  declaration: createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
  sources: sourceSnapshot,
  implementation_evidence_evaluation: { status: "ready", issues: [] },
});
assertStatus(
  currentEvaluation,
  "ready_for_challenge_submit_with_issuance_disabled",
  "Token-bootstrap current issuance state is not ready for disabled public challenge/submit.",
);

const absentDeclaration = {
  ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
  declaration_name: "synthetic-absent-token-bootstrap-issuance-state",
  public_mount_state: "absent",
  issuance_mode: "not_available",
  implementation_evidence_status: undefined,
  review_evidence: undefined,
};

const mountedEvaluation = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
  declaration: absentDeclaration,
  sources: {
    ...sourceSnapshot,
    public_server_source: `
      import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
      app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter({}));
    `,
  },
});
assertIncludesIssue(
  mountedEvaluation,
  "public_mount_marker_forbidden",
  "Token-bootstrap issuance state must reject public mount markers while current state is absent.",
);

const transactionMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
  declaration: {
    ...absentDeclaration,
    declaration_name: "synthetic-absent-token-bootstrap-transaction-marker",
  },
  sources: {
    ...sourceSnapshot,
    public_server_source: "executeDeviceLifecycleTokenBootstrapTransactionForUser(userId, envelope)",
  },
});
assertIncludesIssue(
  transactionMarkerEvaluation,
  "issuance_marker_forbidden",
  "Token-bootstrap issuance state must reject transaction markers in public server source.",
);

const disabledWithoutEvidenceEvaluation = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
  declaration: {
    ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
    declaration_name: "synthetic-disabled-token-bootstrap-issuance-state",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    implementation_evidence_status: "ready",
    review_evidence: createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
  },
  sources: {
    ...sourceSnapshot,
    public_server_source: `
      app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRouter({
        issueChallenge: () => deviceLifecycleTokenBootstrapApiErrorResponse("bootstrap_not_enabled"),
        submitBootstrap: () => deviceLifecycleTokenBootstrapApiErrorResponse("bootstrap_not_enabled"),
      }));
    `,
  },
});
assertIncludesIssue(
  disabledWithoutEvidenceEvaluation,
  "implementation_evidence_missing",
  "Token-bootstrap issuance-disabled state must require implementation evidence.",
);

const enabledWithoutTransitionEvaluation = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
  declaration: {
    ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
    declaration_name: "synthetic-enabled-token-bootstrap-issuance-state",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "enabled",
    implementation_evidence_status: "ready",
    review_evidence: createDeviceLifecycleTokenBootstrapIssuanceEnabledReviewEvidence(),
  },
  sources: {
    ...sourceSnapshot,
    public_server_source: `
      import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
      app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter({}));
    `,
  },
  implementation_evidence_evaluation: { status: "ready", issues: [] },
});
assertIncludesIssue(
  enabledWithoutTransitionEvaluation,
  "transition_evidence_missing",
  "Token-bootstrap issuance-enabled state must require explicit transition evidence.",
);

console.log("Token-bootstrap issuance-state check passed.");
