import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS,
  type DeviceLifecycleTokenBootstrapApiPrecondition,
} from "../src/services/deviceLifecycleTokenBootstrapApiContract.js";
import {
  createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapMountReadiness,
  type DeviceLifecycleTokenBootstrapMountReadinessSourceSnapshot,
  type DeviceLifecycleTokenBootstrapMountReviewEvidence,
} from "../src/services/deviceLifecycleTokenBootstrapMountReadiness.js";

const readinessFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-mount-readiness.v1.json", import.meta.url),
  "utf8",
);

function sourceSnapshot(): DeviceLifecycleTokenBootstrapMountReadinessSourceSnapshot {
  return {
    public_server_source: readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    auth_preflight_harness_source: readFileSync(
      new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url),
      "utf8",
    ),
    route_factory_source: readFileSync(
      new URL("../src/api/deviceLifecycleTokenBootstrapRoutes.ts", import.meta.url),
      "utf8",
    ),
    runtime_wiring_source: readFileSync(
      new URL("../src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts", import.meta.url),
      "utf8",
    ),
    smoke_script_source: readFileSync(new URL("../scripts/smoke-token-bootstrap-endpoint.js", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function reviewEvidence(): DeviceLifecycleTokenBootstrapMountReviewEvidence {
  return {
    native_client_release_evidence_reviewed: true,
    platform_secure_storage_tests_reviewed: true,
    platform_local_auth_tests_reviewed: true,
    linked_device_encrypted_delivery_ux_reviewed: true,
    token_issue_transaction_reviewed: true,
    production_mounted_auth_preflight_smoke_planned: true,
    logging_redaction_reviewed: true,
    rollback_plan_documented: true,
  };
}

function issueStatuses(result: ReturnType<typeof evaluateDeviceLifecycleTokenBootstrapMountReadiness>): string[] {
  return result.issues.map((issue) => issue.status);
}

test("token-bootstrap mount-readiness fixture is canonical", () => {
  assert.equal(
    readinessFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet(), null, 2)}\n`,
  );
});

test("token-bootstrap mount-readiness accepts the current mounted disabled auth-preflight state", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "auth_preflight_only",
    sources: sourceSnapshot(),
    cross_platform_gate_evaluation: { status: "ready", issues: [] },
    review_evidence: reviewEvidence(),
  }), {
    status: "ready_for_auth_preflight_mount",
    target_state: "auth_preflight_only",
    issues: [],
  });
});

test("token-bootstrap auth-preflight mount stays blocked without explicit review evidence", () => {
  const result = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "auth_preflight_only",
    sources: sourceSnapshot(),
    cross_platform_gate_evaluation: { status: "ready", issues: [] },
  });

  assert.equal(result.status, "not_ready");
  assert.deepEqual(issueStatuses(result), [
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
    "review_evidence_missing",
  ]);
});

test("token-bootstrap auth-preflight mount can be declared ready only with gate and review evidence", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "auth_preflight_only",
    sources: sourceSnapshot(),
    cross_platform_gate_evaluation: { status: "ready", issues: [] },
    review_evidence: reviewEvidence(),
  }), {
    status: "ready_for_auth_preflight_mount",
    target_state: "auth_preflight_only",
    issues: [],
  });
});

test("token-bootstrap mount-readiness rejects mounted public server references", () => {
  const sources = sourceSnapshot();
  sources.public_server_source = `
    import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter({}));
  `;

  const result = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "remain_unmounted",
    sources,
  });

  assert.equal(result.status, "not_ready");
  assert.deepEqual(issueStatuses(result), [
    "public_route_mounted",
    "public_route_mounted",
    "public_route_mounted",
  ]);
});

test("token-bootstrap mount-readiness rejects missing API preconditions and broken preflight order", () => {
  const sources = sourceSnapshot();
  sources.route_factory_source = sources.route_factory_source!.replace(
    "rateLimitTokenBootstrapRequest(req, res, deps, user)",
    "rateLimitTokenBootstrapRequest(req, res, deps, user_disabled)",
  );
  const preconditions = DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS.filter(
    (entry): entry is DeviceLifecycleTokenBootstrapApiPrecondition =>
      entry !== "no_plaintext_linked_device_token",
  );

  const result = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "remain_unmounted",
    sources,
    api_preconditions: preconditions,
  });

  assert.equal(result.status, "not_ready");
  assert.deepEqual(issueStatuses(result), [
    "route_preflight_order_invalid",
    "api_precondition_missing",
  ]);
});

test("token-bootstrap mount-readiness rejects auth-preflight harness token-issue paths", () => {
  const sources = sourceSnapshot();
  sources.auth_preflight_harness_source = `${sources.auth_preflight_harness_source}
    deps.issueChallenge();
    executeDeviceLifecycleTokenBootstrapTransaction();
    issueDeviceLifecycleAppToken();
  `;

  const result = evaluateDeviceLifecycleTokenBootstrapMountReadiness({
    target_state: "remain_unmounted",
    sources,
  });

  assert.equal(result.status, "not_ready");
  assert.deepEqual(issueStatuses(result), [
    "source_marker_missing",
    "source_marker_missing",
    "source_marker_missing",
  ]);
});

test("token-bootstrap mount-readiness script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-mount-readiness"],
    "node scripts/check-token-bootstrap-mount-readiness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-mount-readiness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const checked = spawnSync(process.execPath, ["--check", scriptPath], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapMountReadiness\.js/);
  assert.match(scriptSource, /native-token-bootstrap-mount-readiness\.v1\.json/);
  assert.match(scriptSource, /ready_for_auth_preflight_mount/);
  assert.match(scriptSource, /review_evidence_missing/);
});

test("token-bootstrap mount-readiness is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(sources.verify_script_source!, /check:token-bootstrap-mount-readiness/);
  assert.match(sources.ci_workflow_source!, /Run token bootstrap mount-readiness preflight/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap mount readiness/);
});

test("token-bootstrap mount-readiness service remains private and not publicly exposed", () => {
  const serverSource = sourceSnapshot().public_server_source!;
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapMountReadiness"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/mount-readiness"), false);
});
