import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import {
  createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration,
  type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeProtocolAdapters.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-prototype";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-prototype-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState =
  | "challenge_context_review"
  | "platform_local_auth_prompt"
  | "explicit_approve_or_cancel"
  | "signed_envelope_ready_local_only"
  | "encrypted_delivery_preview"
  | "rollback_to_disabled";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState =
  | "idle_disabled"
  | "challenge_loaded_readonly"
  | "awaiting_local_confirmation"
  | "local_confirmation_approved"
  | "signing_envelope_local_only"
  | "awaiting_encrypted_delivery"
  | "rollback_to_disabled";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPolicy {
  requiresFreshUserGesture: boolean;
  requiresPlatformLocalAuth: boolean;
  showsAccountId: boolean;
  showsApprovingDeviceId: boolean;
  showsRequesterDeviceId: boolean;
  showsChallengeFingerprint: boolean;
  replayWarningVisible: boolean;
  cancelIsNonDestructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSigningGate {
  signOnlyAfterLocalConfirmation: boolean;
  noBackgroundSigning: boolean;
  noAutoApprove: boolean;
  noPublicTokenIssuance: boolean;
  noPlaintextRequesterToken: boolean;
  envelopeStaysLocalUntilSubmitReview: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationTelemetryPolicy {
  noPlaintextTokenLogs: boolean;
  noAccountIdInTelemetry: boolean;
  noDeviceIdInTelemetry: boolean;
  noChallengeBodyInTelemetry: boolean;
  noSignatureMaterialInTelemetry: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRollbackPolicy {
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  approveCancelReturnsToReview: boolean;
  expiredChallengeIsRecoverable: boolean;
  revokedDeviceIsRecoverable: boolean;
  failedLocalAuthIsNonDestructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  prototypeName: string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  protocolAdapter: DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration;
  screenStates: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState[];
  sdkStates: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState[];
  localConfirmation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPolicy;
  signingGate: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSigningGate;
  telemetry: DeviceLifecycleTokenBootstrapNativeLocalConfirmationTelemetryPolicy;
  rollback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRollbackPolicy;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssueStatus =
  | "prototype_version_mismatch"
  | "prototype_kind_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_protocol_adapters_missing"
  | "native_protocol_adapters_not_ready"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "adapter_mismatch"
  | "screen_state_missing"
  | "sdk_state_missing"
  | "local_confirmation_policy_missing"
  | "signing_gate_missing"
  | "telemetry_redaction_missing"
  | "rollback_policy_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeComponent =
  | "local-confirmation-prototype"
  | "native-protocol-adapters"
  | "current-public-server"
  | "platform-prototype"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeInput {
  prototypes: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeSourceSnapshot;
  native_protocol_adapters_evaluation?: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation =
  | {
      status: "native_local_confirmation_prototype_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_FIXTURE_KIND;
  required_native_protocol_adapters_status: "native_protocol_adapters_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_screen_states: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState[];
  required_sdk_states: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeNegativeFixtureCase[];
}

const REQUIRED_SCREEN_STATES = [
  "challenge_context_review",
  "platform_local_auth_prompt",
  "explicit_approve_or_cancel",
  "signed_envelope_ready_local_only",
  "encrypted_delivery_preview",
  "rollback_to_disabled",
] as const;

const REQUIRED_SDK_STATES = [
  "idle_disabled",
  "challenge_loaded_readonly",
  "awaiting_local_confirmation",
  "local_confirmation_approved",
  "signing_envelope_local_only",
  "awaiting_encrypted_delivery",
  "rollback_to_disabled",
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
  "native_local_confirmation_prototype",
  "platform-local native token-bootstrap prototype screen/SDK harness",
  "local confirmation flow",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_prototype",
  "npm run check:token-bootstrap-native-local-confirmation-prototype",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE=0",
  "platform-local native token-bootstrap prototype screen/SDK harness",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local confirmation prototype checks`));
    return null;
  }
  return source;
}

function missingRequired(actual: readonly string[], required: readonly string[]): string[] {
  return required.filter((entry) => !actual.includes(entry));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[],
) {
  if (!input.native_protocol_adapters_evaluation) {
    issues.push(issue(
      "native-protocol-adapters",
      "native_protocol_adapters_missing",
      "native local confirmation prototypes must depend on native protocol adapters readiness",
    ));
    return;
  }

  if (input.native_protocol_adapters_evaluation.status !== "native_protocol_adapters_ready") {
    issues.push(issue(
      "native-protocol-adapters",
      "native_protocol_adapters_not_ready",
      "native protocol adapters must be ready before local confirmation prototypes are accepted",
    ));
  }
}

function evaluatePrototype(
  prototype: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration,
  expectedAdapter: DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration | undefined,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[],
) {
  if (prototype.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION) {
    issues.push(issue("platform-prototype", "prototype_version_mismatch", "native local confirmation prototype version mismatch", { platform: prototype.platform }));
  }
  if (prototype.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_KIND) {
    issues.push(issue("platform-prototype", "prototype_kind_mismatch", "native local confirmation prototype kind mismatch", { platform: prototype.platform }));
  }
  if (prototype.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-prototype", "invalid_current_state", "native local confirmation prototype must remain scoped to disabled public bootstrap state", { platform: prototype.platform }));
  }
  if (prototype.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-prototype", "public_issuance_enabled", "native local confirmation prototype must not enable public token issuance", { platform: prototype.platform }));
  }
  if (prototype.networkAccess !== "forbidden" || prototype.productionMutation !== "forbidden") {
    issues.push(issue("platform-prototype", "network_or_mutation_allowed", "native local confirmation prototype must not allow network access or production mutation", { platform: prototype.platform }));
  }
  if (prototype.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-prototype", "persistent_storage_write_allowed", "native local confirmation prototype must not write persistent platform storage", { platform: prototype.platform }));
  }
  if (JSON.stringify(prototype.protocolAdapter) !== JSON.stringify(expectedAdapter)) {
    issues.push(issue("platform-prototype", "adapter_mismatch", "native local confirmation prototype must bind to the checked platform protocol adapter", { platform: prototype.platform }));
  }

  for (const state of missingRequired(prototype.screenStates, REQUIRED_SCREEN_STATES)) {
    issues.push(issue("platform-prototype", "screen_state_missing", `native local confirmation prototype is missing screen state ${state}`, { platform: prototype.platform, ref: state }));
  }
  for (const state of missingRequired(prototype.sdkStates, REQUIRED_SDK_STATES)) {
    issues.push(issue("platform-prototype", "sdk_state_missing", `native local confirmation prototype is missing SDK state ${state}`, { platform: prototype.platform, ref: state }));
  }

  const local = prototype.localConfirmation;
  if (
    !local?.requiresFreshUserGesture
    || !local.requiresPlatformLocalAuth
    || !local.showsAccountId
    || !local.showsApprovingDeviceId
    || !local.showsRequesterDeviceId
    || !local.showsChallengeFingerprint
    || !local.replayWarningVisible
    || !local.cancelIsNonDestructive
  ) {
    issues.push(issue(
      "platform-prototype",
      "local_confirmation_policy_missing",
      "native local confirmation prototype must show challenge context and require fresh local user presence",
      { platform: prototype.platform },
    ));
  }

  const signing = prototype.signingGate;
  if (
    !signing?.signOnlyAfterLocalConfirmation
    || !signing.noBackgroundSigning
    || !signing.noAutoApprove
    || !signing.noPublicTokenIssuance
    || !signing.noPlaintextRequesterToken
    || !signing.envelopeStaysLocalUntilSubmitReview
  ) {
    issues.push(issue(
      "platform-prototype",
      "signing_gate_missing",
      "native local confirmation prototype must gate signing after local confirmation and keep envelopes local-only",
      { platform: prototype.platform },
    ));
  }

  const telemetry = prototype.telemetry;
  if (
    !telemetry?.noPlaintextTokenLogs
    || !telemetry.noAccountIdInTelemetry
    || !telemetry.noDeviceIdInTelemetry
    || !telemetry.noChallengeBodyInTelemetry
    || !telemetry.noSignatureMaterialInTelemetry
  ) {
    issues.push(issue(
      "platform-prototype",
      "telemetry_redaction_missing",
      "native local confirmation prototype must keep token, account, device, challenge, and signature material out of telemetry",
      { platform: prototype.platform },
    ));
  }

  const rollback = prototype.rollback;
  if (
    rollback?.rollbackTargetState !== "challenge_submit_public/disabled"
    || !rollback.approveCancelReturnsToReview
    || !rollback.expiredChallengeIsRecoverable
    || !rollback.revokedDeviceIsRecoverable
    || !rollback.failedLocalAuthIsNonDestructive
  ) {
    issues.push(issue(
      "platform-prototype",
      "rollback_policy_missing",
      "native local confirmation prototype must rollback safely to disabled public bootstrap state",
      { platform: prototype.platform },
    ));
  }
}

function evaluatePrototypes(
  prototypes: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const expectedAdapters = new Map(
    createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters().map((adapter) => [adapter.platform, adapter]),
  );

  for (const prototype of prototypes) {
    if (!isNativePlatform(prototype.platform)) {
      issues.push(issue(
        "platform-prototype",
        "unsupported_platform",
        `unsupported native local confirmation prototype platform: ${prototype.platform}`,
        { platform: prototype.platform },
      ));
      continue;
    }

    if (seen.has(prototype.platform)) {
      issues.push(issue(
        "platform-prototype",
        "duplicate_platform",
        `duplicate native local confirmation prototype platform: ${prototype.platform}`,
        { platform: prototype.platform },
      ));
    }
    seen.add(prototype.platform);
    evaluatePrototype(prototype, expectedAdapters.get(prototype.platform), issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue(
        "platform-prototype",
        "platform_missing",
        `native local confirmation prototypes must include ${platform}`,
        { platform },
      ));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[],
) {
  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue(
          "current-public-server",
          "current_public_issuance_marker_forbidden",
          `current public server source must not include runtime issuance marker ${marker}`,
          { ref: marker },
        ));
      }
    }
  }

  const contractSource = requireSource(issues, "contract-document", sources.contract_document_source);
  if (contractSource) {
    for (const marker of REQUIRED_CONTRACT_MARKERS) {
      if (!contractSource.includes(marker)) {
        issues.push(issue("contract-document", "contract_marker_missing", `contract document must include ${marker}`, { ref: marker }));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue("operations-runbook", "operations_marker_missing", `operations runbook must include ${marker}`, { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-prototype"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap native local-confirmation prototype preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-prototype preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap native-local-confirmation-prototype as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-prototype")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap native local-confirmation prototype preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose native local-confirmation prototype emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-prototype")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap native local-confirmation prototype preflight",
      ));
    }
  }
}

function prototypeForPlatform(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  adapter: DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_KIND,
    platform,
    prototypeName: `phantom-${platform}-token-bootstrap-local-confirmation-prototype`,
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    protocolAdapter: adapter,
    screenStates: REQUIRED_SCREEN_STATES,
    sdkStates: REQUIRED_SDK_STATES,
    localConfirmation: {
      requiresFreshUserGesture: true,
      requiresPlatformLocalAuth: true,
      showsAccountId: true,
      showsApprovingDeviceId: true,
      showsRequesterDeviceId: true,
      showsChallengeFingerprint: true,
      replayWarningVisible: true,
      cancelIsNonDestructive: true,
    },
    signingGate: {
      signOnlyAfterLocalConfirmation: true,
      noBackgroundSigning: true,
      noAutoApprove: true,
      noPublicTokenIssuance: true,
      noPlaintextRequesterToken: true,
      envelopeStaysLocalUntilSubmitReview: true,
    },
    telemetry: {
      noPlaintextTokenLogs: true,
      noAccountIdInTelemetry: true,
      noDeviceIdInTelemetry: true,
      noChallengeBodyInTelemetry: true,
      noSignatureMaterialInTelemetry: true,
    },
    rollback: {
      rollbackTargetState: "challenge_submit_public/disabled",
      approveCancelReturnsToReview: true,
      expiredChallengeIsRecoverable: true,
      revokedDeviceIsRecoverable: true,
      failedLocalAuthIsNonDestructive: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration[] {
  const adapters = new Map(
    createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters().map((adapter) => [adapter.platform, adapter]),
  );

  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) =>
    prototypeForPlatform(platform, adapters.get(platform)!),
  );
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE_FIXTURE_KIND,
    required_native_protocol_adapters_status: "native_protocol_adapters_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_screen_states: REQUIRED_SCREEN_STATES,
    required_sdk_states: REQUIRED_SDK_STATES,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-ios-prototype",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-background-signing",
        expected_issue_statuses: ["signing_gate_missing"],
      },
      {
        name: "ios-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "desktop-telemetry-leak",
        expected_issue_statuses: ["telemetry_redaction_missing"],
      },
      {
        name: "native-protocol-adapters-not-ready",
        expected_issue_statuses: ["native_protocol_adapters_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePrototypes(input.prototypes, issues);
  evaluateSources(input.sources, issues);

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
    status: "native_local_confirmation_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
