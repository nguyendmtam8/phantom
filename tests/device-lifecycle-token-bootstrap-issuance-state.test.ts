import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration,
  createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence,
  createDeviceLifecycleTokenBootstrapIssuanceEnabledReviewEvidence,
  createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapIssuanceState,
  type DeviceLifecycleTokenBootstrapIssuanceStateDeclaration,
  type DeviceLifecycleTokenBootstrapIssuanceStateEvaluation,
  type DeviceLifecycleTokenBootstrapIssuanceStateFixtureSet,
  type DeviceLifecycleTokenBootstrapIssuanceStateSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapIssuanceState.js";

const issuanceFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-issuance-state.v1.json", import.meta.url),
  "utf8",
);
const issuanceFixtures = JSON.parse(issuanceFixtureRaw) as DeviceLifecycleTokenBootstrapIssuanceStateFixtureSet;

function sourceSnapshot(): DeviceLifecycleTokenBootstrapIssuanceStateSourceSnapshot {
  const publicSources = [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
  return {
    public_server_source: publicSources,
    auth_preflight_harness_source: readFileSync(
      new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url),
      "utf8",
    ),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function disabledDeclaration(): DeviceLifecycleTokenBootstrapIssuanceStateDeclaration {
  return {
    ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
    declaration_name: "reviewed-disabled-token-bootstrap-issuance-state",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    implementation_evidence_status: "ready",
    review_evidence: undefined,
  };
}

function enabledDeclaration(): DeviceLifecycleTokenBootstrapIssuanceStateDeclaration {
  return {
    ...disabledDeclaration(),
    declaration_name: "reviewed-enabled-token-bootstrap-issuance-state",
    issuance_mode: "enabled",
    review_evidence: createDeviceLifecycleTokenBootstrapIssuanceEnabledReviewEvidence(),
  };
}

function disabledPublicServerSource(): string {
  return `
    import { createDeviceLifecycleTokenBootstrapRouter } from "./deviceLifecycleTokenBootstrapRoutes.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRouter({
      authenticateAppDevice,
      checkRateLimit,
      issueChallenge: () => deviceLifecycleTokenBootstrapApiErrorResponse("bootstrap_not_enabled"),
      submitBootstrap: () => deviceLifecycleTokenBootstrapApiErrorResponse("bootstrap_not_enabled"),
    }));
  `;
}

function enabledPublicServerSource(): string {
  return `
    import { createDeviceLifecycleTokenBootstrapRuntimeRouter } from "./deviceLifecycleTokenBootstrapRuntimeWiring.js";
    app.use("/api/me/device-lifecycle/token-bootstrap", createDeviceLifecycleTokenBootstrapRuntimeRouter({}));
  `;
}

function negativeFixtureEvaluation(name: string): DeviceLifecycleTokenBootstrapIssuanceStateEvaluation {
  const sources = sourceSnapshot();

  if (name === "mounted-server-without-state") {
    sources.public_server_source = enabledPublicServerSource();
    const absentDeclaration = {
      ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
      declaration_name: "synthetic-absent-token-bootstrap-issuance-state",
      public_mount_state: "absent" as const,
      issuance_mode: "not_available" as const,
      implementation_evidence_status: undefined,
      review_evidence: undefined,
    };
    return evaluateDeviceLifecycleTokenBootstrapIssuanceState({
      declaration: absentDeclaration,
      sources,
    });
  }

  if (name === "transaction-marker-in-public-source") {
    sources.public_server_source = "executeDeviceLifecycleTokenBootstrapTransactionForUser(userId, envelope)";
    const absentDeclaration = {
      ...createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
      declaration_name: "synthetic-absent-token-bootstrap-transaction-marker",
      public_mount_state: "absent" as const,
      issuance_mode: "not_available" as const,
      implementation_evidence_status: undefined,
      review_evidence: undefined,
    };
    return evaluateDeviceLifecycleTokenBootstrapIssuanceState({
      declaration: absentDeclaration,
      sources,
    });
  }

  if (name === "issuance-disabled-without-implementation-evidence") {
    sources.public_server_source = disabledPublicServerSource();
    return evaluateDeviceLifecycleTokenBootstrapIssuanceState({
      declaration: {
        ...disabledDeclaration(),
        review_evidence: createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
      },
      sources,
    });
  }

  if (name === "issuance-enabled-without-transition") {
    sources.public_server_source = enabledPublicServerSource();
    return evaluateDeviceLifecycleTokenBootstrapIssuanceState({
      declaration: enabledDeclaration(),
      sources,
      implementation_evidence_evaluation: { status: "ready", issues: [] },
    });
  }

  throw new Error(`unknown negative issuance-state fixture case: ${name}`);
}

test("token-bootstrap issuance-state fixture is canonical", () => {
  assert.equal(
    issuanceFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(issuanceFixtures, createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet());
});

test("token-bootstrap issuance-state accepts the current disabled public challenge/submit state", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
    sources: sourceSnapshot(),
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  }), {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  });
});

test("token-bootstrap issuance-state preserves negative fixture issue statuses", () => {
  for (const negative of issuanceFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativeFixtureEvaluation(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap issuance-state rejects invalid declarations", () => {
  const declaration = createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration();
  declaration.v = 2 as never;
  declaration.kind = "wrong-kind";
  declaration.declaration_name = "";
  declaration.public_mount_state = "absent";

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration,
    sources: sourceSnapshot(),
  })).slice(0, 4), [
    "state_version_mismatch",
    "state_kind_mismatch",
    "state_reference_missing",
    "invalid_state_combination",
  ]);
});

test("token-bootstrap issuance-disabled state requires ready implementation evidence and review", () => {
  const sources = sourceSnapshot();
  sources.public_server_source = disabledPublicServerSource();

  const missingEvidence = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: {
      ...disabledDeclaration(),
      review_evidence: createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
    },
    sources,
  });
  assert.deepEqual(issueStatuses(missingEvidence), ["implementation_evidence_missing"]);

  const missingReview = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: disabledDeclaration(),
    sources,
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  });
  assert.equal(missingReview.status, "not_ready");
  assert.equal(issueStatuses(missingReview).every((status) => status === "review_evidence_missing"), true);

  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: {
      ...disabledDeclaration(),
      review_evidence: createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
    },
    sources,
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  }), {
    status: "ready_for_challenge_submit_with_issuance_disabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    issues: [],
  });
});

test("token-bootstrap issuance-enabled state requires explicit transition evidence", () => {
  const sources = sourceSnapshot();
  sources.public_server_source = enabledPublicServerSource();

  const blocked = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: enabledDeclaration(),
    sources,
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  });
  assert.deepEqual(issueStatuses(blocked), ["transition_evidence_missing"]);

  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: {
      ...enabledDeclaration(),
      allow_token_issuance_transition: true,
    },
    sources,
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  }), {
    status: "ready_for_token_issuance_enabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap issuance-state rejects auth-preflight harness issuance references", () => {
  const sources = sourceSnapshot();
  sources.auth_preflight_harness_source = `${sources.auth_preflight_harness_source}
    deps.issueChallenge();
    executeDeviceLifecycleTokenBootstrapTransactionForUser();
    issueDeviceLifecycleAppAuthToken();
  `;

  const result = evaluateDeviceLifecycleTokenBootstrapIssuanceState({
    declaration: createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration(),
    sources,
    implementation_evidence_evaluation: { status: "ready", issues: [] },
  });

  assert.deepEqual(issueStatuses(result), [
    "auth_preflight_issuance_marker_forbidden",
    "auth_preflight_issuance_marker_forbidden",
    "auth_preflight_issuance_marker_forbidden",
  ]);
});

test("token-bootstrap issuance-state script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-issuance-state"],
    "node scripts/check-token-bootstrap-issuance-state.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-issuance-state.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });

  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapIssuanceState\.js/);
  assert.match(scriptSource, /native-token-bootstrap-issuance-state\.v1\.json/);
  assert.match(scriptSource, /ready_for_challenge_submit_with_issuance_disabled/);
  assert.match(scriptSource, /implementation_evidence_missing/);
  assert.match(scriptSource, /transition_evidence_missing/);
});

test("token-bootstrap issuance-state is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();

  const implementationEvidenceIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-implementation-evidence"]',
  );
  const issuanceStateIndex = sources.verify_script_source!.indexOf('["run", "check:token-bootstrap-issuance-state"]');
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(implementationEvidenceIndex, -1);
  assert.notEqual(issuanceStateIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(implementationEvidenceIndex < issuanceStateIndex, true);
  assert.equal(issuanceStateIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap issuance-state preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-issuance-state/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap issuance state/);
});

test("token-bootstrap issuance-state service remains private and unmounted", () => {
  const serverSource = sourceSnapshot().public_server_source!;
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapIssuanceState"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/issuance-state"), false);
});
