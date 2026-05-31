#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-ux-artifacts.v1.json";
const distArtifactModule = "dist/services/deviceLifecycleTokenBootstrapNativeUxArtifactSet.js";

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
      issue.reference,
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

const distModulePath = projectPath(distArtifactModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-ux-artifacts check requires compiled dist output.", [
    `Missing ${distArtifactModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-ux-artifacts.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-ux-artifacts fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet().`,
  ]);
}

const artifactSet = createDeviceLifecycleTokenBootstrapNativeUxArtifactSet();
const artifactSources = {};
for (const artifact of artifactSet.platform_artifacts) {
  artifactSources[artifact.design_ref] = readTextIfExists(artifact.design_ref);
  artifactSources[artifact.implementation_ref] = readTextIfExists(artifact.implementation_ref);
  artifactSources[artifact.test_ref] = readTextIfExists(artifact.test_ref);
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
  artifact_sources: artifactSources,
};

const readyInput = {
  artifact_set: artifactSet,
  sources: sourceSnapshot,
  native_ux_evidence_plan_evaluation: {
    status: "native_ux_evidence_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(readyInput),
  "native_ux_artifacts_ready",
  "Token-bootstrap native UX artifacts are not ready while production remains disabled.",
);

const missingDesktopTest = evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    artifact_sources: {
      ...artifactSources,
      "native/desktop/token-bootstrap/__tests__/tokenBootstrapUxArtifacts.test.ts": "",
    },
  },
});
assertIncludesIssue(
  missingDesktopTest,
  "artifact_source_missing",
  "Native UX artifact check must reject missing platform test artifacts.",
);

const missingMarker = evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    artifact_sources: {
      ...artifactSources,
      "native/android/token-bootstrap/UX_ARTIFACTS.md":
        artifactSources["native/android/token-bootstrap/UX_ARTIFACTS.md"].replaceAll("no silent signing", ""),
    },
  },
});
assertIncludesIssue(
  missingMarker,
  "artifact_marker_missing",
  "Native UX artifact check must reject missing mandatory UX markers.",
);

const missingPlan = evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet({
  ...readyInput,
  native_ux_evidence_plan_evaluation: undefined,
});
assertIncludesIssue(
  missingPlan,
  "native_ux_evidence_plan_missing",
  "Native UX artifact check must depend on the native UX evidence plan guard.",
);

const publicMarker = evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet({
  ...readyInput,
  sources: {
    ...sourceSnapshot,
    current_public_server_source: `${sourceSnapshot.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `,
  },
});
assertIncludesIssue(
  publicMarker,
  "current_public_issuance_marker_forbidden",
  "Native UX artifact check must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-ux-artifacts check passed.");
