import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type {
  DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation,
} from "./deviceLifecycleTokenBootstrapImplementationEvidence.js";
import type {
  DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation,
} from "./deviceLifecycleTokenBootstrapProductionIssuanceSmokePlan.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_KIND =
  "device-lifecycle-token-bootstrap-native-ux-evidence-plan";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-ux-evidence-plan-fixtures";

export type DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory =
  | "local_confirmation_ux"
  | "linked_device_decrypt_ux"
  | "recovery_rollback_ux"
  | "release_artifacts";

export type DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus =
  | "plan_version_mismatch"
  | "plan_kind_mismatch"
  | "plan_reference_missing"
  | "invalid_target_state"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "implementation_evidence_missing"
  | "implementation_evidence_not_ready"
  | "production_smoke_plan_missing"
  | "production_smoke_plan_not_ready"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "evidence_missing"
  | "evidence_reference_missing"
  | "evidence_timestamp_invalid"
  | "local_confirmation_ux_requirement_missing"
  | "linked_device_decrypt_ux_requirement_missing"
  | "recovery_rollback_ux_requirement_missing"
  | "release_artifacts_requirement_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeUxEvidenceComponent =
  | "plan"
  | "current-public-server"
  | "implementation-evidence"
  | "production-smoke-plan"
  | "native-ux-evidence"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue {
  component: DeviceLifecycleTokenBootstrapNativeUxEvidenceComponent;
  status: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  category?: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory;
}

export interface DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  design_ref: string;
  implementation_ref: string;
  test_ref: string;
  test_command: string;
  passed_at: string;
  artifact_ref: string;
  reviewed_by: string;
}

export interface DeviceLifecycleTokenBootstrapLocalConfirmationUxEvidence
  extends DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  challenge_context_visible: boolean;
  account_and_device_context_visible: boolean;
  biometric_or_device_credential_required: boolean;
  no_background_approval: boolean;
  cancellation_path_available: boolean;
  replay_warning_visible: boolean;
}

export interface DeviceLifecycleTokenBootstrapLinkedDeviceDecryptUxEvidence
  extends DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  target_device_context_visible: boolean;
  aad_context_validated_before_display: boolean;
  local_auth_before_decrypt: boolean;
  no_requester_plaintext_exposure: boolean;
  secure_storage_success_required: boolean;
  decrypt_failure_is_non_destructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapRecoveryRollbackUxEvidence
  extends DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  expired_challenge_recovery_visible: boolean;
  revoked_device_recovery_visible: boolean;
  lost_device_warning_visible: boolean;
  rollback_to_disabled_documented: boolean;
  token_rotation_retry_guidance: boolean;
  destructive_actions_require_confirmation: boolean;
}

export interface DeviceLifecycleTokenBootstrapReleaseArtifactsEvidence
  extends DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  signed_release_artifact: boolean;
  ci_green: boolean;
  negative_tests_green: boolean;
  platform_security_reviewed: boolean;
  telemetry_redaction_checked: boolean;
  no_debug_token_export: boolean;
}

export interface DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence {
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  local_confirmation_ux?: DeviceLifecycleTokenBootstrapLocalConfirmationUxEvidence;
  linked_device_decrypt_ux?: DeviceLifecycleTokenBootstrapLinkedDeviceDecryptUxEvidence;
  recovery_rollback_ux?: DeviceLifecycleTokenBootstrapRecoveryRollbackUxEvidence;
  release_artifacts?: DeviceLifecycleTokenBootstrapReleaseArtifactsEvidence;
}

export interface DeviceLifecycleTokenBootstrapNativeUxEvidencePlan {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_KIND | string;
  plan_name: string;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_implementation_evidence_status: "ready";
  required_production_smoke_plan_status: "production_issuance_smoke_plan_ready";
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeUxEvidencePlanSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeUxEvidencePlanInput {
  plan: DeviceLifecycleTokenBootstrapNativeUxEvidencePlan;
  platform_evidence: readonly DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence[];
  sources: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanSourceSnapshot;
  implementation_evidence_evaluation?: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation;
  production_smoke_plan_evaluation?: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation =
  | {
      status: "native_ux_evidence_plan_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeUxEvidenceNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_FIXTURE_KIND;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_implementation_evidence_status: "ready";
  required_production_smoke_plan_status: "production_issuance_smoke_plan_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_categories: readonly DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory[];
  required_reference_fields: readonly string[];
  required_local_confirmation_ux_flags: readonly string[];
  required_linked_device_decrypt_ux_flags: readonly string[];
  required_recovery_rollback_ux_flags: readonly string[];
  required_release_artifacts_flags: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeUxEvidenceNegativeFixtureCase[];
}

const REFERENCE_FIELDS = [
  "design_ref",
  "implementation_ref",
  "test_ref",
  "test_command",
  "artifact_ref",
  "reviewed_by",
] as const;

const LOCAL_CONFIRMATION_UX_REQUIREMENTS = [
  "challenge_context_visible",
  "account_and_device_context_visible",
  "biometric_or_device_credential_required",
  "no_background_approval",
  "cancellation_path_available",
  "replay_warning_visible",
] as const;

const LINKED_DEVICE_DECRYPT_UX_REQUIREMENTS = [
  "target_device_context_visible",
  "aad_context_validated_before_display",
  "local_auth_before_decrypt",
  "no_requester_plaintext_exposure",
  "secure_storage_success_required",
  "decrypt_failure_is_non_destructive",
] as const;

const RECOVERY_ROLLBACK_UX_REQUIREMENTS = [
  "expired_challenge_recovery_visible",
  "revoked_device_recovery_visible",
  "lost_device_warning_visible",
  "rollback_to_disabled_documented",
  "token_rotation_retry_guidance",
  "destructive_actions_require_confirmation",
] as const;

const RELEASE_ARTIFACTS_REQUIREMENTS = [
  "signed_release_artifact",
  "ci_green",
  "negative_tests_green",
  "platform_security_reviewed",
  "telemetry_redaction_checked",
  "no_debug_token_export",
] as const;

const FORBIDDEN_CURRENT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_ux_evidence_plan",
  "local confirmation UX",
  "linked-device token decrypt UX",
  "recovery/rollback UX",
  "release-test artifacts",
  "no background approval",
  "no requester plaintext exposure",
  "rollback to challenge_submit_public/disabled",
  "no debug token export",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_ux_evidence_plan",
  "npm run check:token-bootstrap-native-ux-evidence-plan",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN=0",
  "local confirmation UX",
  "linked-device token decrypt UX",
  "recovery/rollback UX",
  "release-test artifacts",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeUxEvidenceComponent,
  status: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus,
  detail: string,
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category?: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory,
): DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue {
  return { component, status, detail, platform, category };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function hasValidIsoTimestamp(value: string): boolean {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === value;
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
  component: DeviceLifecycleTokenBootstrapNativeUxEvidenceComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evidenceBase(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  category: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory,
): DeviceLifecycleTokenBootstrapNativeUxEvidenceReference {
  return {
    design_ref: `native/${platform}/token-bootstrap/UX_ARTIFACTS.md`,
    implementation_ref: `native/${platform}/token-bootstrap/tokenBootstrapUxArtifacts.ts`,
    test_ref: `native/${platform}/token-bootstrap/__tests__/tokenBootstrapUxArtifacts.test.ts`,
    test_command: `npm run check:token-bootstrap-native-ux-artifacts -- ${platform} ${category}`,
    passed_at: "2026-05-23T00:00:00.000Z",
    artifact_ref: `native/${platform}/token-bootstrap/ux-artifact-set#${category}`,
    reviewed_by: "security-review",
  };
}

function referencePlatformEvidence(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence {
  return {
    platform,
    local_confirmation_ux: {
      ...evidenceBase(platform, "local_confirmation_ux"),
      challenge_context_visible: true,
      account_and_device_context_visible: true,
      biometric_or_device_credential_required: true,
      no_background_approval: true,
      cancellation_path_available: true,
      replay_warning_visible: true,
    },
    linked_device_decrypt_ux: {
      ...evidenceBase(platform, "linked_device_decrypt_ux"),
      target_device_context_visible: true,
      aad_context_validated_before_display: true,
      local_auth_before_decrypt: true,
      no_requester_plaintext_exposure: true,
      secure_storage_success_required: true,
      decrypt_failure_is_non_destructive: true,
    },
    recovery_rollback_ux: {
      ...evidenceBase(platform, "recovery_rollback_ux"),
      expired_challenge_recovery_visible: true,
      revoked_device_recovery_visible: true,
      lost_device_warning_visible: true,
      rollback_to_disabled_documented: true,
      token_rotation_retry_guidance: true,
      destructive_actions_require_confirmation: true,
    },
    release_artifacts: {
      ...evidenceBase(platform, "release_artifacts"),
      signed_release_artifact: true,
      ci_green: true,
      negative_tests_green: true,
      platform_security_reviewed: true,
      telemetry_redaction_checked: true,
      no_debug_token_export: true,
    },
  };
}

function evaluatePlanShape(
  plan: DeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  if (plan.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION) {
    issues.push(issue("plan", "plan_version_mismatch", "native UX evidence plan version mismatch"));
  }
  if (plan.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_KIND) {
    issues.push(issue("plan", "plan_kind_mismatch", "native UX evidence plan kind mismatch"));
  }
  if (!isNonEmptyString(plan.plan_name)) {
    issues.push(issue("plan", "plan_reference_missing", "plan_name must be non-empty"));
  }
  if (
    plan.current_public_mount_state !== "challenge_submit_public"
    || plan.current_issuance_mode !== "disabled"
    || plan.target_future_issuance_mode !== "enabled"
    || plan.required_implementation_evidence_status !== "ready"
    || plan.required_production_smoke_plan_status !== "production_issuance_smoke_plan_ready"
  ) {
    issues.push(issue(
      "plan",
      "invalid_target_state",
      "native UX evidence plan must keep production disabled and depend on ready evidence/smoke guards",
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  plan: DeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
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

function evaluateImplementationEvidence(
  evaluation: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "implementation-evidence",
      "implementation_evidence_missing",
      "native UX evidence plan requires implementation-evidence evaluation",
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

function evaluateProductionSmokePlan(
  evaluation: DeviceLifecycleTokenBootstrapProductionIssuanceSmokePlanEvaluation | undefined,
  plan: DeviceLifecycleTokenBootstrapNativeUxEvidencePlan,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "production-smoke-plan",
      "production_smoke_plan_missing",
      "native UX evidence plan requires production issuance smoke plan evaluation",
    ));
    return;
  }
  if (evaluation.status !== plan.required_production_smoke_plan_status) {
    issues.push(issue(
      "production-smoke-plan",
      "production_smoke_plan_not_ready",
      `production issuance smoke plan must be ${plan.required_production_smoke_plan_status}`,
    ));
  }
}

function evaluateReferenceFields(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory,
  evidence: DeviceLifecycleTokenBootstrapNativeUxEvidenceReference,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  for (const field of REFERENCE_FIELDS) {
    if (!isNonEmptyString(evidence[field])) {
      issues.push(issue(
        "native-ux-evidence",
        "evidence_reference_missing",
        `${category}.${field} must be a non-empty evidence reference`,
        platform,
        category,
      ));
    }
  }

  if (!isNonEmptyString(evidence.passed_at)) {
    issues.push(issue(
      "native-ux-evidence",
      "evidence_reference_missing",
      `${category}.passed_at must be a non-empty ISO timestamp`,
      platform,
      category,
    ));
  } else if (!hasValidIsoTimestamp(evidence.passed_at)) {
    issues.push(issue(
      "native-ux-evidence",
      "evidence_timestamp_invalid",
      `${category}.passed_at must be an ISO timestamp with millisecond precision and Z suffix`,
      platform,
      category,
    ));
  }
}

function evaluateRequiredFlags(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory,
  evidence: Record<string, unknown>,
  flags: readonly string[],
  status: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  for (const flag of flags) {
    if (evidence[flag] !== true) {
      issues.push(issue(
        "native-ux-evidence",
        status,
        `${category}.${flag} must be true before native token-bootstrap token issuance`,
        platform,
        category,
      ));
    }
  }
}

function evaluateCategoryEvidence(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapNativeUxEvidenceCategory,
  evidence: DeviceLifecycleTokenBootstrapNativeUxEvidenceReference | undefined,
  flags: readonly string[],
  status: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssueStatus,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  if (!evidence) {
    issues.push(issue(
      "native-ux-evidence",
      "evidence_missing",
      `${category} evidence is required`,
      platform,
      category,
    ));
    return;
  }
  evaluateReferenceFields(platform, category, evidence, issues);
  evaluateRequiredFlags(platform, category, evidence as unknown as Record<string, unknown>, flags, status, issues);
}

function evaluatePlatformEvidence(
  platformEvidence: DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "local_confirmation_ux",
    platformEvidence.local_confirmation_ux,
    LOCAL_CONFIRMATION_UX_REQUIREMENTS,
    "local_confirmation_ux_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "linked_device_decrypt_ux",
    platformEvidence.linked_device_decrypt_ux,
    LINKED_DEVICE_DECRYPT_UX_REQUIREMENTS,
    "linked_device_decrypt_ux_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "recovery_rollback_ux",
    platformEvidence.recovery_rollback_ux,
    RECOVERY_ROLLBACK_UX_REQUIREMENTS,
    "recovery_rollback_ux_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "release_artifacts",
    platformEvidence.release_artifacts,
    RELEASE_ARTIFACTS_REQUIREMENTS,
    "release_artifacts_requirement_missing",
    issues,
  );
}

function evaluatePlatformEvidenceSet(
  platformEvidence: readonly DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence[],
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  const seenPlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const availablePlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const evidence of platformEvidence) {
    const platform = evidence.platform;
    if (!isNativePlatform(platform)) {
      issues.push(issue(
        "native-ux-evidence",
        "unsupported_platform",
        `Unsupported native platform: ${platform}`,
        platform,
      ));
      continue;
    }

    if (seenPlatforms.has(platform)) {
      issues.push(issue(
        "native-ux-evidence",
        "duplicate_platform",
        `${platform} native UX evidence is duplicated`,
        platform,
      ));
      continue;
    }

    seenPlatforms.add(platform);
    availablePlatforms.add(platform);
    evaluatePlatformEvidence(evidence, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!availablePlatforms.has(platform)) {
      issues.push(issue(
        "native-ux-evidence",
        "platform_missing",
        `${platform} native UX evidence is required`,
        platform,
      ));
    }
  }
}

function evaluateRequiredMarkers(
  component: "contract-document" | "operations-runbook",
  source: string,
  markers: readonly string[],
  status: "contract_marker_missing" | "operations_marker_missing",
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  for (const marker of markers) {
    if (!source.includes(marker)) {
      issues.push(issue(component, status, `${component} must include ${marker}`));
    }
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-ux-evidence-plan"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the native UX evidence plan check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap native-ux-evidence-plan preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap native-ux-evidence-plan as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit native UX evidence plan preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap native UX evidence plan")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the native UX evidence plan preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan():
  DeviceLifecycleTokenBootstrapNativeUxEvidencePlan {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_KIND,
    plan_name: "reviewed-token-bootstrap-native-ux-evidence-plan",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    required_implementation_evidence_status: "ready",
    required_production_smoke_plan_status: "production_issuance_smoke_plan_ready",
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
  };
}

export function createDeviceLifecycleTokenBootstrapReferenceNativeUxEvidence():
  readonly DeviceLifecycleTokenBootstrapPlatformNativeUxEvidence[] {
  return [
    referencePlatformEvidence("android"),
    referencePlatformEvidence("ios"),
    referencePlatformEvidence("desktop"),
  ];
}

export function createDeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet():
  DeviceLifecycleTokenBootstrapNativeUxEvidenceFixtureSet {
  const plan = createDeviceLifecycleTokenBootstrapNativeUxEvidencePlan();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE_PLAN_FIXTURE_KIND,
    current_public_mount_state: plan.current_public_mount_state,
    current_issuance_mode: plan.current_issuance_mode,
    target_future_issuance_mode: plan.target_future_issuance_mode,
    required_implementation_evidence_status: plan.required_implementation_evidence_status,
    required_production_smoke_plan_status: plan.required_production_smoke_plan_status,
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_categories: [
      "local_confirmation_ux",
      "linked_device_decrypt_ux",
      "recovery_rollback_ux",
      "release_artifacts",
    ],
    required_reference_fields: [
      ...REFERENCE_FIELDS,
      "passed_at",
    ],
    required_local_confirmation_ux_flags: LOCAL_CONFIRMATION_UX_REQUIREMENTS,
    required_linked_device_decrypt_ux_flags: LINKED_DEVICE_DECRYPT_UX_REQUIREMENTS,
    required_recovery_rollback_ux_flags: RECOVERY_ROLLBACK_UX_REQUIREMENTS,
    required_release_artifacts_flags: RELEASE_ARTIFACTS_REQUIREMENTS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-ios-linked-device-decrypt-ux",
        expected_issue_statuses: ["evidence_missing"],
      },
      {
        name: "android-blank-ux-references",
        expected_issue_statuses: [
          "evidence_reference_missing",
          "evidence_reference_missing",
          "evidence_timestamp_invalid",
        ],
      },
      {
        name: "desktop-weak-ux-evidence",
        expected_issue_statuses: [
          "local_confirmation_ux_requirement_missing",
          "linked_device_decrypt_ux_requirement_missing",
          "recovery_rollback_ux_requirement_missing",
          "release_artifacts_requirement_missing",
        ],
      },
      {
        name: "unsupported-platform",
        expected_issue_statuses: [
          "unsupported_platform",
          "platform_missing",
        ],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeUxEvidencePlan(
  input: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanInput,
): DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeUxEvidenceIssue[] = [];

  evaluatePlanShape(input.plan, issues);

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, input.plan, issues);
  }

  evaluateImplementationEvidence(input.implementation_evidence_evaluation, input.plan, issues);
  evaluateProductionSmokePlan(input.production_smoke_plan_evaluation, input.plan, issues);
  evaluatePlatformEvidenceSet(input.platform_evidence, issues);

  const contractSource = requireSource(issues, "contract-document", input.sources.contract_document_source);
  if (contractSource) {
    evaluateRequiredMarkers(
      "contract-document",
      contractSource,
      input.plan.required_contract_markers,
      "contract_marker_missing",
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
    status: "native_ux_evidence_plan_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
