import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
  type DeviceLifecycleTokenBootstrapApiPrecondition,
} from "./deviceLifecycleTokenBootstrapApiContract.js";
import {
  evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate,
  type DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation,
  type DeviceLifecycleTokenBootstrapCrossPlatformGateInput,
} from "./deviceLifecycleTokenBootstrapCrossPlatformGate.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-mount-readiness-fixtures";

export type DeviceLifecycleTokenBootstrapMountTarget =
  | "remain_unmounted"
  | "auth_preflight_only";

export type DeviceLifecycleTokenBootstrapMountReviewItem =
  | "native_client_release_evidence_reviewed"
  | "platform_secure_storage_tests_reviewed"
  | "platform_local_auth_tests_reviewed"
  | "linked_device_encrypted_delivery_ux_reviewed"
  | "token_issue_transaction_reviewed"
  | "production_mounted_auth_preflight_smoke_planned"
  | "logging_redaction_reviewed"
  | "rollback_plan_documented";

export type DeviceLifecycleTokenBootstrapMountReadinessSourceComponent =
  | "public-server"
  | "auth-preflight-harness"
  | "route-factory"
  | "runtime-wiring"
  | "smoke-script"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export type DeviceLifecycleTokenBootstrapMountReadinessIssueStatus =
  | "source_missing"
  | "public_route_mounted"
  | "source_marker_missing"
  | "route_preflight_order_invalid"
  | "api_precondition_missing"
  | "cross_platform_gate_missing"
  | "cross_platform_gate_not_ready"
  | "review_evidence_missing";

export interface DeviceLifecycleTokenBootstrapMountReadinessIssue {
  component:
    | DeviceLifecycleTokenBootstrapMountReadinessSourceComponent
    | "api-contract"
    | "cross-platform-gate"
    | "mount-review";
  status: DeviceLifecycleTokenBootstrapMountReadinessIssueStatus;
  detail: string;
}

export interface DeviceLifecycleTokenBootstrapMountReadinessSourceSnapshot {
  public_server_source?: string;
  auth_preflight_harness_source?: string;
  route_factory_source?: string;
  runtime_wiring_source?: string;
  smoke_script_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export type DeviceLifecycleTokenBootstrapMountReviewEvidence =
  Partial<Record<DeviceLifecycleTokenBootstrapMountReviewItem, boolean>>;

export interface DeviceLifecycleTokenBootstrapMountReadinessInput {
  target_state: DeviceLifecycleTokenBootstrapMountTarget;
  sources: DeviceLifecycleTokenBootstrapMountReadinessSourceSnapshot;
  cross_platform_gate_input?: DeviceLifecycleTokenBootstrapCrossPlatformGateInput;
  cross_platform_gate_evaluation?: DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation;
  api_preconditions?: readonly DeviceLifecycleTokenBootstrapApiPrecondition[];
  review_evidence?: DeviceLifecycleTokenBootstrapMountReviewEvidence;
}

export type DeviceLifecycleTokenBootstrapMountReadinessEvaluation =
  | { status: "safe_to_remain_unmounted"; target_state: "remain_unmounted"; issues: [] }
  | { status: "ready_for_auth_preflight_mount"; target_state: "auth_preflight_only"; issues: [] }
  | {
      status: "not_ready";
      target_state: DeviceLifecycleTokenBootstrapMountTarget;
      issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapMountReadinessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_FIXTURE_KIND;
  current_public_state: "absent";
  next_allowed_state: "auth_preflight_only";
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  challenge_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH;
  submit_path: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH;
  required_api_preconditions: readonly DeviceLifecycleTokenBootstrapApiPrecondition[];
  required_review_items: readonly DeviceLifecycleTokenBootstrapMountReviewItem[];
  required_source_components: readonly DeviceLifecycleTokenBootstrapMountReadinessSourceComponent[];
  forbidden_public_server_references: readonly string[];
  forbidden_auth_preflight_harness_references: readonly string[];
}

const REQUIRED_API_PRECONDITIONS: readonly DeviceLifecycleTokenBootstrapApiPrecondition[] = [
  "app_owned_account_session_auth",
  "telegram_bridge_auth_rejected",
  "bounded_json_body",
  "per_account_rate_limit",
  "canonical_signed_bootstrap_envelope",
  "trusted_signer_ownership",
  "one_time_challenge",
  "fresh_local_confirmation",
  "transactional_token_issue_or_rotate",
  "no_plaintext_linked_device_token",
];

const REQUIRED_REVIEW_ITEMS: readonly DeviceLifecycleTokenBootstrapMountReviewItem[] = [
  "native_client_release_evidence_reviewed",
  "platform_secure_storage_tests_reviewed",
  "platform_local_auth_tests_reviewed",
  "linked_device_encrypted_delivery_ux_reviewed",
  "token_issue_transaction_reviewed",
  "production_mounted_auth_preflight_smoke_planned",
  "logging_redaction_reviewed",
  "rollback_plan_documented",
];

const REQUIRED_SOURCE_COMPONENTS: readonly DeviceLifecycleTokenBootstrapMountReadinessSourceComponent[] = [
  "public-server",
  "auth-preflight-harness",
  "route-factory",
  "runtime-wiring",
  "smoke-script",
  "verify-script",
  "ci-workflow",
  "deploy-script",
];

const FORBIDDEN_PUBLIC_SERVER_REFERENCES = [
  "deviceLifecycleTokenBootstrapRoutes",
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
] as const;

const FORBIDDEN_AUTH_PREFLIGHT_HARNESS_REFERENCES = [
  "issueChallenge",
  "submitBootstrap",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransaction",
  "issueDeviceLifecycleAppToken",
  "rotateDeviceLifecycleAppToken",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapMountReadinessIssue["component"],
  status: DeviceLifecycleTokenBootstrapMountReadinessIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapMountReadinessIssue {
  return { component, status, detail };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
  component: DeviceLifecycleTokenBootstrapMountReadinessSourceComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required for mount readiness`));
  return null;
}

function requireMarker(
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
  component: DeviceLifecycleTokenBootstrapMountReadinessSourceComponent,
  source: string,
  marker: string,
  detail: string,
): void {
  if (!source.includes(marker)) {
    issues.push(issue(component, "source_marker_missing", detail));
  }
}

function requireOrderedMarkers(
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
  component: DeviceLifecycleTokenBootstrapMountReadinessSourceComponent,
  source: string,
  markers: readonly string[],
  detail: string,
): void {
  let lastIndex = -1;
  for (const marker of markers) {
    const nextIndex = source.indexOf(marker);
    if (nextIndex === -1) {
      issues.push(issue(component, "source_marker_missing", `${detail}: missing ${marker}`));
      return;
    }
    if (nextIndex <= lastIndex) {
      issues.push(issue(component, "route_preflight_order_invalid", detail));
      return;
    }
    lastIndex = nextIndex;
  }
}

function evaluatePublicServerSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  for (const reference of FORBIDDEN_PUBLIC_SERVER_REFERENCES) {
    if (source.includes(reference)) {
      issues.push(issue(
        "public-server",
        "public_route_mounted",
        `Public server source must stay absent before reviewed token-bootstrap mount: ${reference}`,
      ));
    }
  }
}

function evaluateApiPreconditions(
  apiPreconditions: readonly DeviceLifecycleTokenBootstrapApiPrecondition[],
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  for (const required of REQUIRED_API_PRECONDITIONS) {
    if (!apiPreconditions.includes(required)) {
      issues.push(issue("api-contract", "api_precondition_missing", `${required} is required before mount`));
    }
  }
}

function evaluateRouteFactorySource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  requireMarker(
    issues,
    "route-factory",
    source,
    "createDeviceLifecycleTokenBootstrapRouter",
    "route factory must expose an explicit router factory",
  );
  requireMarker(
    issues,
    "route-factory",
    source,
    "challengeRequestMatchesAuth",
    "challenge route must bind requester account/device to app-owned auth context",
  );
  requireOrderedMarkers(
    issues,
    "route-factory",
    source,
    [
      "authenticateTokenBootstrapRequest(req, res, deps)",
      "rateLimitTokenBootstrapRequest(req, res, deps, user)",
      "normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest(req.body)",
      "challengeRequestMatchesAuth(normalized.request, user)",
      "deps.issueChallenge",
    ],
    "challenge route must run auth, rate limit, bounded body normalization, auth/request binding, then issuer",
  );
  requireOrderedMarkers(
    issues,
    "route-factory",
    source,
    [
      "authenticateTokenBootstrapRequest(req, res, deps)",
      "rateLimitTokenBootstrapRequest(req, res, deps, user)",
      "normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest(req.body)",
      "deps.submitBootstrap",
    ],
    "submit route must run auth, rate limit, bounded body normalization, then executor",
  );
}

function evaluateAuthPreflightHarnessSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  const markers = [
    "createDeviceLifecycleTokenBootstrapAuthPreflightRouter",
    "handleDeviceLifecycleTokenBootstrapAuthPreflightChallengeRequest",
    "handleDeviceLifecycleTokenBootstrapAuthPreflightSubmitRequest",
    "authenticateTokenBootstrapAuthPreflightRequest",
    "rateLimitTokenBootstrapAuthPreflightRequest",
    "normalizeDeviceLifecycleTokenBootstrapChallengeApiRequest",
    "normalizeDeviceLifecycleTokenBootstrapSubmitApiRequest",
    "challengeRequestMatchesAuth",
    "bootstrap_not_enabled",
  ];
  for (const marker of markers) {
    requireMarker(
      issues,
      "auth-preflight-harness",
      source,
      marker,
      `auth-preflight harness must include ${marker}`,
    );
  }
  for (const reference of FORBIDDEN_AUTH_PREFLIGHT_HARNESS_REFERENCES) {
    if (source.includes(reference)) {
      issues.push(issue(
        "auth-preflight-harness",
        "source_marker_missing",
        `auth-preflight harness must not reference token issue/submit runtime marker: ${reference}`,
      ));
    }
  }
}

function evaluateRuntimeWiringSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  const markers = [
    "createDeviceLifecycleAppAuthenticator",
    "createRuntimeDeviceLifecycleAppAuthTokenResolver",
    "createRedisDeviceLifecycleRateLimiter",
    "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
    "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  ];
  for (const marker of markers) {
    requireMarker(
      issues,
      "runtime-wiring",
      source,
      marker,
      `runtime wiring must include ${marker}`,
    );
  }
  if (source.includes("./server") || source.includes("wsServer")) {
    issues.push(issue(
      "runtime-wiring",
      "source_marker_missing",
      "runtime wiring must not import public server or WebSocket side effects",
    ));
  }
}

function evaluateSmokeSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  const markers = [
    "PHANTOM_EXPECT_TOKEN_BOOTSTRAP_MOUNTED",
    "requireMountedAuthPreflight",
    "assertServerBundleHasNoTokenBootstrapMount",
    "auth_required",
    "auth_invalid",
  ];
  for (const marker of markers) {
    requireMarker(
      issues,
      "smoke-script",
      source,
      marker,
      `token-bootstrap smoke must include ${marker}`,
    );
  }
}

function evaluateDeployAndCiSources(
  sources: DeviceLifecycleTokenBootstrapMountReadinessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource) {
    requireMarker(
      issues,
      "verify-script",
      verifySource,
      '["run", "check:native-bootstrap-gate"]',
      "full verification must run the native bootstrap gate",
    );
    requireMarker(
      issues,
      "verify-script",
      verifySource,
      '["run", "check:token-bootstrap-mount-readiness"]',
      "full verification must run the token-bootstrap mount-readiness check",
    );
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    requireMarker(
      issues,
      "ci-workflow",
      ciSource,
      "Run native bootstrap gate preflight",
      "CI must expose the native bootstrap gate as a named preflight",
    );
    requireMarker(
      issues,
      "ci-workflow",
      ciSource,
      "Run token bootstrap mount-readiness preflight",
      "CI must expose token-bootstrap mount-readiness as a named preflight",
    );
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    requireMarker(
      issues,
      "deploy-script",
      deploySource,
      "CHECK_NATIVE_BOOTSTRAP_GATE",
      "deploy must keep the explicit native bootstrap gate preflight",
    );
    requireMarker(
      issues,
      "deploy-script",
      deploySource,
      "CHECK_TOKEN_BOOTSTRAP_MOUNT_READINESS",
      "deploy must keep the explicit token-bootstrap mount-readiness preflight",
    );
  }
}

function evaluateCrossPlatformGate(
  input: DeviceLifecycleTokenBootstrapMountReadinessInput,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  const evaluation = input.cross_platform_gate_evaluation
    ?? (input.cross_platform_gate_input
      ? evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(input.cross_platform_gate_input)
      : undefined);

  if (!evaluation) {
    issues.push(issue(
      "cross-platform-gate",
      "cross_platform_gate_missing",
      "auth-preflight mount requires cross-platform native bootstrap gate evidence",
    ));
    return;
  }

  if (evaluation.status !== "ready") {
    issues.push(issue(
      "cross-platform-gate",
      "cross_platform_gate_not_ready",
      "auth-preflight mount requires the cross-platform native bootstrap gate to be ready",
    ));
  }
}

function evaluateReviewEvidence(
  evidence: DeviceLifecycleTokenBootstrapMountReviewEvidence | undefined,
  issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[],
): void {
  for (const item of REQUIRED_REVIEW_ITEMS) {
    if (evidence?.[item] !== true) {
      issues.push(issue("mount-review", "review_evidence_missing", `${item} must be documented before mount`));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapMountReadinessFixtureSet():
  DeviceLifecycleTokenBootstrapMountReadinessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MOUNT_READINESS_FIXTURE_KIND,
    current_public_state: "absent",
    next_allowed_state: "auth_preflight_only",
    route_prefix: "/api/me/device-lifecycle/token-bootstrap",
    challenge_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
    submit_path: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
    required_api_preconditions: REQUIRED_API_PRECONDITIONS,
    required_review_items: REQUIRED_REVIEW_ITEMS,
    required_source_components: REQUIRED_SOURCE_COMPONENTS,
    forbidden_public_server_references: FORBIDDEN_PUBLIC_SERVER_REFERENCES,
    forbidden_auth_preflight_harness_references: FORBIDDEN_AUTH_PREFLIGHT_HARNESS_REFERENCES,
  };
}

export function evaluateDeviceLifecycleTokenBootstrapMountReadiness(
  input: DeviceLifecycleTokenBootstrapMountReadinessInput,
): DeviceLifecycleTokenBootstrapMountReadinessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapMountReadinessIssue[] = [];
  const publicServerSource = requireSource(issues, "public-server", input.sources.public_server_source);
  if (publicServerSource) evaluatePublicServerSource(publicServerSource, issues);

  const authPreflightHarnessSource = requireSource(
    issues,
    "auth-preflight-harness",
    input.sources.auth_preflight_harness_source,
  );
  if (authPreflightHarnessSource) evaluateAuthPreflightHarnessSource(authPreflightHarnessSource, issues);

  const routeFactorySource = requireSource(issues, "route-factory", input.sources.route_factory_source);
  if (routeFactorySource) evaluateRouteFactorySource(routeFactorySource, issues);

  const runtimeWiringSource = requireSource(issues, "runtime-wiring", input.sources.runtime_wiring_source);
  if (runtimeWiringSource) evaluateRuntimeWiringSource(runtimeWiringSource, issues);

  const smokeScriptSource = requireSource(issues, "smoke-script", input.sources.smoke_script_source);
  if (smokeScriptSource) evaluateSmokeSource(smokeScriptSource, issues);

  evaluateApiPreconditions(
    input.api_preconditions ?? DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_API_PRECONDITIONS,
    issues,
  );
  evaluateDeployAndCiSources(input.sources, issues);

  if (input.target_state === "auth_preflight_only") {
    evaluateCrossPlatformGate(input, issues);
    evaluateReviewEvidence(input.review_evidence, issues);
  }

  if (issues.length > 0) {
    return { status: "not_ready", target_state: input.target_state, issues };
  }

  if (input.target_state === "remain_unmounted") {
    return { status: "safe_to_remain_unmounted", target_state: "remain_unmounted", issues: [] };
  }

  return { status: "ready_for_auth_preflight_mount", target_state: "auth_preflight_only", issues: [] };
}
