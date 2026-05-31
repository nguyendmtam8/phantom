import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  createDeviceLifecycleTokenBootstrapReferenceNativeUxEvidence,
  evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  type DeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation,
  type DeviceLifecycleTokenBootstrapNativeUxEvidencePlanSourceSnapshot,
  type DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence,
} from "../src/services/deviceLifecycleTokenBootstrapNativeUxEvidencePlan.js";

const nativeUxFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-ux-evidence-plan.v1.json", import.meta.url),
  "utf8",
);
const nativeUxFixtures = JSON.parse(nativeUxFixtureRaw) as DeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeUxEvidencePlanSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function referenceNativeUxEvidence(): DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence[] {
  return clone(createDeviceLifecycleTokenBootstrapReferenceNativeUxEvidence());
}

function readyImplementationEvidenceEvaluation() {
  return { status: "ready" as const, issues: [] };
}

function readyProductionSmokePlanEvaluation() {
  return {
    status: "production_issuance_smoke_plan_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyEvaluationInput() {
  return {
    plan: createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(),
    platform_evidence: referenceNativeUxEvidence(),
    sources: sourceSnapshot(),
    implementation_evidence_evaluation: readyImplementationEvidenceEvaluation(),
    production_smoke_plan_evaluation: readyProductionSmokePlanEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativePlanCase(name: string): DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation {
  const input = readyEvaluationInput();

  if (name === "missing-ios-linked-device-decrypt-ux") {
    delete input.platform_evidence[1]!.linked_device_decrypt_ux;
    return evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input);
  }

  if (name === "android-blank-ux-references") {
    input.platform_evidence[0]!.local_confirmation_ux = {
      ...input.platform_evidence[0]!.local_confirmation_ux!,
      design_ref: "",
      test_command: "",
      passed_at: "not-a-date",
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input);
  }

  if (name === "desktop-weak-ux-evidence") {
    input.platform_evidence[2]!.local_confirmation_ux = {
      ...input.platform_evidence[2]!.local_confirmation_ux!,
      no_background_approval: false,
    };
    input.platform_evidence[2]!.linked_device_decrypt_ux = {
      ...input.platform_evidence[2]!.linked_device_decrypt_ux!,
      no_requester_plaintext_exposure: false,
    };
    input.platform_evidence[2]!.recovery_rollback_ux = {
      ...input.platform_evidence[2]!.recovery_rollback_ux!,
      rollback_to_disabled_documented: false,
    };
    input.platform_evidence[2]!.release_artifacts = {
      ...input.platform_evidence[2]!.release_artifacts!,
      no_debug_token_export: false,
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input);
  }

  if (name === "unsupported-platform") {
    input.platform_evidence[0]!.platform = "telegram-mini-app";
    return evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input);
  }

  throw new Error(`unknown negative native UX evidence fixture case: ${name}`);
}

test("token-bootstrap native UX evidence fixture is canonical", () => {
  assert.equal(
    nativeUxFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(nativeUxFixtures, createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet());
});

test("token-bootstrap native UX evidence plan accepts the current disabled production contract", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(readyEvaluationInput()), {
    status: "native_ux_evidence_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native UX evidence plan preserves negative fixture issue statuses", () => {
  for (const negative of nativeUxFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativePlanCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native UX evidence plan rejects invalid plan shape", () => {
  const input = readyEvaluationInput();
  input.plan.v = 2 as never;
  input.plan.kind = "wrong-kind";
  input.plan.plan_name = "";
  input.plan.current_issuance_mode = "enabled" as never;

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input)).slice(0, 4), [
    "plan_version_mismatch",
    "plan_kind_mismatch",
    "plan_reference_missing",
    "invalid_target_state",
  ]);
});

test("token-bootstrap native UX evidence plan rejects non-ready dependency evaluations", () => {
  const input = readyEvaluationInput();
  input.implementation_evidence_evaluation = { status: "not_ready", issues: [] as never };
  input.production_smoke_plan_evaluation = { status: "not_ready", issues: [] as never } as never;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input));
  assert.equal(statuses.includes("implementation_evidence_not_ready"), true);
  assert.equal(statuses.includes("production_smoke_plan_not_ready"), true);
});

test("token-bootstrap native UX evidence plan rejects duplicate and missing platform evidence", () => {
  const input = readyEvaluationInput();
  input.platform_evidence = [
    input.platform_evidence[0]!,
    input.platform_evidence[0]!,
  ];

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input)), [
    "duplicate_platform",
    "platform_missing",
    "platform_missing",
  ]);
});

test("token-bootstrap native UX evidence plan rejects public runtime issuance markers", () => {
  const input = readyEvaluationInput();
  input.sources.current_public_server_source = `${input.sources.current_public_server_source}
    createDeviceLifecycleTokenBootstrapRuntimeRouter({});
  `;

  assert.equal(
    issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(input))
      .includes("current_public_issuance_marker_forbidden"),
    true,
  );
});

test("token-bootstrap native UX evidence plan script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-ux-evidence-plan"],
    "node scripts/check-token-bootstrap-native-ux-evidence-plan.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-ux-evidence-plan.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeUxEvidencePlan\.js/);
  assert.match(scriptSource, /native-token-bootstrap-native-ux-evidence-plan\.v1\.json/);
  assert.match(scriptSource, /native_ux_evidence_plan_ready/);
  assert.match(scriptSource, /linked_device_decrypt_ux_requirement_missing/);
});

test("token-bootstrap native UX evidence plan is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const smokePlanIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-production-issuance-smoke-plan"]',
  );
  const nativeUxIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-native-ux-evidence-plan"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(smokePlanIndex, -1);
  assert.notEqual(nativeUxIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(smokePlanIndex < nativeUxIndex, true);
  assert.equal(nativeUxIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-ux-evidence-plan preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-ux-evidence-plan/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap native UX evidence plan/);
});

test("token-bootstrap native UX evidence plan remains private and does not enable issuance", () => {
  const serverSource = currentPublicSource();
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeUxEvidencePlan"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-ux-evidence"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
});
