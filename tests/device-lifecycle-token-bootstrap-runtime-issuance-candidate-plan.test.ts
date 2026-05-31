import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation,
  type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet,
  type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.js";

const candidatePlanFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-runtime-issuance-candidate-plan.v1.json", import.meta.url),
  "utf8",
);
const candidatePlanFixtures = JSON.parse(candidatePlanFixtureRaw) as
  DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet;

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function candidateRuntimeSource(): string {
  return [
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiExecutor.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapChallengeService.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapTransactionService.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleAppTokenService.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenDeliveryEnvelope.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    candidate_runtime_issuance_source: candidateRuntimeSource(),
    smoke_script_source: readFileSync(new URL("../scripts/smoke-token-bootstrap-endpoint.js", import.meta.url), "utf8"),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyImplementationEvidenceEvaluation() {
  return { status: "ready" as const, issues: [] };
}

function readyDisabledPublicStateEvaluation() {
  return {
    status: "current_disabled_public_mount_ready" as const,
    target_public_mount_state: "challenge_submit_public" as const,
    target_issuance_mode: "disabled" as const,
    issues: [],
  };
}

function readyIssuanceStateEvaluation() {
  return {
    status: "ready_for_challenge_submit_with_issuance_disabled" as const,
    public_mount_state: "challenge_submit_public" as const,
    issuance_mode: "disabled" as const,
    issues: [],
  };
}

function readyEvaluationInput() {
  return {
    plan: createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(),
    sources: sourceSnapshot(),
    implementation_evidence_evaluation: readyImplementationEvidenceEvaluation(),
    disabled_public_state_evaluation: readyDisabledPublicStateEvaluation(),
    issuance_state_evaluation: readyIssuanceStateEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativePlanCase(name: string): DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation {
  const input = readyEvaluationInput();

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(input);
  }

  if (name === "candidate-missing-runtime-marker") {
    input.sources.candidate_runtime_issuance_source = input.sources.candidate_runtime_issuance_source!
      .replaceAll("encryptDeviceLifecycleTokenDeliveryEnvelope", "");
    return evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(input);
  }

  if (name === "candidate-telegram-bridge-auth") {
    input.sources.candidate_runtime_issuance_source = `${input.sources.candidate_runtime_issuance_source}
      const initData = req.query.initData || "X-Init-Data";
    `;
    return evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(input);
  }

  if (name === "missing-implementation-evidence") {
    return evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
      ...input,
      implementation_evidence_evaluation: undefined,
    });
  }

  if (name === "missing-disabled-public-state") {
    return evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan({
      ...input,
      disabled_public_state_evaluation: undefined,
    });
  }

  throw new Error(`unknown negative runtime issuance candidate fixture case: ${name}`);
}

test("token-bootstrap runtime issuance candidate fixture is canonical", () => {
  assert.equal(
    candidatePlanFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(candidatePlanFixtures, createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet());
});

test("token-bootstrap runtime issuance candidate plan accepts current disabled production with private runtime candidate", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(readyEvaluationInput()), {
    status: "runtime_issuance_candidate_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_candidate_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap runtime issuance candidate plan preserves negative fixture issue statuses", () => {
  for (const negative of candidatePlanFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativePlanCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap runtime issuance candidate plan rejects invalid plan shape", () => {
  const input = readyEvaluationInput();
  input.plan.v = 2 as never;
  input.plan.kind = "wrong-kind";
  input.plan.plan_name = "";
  input.plan.current_issuance_mode = "enabled" as never;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(input)).slice(0, 4), [
    "plan_version_mismatch",
    "plan_kind_mismatch",
    "plan_reference_missing",
    "invalid_target_state",
  ]);
});

test("token-bootstrap runtime issuance candidate plan rejects non-ready dependency evaluations", () => {
  const input = readyEvaluationInput();
  input.implementation_evidence_evaluation = { status: "not_ready", issues: [] as never };
  input.disabled_public_state_evaluation = { status: "not_ready", issues: [] as never } as never;
  input.issuance_state_evaluation = { status: "not_ready", issues: [] as never } as never;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(input));
  assert.equal(statuses.includes("implementation_evidence_not_ready"), true);
  assert.equal(statuses.includes("disabled_public_state_not_ready"), true);
  assert.equal(statuses.includes("issuance_state_not_disabled_ready"), true);
});

test("token-bootstrap runtime issuance candidate script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-runtime-issuance-candidate"],
    "node scripts/check-token-bootstrap-runtime-issuance-candidate.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-runtime-issuance-candidate.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan\.js/);
  assert.match(scriptSource, /native-token-bootstrap-runtime-issuance-candidate-plan\.v1\.json/);
  assert.match(scriptSource, /runtime_issuance_candidate_plan_ready/);
  assert.match(scriptSource, /candidate_bridge_auth_marker_forbidden/);
});

test("token-bootstrap runtime issuance candidate is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const disabledPlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-disabled-public-state"]',
  );
  const candidatePlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-runtime-issuance-candidate"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(disabledPlanIndex, -1);
  assert.notEqual(candidatePlanIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(disabledPlanIndex < candidatePlanIndex, true);
  assert.equal(candidatePlanIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap runtime-issuance-candidate preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-runtime-issuance-candidate/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap runtime issuance candidate plan/);
});

test("token-bootstrap runtime issuance candidate service remains private and unmounted", () => {
  const serverSource = currentPublicSource();
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/runtime-issuance-candidate"), false);
});
