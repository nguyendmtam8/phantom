#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-ux-evidence-plan.v1.json";
const distPlanModule = "dist/services/deviceLifecycleTokenBootstrapNativeUxEvidencePlan.js";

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
    fail(message, evaluation.issues.map((issue) => {
      const scope = [
        issue.component,
        issue.platform,
        issue.category,
      ].filter(Boolean).join("/");
      return `${scope}: ${issue.status}: ${issue.detail}`;
    }));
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
  fail("Token-bootstrap native-ux-evidence-plan check requires compiled dist output.", [
    `Missing ${distPlanModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-ux-evidence-plan.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  createDeviceLifecycleTokenBootstrapReferenceNativeUxEvidence,
  evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-ux-evidence-plan fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet().`,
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const plan = createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan();
const readyInput = {
  plan,
  platform_evidence: createDeviceLifecycleTokenBootstrapReferenceNativeUxEvidence(),
  sources: sourceSnapshot,
  implementation_evidence_evaluation: { status: "ready", issues: [] },
  production_smoke_plan_evaluation: {
    status: "production_issuance_smoke_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

const currentEvaluation = evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(readyInput);
assertStatus(
  currentEvaluation,
  "native_ux_evidence_plan_ready",
  "Token-bootstrap native-ux-evidence-plan is not ready while production remains disabled.",
);

const publicMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    current_public_server_source: `${sourceSnapshot.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `,
  },
});
assertIncludesIssue(
  publicMarkerEvaluation,
  "current_public_issuance_marker_forbidden",
  "Native UX evidence plan must reject runtime router markers in current public server source.",
);

const missingProductionSmokePlanEvaluation = evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan({
  ...readyInput,
  production_smoke_plan_evaluation: undefined,
});
assertIncludesIssue(
  missingProductionSmokePlanEvaluation,
  "production_smoke_plan_missing",
  "Native UX evidence plan must require the production issuance smoke plan guard.",
);

const weakLinkedDeviceEvaluation = evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan({
  ...readyInput,
  platform_evidence: readyInput.platform_evidence.map((entry) => entry.platform === "desktop"
    ? {
        ...entry,
        linked_device_decrypt_ux: {
          ...entry.linked_device_decrypt_ux,
          no_requester_plaintext_exposure: false,
        },
      }
    : entry),
});
assertIncludesIssue(
  weakLinkedDeviceEvaluation,
  "linked_device_decrypt_ux_requirement_missing",
  "Native UX evidence plan must require no requester plaintext exposure for linked-device decrypt UX.",
);

const missingContractMarkerEvaluation = evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    contract_document_source: sourceSnapshot.contract_document_source.replaceAll("no debug token export", ""),
  },
});
assertIncludesIssue(
  missingContractMarkerEvaluation,
  "contract_marker_missing",
  "Native UX evidence plan must require no-debug-token-export contract documentation.",
);

console.log("Token-bootstrap native-ux-evidence-plan check passed.");
