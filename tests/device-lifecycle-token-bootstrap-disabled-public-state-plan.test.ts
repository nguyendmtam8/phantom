import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  type DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation,
  type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet,
  type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapDisabledPublicStatePlan.js";

const disabledPlanFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-disabled-public-state-plan.v1.json", import.meta.url),
  "utf8",
);
const disabledPlanFixtures = JSON.parse(disabledPlanFixtureRaw) as
  DeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet;

function sourceSnapshot(): DeviceLifecycleTokenBootstrapDisabledPublicStatePlanSourceSnapshot {
  return {
    current_public_server_source: [
      readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
      readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
      readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
      readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
    ].join("\n"),
    smoke_script_source: readFileSync(new URL("../scripts/smoke-token-bootstrap-endpoint.js", import.meta.url), "utf8"),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function disabledCandidatePublicSource(): string {
  return `
    import { createDeviceLifecycleTokenBootstrapAuthPreflightRouter } from "./deviceLifecycleTokenBootstrapAuthPreflightRoutes.js";
    import {
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    } from "../services/deviceLifecycleTokenBootstrapApiContract.js";

    // ${"/api/me/device-lifecycle/token-bootstrap/challenges"}
    // ${"/api/me/device-lifecycle/token-bootstrap"}
    // bootstrap_not_enabled
    app.use(
      "/api/me/device-lifecycle/token-bootstrap",
      createDeviceLifecycleTokenBootstrapAuthPreflightRouter(deps),
    );
  `;
}

function readyIssuanceStateEvaluation() {
  return {
    status: "ready_for_challenge_submit_with_issuance_disabled" as const,
    public_mount_state: "challenge_submit_public" as const,
    issuance_mode: "disabled" as const,
    issues: [],
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativePlanCase(name: string): DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation {
  const sources = sourceSnapshot();
  const plan = createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan();

  if (name === "candidate-runtime-router") {
    sources.candidate_public_disabled_source = `${disabledCandidatePublicSource()}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      executeDeviceLifecycleTokenBootstrapTransactionForUser(userId, envelope);
    `;
    return evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
      plan,
      sources,
      issuance_state_evaluation: readyIssuanceStateEvaluation(),
    });
  }

  if (name === "candidate-missing-disabled-marker") {
    sources.candidate_public_disabled_source = disabledCandidatePublicSource().replace("bootstrap_not_enabled", "");
    return evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
      plan,
      sources,
      issuance_state_evaluation: readyIssuanceStateEvaluation(),
    });
  }

  if (name === "smoke-missing-disabled-mode") {
    sources.smoke_script_source = sources.smoke_script_source!.replace("PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED", "");
    return evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({ plan, sources });
  }

  if (name === "candidate-without-issuance-state") {
    sources.candidate_public_disabled_source = disabledCandidatePublicSource();
    return evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({ plan, sources });
  }

  throw new Error(`unknown negative disabled-public-state fixture case: ${name}`);
}

test("token-bootstrap disabled-public-state fixture is canonical", () => {
  assert.equal(
    disabledPlanFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(disabledPlanFixtures, createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet());
});

test("token-bootstrap disabled-public-state plan accepts current mounted disabled public state", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
    plan: createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan(),
    sources: sourceSnapshot(),
    issuance_state_evaluation: readyIssuanceStateEvaluation(),
  }), {
    status: "current_disabled_public_mount_ready",
    target_public_mount_state: "challenge_submit_public",
    target_issuance_mode: "disabled",
    issues: [],
  });
});

test("token-bootstrap disabled-public-state plan accepts a reviewed disabled public candidate", () => {
  const sources = sourceSnapshot();
  sources.candidate_public_disabled_source = disabledCandidatePublicSource();

  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
    plan: createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan(),
    sources,
    issuance_state_evaluation: readyIssuanceStateEvaluation(),
  }), {
    status: "candidate_ready_for_disabled_public_mount",
    target_public_mount_state: "challenge_submit_public",
    target_issuance_mode: "disabled",
    issues: [],
  });
});

test("token-bootstrap disabled-public-state plan preserves negative fixture issue statuses", () => {
  for (const negative of disabledPlanFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativePlanCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap disabled-public-state plan rejects invalid plan shape", () => {
  const plan = createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan();
  plan.v = 2 as never;
  plan.kind = "wrong-kind";
  plan.plan_name = "";
  plan.target_issuance_mode = "enabled" as never;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
    plan,
    sources: sourceSnapshot(),
  })).slice(0, 4), [
    "plan_version_mismatch",
    "plan_kind_mismatch",
    "plan_reference_missing",
    "invalid_target_state",
  ]);
});

test("token-bootstrap disabled-public-state plan rejects current public server mount markers", () => {
  const sources = sourceSnapshot();
  sources.current_public_server_source = `
    import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter({}));
  `;

  const evaluation = evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan({
    plan: createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan(),
    sources,
  });

  assert.equal(evaluation.status, "not_ready");
  assert.equal(issueStatuses(evaluation).includes("current_public_mount_marker_forbidden"), true);
});

test("token-bootstrap disabled-public-state script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-disabled-public-state"],
    "node scripts/check-token-bootstrap-disabled-public-state.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-disabled-public-state.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapDisabledPublicStatePlan\.js/);
  assert.match(scriptSource, /native-token-bootstrap-disabled-public-state-plan\.v1\.json/);
  assert.match(scriptSource, /current_disabled_public_mount_ready/);
  assert.match(scriptSource, /candidate_ready_for_disabled_public_mount/);
  assert.match(scriptSource, /candidate_issuance_marker_forbidden/);
});

test("token-bootstrap disabled-public-state is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const issuanceStateIndex = sources.verify_script_source!.indexOf('["run", "check:token-bootstrap-issuance-state"]');
  const disabledPlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-disabled-public-state"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(issuanceStateIndex, -1);
  assert.notEqual(disabledPlanIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(issuanceStateIndex < disabledPlanIndex, true);
  assert.equal(disabledPlanIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap disabled-public-state preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-disabled-public-state/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap disabled public-state plan/);
});

test("token-bootstrap disabled-public-state service remains private and unmounted", () => {
  const serverSource = sourceSnapshot().current_public_server_source!;
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapDisabledPublicStatePlan"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/disabled-public-state"), false);
});
