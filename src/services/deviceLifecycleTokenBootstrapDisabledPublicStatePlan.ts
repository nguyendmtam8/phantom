import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
} from "./deviceLifecycleTokenBootstrapApiContract.js";
import type {
  DeviceLifecycleTokenBootstrapIssuanceStateEvaluation,
} from "./deviceLifecycleTokenBootstrapIssuanceState.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_KIND =
  "device-lifecycle-token-bootstrap-disabled-public-state-plan";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-disabled-public-state-plan-fixtures";

export type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssueStatus =
  | "plan_version_mismatch"
  | "plan_kind_mismatch"
  | "plan_reference_missing"
  | "invalid_target_state"
  | "source_missing"
  | "current_public_mount_marker_forbidden"
  | "current_disabled_marker_missing"
  | "candidate_public_source_missing"
  | "candidate_disabled_marker_missing"
  | "candidate_issuance_marker_forbidden"
  | "smoke_marker_missing"
  | "rollback_command_missing"
  | "issuance_state_missing"
  | "issuance_state_not_disabled_ready"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanComponent =
  | "plan"
  | "current-public-server"
  | "candidate-public-disabled-source"
  | "smoke-script"
  | "operations-runbook"
  | "issuance-state"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue {
  component: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanComponent;
  status: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssueStatus;
  detail: string;
}

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlan {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_KIND | string;
  plan_name: string;
  target_public_mount_state: "challenge_submit_public";
  target_issuance_mode: "disabled";
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  challenge_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH;
  submit_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH;
  required_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  required_candidate_public_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  forbidden_candidate_public_markers: readonly string[];
  required_smoke_script_markers: readonly string[];
  required_rollback_commands: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlanSourceSnapshot {
  current_public_server_source?: string;
  candidate_public_disabled_source?: string;
  smoke_script_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlanInput {
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan;
  sources: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanSourceSnapshot;
  issuance_state_evaluation?: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation;
}

export type DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation =
  | {
      status: "plan_ready_current_unmounted";
      target_public_mount_state: "challenge_submit_public";
      target_issuance_mode: "disabled";
      issues: [];
    }
  | {
      status: "candidate_ready_for_disabled_public_mount";
      target_public_mount_state: "challenge_submit_public";
      target_issuance_mode: "disabled";
      issues: [];
    }
  | {
      status: "current_disabled_public_mount_ready";
      target_public_mount_state: "challenge_submit_public";
      target_issuance_mode: "disabled";
      issues: [];
    }
  | {
      status: "not_ready";
      target_public_mount_state: "challenge_submit_public";
      target_issuance_mode: "disabled";
      issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[];
    };

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlanNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_FIXTURE_KIND;
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  challenge_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH;
  submit_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH;
  target_public_mount_state: "challenge_submit_public";
  target_issuance_mode: "disabled";
  required_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled";
  required_candidate_public_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  forbidden_candidate_public_markers: readonly string[];
  required_smoke_script_markers: readonly string[];
  required_rollback_commands: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapDisabledPublicStatePlanNegativeFixtureCase[];
}

const ROUTE_PREFIX = "/api/me/device-lifecycle/token-bootstrap" as const;

const REQUIRED_CANDIDATE_PUBLIC_MARKERS = [
  ROUTE_PREFIX,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  "createDeviceLifecycleTokenBootstrapAuthPreflightRouter",
  "bootstrap_not_enabled",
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

const FORBIDDEN_CANDIDATE_PUBLIC_MARKERS = [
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

const REQUIRED_SMOKE_SCRIPT_MARKERS = [
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED",
  "requireMountedDisabled",
  "createTokenBootstrapSmokeDevice",
  "issueDeviceLifecycleAppAuthToken",
  "bootstrap_not_enabled",
  "ok token bootstrap endpoint smoke passed (mounted disabled)",
] as const;

const REQUIRED_ROLLBACK_COMMANDS = [
  "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint",
  "npm run smoke:token-bootstrap-endpoint",
  "systemctl restart phantom",
  "CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE=0",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanComponent,
  status: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue {
  return { component, status, detail };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
  component: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evaluatePlanShape(
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  if (plan.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION) {
    issues.push(issue("plan", "plan_version_mismatch", "disabled-public-state plan version mismatch"));
  }
  if (plan.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_KIND) {
    issues.push(issue("plan", "plan_kind_mismatch", "disabled-public-state plan kind mismatch"));
  }
  if (!isNonEmptyString(plan.plan_name)) {
    issues.push(issue("plan", "plan_reference_missing", "plan_name must be non-empty"));
  }
  if (
    plan.target_public_mount_state !== "challenge_submit_public"
    || plan.target_issuance_mode !== "disabled"
    || plan.required_issuance_state_status !== "ready_for_challenge_submit_with_issuance_disabled"
  ) {
    issues.push(issue(
      "plan",
      "invalid_target_state",
      "disabled public plan must target challenge_submit_public/disabled",
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  for (const marker of plan.forbidden_current_public_markers) {
    if (source.includes(marker)) {
      issues.push(issue(
        "current-public-server",
        "current_public_mount_marker_forbidden",
        `current disabled public server must not include runtime issuance marker: ${marker}`,
      ));
    }
  }
}

function currentSourceHasDisabledPublicMount(
  source: string,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
): boolean {
  return source.includes(plan.route_prefix) || source.includes("createDeviceLifecycleTokenBootstrapAuthPreflightRouter");
}

function evaluateCurrentDisabledPublicSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  if (!currentSourceHasDisabledPublicMount(source, plan)) return;
  for (const marker of plan.required_candidate_public_markers) {
    if (!source.includes(marker)) {
      issues.push(issue(
        "current-public-server",
        "current_disabled_marker_missing",
        `current disabled public source must include ${marker}`,
      ));
    }
  }
}

function evaluateCandidatePublicSource(
  source: string | undefined,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  if (source === undefined) return;
  if (source.length === 0) {
    issues.push(issue(
      "candidate-public-disabled-source",
      "candidate_public_source_missing",
      "candidate disabled public source must be non-empty when provided",
    ));
    return;
  }

  for (const marker of plan.required_candidate_public_markers) {
    if (!source.includes(marker)) {
      issues.push(issue(
        "candidate-public-disabled-source",
        "candidate_disabled_marker_missing",
        `candidate disabled public source must include ${marker}`,
      ));
    }
  }

  for (const marker of plan.forbidden_candidate_public_markers) {
    if (source.includes(marker)) {
      issues.push(issue(
        "candidate-public-disabled-source",
        "candidate_issuance_marker_forbidden",
        `candidate disabled public source must not include issuance marker ${marker}`,
      ));
    }
  }
}

function evaluateSmokeScriptSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  for (const marker of plan.required_smoke_script_markers) {
    if (!source.includes(marker)) {
      issues.push(issue("smoke-script", "smoke_marker_missing", `token-bootstrap smoke must include ${marker}`));
    }
  }
}

function evaluateOperationsRunbookSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  for (const command of plan.required_rollback_commands) {
    if (!source.includes(command)) {
      issues.push(issue(
        "operations-runbook",
        "rollback_command_missing",
        `operations runbook must document rollback or smoke command: ${command}`,
      ));
    }
  }
}

function evaluateIssuanceState(
  evaluation: DeviceLifecycleTokenBootstrapIssuanceStateEvaluation | undefined,
  disabledPublicSourceProvided: boolean,
  plan: DeviceLifecycleTokenBootstrapDisabledPublicStatePlan,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  if (!disabledPublicSourceProvided) return;
  if (!evaluation) {
    issues.push(issue(
      "issuance-state",
      "issuance_state_missing",
      "candidate disabled public source requires an issuance-state evaluation",
    ));
    return;
  }
  if (evaluation.status !== plan.required_issuance_state_status) {
    issues.push(issue(
      "issuance-state",
      "issuance_state_not_disabled_ready",
      `issuance-state evaluation must be ${plan.required_issuance_state_status}`,
    ));
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-disabled-public-state"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the token-bootstrap disabled-public-state check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap disabled-public-state preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap disabled-public-state as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit token-bootstrap disabled-public-state preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap disabled public-state plan")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the token-bootstrap disabled-public-state preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan():
  DeviceLifecycleTokenBootstrapDisabledPublicStatePlan {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_KIND,
    plan_name: "reviewed-token-bootstrap-disabled-public-state-plan",
    target_public_mount_state: "challenge_submit_public",
    target_issuance_mode: "disabled",
    route_prefix: ROUTE_PREFIX,
    challenge_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    submit_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    required_issuance_state_status: "ready_for_challenge_submit_with_issuance_disabled",
    required_candidate_public_markers: REQUIRED_CANDIDATE_PUBLIC_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    forbidden_candidate_public_markers: FORBIDDEN_CANDIDATE_PUBLIC_MARKERS,
    required_smoke_script_markers: REQUIRED_SMOKE_SCRIPT_MARKERS,
    required_rollback_commands: REQUIRED_ROLLBACK_COMMANDS,
  };
}

export function createDeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet():
  DeviceLifecycleTokenBootstrapDisabledPublicStatePlanFixtureSet {
  const plan = createDeviceLifecycleTokenBootstrapDisabledPublicStatePlan();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE_PLAN_FIXTURE_KIND,
    route_prefix: ROUTE_PREFIX,
    challenge_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    submit_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    target_public_mount_state: plan.target_public_mount_state,
    target_issuance_mode: plan.target_issuance_mode,
    required_issuance_state_status: plan.required_issuance_state_status,
    required_candidate_public_markers: REQUIRED_CANDIDATE_PUBLIC_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    forbidden_candidate_public_markers: FORBIDDEN_CANDIDATE_PUBLIC_MARKERS,
    required_smoke_script_markers: REQUIRED_SMOKE_SCRIPT_MARKERS,
    required_rollback_commands: REQUIRED_ROLLBACK_COMMANDS,
    negative_fixture_cases: [
      {
        name: "candidate-runtime-router",
        expected_issue_statuses: ["candidate_issuance_marker_forbidden"],
      },
      {
        name: "candidate-missing-disabled-marker",
        expected_issue_statuses: ["candidate_disabled_marker_missing"],
      },
      {
        name: "smoke-missing-disabled-mode",
        expected_issue_statuses: ["smoke_marker_missing"],
      },
      {
        name: "candidate-without-issuance-state",
        expected_issue_statuses: ["issuance_state_missing"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapDisabledPublicStatePlan(
  input: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanInput,
): DeviceLifecycleTokenBootstrapDisabledPublicStatePlanEvaluation {
  const issues: DeviceLifecycleTokenBootstrapDisabledPublicStatePlanIssue[] = [];
  evaluatePlanShape(input.plan, issues);

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, input.plan, issues);
    evaluateCurrentDisabledPublicSource(currentPublicSource, input.plan, issues);
  }

  const candidateSourceProvided = input.sources.candidate_public_disabled_source !== undefined;
  evaluateCandidatePublicSource(input.sources.candidate_public_disabled_source, input.plan, issues);

  const smokeScriptSource = requireSource(issues, "smoke-script", input.sources.smoke_script_source);
  if (smokeScriptSource) {
    evaluateSmokeScriptSource(smokeScriptSource, input.plan, issues);
  }

  const operationsRunbookSource = requireSource(
    issues,
    "operations-runbook",
    input.sources.operations_runbook_source,
  );
  if (operationsRunbookSource) {
    evaluateOperationsRunbookSource(operationsRunbookSource, input.plan, issues);
  }

  const currentDisabledSourceProvided = currentPublicSource
    ? currentSourceHasDisabledPublicMount(currentPublicSource, input.plan)
    : false;
  evaluateIssuanceState(
    input.issuance_state_evaluation,
    candidateSourceProvided || currentDisabledSourceProvided,
    input.plan,
    issues,
  );
  evaluatePreflightWiring(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      target_public_mount_state: "challenge_submit_public",
      target_issuance_mode: "disabled",
      issues,
    };
  }

  if (candidateSourceProvided) {
    return {
      status: "candidate_ready_for_disabled_public_mount",
      target_public_mount_state: "challenge_submit_public",
      target_issuance_mode: "disabled",
      issues: [],
    };
  }

  if (currentDisabledSourceProvided) {
    return {
      status: "current_disabled_public_mount_ready",
      target_public_mount_state: "challenge_submit_public",
      target_issuance_mode: "disabled",
      issues: [],
    };
  }

  return {
    status: "plan_ready_current_unmounted",
    target_public_mount_state: "challenge_submit_public",
    target_issuance_mode: "disabled",
    issues: [],
  };
}
