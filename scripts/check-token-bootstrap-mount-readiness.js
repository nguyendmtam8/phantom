#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const readinessFixtureFile = "tests/fixtures/native-token-bootstrap-mount-readiness.v1.json";
const distReadinessModule = "dist/services/deviceLifecycleTokenBootstrapMountReadiness.js";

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

const distModulePath = projectPath(distReadinessModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap mount-readiness check requires compiled dist output.", [
    `Missing ${distReadinessModule}`,
    "Run npm run build before npm run check:token-bootstrap-mount-readiness.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapMountReadiness,
} = await import(pathToFileURL(distModulePath).href);

const readinessFixtureRaw = readText(readinessFixtureFile);
const expectedReadinessFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet(),
  null,
  2,
)}\n`;

if (readinessFixtureRaw !== expectedReadinessFixtureRaw) {
  fail("Token-bootstrap mount-readiness fixture is not canonical.", [
    `${readinessFixtureFile} must match createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet().`,
  ]);
}

const sourceSnapshot = {
  public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
  ].join("\n"),
  auth_preflight_harness_source: readText("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
  route_factory_source: readText("src/api/deviceLifecycleTokenBootstrapRoutes.ts"),
  runtime_wiring_source: readText("src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts"),
  smoke_script_source: readText("scripts/smoke-token-bootstrap-endpoint.js"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const unmountedEvaluation = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
  target_state: "auth_preflight_only",
  sources: sourceSnapshot,
  cross_platform_gate_evaluation: { status: "ready", issues: [] },
  review_evidence: {
    native_client_release_evidence_reviewed: true,
    platform_secure_storage_tests_reviewed: true,
    platform_local_auth_tests_reviewed: true,
    linked_device_encrypted_delivery_ux_reviewed: true,
    token_issue_transaction_reviewed: true,
    production_mounted_auth_preflight_smoke_planned: true,
    logging_redaction_reviewed: true,
    rollback_plan_documented: true,
  },
});

if (unmountedEvaluation.status !== "ready_for_auth_preflight_mount") {
  fail(
    "Token-bootstrap current auth-preflight disabled mount state is not ready.",
    unmountedEvaluation.issues.map((issue) => `${issue.component}: ${issue.status}: ${issue.detail}`),
  );
}

const authPreflightWithoutReview = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
  target_state: "auth_preflight_only",
  sources: sourceSnapshot,
  cross_platform_gate_evaluation: { status: "ready", issues: [] },
});

if (
  authPreflightWithoutReview.status !== "not_ready"
  || !authPreflightWithoutReview.issues.some((issue) => issue.status === "review_evidence_missing")
) {
  fail("Token-bootstrap auth-preflight mount must remain blocked without explicit review evidence.");
}

console.log("Token-bootstrap mount-readiness check passed.");
