import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type {
  DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeUxEvidencePlan.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_KIND =
  "device-lifecycle-token-bootstrap-native-ux-artifact-set";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-ux-artifact-set-fixtures";

export type DeviceLifecycleTokenBootstrapNativeUxArtifactCategory =
  | "local_confirmation_ux"
  | "linked_device_decrypt_ux"
  | "recovery_rollback_ux"
  | "release_artifacts";

export type DeviceLifecycleTokenBootstrapNativeUxArtifactIssueStatus =
  | "artifact_set_version_mismatch"
  | "artifact_set_kind_mismatch"
  | "artifact_set_reference_missing"
  | "invalid_target_state"
  | "native_ux_evidence_plan_missing"
  | "native_ux_evidence_plan_not_ready"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "category_missing"
  | "artifact_reference_missing"
  | "artifact_path_invalid"
  | "artifact_source_missing"
  | "artifact_marker_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeUxArtifactComponent =
  | "artifact-set"
  | "native-ux-evidence-plan"
  | "current-public-server"
  | "platform-artifacts"
  | "design-artifact"
  | "implementation-artifact"
  | "test-artifact"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactIssue {
  component: DeviceLifecycleTokenBootstrapNativeUxArtifactComponent;
  status: DeviceLifecycleTokenBootstrapNativeUxArtifactIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  reference?: string;
  category?: DeviceLifecycleTokenBootstrapNativeUxArtifactCategory;
}

export interface DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences {
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  design_ref: string;
  implementation_ref: string;
  test_ref: string;
  categories: readonly DeviceLifecycleTokenBootstrapNativeUxArtifactCategory[];
}

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_KIND | string;
  artifact_set_name: string;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_native_ux_evidence_plan_status: "native_ux_evidence_plan_ready";
  platform_artifacts: readonly DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  required_design_markers: readonly string[];
  required_implementation_markers: readonly string[];
  required_test_markers: readonly string[];
  required_platform_markers: Readonly<Record<DeviceLifecycleTokenBootstrapNativePlatform, readonly string[]>>;
}

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
  artifact_sources: Readonly<Record<string, string | undefined>>;
}

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactSetInput {
  artifact_set: DeviceLifecycleTokenBootstrapNativeUxArtifactSet;
  sources: DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot;
  native_ux_evidence_plan_evaluation?: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation =
  | {
      status: "native_ux_artifacts_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapNativeUxArtifactIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_FIXTURE_KIND;
  current_public_mount_state: "challenge_submit_public";
  current_issuance_mode: "disabled";
  target_future_issuance_mode: "enabled";
  required_native_ux_evidence_plan_status: "native_ux_evidence_plan_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_categories: readonly DeviceLifecycleTokenBootstrapNativeUxArtifactCategory[];
  platform_artifact_refs: readonly DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  required_design_markers: readonly string[];
  required_implementation_markers: readonly string[];
  required_test_markers: readonly string[];
  required_platform_markers: Readonly<Record<DeviceLifecycleTokenBootstrapNativePlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeUxArtifactNegativeFixtureCase[];
}

const REQUIRED_CATEGORIES = [
  "local_confirmation_ux",
  "linked_device_decrypt_ux",
  "recovery_rollback_ux",
  "release_artifacts",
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
  "native_ux_artifact_set",
  "native_token_bootstrap_ux_artifact_set",
  "Android/iOS/desktop UX artifact files",
  "challenge_submit_public/disabled",
  "no public token issuance",
  "no silent signing",
  "no background approval",
  "no requester plaintext exposure",
  "rollback to challenge_submit_public/disabled",
  "no debug token export",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_ux_artifact_set",
  "npm run check:token-bootstrap-native-ux-artifacts",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS=0",
  "native_token_bootstrap_ux_artifact_set",
  "challenge_submit_public/disabled",
] as const;

const REQUIRED_DESIGN_MARKERS = [
  "native_token_bootstrap_ux_artifact_set",
  "local_confirmation_ux",
  "linked_device_decrypt_ux",
  "recovery_rollback_ux",
  "release_artifacts",
  "challenge_submit_public/disabled",
  "no public token issuance",
  "no silent signing",
  "no background approval",
  "local user presence",
  "no requester plaintext exposure",
  "rollback to challenge_submit_public/disabled",
  "no debug token export",
] as const;

const REQUIRED_IMPLEMENTATION_MARKERS = [
  "native_token_bootstrap_ux_artifact_set",
  "TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT",
  "local_confirmation_ux",
  "linked_device_decrypt_ux",
  "recovery_rollback_ux",
  "release_artifacts",
  "currentServerState: \"challenge_submit_public/disabled\"",
  "requiresLocalUserPresence: true",
  "signOnlyAfterLocalConfirmation: true",
  "requesterPlaintextToken: \"forbidden\"",
  "storeOnlyAfterAadValidation: true",
  "debugTokenExport: \"forbidden\"",
] as const;

const REQUIRED_TEST_MARKERS = [
  "native_token_bootstrap_ux_artifact_set",
  "assertNoSilentSigning",
  "assertNoBackgroundApproval",
  "assertRequesterNeverSeesPlaintextToken",
  "assertRollbackToDisabledState",
  "assertNoDebugTokenExport",
  "assertReleaseArtifactEvidence",
] as const;

const REQUIRED_PLATFORM_MARKERS: Readonly<Record<
  DeviceLifecycleTokenBootstrapNativePlatform,
  readonly string[]
>> = {
  android: [
    "Android Keystore",
    "BiometricPrompt",
    "native-local-auth",
  ],
  ios: [
    "iOS Keychain",
    "LAContext",
    "Secure Enclave when available",
  ],
  desktop: [
    "desktop OS credential vault",
    "Windows Hello",
    "macOS LocalAuthentication",
    "Linux explicit local confirmation",
  ],
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeUxArtifactComponent,
  status: DeviceLifecycleTokenBootstrapNativeUxArtifactIssueStatus,
  detail: string,
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string,
  reference?: string,
  category?: DeviceLifecycleTokenBootstrapNativeUxArtifactCategory,
): DeviceLifecycleTokenBootstrapNativeUxArtifactIssue {
  return { component, status, detail, platform, reference, category };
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

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
  component: DeviceLifecycleTokenBootstrapNativeUxArtifactComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function platformArtifactReferences(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences {
  return {
    platform,
    design_ref: `native/${platform}/token-bootstrap/UX_ARTIFACTS.md`,
    implementation_ref: `native/${platform}/token-bootstrap/tokenBootstrapUxArtifacts.ts`,
    test_ref: `native/${platform}/token-bootstrap/__tests__/tokenBootstrapUxArtifacts.test.ts`,
    categories: REQUIRED_CATEGORIES,
  };
}

function expectedReferenceSuffix(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  kind: "design" | "implementation" | "test",
): string {
  if (kind === "design") return `native/${platform}/token-bootstrap/UX_ARTIFACTS.md`;
  if (kind === "implementation") return `native/${platform}/token-bootstrap/tokenBootstrapUxArtifacts.ts`;
  return `native/${platform}/token-bootstrap/__tests__/tokenBootstrapUxArtifacts.test.ts`;
}

function isValidArtifactPath(
  reference: string,
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  kind: "design" | "implementation" | "test",
): boolean {
  if (!isNonEmptyString(reference)) return false;
  if (reference.includes("\\") || reference.startsWith("/") || reference.includes("..")) return false;
  if (/\.env(?:\..*)?$/i.test(reference)) return false;
  return reference === expectedReferenceSuffix(platform, kind);
}

function evaluateArtifactSetShape(
  artifactSet: DeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  if (artifactSet.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION) {
    issues.push(issue("artifact-set", "artifact_set_version_mismatch", "native UX artifact set version mismatch"));
  }
  if (artifactSet.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_KIND) {
    issues.push(issue("artifact-set", "artifact_set_kind_mismatch", "native UX artifact set kind mismatch"));
  }
  if (!isNonEmptyString(artifactSet.artifact_set_name)) {
    issues.push(issue("artifact-set", "artifact_set_reference_missing", "artifact_set_name must be non-empty"));
  }
  if (
    artifactSet.current_public_mount_state !== "challenge_submit_public"
    || artifactSet.current_issuance_mode !== "disabled"
    || artifactSet.target_future_issuance_mode !== "enabled"
    || artifactSet.required_native_ux_evidence_plan_status !== "native_ux_evidence_plan_ready"
  ) {
    issues.push(issue(
      "artifact-set",
      "invalid_target_state",
      "native UX artifact set must keep production disabled and depend on the ready native UX evidence plan",
    ));
  }
}

function evaluateNativeUxEvidencePlanDependency(
  evaluation: DeviceLifecycleTokenBootstrapNativeUxEvidencePlanEvaluation | undefined,
  artifactSet: DeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "native-ux-evidence-plan",
      "native_ux_evidence_plan_missing",
      "native UX artifacts require the native UX evidence plan guard",
    ));
    return;
  }

  if (evaluation.status !== artifactSet.required_native_ux_evidence_plan_status) {
    issues.push(issue(
      "native-ux-evidence-plan",
      "native_ux_evidence_plan_not_ready",
      `native UX evidence plan must be ${artifactSet.required_native_ux_evidence_plan_status}`,
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  artifactSet: DeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  for (const marker of artifactSet.forbidden_current_public_markers) {
    if (source.includes(marker)) {
      issues.push(issue(
        "current-public-server",
        "current_public_issuance_marker_forbidden",
        `current public server must not include runtime issuance marker: ${marker}`,
      ));
    }
  }
}

function evaluateCategories(
  artifact: DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  for (const category of REQUIRED_CATEGORIES) {
    if (!artifact.categories.includes(category)) {
      issues.push(issue(
        "platform-artifacts",
        "category_missing",
        `${artifact.platform} artifact set must include ${category}`,
        artifact.platform,
        undefined,
        category,
      ));
    }
  }
}

function evaluateArtifactReference(
  artifact: DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences,
  kind: "design" | "implementation" | "test",
  reference: string,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  if (!isNonEmptyString(reference)) {
    issues.push(issue(
      "platform-artifacts",
      "artifact_reference_missing",
      `${artifact.platform} ${kind} artifact reference is required`,
      artifact.platform,
    ));
    return;
  }

  if (!isNativePlatform(artifact.platform)) return;
  if (!isValidArtifactPath(reference, artifact.platform, kind)) {
    issues.push(issue(
      "platform-artifacts",
      "artifact_path_invalid",
      `${artifact.platform} ${kind} artifact must live at ${expectedReferenceSuffix(artifact.platform, kind)}`,
      artifact.platform,
      reference,
    ));
  }
}

function evaluateArtifactSource(
  artifact: DeviceLifecycleTokenBootstrapNativeUxPlatformArtifactReferences,
  component: "design-artifact" | "implementation-artifact" | "test-artifact",
  reference: string,
  source: string | undefined,
  markers: readonly string[],
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  if (!isNonEmptyString(source)) {
    issues.push(issue(
      component,
      "artifact_source_missing",
      `${reference} source is required`,
      artifact.platform,
      reference,
    ));
    return;
  }

  const requiredMarkers = isNativePlatform(artifact.platform)
    ? [...markers, ...REQUIRED_PLATFORM_MARKERS[artifact.platform]]
    : markers;
  for (const marker of requiredMarkers) {
    if (!source.includes(marker)) {
      issues.push(issue(
        component,
        "artifact_marker_missing",
        `${reference} must include marker: ${marker}`,
        artifact.platform,
        reference,
      ));
    }
  }
}

function evaluatePlatformArtifacts(
  artifactSet: DeviceLifecycleTokenBootstrapNativeUxArtifactSet,
  sources: DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  const seenPlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const availablePlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const artifact of artifactSet.platform_artifacts) {
    const platform = artifact.platform;
    if (!isNativePlatform(platform)) {
      issues.push(issue(
        "platform-artifacts",
        "unsupported_platform",
        `Unsupported native platform: ${platform}`,
        platform,
      ));
      continue;
    }

    if (seenPlatforms.has(platform)) {
      issues.push(issue(
        "platform-artifacts",
        "duplicate_platform",
        `${platform} native UX artifact set is duplicated`,
        platform,
      ));
      continue;
    }

    seenPlatforms.add(platform);
    availablePlatforms.add(platform);
    evaluateCategories(artifact, issues);
    evaluateArtifactReference(artifact, "design", artifact.design_ref, issues);
    evaluateArtifactReference(artifact, "implementation", artifact.implementation_ref, issues);
    evaluateArtifactReference(artifact, "test", artifact.test_ref, issues);
    evaluateArtifactSource(
      artifact,
      "design-artifact",
      artifact.design_ref,
      sources.artifact_sources[artifact.design_ref],
      artifactSet.required_design_markers,
      issues,
    );
    evaluateArtifactSource(
      artifact,
      "implementation-artifact",
      artifact.implementation_ref,
      sources.artifact_sources[artifact.implementation_ref],
      artifactSet.required_implementation_markers,
      issues,
    );
    evaluateArtifactSource(
      artifact,
      "test-artifact",
      artifact.test_ref,
      sources.artifact_sources[artifact.test_ref],
      artifactSet.required_test_markers,
      issues,
    );
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!availablePlatforms.has(platform)) {
      issues.push(issue(
        "platform-artifacts",
        "platform_missing",
        `${platform} native UX artifact set is required`,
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
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  for (const marker of markers) {
    if (!source.includes(marker)) {
      issues.push(issue(component, status, `${component} must include ${marker}`));
    }
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapNativeUxArtifactSetSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-ux-artifacts"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the native UX artifacts check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap native-ux-artifacts preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap native-ux-artifacts as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit native UX artifacts preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap native UX artifacts")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the native UX artifacts preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeUxArtifactSet():
  DeviceLifecycleTokenBootstrapNativeUxArtifactSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_KIND,
    artifact_set_name: "reviewed-token-bootstrap-native-ux-artifact-set",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    required_native_ux_evidence_plan_status: "native_ux_evidence_plan_ready",
    platform_artifacts: [
      platformArtifactReferences("android"),
      platformArtifactReferences("ios"),
      platformArtifactReferences("desktop"),
    ],
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    required_design_markers: REQUIRED_DESIGN_MARKERS,
    required_implementation_markers: REQUIRED_IMPLEMENTATION_MARKERS,
    required_test_markers: REQUIRED_TEST_MARKERS,
    required_platform_markers: REQUIRED_PLATFORM_MARKERS,
  };
}

export function createDeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet():
  DeviceLifecycleTokenBootstrapNativeUxArtifactFixtureSet {
  const artifactSet = createDeviceLifecycleTokenBootstrapNativeUxArtifactSet();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACT_SET_FIXTURE_KIND,
    current_public_mount_state: artifactSet.current_public_mount_state,
    current_issuance_mode: artifactSet.current_issuance_mode,
    target_future_issuance_mode: artifactSet.target_future_issuance_mode,
    required_native_ux_evidence_plan_status: artifactSet.required_native_ux_evidence_plan_status,
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_categories: REQUIRED_CATEGORIES,
    platform_artifact_refs: artifactSet.platform_artifacts,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    required_design_markers: REQUIRED_DESIGN_MARKERS,
    required_implementation_markers: REQUIRED_IMPLEMENTATION_MARKERS,
    required_test_markers: REQUIRED_TEST_MARKERS,
    required_platform_markers: REQUIRED_PLATFORM_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-desktop-test-artifact-source",
        expected_issue_statuses: ["artifact_source_missing"],
      },
      {
        name: "android-design-missing-marker",
        expected_issue_statuses: ["artifact_marker_missing"],
      },
      {
        name: "ios-bad-artifact-path",
        expected_issue_statuses: ["artifact_path_invalid"],
      },
      {
        name: "missing-native-ux-evidence-plan",
        expected_issue_statuses: ["native_ux_evidence_plan_missing"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeUxArtifactSet(
  input: DeviceLifecycleTokenBootstrapNativeUxArtifactSetInput,
): DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeUxArtifactIssue[] = [];

  evaluateArtifactSetShape(input.artifact_set, issues);
  evaluateNativeUxEvidencePlanDependency(
    input.native_ux_evidence_plan_evaluation,
    input.artifact_set,
    issues,
  );

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, input.artifact_set, issues);
  }

  evaluatePlatformArtifacts(input.artifact_set, input.sources, issues);

  const contractSource = requireSource(issues, "contract-document", input.sources.contract_document_source);
  if (contractSource) {
    evaluateRequiredMarkers(
      "contract-document",
      contractSource,
      input.artifact_set.required_contract_markers,
      "contract_marker_missing",
      issues,
    );
  }

  const operationsSource = requireSource(issues, "operations-runbook", input.sources.operations_runbook_source);
  if (operationsSource) {
    evaluateRequiredMarkers(
      "operations-runbook",
      operationsSource,
      input.artifact_set.required_operations_markers,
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
    status: "native_ux_artifacts_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
