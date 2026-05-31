import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
} from "./deviceLifecycleTokenBootstrapApiContract.js";
import {
  evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
  type DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation,
  type DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
} from "./deviceLifecycleTokenBootstrapImplementationEvidence.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_KIND =
  "device-lifecycle-token-bootstrap-issuance-state";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-issuance-state-fixtures";

export type DeviceLifecycleTokenBootstrapPublicMountState =
  | "absent"
  | "auth_preflight_only"
  | "challenge_submit_public";

export type DeviceLifecycleTokenBootstrapIssuanceMode =
  | "not_available"
  | "disabled"
  | "enabled";

export type DeviceLifecycleTokenBootstrapIssuanceReviewItem =
  | "implementation_evidence_reviewed"
  | "native_secure_storage_release_reviewed"
  | "native_local_auth_release_reviewed"
  | "linked_device_delivery_reviewed"
  | "challenge_submit_public_reviewed"
  | "issuance_disabled_kill_switch_reviewed"
  | "token_issue_transaction_reviewed"
  | "production_disabled_smoke_planned"
  | "production_issuance_smoke_planned"
  | "logging_redaction_reviewed"
  | "rollback_plan_documented";

export type DeviceLifecycleTokenBootstrapIssuanceReviewEvidence =
  Partial<Record<DeviceLifecycleTokenBootstrapIssuanceReviewItem, boolean>>;

export interface DeviceLifecycleTokenBootstrapIssuanceStateDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_KIND | string;
  declaration_name: string;
  public_mount_state: DeviceLifecycleTokenBootstrapPublicMountState;
  issuance_mode: DeviceLifecycleTokenBootstrapIssuanceMode;
  implementation_evidence_status?: "ready" | "not_ready";
  review_evidence?: DeviceLifecycleTokenBootstrapIssuanceReviewEvidence;
  allow_token_issuance_transition?: boolean;
}

export type DeviceLifecycleTokenBootstrapIssuanceStateSourceComponent =
  | "public-server"
  | "auth-preflight-harness"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapIssuanceStateSourceSnapshot {
  public_server_source?: string;
  auth_preflight_harness_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export type DeviceLifecycleTokenBootstrapIssuanceStateIssueStatus =
  | "state_version_mismatch"
  | "state_kind_mismatch"
  | "state_reference_missing"
  | "invalid_state_combination"
  | "source_missing"
  | "public_mount_marker_missing"
  | "public_mount_marker_forbidden"
  | "auth_preflight_marker_missing"
  | "auth_preflight_issuance_marker_forbidden"
  | "disabled_marker_missing"
  | "issuance_marker_forbidden"
  | "implementation_evidence_missing"
  | "implementation_evidence_not_ready"
  | "implementation_evidence_status_mismatch"
  | "review_evidence_missing"
  | "transition_evidence_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export interface DeviceLifecycleTokenBootstrapIssuanceStateIssue {
  component:
    | DeviceLifecycleTokenBootstrapIssuanceStateSourceComponent
    | "state"
    | "implementation-evidence"
    | "issuance-review";
  status: DeviceLifecycleTokenBootstrapIssuanceStateIssueStatus;
  detail: string;
}

export interface DeviceLifecycleTokenBootstrapIssuanceStateInput {
  declaration: DeviceLifecycleTokenBootstrapIssuanceStateDeclaration;
  sources: DeviceLifecycleTokenBootstrapIssuanceStateSourceSnapshot;
  implementation_evidence_registry?: DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry;
  implementation_evidence_evaluation?: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation;
}

export type DeviceLifecycleTokenBootstrapIssuanceStateEvaluation =
  | {
      status: "safe_to_remain_unmounted";
      public_mount_state: "absent";
      issuance_mode: "not_available";
      issues: [];
    }
  | {
      status: "ready_for_auth_preflight_with_issuance_disabled";
      public_mount_state: "auth_preflight_only";
      issuance_mode: "disabled";
      issues: [];
    }
  | {
      status: "ready_for_challenge_submit_with_issuance_disabled";
      public_mount_state: "challenge_submit_public";
      issuance_mode: "disabled";
      issues: [];
    }
  | {
      status: "ready_for_token_issuance_enabled";
      public_mount_state: "challenge_submit_public";
      issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      public_mount_state: DeviceLifecycleTokenBootstrapPublicMountState;
      issuance_mode: DeviceLifecycleTokenBootstrapIssuanceMode;
      issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[];
    };

export interface DeviceLifecycleTokenBootstrapIssuanceStateNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapIssuanceStateIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapIssuanceStateFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_FIXTURE_KIND;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  challenge_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH;
  submit_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH;
  valid_state_combinations: readonly string[];
  required_disabled_review_items: readonly DeviceLifecycleTokenBootstrapIssuanceReviewItem[];
  required_enabled_review_items: readonly DeviceLifecycleTokenBootstrapIssuanceReviewItem[];
  forbidden_absent_public_references: readonly string[];
  forbidden_public_issuance_references: readonly string[];
  required_auth_preflight_public_markers: readonly string[];
  required_disabled_public_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapIssuanceStateNegativeFixtureCase[];
}

const ROUTE_PREFIX = "/api/me/device-lifecycle/token-bootstrap" as const;

const VALID_STATE_COMBINATIONS = [
  "absent:not_available",
  "auth_preflight_only:disabled",
  "challenge_submit_public:disabled",
  "challenge_submit_public:enabled",
] as const;

const REQUIRED_DISABLED_REVIEW_ITEMS: readonly DeviceLifecycleTokenBootstrapIssuanceReviewItem[] = [
  "implementation_evidence_reviewed",
  "native_secure_storage_release_reviewed",
  "native_local_auth_release_reviewed",
  "linked_device_delivery_reviewed",
  "challenge_submit_public_reviewed",
  "issuance_disabled_kill_switch_reviewed",
  "production_disabled_smoke_planned",
  "logging_redaction_reviewed",
  "rollback_plan_documented",
];

const REQUIRED_ENABLED_REVIEW_ITEMS: readonly DeviceLifecycleTokenBootstrapIssuanceReviewItem[] = [
  ...REQUIRED_DISABLED_REVIEW_ITEMS,
  "token_issue_transaction_reviewed",
  "production_issuance_smoke_planned",
];

const FORBIDDEN_ABSENT_PUBLIC_REFERENCES = [
  "deviceLifecycleTokenBootstrapRoutes",
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "deviceLifecycleTokenBootstrapAuthPreflightRoutes",
  "createDeviceLifecycleTokenBootstrapRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapAuthPreflightRouter",
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  ROUTE_PREFIX,
] as const;

const FORBIDDEN_PUBLIC_ISSUANCE_REFERENCES = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransaction",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "executeDeviceLifecycleTokenBootstrapTransactionForUserWithPool",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_AUTH_PREFLIGHT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapAuthPreflightRoutes",
  "createDeviceLifecycleTokenBootstrapAuthPreflightRouter",
  ROUTE_PREFIX,
] as const;

const REQUIRED_DISABLED_PUBLIC_MARKERS = [
  ROUTE_PREFIX,
  "bootstrap_not_enabled",
] as const;

const FORBIDDEN_AUTH_PREFLIGHT_ISSUANCE_REFERENCES = [
  "deps.issueChallenge",
  "deps.submitBootstrap",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransaction",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapIssuanceStateIssue["component"],
  status: DeviceLifecycleTokenBootstrapIssuanceStateIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapIssuanceStateIssue {
  return { component, status, detail };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
  component: DeviceLifecycleTokenBootstrapIssuanceStateSourceComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required for issuance-state checks`));
  return null;
}

function requireMarker(
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
  component: DeviceLifecycleTokenBootstrapIssuanceStateSourceComponent,
  source: string,
  marker: string,
  status: DeviceLifecycleTokenBootstrapIssuanceStateIssueStatus,
  detail: string,
): void {
  if (!source.includes(marker)) {
    issues.push(issue(component, status, detail));
  }
}

function validStateCombination(
  publicMountState: DeviceLifecycleTokenBootstrapPublicMountState,
  issuanceMode: DeviceLifecycleTokenBootstrapIssuanceMode,
): boolean {
  return VALID_STATE_COMBINATIONS.includes(`${publicMountState}:${issuanceMode}` as never);
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapIssuanceStateDeclaration,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION) {
    issues.push(issue("state", "state_version_mismatch", "issuance-state declaration version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_KIND) {
    issues.push(issue("state", "state_kind_mismatch", "issuance-state declaration kind mismatch"));
  }
  if (!isNonEmptyString(declaration.declaration_name)) {
    issues.push(issue("state", "state_reference_missing", "declaration_name must be non-empty"));
  }
  if (!validStateCombination(declaration.public_mount_state, declaration.issuance_mode)) {
    issues.push(issue(
      "state",
      "invalid_state_combination",
      `${declaration.public_mount_state}:${declaration.issuance_mode} is not an allowed token-bootstrap state`,
    ));
  }
}

function evaluateAuthPreflightHarnessSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  requireMarker(
    issues,
    "auth-preflight-harness",
    source,
    "createDeviceLifecycleTokenBootstrapAuthPreflightRouter",
    "auth_preflight_marker_missing",
    "auth-preflight harness must expose an explicit preflight router factory",
  );
  requireMarker(
    issues,
    "auth-preflight-harness",
    source,
    "bootstrap_not_enabled",
    "auth_preflight_marker_missing",
    "auth-preflight harness must fail closed with bootstrap_not_enabled",
  );

  for (const reference of FORBIDDEN_AUTH_PREFLIGHT_ISSUANCE_REFERENCES) {
    if (source.includes(reference)) {
      issues.push(issue(
        "auth-preflight-harness",
        "auth_preflight_issuance_marker_forbidden",
        `auth-preflight harness must not reference issuance marker ${reference}`,
      ));
    }
  }
}

function evaluatePublicServerSource(
  declaration: DeviceLifecycleTokenBootstrapIssuanceStateDeclaration,
  source: string,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  if (declaration.public_mount_state === "absent") {
    for (const reference of FORBIDDEN_ABSENT_PUBLIC_REFERENCES) {
      if (source.includes(reference)) {
        issues.push(issue(
          "public-server",
          "public_mount_marker_forbidden",
          `public server must not reference ${reference} while token-bootstrap mount state is absent`,
        ));
      }
    }
  }

  if (declaration.public_mount_state === "auth_preflight_only") {
    for (const marker of REQUIRED_AUTH_PREFLIGHT_PUBLIC_MARKERS) {
      requireMarker(
        issues,
        "public-server",
        source,
        marker,
        "public_mount_marker_missing",
        `auth_preflight_only public server mount must include ${marker}`,
      );
    }
  }

  if (declaration.public_mount_state === "challenge_submit_public") {
    requireMarker(
      issues,
      "public-server",
      source,
      ROUTE_PREFIX,
      "public_mount_marker_missing",
      "challenge_submit_public state must mount the token-bootstrap route prefix",
    );

    if (declaration.issuance_mode === "disabled") {
      for (const marker of REQUIRED_DISABLED_PUBLIC_MARKERS) {
        requireMarker(
          issues,
          "public-server",
          source,
          marker,
          "disabled_marker_missing",
          `issuance_disabled public path must include ${marker}`,
        );
      }
    }
  }

  if (declaration.issuance_mode !== "enabled") {
    for (const reference of FORBIDDEN_PUBLIC_ISSUANCE_REFERENCES) {
      if (source.includes(reference)) {
        issues.push(issue(
          "public-server",
          "issuance_marker_forbidden",
          `public server must not reference issuance marker ${reference} while issuance is disabled`,
        ));
      }
    }
  }
}

function evaluateImplementationEvidence(
  input: DeviceLifecycleTokenBootstrapIssuanceStateInput,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  if (input.declaration.issuance_mode === "not_available") return;

  const evaluation = input.implementation_evidence_evaluation
    ?? (input.implementation_evidence_registry
      ? evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(input.implementation_evidence_registry)
      : undefined);

  if (!evaluation) {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_missing",
      "issuance-disabled or enabled states require implementation-evidence evaluation",
    ));
    return;
  }

  if (input.declaration.implementation_evidence_status !== evaluation.status) {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_status_mismatch",
      "declaration implementation_evidence_status must match the evaluated implementation evidence status",
    ));
  }

  if (evaluation.status !== "ready") {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_not_ready",
      "token-bootstrap issuance states require ready implementation evidence",
    ));
  }
}

function evaluateReviewEvidence(
  declaration: DeviceLifecycleTokenBootstrapIssuanceStateDeclaration,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  if (declaration.issuance_mode === "not_available") return;

  const required = declaration.issuance_mode === "enabled"
    ? REQUIRED_ENABLED_REVIEW_ITEMS
    : REQUIRED_DISABLED_REVIEW_ITEMS;

  for (const item of required) {
    if (declaration.review_evidence?.[item] !== true) {
      issues.push(issue("issuance-review", "review_evidence_missing", `${item} must be documented`));
    }
  }

  if (declaration.issuance_mode === "enabled" && declaration.allow_token_issuance_transition !== true) {
    issues.push(issue(
      "issuance-review",
      "transition_evidence_missing",
      "allow_token_issuance_transition must be true for the enabled issuance state",
    ));
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapIssuanceStateSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-issuance-state"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the token-bootstrap issuance-state check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap issuance-state preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap issuance-state as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_ISSUANCE_STATE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit token-bootstrap issuance-state preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap issuance state")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the token-bootstrap issuance-state preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapCurrentIssuanceStateDeclaration():
  DeviceLifecycleTokenBootstrapIssuanceStateDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_KIND,
    declaration_name: "current-production-token-bootstrap-issuance-state",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "disabled",
    implementation_evidence_status: "ready",
    review_evidence: createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
  };
}

export function createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence():
  DeviceLifecycleTokenBootstrapIssuanceReviewEvidence {
  return Object.fromEntries(REQUIRED_DISABLED_REVIEW_ITEMS.map((item) => [item, true])) as
    DeviceLifecycleTokenBootstrapIssuanceReviewEvidence;
}

export function createDeviceLifecycleTokenBootstrapIssuanceEnabledReviewEvidence():
  DeviceLifecycleTokenBootstrapIssuanceReviewEvidence {
  return {
    ...createDeviceLifecycleTokenBootstrapIssuanceDisabledReviewEvidence(),
    token_issue_transaction_reviewed: true,
    production_issuance_smoke_planned: true,
  };
}

export function createDeviceLifecycleTokenBootstrapIssuanceStateFixtureSet():
  DeviceLifecycleTokenBootstrapIssuanceStateFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ISSUANCE_STATE_FIXTURE_KIND,
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    route_prefix: ROUTE_PREFIX,
    challenge_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    submit_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    valid_state_combinations: VALID_STATE_COMBINATIONS,
    required_disabled_review_items: REQUIRED_DISABLED_REVIEW_ITEMS,
    required_enabled_review_items: REQUIRED_ENABLED_REVIEW_ITEMS,
    forbidden_absent_public_references: FORBIDDEN_ABSENT_PUBLIC_REFERENCES,
    forbidden_public_issuance_references: FORBIDDEN_PUBLIC_ISSUANCE_REFERENCES,
    required_auth_preflight_public_markers: REQUIRED_AUTH_PREFLIGHT_PUBLIC_MARKERS,
    required_disabled_public_markers: REQUIRED_DISABLED_PUBLIC_MARKERS,
    negative_fixture_cases: [
      {
        name: "mounted-server-without-state",
        expected_issue_statuses: ["public_mount_marker_forbidden"],
      },
      {
        name: "transaction-marker-in-public-source",
        expected_issue_statuses: ["issuance_marker_forbidden"],
      },
      {
        name: "issuance-disabled-without-implementation-evidence",
        expected_issue_statuses: ["implementation_evidence_missing"],
      },
      {
        name: "issuance-enabled-without-transition",
        expected_issue_statuses: ["transition_evidence_missing"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapIssuanceState(
  input: DeviceLifecycleTokenBootstrapIssuanceStateInput,
): DeviceLifecycleTokenBootstrapIssuanceStateEvaluation {
  const issues: DeviceLifecycleTokenBootstrapIssuanceStateIssue[] = [];
  evaluateDeclaration(input.declaration, issues);

  const publicServerSource = requireSource(issues, "public-server", input.sources.public_server_source);
  if (publicServerSource) {
    evaluatePublicServerSource(input.declaration, publicServerSource, issues);
  }

  const authPreflightHarnessSource = input.sources.auth_preflight_harness_source;
  if (input.declaration.public_mount_state === "auth_preflight_only" && !authPreflightHarnessSource) {
    issues.push(issue(
      "auth-preflight-harness",
      "source_missing",
      "auth_preflight_only state requires auth-preflight harness source",
    ));
  }
  if (authPreflightHarnessSource) {
    evaluateAuthPreflightHarnessSource(authPreflightHarnessSource, issues);
  }

  evaluateImplementationEvidence(input, issues);
  evaluateReviewEvidence(input.declaration, issues);
  evaluatePreflightWiring(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      public_mount_state: input.declaration.public_mount_state,
      issuance_mode: input.declaration.issuance_mode,
      issues,
    };
  }

  if (input.declaration.public_mount_state === "absent") {
    return {
      status: "safe_to_remain_unmounted",
      public_mount_state: "absent",
      issuance_mode: "not_available",
      issues: [],
    };
  }

  if (input.declaration.public_mount_state === "auth_preflight_only") {
    return {
      status: "ready_for_auth_preflight_with_issuance_disabled",
      public_mount_state: "auth_preflight_only",
      issuance_mode: "disabled",
      issues: [],
    };
  }

  if (input.declaration.issuance_mode === "disabled") {
    return {
      status: "ready_for_challenge_submit_with_issuance_disabled",
      public_mount_state: "challenge_submit_public",
      issuance_mode: "disabled",
      issues: [],
    };
  }

  return {
    status: "ready_for_token_issuance_enabled",
    public_mount_state: "challenge_submit_public",
    issuance_mode: "enabled",
    issues: [],
  };
}
