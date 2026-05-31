import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type {
  DeviceLifecycleTokenBootstrapNativeUxArtifactCategory,
  DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeUxArtifactSet.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-ux-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-ux-harness-fixtures";

export type DeviceLifecycleTokenBootstrapNativeUxHarnessIssueStatus =
  | "harness_version_mismatch"
  | "harness_kind_mismatch"
  | "artifact_marker_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "native_ux_artifacts_missing"
  | "native_ux_artifacts_not_ready"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "category_missing"
  | "platform_signal_missing"
  | "local_confirmation_requirement_missing"
  | "linked_device_decrypt_requirement_missing"
  | "recovery_rollback_requirement_missing"
  | "release_artifacts_requirement_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeUxHarnessComponent =
  | "harness"
  | "native-ux-artifacts"
  | "current-public-server"
  | "platform-harness"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeUxHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeUxHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  category?: DeviceLifecycleTokenBootstrapNativeUxArtifactCategory;
}

export interface DeviceLifecycleTokenBootstrapNativeUxLocalConfirmationHarness {
  requiresLocalUserPresence: boolean;
  signOnlyAfterLocalConfirmation: boolean;
  noSilentSigning: boolean;
  noBackgroundApproval: boolean;
  challengeContextVisible: boolean;
  replayWarningVisible: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeUxLinkedDeviceDecryptHarness {
  requesterPlaintextToken: "forbidden" | "allowed";
  storeOnlyAfterAadValidation: boolean;
  localAuthBeforeDecrypt: boolean;
  targetDeviceOnly: boolean;
  decryptFailureIsNonDestructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeUxRecoveryRollbackHarness {
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  destructiveActionsRequireConfirmation: boolean;
  expiredChallengeRecoveryVisible: boolean;
  revokedDeviceRecoveryVisible: boolean;
  lostDeviceWarningVisible: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeUxReleaseArtifactsHarness {
  signedReleaseArtifactRequired: boolean;
  releaseTestArtifactsRequired: boolean;
  telemetryRedactionRequired: boolean;
  debugTokenExport: "forbidden" | "allowed";
  negativeTestsRequired: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_KIND | string;
  artifact: "native_token_bootstrap_ux_artifact_set" | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  categories: readonly DeviceLifecycleTokenBootstrapNativeUxArtifactCategory[];
  platformSignals: readonly string[];
  localConfirmation: DeviceLifecycleTokenBootstrapNativeUxLocalConfirmationHarness;
  linkedDeviceDecrypt: DeviceLifecycleTokenBootstrapNativeUxLinkedDeviceDecryptHarness;
  recoveryRollback: DeviceLifecycleTokenBootstrapNativeUxRecoveryRollbackHarness;
  releaseArtifacts: DeviceLifecycleTokenBootstrapNativeUxReleaseArtifactsHarness;
}

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessInput {
  harnesses: readonly DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeUxHarnessSourceSnapshot;
  native_ux_artifacts_evaluation?: DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation =
  | {
      status: "native_ux_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapNativeUxHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_FIXTURE_KIND;
  required_native_ux_artifacts_status: "native_ux_artifacts_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_categories: readonly DeviceLifecycleTokenBootstrapNativeUxArtifactCategory[];
  required_platform_signals: Readonly<Record<DeviceLifecycleTokenBootstrapNativePlatform, readonly string[]>>;
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeUxHarnessNegativeFixtureCase[];
}

const REQUIRED_CATEGORIES = [
  "local_confirmation_ux",
  "linked_device_decrypt_ux",
  "recovery_rollback_ux",
  "release_artifacts",
] as const;

const REQUIRED_PLATFORM_SIGNALS: Readonly<Record<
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
  "native_ux_harness",
  "native_token_bootstrap_ux_harness",
  "runnable Android/iOS/desktop UX harness declarations",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_ux_harness",
  "npm run check:token-bootstrap-native-ux-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS=0",
  "native_token_bootstrap_ux_harness",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeUxHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeUxHarnessIssueStatus,
  detail: string,
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category?: DeviceLifecycleTokenBootstrapNativeUxArtifactCategory,
): DeviceLifecycleTokenBootstrapNativeUxHarnessIssue {
  return { component, status, detail, platform, category };
}

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeUxHarnessComponent,
  source: string | undefined,
): string | null {
  if (typeof source === "string" && source.length > 0) return source;
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function platformHarness(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_KIND,
    artifact: "native_token_bootstrap_ux_artifact_set",
    platform,
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    categories: REQUIRED_CATEGORIES,
    platformSignals: REQUIRED_PLATFORM_SIGNALS[platform],
    localConfirmation: {
      requiresLocalUserPresence: true,
      signOnlyAfterLocalConfirmation: true,
      noSilentSigning: true,
      noBackgroundApproval: true,
      challengeContextVisible: true,
      replayWarningVisible: true,
    },
    linkedDeviceDecrypt: {
      requesterPlaintextToken: "forbidden",
      storeOnlyAfterAadValidation: true,
      localAuthBeforeDecrypt: true,
      targetDeviceOnly: true,
      decryptFailureIsNonDestructive: true,
    },
    recoveryRollback: {
      rollbackTargetState: "challenge_submit_public/disabled",
      destructiveActionsRequireConfirmation: true,
      expiredChallengeRecoveryVisible: true,
      revokedDeviceRecoveryVisible: true,
      lostDeviceWarningVisible: true,
    },
    releaseArtifacts: {
      signedReleaseArtifactRequired: true,
      releaseTestArtifactsRequired: true,
      telemetryRedactionRequired: true,
      debugTokenExport: "forbidden",
      negativeTestsRequired: true,
    },
  };
}

function evaluateNativeUxArtifactsDependency(
  evaluation: DeviceLifecycleTokenBootstrapNativeUxArtifactSetEvaluation | undefined,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  if (!evaluation) {
    issues.push(issue(
      "native-ux-artifacts",
      "native_ux_artifacts_missing",
      "native UX harness requires the native UX artifact-set guard",
    ));
    return;
  }

  if (evaluation.status !== "native_ux_artifacts_ready") {
    issues.push(issue(
      "native-ux-artifacts",
      "native_ux_artifacts_not_ready",
      "native UX artifact-set evaluation must be native_ux_artifacts_ready",
    ));
  }
}

function evaluateCurrentPublicSource(
  source: string,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
    if (source.includes(marker)) {
      issues.push(issue(
        "current-public-server",
        "current_public_issuance_marker_forbidden",
        `current public server must not include runtime issuance marker: ${marker}`,
      ));
    }
  }
}

function evaluateHarnessShape(
  harness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  if (harness.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION) {
    issues.push(issue("platform-harness", "harness_version_mismatch", "native UX harness version mismatch", harness.platform));
  }
  if (harness.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_KIND) {
    issues.push(issue("platform-harness", "harness_kind_mismatch", "native UX harness kind mismatch", harness.platform));
  }
  if (harness.artifact !== "native_token_bootstrap_ux_artifact_set") {
    issues.push(issue("platform-harness", "artifact_marker_mismatch", "native UX harness must point at artifact set", harness.platform));
  }
  if (harness.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue(
      "platform-harness",
      "invalid_current_state",
      "native UX harness must remain scoped to challenge_submit_public/disabled",
      harness.platform,
    ));
  }
  if (harness.publicTokenIssuance !== "disabled") {
    issues.push(issue(
      "platform-harness",
      "public_issuance_enabled",
      "native UX harness must not enable public token issuance",
      harness.platform,
    ));
  }
  if (harness.networkAccess !== "forbidden" || harness.productionMutation !== "forbidden") {
    issues.push(issue(
      "platform-harness",
      "network_or_mutation_allowed",
      "native UX harness must run without network access or production mutation",
      harness.platform,
    ));
  }
}

function evaluateCategories(
  harness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  for (const category of REQUIRED_CATEGORIES) {
    if (!harness.categories.includes(category)) {
      issues.push(issue(
        "platform-harness",
        "category_missing",
        `${harness.platform} harness must include ${category}`,
        harness.platform,
        category,
      ));
    }
  }
}

function evaluatePlatformSignals(
  harness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  if (!isNativePlatform(harness.platform)) return;

  for (const signal of REQUIRED_PLATFORM_SIGNALS[harness.platform]) {
    if (!harness.platformSignals.includes(signal)) {
      issues.push(issue(
        "platform-harness",
        "platform_signal_missing",
        `${harness.platform} harness must include platform signal: ${signal}`,
        harness.platform,
      ));
    }
  }
}

function evaluateUxRequirements(
  harness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  const local = harness.localConfirmation;
  if (
    !local?.requiresLocalUserPresence
    || !local.signOnlyAfterLocalConfirmation
    || !local.noSilentSigning
    || !local.noBackgroundApproval
    || !local.challengeContextVisible
    || !local.replayWarningVisible
  ) {
    issues.push(issue(
      "platform-harness",
      "local_confirmation_requirement_missing",
      "local confirmation harness must prove fresh visible local confirmation before signing",
      harness.platform,
      "local_confirmation_ux",
    ));
  }

  const decrypt = harness.linkedDeviceDecrypt;
  if (
    decrypt?.requesterPlaintextToken !== "forbidden"
    || !decrypt.storeOnlyAfterAadValidation
    || !decrypt.localAuthBeforeDecrypt
    || !decrypt.targetDeviceOnly
    || !decrypt.decryptFailureIsNonDestructive
  ) {
    issues.push(issue(
      "platform-harness",
      "linked_device_decrypt_requirement_missing",
      "linked-device decrypt harness must forbid requester plaintext and require local target decrypt",
      harness.platform,
      "linked_device_decrypt_ux",
    ));
  }

  const recovery = harness.recoveryRollback;
  if (
    recovery?.rollbackTargetState !== "challenge_submit_public/disabled"
    || !recovery.destructiveActionsRequireConfirmation
    || !recovery.expiredChallengeRecoveryVisible
    || !recovery.revokedDeviceRecoveryVisible
    || !recovery.lostDeviceWarningVisible
  ) {
    issues.push(issue(
      "platform-harness",
      "recovery_rollback_requirement_missing",
      "recovery rollback harness must preserve disabled rollback and visible recovery paths",
      harness.platform,
      "recovery_rollback_ux",
    ));
  }

  const release = harness.releaseArtifacts;
  if (
    !release?.signedReleaseArtifactRequired
    || !release.releaseTestArtifactsRequired
    || !release.telemetryRedactionRequired
    || release.debugTokenExport !== "forbidden"
    || !release.negativeTestsRequired
  ) {
    issues.push(issue(
      "platform-harness",
      "release_artifacts_requirement_missing",
      "release artifact harness must require signed release evidence, negative tests, and no debug token export",
      harness.platform,
      "release_artifacts",
    ));
  }
}

function evaluateHarnessSet(
  harnesses: readonly DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  const seenPlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const availablePlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const harness of harnesses) {
    if (!isNativePlatform(harness.platform)) {
      issues.push(issue(
        "platform-harness",
        "unsupported_platform",
        `Unsupported native UX harness platform: ${harness.platform}`,
        harness.platform,
      ));
      continue;
    }

    if (seenPlatforms.has(harness.platform)) {
      issues.push(issue(
        "platform-harness",
        "duplicate_platform",
        `${harness.platform} native UX harness is duplicated`,
        harness.platform,
      ));
      continue;
    }

    seenPlatforms.add(harness.platform);
    availablePlatforms.add(harness.platform);
    evaluateHarnessShape(harness, issues);
    evaluateCategories(harness, issues);
    evaluatePlatformSignals(harness, issues);
    evaluateUxRequirements(harness, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!availablePlatforms.has(platform)) {
      issues.push(issue(
        "platform-harness",
        "platform_missing",
        `${platform} native UX harness is required`,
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
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  for (const marker of markers) {
    if (!source.includes(marker)) {
      issues.push(issue(component, status, `${component} must include ${marker}`));
    }
  }
}

function evaluatePreflightWiring(
  sources: DeviceLifecycleTokenBootstrapNativeUxHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[],
): void {
  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-ux-harness"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verification must run the native UX harness check",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource && !ciSource.includes("Run token bootstrap native-ux-harness preflight")) {
    issues.push(issue(
      "ci-workflow",
      "ci_preflight_missing",
      "CI must expose token-bootstrap native-ux-harness as a named preflight",
    ));
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must keep the explicit native UX harness preflight override",
      ));
    }
    if (!deploySource.includes("Checking token-bootstrap native UX harness")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy must run the native UX harness preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses():
  readonly DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration[] {
  return [
    platformHarness("android"),
    platformHarness("ios"),
    platformHarness("desktop"),
  ];
}

export function createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS_FIXTURE_KIND,
    required_native_ux_artifacts_status: "native_ux_artifacts_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_categories: REQUIRED_CATEGORIES,
    required_platform_signals: REQUIRED_PLATFORM_SIGNALS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-desktop-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-background-approval",
        expected_issue_statuses: ["local_confirmation_requirement_missing"],
      },
      {
        name: "ios-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "desktop-network-mutation",
        expected_issue_statuses: ["network_or_mutation_allowed"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(
  input: DeviceLifecycleTokenBootstrapNativeUxHarnessInput,
): DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeUxHarnessIssue[] = [];

  evaluateNativeUxArtifactsDependency(input.native_ux_artifacts_evaluation, issues);

  const currentPublicSource = requireSource(
    issues,
    "current-public-server",
    input.sources.current_public_server_source,
  );
  if (currentPublicSource) {
    evaluateCurrentPublicSource(currentPublicSource, issues);
  }

  evaluateHarnessSet(input.harnesses, issues);

  const contractSource = requireSource(issues, "contract-document", input.sources.contract_document_source);
  if (contractSource) {
    evaluateRequiredMarkers(
      "contract-document",
      contractSource,
      REQUIRED_CONTRACT_MARKERS,
      "contract_marker_missing",
      issues,
    );
  }

  const operationsSource = requireSource(issues, "operations-runbook", input.sources.operations_runbook_source);
  if (operationsSource) {
    evaluateRequiredMarkers(
      "operations-runbook",
      operationsSource,
      REQUIRED_OPERATIONS_MARKERS,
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
    status: "native_ux_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
