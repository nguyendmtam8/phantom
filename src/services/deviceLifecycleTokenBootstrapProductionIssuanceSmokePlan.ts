import type {
  DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation,
} from "./deviceLifecycleTokenBootstrapDisabledPublicStatePlan.js";
import type {
  DeviceLifecycleTokenBootstrapIssuanceStateEvaluation,
} from "./deviceLifecycleTokenBootstrapIssuanceState.js";
import type {
  DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation,
} from "./deviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_KIND =
  "device-lifecycle-token-bootstrap-production-issuance-smoke-plan";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-production-issuance-smoke-plan-fixtures";

export type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssueStatus =
  | "plan_version_mismatch"
  | "plan_kind_mismatch"
  | "plan_reference_missing"
  | "invalid_target_state"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "runtime_candidate_missing"
  | "runtime_candidate_not_ready"
  | "disabled_public_state_missing"
  | "disabled_public_state_not_ready"
  | "issuance_state_missing"
  | "issuance_state_not_disabled_ready"
  | "disabled_smoke_marker_missing"
  | "smoke_contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanComponent =
  | "plan"
  | "current-public-server"
  | "runtime-candidate-plan"
  | "disabled-public-state"
  | "issuance-state"
  | "disabled-smoke-script"
  | "smoke-contract"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue {
  component: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanComponent;
  status: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssueStatus;
  detail: string;
}

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_KIND | string;
  plan_name: string;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_runtime_candidate_status: "runtime_issuance_candidate_plan_ready";
  required_disabled_public_state_status: "current_disabled_public_mount_ready";
  required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  future_smoke_script_name: "smoke:token-bootstrap-issuance";
  forbidden_current_public_markers: readonly string[];
  required_disabled_smoke_markers: readonly string[];
  required_smoke_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanSourceSnapshot {
  current_public_server_source?: string;
  disabled_smoke_script_source?: string;
  smoke_contract_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanInput {
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan;
  sources: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanSourceSnapshot;
  runtime_issuance_candidate_evaluation?: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation;
  disabled_public_state_evaluation?: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation;
  issuance_state_evaluation?: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation;
}

export type DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation =
  | {
      status: "production_issuance_smoke_plan_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[];
    };

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_FIXTURE_KIND;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_runtime_candidate_status: "runtime_issuance_candidate_plan_ready";
  required_disabled_public_state_status: "current_disabled_public_mount_ready";
  required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  future_smoke_script_name: "smoke:token-bootstrap-issuance";
  forbidden_current_public_markers: readonly string[];
  required_disabled_smoke_markers: readonly string[];
  required_smoke_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanNegativeFixtureCase[];
}

const FORBIDDEN_CURRENT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransaction",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_DISABLED_SMOKE_MARKERS = [
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED",
  "assertServerBundleHasNoTokenBootstrapRuntime",
  "bootstrap_not_enabled",
  "ok token bootstrap endpoint smoke passed (mounted disabled)",
] as const;

const REQUIRED_SMOKE_CONTRACT_MARKERS = [
  "smoke:token-bootstrap-issuance",
  "scripts/smoke-token-bootstrap-issuance-endpoint.js",
  "challenge issue requires active app-owned auth and rate limit",
  "submit consumes only a fresh signed challenge",
  "same-device token issue returns a bounded response only to the authenticated device",
  "linked-device token delivery is encrypted to the target device and validates AAD",
  "replay and rollback are idempotent",
  "cleanup removes smoke rows and Redis rate-limit keys",
  "must not print plaintext token material",
  "log redaction",
  "rollback runtime issuance to challenge_submit_public/disabled",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "production_issuance_smoke_plan",
  "npm run check:token-bootstrap-production-issuance-smoke-plan",
  "CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN=0",
  "smoke:token-bootstrap-issuance",
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint",
  "challenge_submit_public/disabled",
  "plaintext token material",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanComponent,
  status: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue {
  return { component, status, detail };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
  component: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evaluatePlanShape(
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  if (plan.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION) {
    issues.push(issue("plan", "plan_version_mismatch", "production issuance smoke plan version mismatch"));
  }
  if (plan.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_KIND) {
    issues.push(issue("plan", "plan_kind_mismatch", "production issuance smoke plan kind mismatch"));
  }
  if (!isNonEmptyString(plan.plan_name)) {
    issues.push(issue("plan", "plan_reference_missing", "plan_name must be non-empty"));
  }
  if (
    plan.current_public_mount_state !== "challenge_submit_public"
    || plan.current_issuance_mode !== "disabled"
    || plan.target_future_issuance_mode !== "enabled"
    || plan.required_runtime_candidate_status !== "runtime_issuance_candidate_plan_ready"
    || plan.required_disabled_public_state_status !== "current_disabled_public_mount_ready"
    || plan.required_current_issuance_state_status !== "ready_for_challenge_submit_with_issuance_disabled"
    || plan.future_smoke_script_name !== "smoke:token-bootstrap-issuance"
  ) {
    issues.push(issue(
      "plan",
      "invalid_target_state",
      "production issuance smoke plan must keep production disabled and target only a future enabled smoke",
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  for (const marker of plan.forbidden_current_public_markers) {
    if (source.includes(marker)) {
      issues.push(issue(
        "current-public-server",
        "current_public_issuance_marker_forbidden",
        `current public server must not include runtime issuance marker: ${marker}`,
      ));
    }
  }
}

function evaluateRuntimeCandidate(
  evaluation: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "runtime-candidate-plan",
      "runtime_candidate_missing",
      "production issuance smoke plan requires the runtime issuance candidate guard",
    ));
    return;
  }
  if (evaluation.status !== plan.required_runtime_candidate_status) {
    issues.push(issue(
      "runtime-candidate-plan",
      "runtime_candidate_not_ready",
      `runtime issuance candidate evaluation must be ${plan.required_runtime_candidate_status}`,
    ));
  }
}

function evaluateDisabledPublicState(
  evaluation: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "disabled-public-state",
      "disabled_public_state_missing",
      "production issuance smoke plan requires disabled-public-state evaluation",
    ));
    return;
  }
  if (evaluation.status !== plan.required_disabled_public_state_status) {
    issues.push(issue(
      "disabled-public-state",
      "disabled_public_state_not_ready",
      `disabled-public-state evaluation must be ${plan.required_disabled_public_state_status}`,
    ));
  }
}

function evaluateIssuanceState(
  evaluation: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "issuance-state",
      "issuance_state_missing",
      "production issuance smoke plan requires current issuance-state evaluation",
    ));
    return;
  }
  if (evaluation.status !== plan.required_current_issuance_state_status) {
    issues.push(issue(
      "issuance-state",
      "issuance_state_not_disabled_ready",
      `current issuance-state evaluation must be ${plan.required_current_issuance_state_status}`,
    ));
  }
}

function evaluateRequiredMarkers(
  component: "disabled-smoke-script" | "smoke-contract" | "operations-runbook",
  source: string,
  markers: readonly string[],
  status: "disabled_smoke_marker_missing" | "smoke_contract_marker_missing" | "operations_marker_missing",
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  for (const marker of markers) {
    if (!source.includes(marker)) {
      issues.push(issue(component, status, `${component} must include ${marker}`));
    }
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-production-issuance-smoke-plan"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the production issuance smoke plan check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap production-issuance-smoke-plan preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap production-issuance-smoke-plan as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit production issuance smoke plan preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap production issuance smoke plan")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the production issuance smoke plan preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan():
  DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_KIND,
    plan_name: "reviewed-token-bootstrap-production-issuance-smoke-plan",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    required_runtime_candidate_status: "runtime_issuance_candidate_plan_ready",
    required_disabled_public_state_status: "current_disabled_public_mount_ready",
    required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled",
    future_smoke_script_name: "smoke:token-bootstrap-issuance",
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_disabled_smoke_markers: REQUIRED_DISABLED_SMOKE_MARKERS,
    required_smoke_contract_markers: REQUIRED_SMOKE_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
  };
}

export function createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet():
  DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanFixtureSet {
  const plan = createDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE_PLAN_FIXTURE_KIND,
    current_public_mount_state: plan.current_public_mount_state,
    current_issuance_mode: plan.current_issuance_mode,
    target_future_issuance_mode: plan.target_future_issuance_mode,
    required_runtime_candidate_status: plan.required_runtime_candidate_status,
    required_disabled_public_state_status: plan.required_disabled_public_state_status,
    required_current_issuance_state_status: plan.required_current_issuance_state_status,
    future_smoke_script_name: plan.future_smoke_script_name,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_disabled_smoke_markers: REQUIRED_DISABLED_SMOKE_MARKERS,
    required_smoke_contract_markers: REQUIRED_SMOKE_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
      {
        name: "missing-runtime-candidate",
        expected_issue_statuses: ["runtime_candidate_missing"],
      },
      {
        name: "runtime-candidate-not-ready",
        expected_issue_statuses: ["runtime_candidate_not_ready"],
      },
      {
        name: "missing-disabled-smoke-marker",
        expected_issue_statuses: ["disabled_smoke_marker_missing"],
      },
      {
        name: "missing-smoke-contract-marker",
        expected_issue_statuses: ["smoke_contract_marker_missing"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapProductionIssuanceSmokePlan(
  input: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanInput,
): DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation {
  const issues: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanIssue[] = [];
  evaluatePlanShape(input.plan, issues);

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, input.plan, issues);
  }

  evaluateRuntimeCandidate(input.runtime_issuance_candidate_evaluation, input.plan, issues);
  evaluateDisabledPublicState(input.disabled_public_state_evaluation, input.plan, issues);
  evaluateIssuanceState(input.issuance_state_evaluation, input.plan, issues);

  const disabledSmokeSource = requireSource(
    issues,
    "disabled-smoke-script",
    input.sources.disabled_smoke_script_source,
  );
  if (disabledSmokeSource) {
    evaluateRequiredMarkers(
      "disabled-smoke-script",
      disabledSmokeSource,
      input.plan.required_disabled_smoke_markers,
      "disabled_smoke_marker_missing",
      issues,
    );
  }

  const smokeContractSource = requireSource(issues, "smoke-contract", input.sources.smoke_contract_source);
  if (smokeContractSource) {
    evaluateRequiredMarkers(
      "smoke-contract",
      smokeContractSource,
      input.plan.required_smoke_contract_markers,
      "smoke_contract_marker_missing",
      issues,
    );
  }

  const operationsSource = requireSource(issues, "operations-runbook", input.sources.operations_runbook_source);
  if (operationsSource) {
    evaluateRequiredMarkers(
      "operations-runbook",
      operationsSource,
      input.plan.required_operations_markers,
      "operations_marker_missing",
      issues,
    );
  }

  evaluatePreflightWiring(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues,
    };
  }

  return {
    status: "production_issuance_smoke_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
