import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation,
  type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet,
  type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.js";

const productionSmokePlanFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json", import.meta.url),
  "utf8",
);
const productionSmokePlanFixtures = JSON.parse(productionSmokePlanFixtureRaw) as
  DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet;

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    disabled_smoke_script_source: readFileSync(
      new URL("../scripts/smoke-token-bootstrap-endpoint.js", import.meta.url),
      "utf8",
    ),
    smoke_contract_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyRuntimeCandidateEvaluation() {
  return {
    status: "runtime_issuance_candidate_plan_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_candidate_issuance_mode: "enabled" as const,
    issues: [],
  };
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
    plan: createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(),
    sources: sourceSnapshot(),
    runtime_issuance_candidate_evaluation: readyRuntimeCandidateEvaluation(),
    disabled_public_state_evaluation: readyDisabledPublicStateEvaluation(),
    issuance_state_evaluation: readyIssuanceStateEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativePlanCase(name: string): DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation {
  const input = readyEvaluationInput();

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(input);
  }

  if (name === "missing-runtime-candidate") {
    return evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
      ...input,
      runtime_issuance_candidate_evaluation: undefined,
    });
  }

  if (name === "runtime-candidate-not-ready") {
    return evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan({
      ...input,
      runtime_issuance_candidate_evaluation: { status: "not_ready", issues: [] as never } as never,
    });
  }

  if (name === "missing-disabled-smoke-marker") {
    input.sources.disabled_smoke_script_source = input.sources.disabled_smoke_script_source!
      .replaceAll("assertServerBundleHasNoTokenBootstrapRuntime", "");
    return evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(input);
  }

  if (name === "missing-smoke-contract-marker") {
    input.sources.smoke_contract_source = input.sources.smoke_contract_source!
      .replaceAll("linked-device token delivery is encrypted to the target device and validates AAD", "");
    return evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(input);
  }

  throw new Error(`unknown negative production issuance smoke fixture case: ${name}`);
}

test("token-bootstrap production issuance smoke fixture is canonical", () => {
  assert.equal(
    productionSmokePlanFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(
    productionSmokePlanFixtures,
    createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet(),
  );
});

test("token-bootstrap production issuance smoke plan accepts current disabled production contract", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(readyEvaluationInput()), {
    status: "production_issuance_smoke_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap production issuance smoke plan preserves negative fixture issue statuses", () => {
  for (const negative of productionSmokePlanFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativePlanCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap production issuance smoke plan rejects invalid plan shape", () => {
  const input = readyEvaluationInput();
  input.plan.v = 2 as never;
  input.plan.kind = "wrong-kind";
  input.plan.plan_name = "";
  input.plan.current_issuance_mode = "enabled" as never;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(input)).slice(0, 4), [
    "plan_version_mismatch",
    "plan_kind_mismatch",
    "plan_reference_missing",
    "invalid_target_state",
  ]);
});

test("token-bootstrap production issuance smoke plan rejects non-ready dependency evaluations", () => {
  const input = readyEvaluationInput();
  input.runtime_issuance_candidate_evaluation = { status: "not_ready", issues: [] as never } as never;
  input.disabled_public_state_evaluation = { status: "not_ready", issues: [] as never } as never;
  input.issuance_state_evaluation = { status: "not_ready", issues: [] as never } as never;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(input));
  assert.equal(statuses.includes("runtime_candidate_not_ready"), true);
  assert.equal(statuses.includes("disabled_public_state_not_ready"), true);
  assert.equal(statuses.includes("issuance_state_not_disabled_ready"), true);
});

test("token-bootstrap production issuance smoke plan script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-production-issuance-smoke-plan"],
    "node scripts/check-token-bootstrap-production-issuance-smoke-plan.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-production-issuance-smoke-plan.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan\.js/);
  assert.match(scriptSource, /native-token-bootstrap-production-issuance-smoke-plan\.v1\.json/);
  assert.match(scriptSource, /production_issuance_smoke_plan_ready/);
  assert.match(scriptSource, /smoke_contract_marker_missing/);
});

test("token-bootstrap production issuance smoke plan is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const candidatePlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-runtime-issuance-candidate"]',
  );
  const smokePlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-production-issuance-smoke-plan"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(candidatePlanIndex, -1);
  assert.notEqual(smokePlanIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(candidatePlanIndex < smokePlanIndex, true);
  assert.equal(smokePlanIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap production-issuance-smoke-plan preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-production-issuance-smoke-plan/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap production issuance smoke plan/);
});

test("token-bootstrap production issuance smoke plan remains private and does not enable issuance", () => {
  const serverSource = currentPublicSource();
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan"), false);
  assert.equal(serverSource.includes("smoke:token-bootstrap-issuance"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
});
