import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase {
  caseIndex: number;
  caseName: string;
  sourceReplayCaseIndex: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase["callback"] | string;
  phase: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase["phase"] | string;
  facadeMethod: string;
  failureTrigger: string;
  expectedLocalState: string;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  retryPolicy: string;
  localOnly: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  submitBlocked: boolean;
  mutationBlocked: boolean;
  tokenIssuanceBlocked: boolean;
  tokenMaterialRedacted: boolean;
  telemetryRedacted: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessBindings {
  replayHarnessSourceFile: string;
  failureRollbackHarnessSourceFile: string;
  sharedFailureRollbackHarnessRef: string;
  replayHarnessRef: string;
  callbackInterface: string;
  rollbackContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessGuards {
  replayIdempotencyHarnessRequired: boolean;
  failureCasesMirrorReplayCallbacks: boolean;
  rollbackTargetsPinned: boolean;
  localInProcessOnly: boolean;
  rollbackRequired: boolean;
  rollbackIdempotent: boolean;
  submitBlocked: boolean;
  mutationBlocked: boolean;
  tokenIssuanceBlocked: boolean;
  tokenMaterialRedacted: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noPlaintextLifecycleToken: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramBridgeAuth: boolean;
  noBackgroundSigning: boolean;
  noAutoApproval: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_failure_rollback_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  replayHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration;
  failureCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase[];
  forbiddenFailureActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssueStatus =
  | "failure_rollback_harness_version_mismatch"
  | "failure_rollback_harness_kind_mismatch"
  | "failure_rollback_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_replay_idempotency_harness_missing"
  | "native_local_confirmation_bridge_api_replay_idempotency_harness_not_ready"
  | "replay_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "failure_case_missing"
  | "failure_case_order_mismatch"
  | "failure_case_local_only_missing"
  | "rollback_target_mismatch"
  | "failure_policy_mismatch"
  | "failure_submit_present"
  | "failure_mutation_present"
  | "failure_token_issuance_present"
  | "failure_token_material_present"
  | "source_file_missing"
  | "binding_missing"
  | "failure_rollback_guard_missing"
  | "source_missing"
  | "failure_source_marker_missing"
  | "failure_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessComponent =
  | "bridge-api-failure-rollback-harness"
  | "native-local-confirmation-bridge-api-replay-idempotency-harness"
  | "platform-failure-rollback-harness"
  | "failure-rollback-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessSourceSnapshot {
  current_public_server_source?: string;
  failure_rollback_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessInput {
  failureRollbackHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_replay_idempotency_harness_status:
    "native_local_confirmation_bridge_api_replay_idempotency_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_replay_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase[];
  required_failure_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase[];
  forbidden_failure_actions: readonly string[];
  required_source_files: readonly string[];
  required_failure_source_markers: readonly string[];
  forbidden_failure_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessNegativeCase[];
}

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
] as const;

const REQUIRED_REPLAY_CASES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet()
    .required_replay_cases;

function replayCase(sourceReplayCaseIndex: number): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase {
  return REQUIRED_REPLAY_CASES.find((caseItem) => caseItem.index === sourceReplayCaseIndex)!;
}

function failureCase(
  caseIndex: number,
  sourceReplayCaseIndex: number,
  caseName: string,
  failureTrigger: string,
  expectedLocalState: string,
  retryPolicy: string,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase {
  const source = replayCase(sourceReplayCaseIndex);
  return {
    caseIndex,
    caseName,
    sourceReplayCaseIndex,
    callback: source.callback,
    phase: source.phase,
    facadeMethod: source.facadeMethod,
    failureTrigger,
    expectedLocalState,
    rollbackTargetState: "challenge_submit_public/disabled",
    retryPolicy,
    localOnly: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    submitBlocked: true,
    mutationBlocked: true,
    tokenIssuanceBlocked: true,
    tokenMaterialRedacted: true,
    telemetryRedacted: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  };
}

const REQUIRED_FAILURE_CASES = [
  failureCase(1, 1, "challenge_read_stale_or_missing", "challenge_lookup_missing_or_stale", "error_challenge_unavailable_rollback_ready", "reload_challenge_before_retry"),
  failureCase(2, 2, "screen_review_user_cancel", "user_cancel_before_local_auth", "cancelled_before_local_auth_rollback_ready", "user_may_retry_from_disabled"),
  failureCase(3, 3, "sdk_load_challenge_failure", "readonly_challenge_ref_missing", "error_sdk_challenge_load_rollback_ready", "sdk_must_reload_challenge"),
  failureCase(4, 4, "platform_local_auth_cancel", "platform_local_auth_cancel", "local_auth_cancelled_rollback_ready", "fresh_platform_auth_required"),
  failureCase(5, 4, "platform_local_auth_timeout", "platform_local_auth_timeout", "local_auth_timeout_rollback_ready", "fresh_platform_auth_required"),
  failureCase(6, 5, "screen_local_auth_result_rejected", "confirmation_nonce_hash_mismatch", "screen_local_auth_rejected_rollback_ready", "restart_local_confirmation"),
  failureCase(7, 6, "sdk_local_auth_result_rejected", "local_auth_result_ref_invalid", "sdk_local_auth_rejected_rollback_ready", "restart_local_confirmation"),
  failureCase(8, 7, "explicit_approval_cancel", "explicit_approval_false", "explicit_approval_cancelled_rollback_ready", "user_may_retry_from_disabled"),
  failureCase(9, 8, "local_only_signing_preview_failure", "signing_key_unavailable_or_user_presence_lost", "local_signing_preview_failed_rollback_ready", "fresh_platform_auth_required"),
  failureCase(10, 9, "encrypted_delivery_preview_failure", "target_device_public_key_unavailable", "encrypted_delivery_preview_failed_rollback_ready", "reload_challenge_before_retry"),
  failureCase(11, 10, "rollback_after_failure", "rollback_callback_after_any_failure", "disabled_state_restored", "idempotent_disabled_state"),
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase[];

const FORBIDDEN_FAILURE_ACTIONS = [
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "issue_challenge",
  "network_request",
  "production_mutation",
  "persistent_storage_write",
  "background_signing",
  "auto_approve",
  "render_plaintext_token",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
] as const;

const REQUIRED_FAILURE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_failure_rollback_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS",
  "typed_bridge_api_failure_rollback_harness",
  "failure_rollback_cases",
  "replay_idempotency_harness_required",
  "rollback_required",
  "rollback_idempotent",
  "submit_blocked",
  "mutation_blocked",
  "token_issuance_blocked",
  "token_material_redacted",
  "challenge_submit_public/disabled",
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
  "no_plaintext_lifecycle_token",
  "no_private_key_material",
  "no_telegram_bridge_auth",
  "no_network_access",
  "no_production_mutation",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_FAILURE_SOURCE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "issueChallenge",
  "plaintextLifecycleToken",
  "lifecycleAuthToken",
  "signingPrivateKey",
  "devicePrivateKey",
  "telegramInitData",
  "X-Init-Data",
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "writeFileSync",
  "AsyncStorage",
  "SharedPreferences",
  "UserDefaults",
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
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_local_confirmation_bridge_api_failure_rollback_harness",
  "typed native bridge API failure/rollback harness",
  "failure rollback cases",
  "checked replay/idempotency harness",
  "challenge_submit_public/disabled",
  "rollback required",
  "rollback idempotent",
  "submit blocked",
  "mutation blocked",
  "token issuance blocked",
  "token material redacted",
  "no plaintext lifecycle token",
  "no private key material",
  "no Telegram bridge auth",
  "no network access",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_failure_rollback_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS=0",
  "typed native bridge API failure/rollback harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessBindings> = {
  android: {
    replayHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    failureRollbackHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    sharedFailureRollbackHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    replayHarnessRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
    rollbackContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md#failure-rollback-cases",
  },
  ios: {
    replayHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    failureRollbackHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    sharedFailureRollbackHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    replayHarnessRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
    rollbackContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md#failure-rollback-cases",
  },
  desktop: {
    replayHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    failureRollbackHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    sharedFailureRollbackHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    replayHarnessRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    callbackInterface: "DesktopNativeLocalConfirmationBridgeAdapterCallbacks",
    rollbackContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md#failure-rollback-cases",
  },
};

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssueStatus,
  detail: string,
  extras: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native bridge API failure/rollback checks`));
    return null;
  }
  return source;
}

function expectedReplayHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations()
    .find((harness) => harness.platform === platform)!;
}

function failureCaseShape(cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase[]) {
  return cases.map((caseItem) => ({
    caseIndex: caseItem.caseIndex,
    caseName: caseItem.caseName,
    sourceReplayCaseIndex: caseItem.sourceReplayCaseIndex,
    callback: caseItem.callback,
    phase: caseItem.phase,
    facadeMethod: caseItem.facadeMethod,
    failureTrigger: caseItem.failureTrigger,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-replay-idempotency-harness",
      "native_local_confirmation_bridge_api_replay_idempotency_harness_missing",
      "native bridge API failure/rollback harness must depend on replay/idempotency harness readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation.status !== "native_local_confirmation_bridge_api_replay_idempotency_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-replay-idempotency-harness",
      "native_local_confirmation_bridge_api_replay_idempotency_harness_not_ready",
      "typed replay/idempotency harness must be ready before failure/rollback declarations are accepted",
    ));
  }
}

function evaluateFailureCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
) {
  if (!declaration.failureCases || declaration.failureCases.length === 0) {
    issues.push(issue("platform-failure-rollback-harness", "failure_case_missing", "native bridge API failure/rollback harness must include failure cases", {
      platform: declaration.platform,
    }));
    return;
  }

  if (JSON.stringify(failureCaseShape(declaration.failureCases)) !== JSON.stringify(failureCaseShape(REQUIRED_FAILURE_CASES))) {
    issues.push(issue("platform-failure-rollback-harness", "failure_case_order_mismatch", "native bridge API failure cases must mirror replay callbacks and rollback scenarios", {
      platform: declaration.platform,
    }));
  }

  const expectedByCaseName = new Map<string, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase>(
    REQUIRED_FAILURE_CASES.map((caseItem) => [caseItem.caseName, caseItem]),
  );
  for (const caseItem of declaration.failureCases) {
    const expected = expectedByCaseName.get(caseItem.caseName);
    if (!expected) {
      issues.push(issue("platform-failure-rollback-harness", "failure_case_order_mismatch", "native bridge API failure case name is not canonical", {
        platform: declaration.platform,
        ref: caseItem.caseName,
      }));
      continue;
    }
    if (caseItem.localOnly !== true || caseItem.rollbackRequired !== true || caseItem.rollbackIdempotent !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_case_local_only_missing", "native bridge API failure cases must stay local and rollback-safe", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.rollbackTargetState !== expected.rollbackTargetState) {
      issues.push(issue("platform-failure-rollback-harness", "rollback_target_mismatch", "native bridge API failure cases must preserve pinned rollback target", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.retryPolicy !== expected.retryPolicy ||
      caseItem.expectedLocalState !== expected.expectedLocalState ||
      caseItem.failureTrigger !== expected.failureTrigger
    ) {
      issues.push(issue("platform-failure-rollback-harness", "failure_policy_mismatch", "native bridge API failure cases must preserve callback-specific failure policy", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.submitBlocked !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_submit_present", "native bridge API failure cases must block submit", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.mutationBlocked !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_mutation_present", "native bridge API failure cases must block production mutation", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.tokenIssuanceBlocked !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_token_issuance_present", "native bridge API failure cases must block token issuance", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.tokenMaterialRedacted !== true || caseItem.telemetryRedacted !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_token_material_present", "native bridge API failure cases must keep token material and telemetry redacted", {
        platform: declaration.platform,
        ref: `${caseItem.caseIndex}:${caseItem.caseName}`,
      }));
    }
    for (const field of ABSENT_SENSITIVE_FIELDS) {
      if (!caseItem.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-failure-rollback-harness", "failure_token_material_present", "native bridge API failure cases must preserve sensitive-field exclusions", {
          platform: declaration.platform,
          ref: `${caseItem.caseIndex}:${caseItem.caseName}:${field}`,
        }));
      }
    }
  }

  const serializedFailure = JSON.stringify({
    failureCases: declaration.failureCases,
    forbiddenFailureActions: declaration.forbiddenFailureActions,
  });
  for (const forbidden of FORBIDDEN_FAILURE_ACTIONS) {
    if (!declaration.forbiddenFailureActions.includes(forbidden)) {
      issues.push(issue("platform-failure-rollback-harness", "failure_rollback_guard_missing", `native bridge API failure harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedFailure.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-failure-rollback-harness", "failure_submit_present", `native bridge API failure harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION) {
    issues.push(issue("platform-failure-rollback-harness", "failure_rollback_harness_version_mismatch", "native bridge API failure/rollback harness version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_KIND) {
    issues.push(issue("platform-failure-rollback-harness", "failure_rollback_harness_kind_mismatch", "native bridge API failure/rollback harness kind must stay canonical", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-failure-rollback-harness`) {
    issues.push(issue("platform-failure-rollback-harness", "failure_rollback_harness_name_mismatch", "native bridge API failure/rollback harness name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-failure-rollback-harness", "invalid_current_state", "native bridge API failure/rollback harness must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-failure-rollback-harness", "public_issuance_enabled", "native bridge API failure/rollback harness must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-failure-rollback-harness", "network_or_mutation_allowed", "native bridge API failure/rollback harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-failure-rollback-harness", "persistent_storage_write_allowed", "native bridge API failure/rollback harness must not allow persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-failure-rollback-harness", "invalid_bridge_transport", "native bridge API failure/rollback harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.replayHarness) !== JSON.stringify(expectedReplayHarness(nativePlatform))) {
    issues.push(issue("platform-failure-rollback-harness", "replay_harness_mismatch", "native bridge API failure/rollback harness must consume canonical replay/idempotency harness", { platform }));
  }

  evaluateFailureCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-failure-rollback-harness", "source_file_missing", `native bridge API failure/rollback harness source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "replayHarnessSourceFile",
    "failureRollbackHarnessSourceFile",
    "sharedFailureRollbackHarnessRef",
    "replayHarnessRef",
    "callbackInterface",
    "rollbackContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-failure-rollback-harness", "binding_missing", `native bridge API failure/rollback harness binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const [guard, enabled] of Object.entries(declaration.guards ?? {}) as [string, boolean][]) {
    if (enabled !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_rollback_guard_missing", `native bridge API failure/rollback harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
  for (const guard of [
    "replayIdempotencyHarnessRequired",
    "failureCasesMirrorReplayCallbacks",
    "rollbackTargetsPinned",
    "localInProcessOnly",
    "rollbackRequired",
    "rollbackIdempotent",
    "submitBlocked",
    "mutationBlocked",
    "tokenIssuanceBlocked",
    "tokenMaterialRedacted",
    "noNetworkRequests",
    "noProductionMutation",
    "noPersistentStorageWrites",
    "noPlaintextLifecycleToken",
    "noPrivateKeyMaterial",
    "noTelegramBridgeAuth",
    "noBackgroundSigning",
    "noAutoApproval",
    "telemetryRedacted",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-failure-rollback-harness", "failure_rollback_guard_missing", `native bridge API failure/rollback harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-failure-rollback-harness", "unsupported_platform", `unsupported native bridge API failure/rollback harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-failure-rollback-harness", "duplicate_platform", `duplicate native bridge API failure/rollback harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-failure-rollback-harness", "platform_missing", `native bridge API failure/rollback harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[],
) {
  const failureRollbackSources = requireSource(issues, "failure-rollback-source", sources.failure_rollback_sources);
  if (failureRollbackSources) {
    for (const marker of REQUIRED_FAILURE_SOURCE_MARKERS) {
      if (!failureRollbackSources.includes(marker)) {
        issues.push(issue("failure-rollback-source", "failure_source_marker_missing", `failure/rollback source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_FAILURE_SOURCE_MARKERS) {
      if (failureRollbackSources.includes(marker)) {
        issues.push(issue("failure-rollback-source", "failure_source_forbidden_marker", `failure/rollback source must not include ${marker}`, { ref: marker }));
      }
    }
  }

  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue("current-public-server", "current_public_issuance_marker_forbidden", `current public server source must not include runtime issuance marker ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API failure/rollback harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-failure-rollback-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API failure/rollback harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API failure/rollback harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API failure/rollback harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API failure/rollback harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-failure-rollback-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_failure_rollback_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    replayHarness: expectedReplayHarness(platform),
    failureCases: REQUIRED_FAILURE_CASES,
    forbiddenFailureActions: FORBIDDEN_FAILURE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      replayIdempotencyHarnessRequired: true,
      failureCasesMirrorReplayCallbacks: true,
      rollbackTargetsPinned: true,
      localInProcessOnly: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      submitBlocked: true,
      mutationBlocked: true,
      tokenIssuanceBlocked: true,
      tokenMaterialRedacted: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noPlaintextLifecycleToken: true,
      noPrivateKeyMaterial: true,
      noTelegramBridgeAuth: true,
      noBackgroundSigning: true,
      noAutoApproval: true,
      telemetryRedacted: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_replay_idempotency_harness_status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_replay_cases: REQUIRED_REPLAY_CASES,
    required_failure_cases: REQUIRED_FAILURE_CASES,
    forbidden_failure_actions: FORBIDDEN_FAILURE_ACTIONS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_failure_source_markers: REQUIRED_FAILURE_SOURCE_MARKERS,
    forbidden_failure_source_markers: FORBIDDEN_FAILURE_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "replay-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_replay_idempotency_harness_not_ready"],
      },
      {
        name: "missing-desktop-failure-rollback-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-failure-case-order-drift",
        expected_issue_statuses: ["failure_case_order_mismatch"],
      },
      {
        name: "ios-rollback-target-drift",
        expected_issue_statuses: ["rollback_target_mismatch"],
      },
      {
        name: "desktop-submit-allowed-on-failure",
        expected_issue_statuses: ["failure_submit_present"],
      },
      {
        name: "missing-failure-source-marker",
        expected_issue_statuses: ["failure_source_marker_missing"],
      },
      {
        name: "forbidden-failure-source-network",
        expected_issue_statuses: ["failure_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.failureRollbackHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
