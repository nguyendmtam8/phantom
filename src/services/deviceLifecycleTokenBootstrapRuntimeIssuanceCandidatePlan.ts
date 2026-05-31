import type {
  DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation,
} from "./deviceLifecycleTokenBootstrapDisabledPublicStatePlan.js";
import type {
  DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation,
} from "./deviceLifecycleTokenBootstrapImplementationEvidence.js";
import type {
  DeviceLifecycleTokenBootstrapIssuanceStateEvaluation,
} from "./deviceLifecycleTokenBootstrapIssuanceState.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_KIND =
  "device-lifecycle-token-bootstrap-runtime-issuance-candidate-plan";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-runtime-issuance-candidate-plan-fixtures";

export type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssueStatus =
  | "plan_version_mismatch"
  | "plan_kind_mismatch"
  | "plan_reference_missing"
  | "invalid_target_state"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "candidate_runtime_marker_missing"
  | "candidate_bridge_auth_marker_forbidden"
  | "implementation_evidence_missing"
  | "implementation_evidence_not_ready"
  | "disabled_public_state_missing"
  | "disabled_public_state_not_ready"
  | "issuance_state_missing"
  | "issuance_state_not_disabled_ready"
  | "smoke_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanComponent =
  | "plan"
  | "current-public-server"
  | "candidate-runtime-source"
  | "implementation-evidence"
  | "disabled-public-state"
  | "issuance-state"
  | "smoke-script"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue {
  component: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanComponent;
  status: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssueStatus;
  detail: string;
}

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_KIND | string;
  plan_name: string;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_candidate_issuance_mode: "enabled";
  required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  required_disabled_public_state_status: "current_disabled_public_mount_ready";
  required_implementation_evidence_status: "ready";
  required_candidate_runtime_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  forbidden_candidate_bridge_auth_markers: readonly string[];
  required_smoke_script_markers: readonly string[];
  required_operations_markers: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanSourceSnapshot {
  current_public_server_source?: string;
  candidate_runtime_issuance_source?: string;
  smoke_script_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanInput {
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan;
  sources: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanSourceSnapshot;
  implementation_evidence_evaluation?: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation;
  disabled_public_state_evaluation?: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation;
  issuance_state_evaluation?: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation;
}

export type DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation =
  | {
      status: "runtime_issuance_candidate_plan_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_candidate_issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_candidate_issuance_mode: "enabled";
      issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[];
    };

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_FIXTURE_KIND;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_candidate_issuance_mode: "enabled";
  required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  required_disabled_public_state_status: "current_disabled_public_mount_ready";
  required_implementation_evidence_status: "ready";
  required_candidate_runtime_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  forbidden_candidate_bridge_auth_markers: readonly string[];
  required_smoke_script_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanNegativeFixtureCase[];
}

const REQUIRED_CANDIDATE_RUNTIME_MARKERS = [
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "DEVICE_LIFECYCLE_APP_AUTH_SCHEME",
  "createDeviceLifecycleAppAuthenticator",
  "createDeviceLifecycleAppAuthTokenResolver",
  "createRedisDeviceLifecycleRateLimiter",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool",
  "consumeDeviceLifecycleTokenBootstrapChallengeForPayload",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
  "encryptDeviceLifecycleTokenDeliveryEnvelope",
] as const;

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

const FORBIDDEN_CANDIDATE_BRIDGE_AUTH_MARKERS = [
  "X-Init-Data",
  "init_data",
  "query.initData",
  "req.query",
  "Telegram.WebApp",
] as const;

const REQUIRED_SMOKE_SCRIPT_MARKERS = [
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED",
  "assertServerBundleHasNoTokenBootstrapRuntime",
  "bootstrap_not_enabled",
  "ok token bootstrap endpoint smoke passed (mounted disabled)",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "runtime_issuance_candidate",
  "CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE=0",
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint",
  "production issuance smoke",
  "rollback runtime issuance to challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanComponent,
  status: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue {
  return { component, status, detail };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
  component: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evaluatePlanShape(
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  if (plan.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION) {
    issues.push(issue("plan", "plan_version_mismatch", "runtime issuance candidate plan version mismatch"));
  }
  if (plan.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_KIND) {
    issues.push(issue("plan", "plan_kind_mismatch", "runtime issuance candidate plan kind mismatch"));
  }
  if (!isNonEmptyString(plan.plan_name)) {
    issues.push(issue("plan", "plan_reference_missing", "plan_name must be non-empty"));
  }
  if (
    plan.current_public_mount_state !== "challenge_submit_public"
    || plan.current_issuance_mode !== "disabled"
    || plan.target_candidate_issuance_mode !== "enabled"
    || plan.required_current_issuance_state_status !== "ready_for_challenge_submit_with_issuance_disabled"
    || plan.required_disabled_public_state_status !== "current_disabled_public_mount_ready"
    || plan.required_implementation_evidence_status !== "ready"
  ) {
    issues.push(issue(
      "plan",
      "invalid_target_state",
      "runtime issuance candidate plan must keep production disabled and target only a future enabled candidate",
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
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

function evaluateCandidateRuntimeSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  for (const marker of plan.required_candidate_runtime_markers) {
    if (!source.includes(marker)) {
      issues.push(issue(
        "candidate-runtime-source",
        "candidate_runtime_marker_missing",
        `runtime issuance candidate source must include ${marker}`,
      ));
    }
  }

  for (const marker of plan.forbidden_candidate_bridge_auth_markers) {
    if (source.includes(marker)) {
      issues.push(issue(
        "candidate-runtime-source",
        "candidate_bridge_auth_marker_forbidden",
        `runtime issuance candidate must not use Telegram bridge auth marker: ${marker}`,
      ));
    }
  }
}

function evaluateImplementationEvidence(
  evaluation: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_missing",
      "runtime issuance candidate requires implementation-evidence evaluation",
    ));
    return;
  }
  if (evaluation.status !== plan.required_implementation_evidence_status) {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_not_ready",
      `implementation evidence must be ${plan.required_implementation_evidence_status}`,
    ));
  }
}

function evaluateDisabledPublicState(
  evaluation: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "disabled-public-state",
      "disabled_public_state_missing",
      "runtime issuance candidate requires disabled-public-state evaluation",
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
  plan: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "issuance-state",
      "issuance_state_missing",
      "runtime issuance candidate requires current issuance-state evaluation",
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
  component: "smoke-script" | "operations-runbook",
  source: string,
  markers: readonly string[],
  status: "smoke_marker_missing" | "operations_marker_missing",
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  for (const marker of markers) {
    if (!source.includes(marker)) {
      issues.push(issue(component, status, `${component} must include ${marker}`));
    }
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-runtime-issuance-candidate"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the runtime issuance candidate check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap runtime-issuance-candidate preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap runtime-issuance-candidate as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit runtime issuance candidate preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap runtime issuance candidate plan")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the runtime issuance candidate preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan():
  DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_KIND,
    plan_name: "reviewed-token-bootstrap-runtime-issuance-candidate-plan",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_candidate_issuance_mode: "enabled",
    required_current_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled",
    required_disabled_public_state_status: "current_disabled_public_mount_ready",
    required_implementation_evidence_status: "ready",
    required_candidate_runtime_markers: REQUIRED_CANDIDATE_RUNTIME_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    forbidden_candidate_bridge_auth_markers: FORBIDDEN_CANDIDATE_BRIDGE_AUTH_MARKERS,
    required_smoke_script_markers: REQUIRED_SMOKE_SCRIPT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
  };
}

export function createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet():
  DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanFixtureSet {
  const plan = createDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE_PLAN_FIXTURE_KIND,
    current_public_mount_state: plan.current_public_mount_state,
    current_issuance_mode: plan.current_issuance_mode,
    target_candidate_issuance_mode: plan.target_candidate_issuance_mode,
    required_current_issuance_state_status: plan.required_current_issuance_state_status,
    required_disabled_public_state_status: plan.required_disabled_public_state_status,
    required_implementation_evidence_status: plan.required_implementation_evidence_status,
    required_candidate_runtime_markers: REQUIRED_CANDIDATE_RUNTIME_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    forbidden_candidate_bridge_auth_markers: FORBIDDEN_CANDIDATE_BRIDGE_AUTH_MARKERS,
    required_smoke_script_markers: REQUIRED_SMOKE_SCRIPT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
      {
        name: "candidate-missing-runtime-marker",
        expected_issue_statuses: ["candidate_runtime_marker_missing"],
      },
      {
        name: "candidate-telegram-bridge-auth",
        expected_issue_statuses: ["candidate_bridge_auth_marker_forbidden"],
      },
      {
        name: "missing-implementation-evidence",
        expected_issue_statuses: ["implementation_evidence_missing"],
      },
      {
        name: "missing-disabled-public-state",
        expected_issue_statuses: ["disabled_public_state_missing"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlan(
  input: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanInput,
): DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanEvaluation {
  const issues: DeviceLifecycleTokenBootstrapRuntimeIssuanceCandidatePlanIssue[] = [];
  evaluatePlanShape(input.plan, issues);

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, input.plan, issues);
  }

  const candidateRuntimeSource = requireSource(
    issues,
    "candidate-runtime-source",
    input.sources.candidate_runtime_issuance_source,
  );
  if (candidateRuntimeSource) {
    evaluateCandidateRuntimeSource(candidateRuntimeSource, input.plan, issues);
  }

  evaluateImplementationEvidence(input.implementation_evidence_evaluation, input.plan, issues);
  evaluateDisabledPublicState(input.disabled_public_state_evaluation, input.plan, issues);
  evaluateIssuanceState(input.issuance_state_evaluation, input.plan, issues);

  const smokeSource = requireSource(issues, "smoke-script", input.sources.smoke_script_source);
  if (smokeSource) {
    evaluateRequiredMarkers(
      "smoke-script",
      smokeSource,
      input.plan.required_smoke_script_markers,
      "smoke_marker_missing",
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
      target_candidate_issuance_mode: "enabled",
      issues,
    };
  }

  return {
    status: "runtime_issuance_candidate_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_candidate_issuance_mode: "enabled",
    issues: [],
  };
}
