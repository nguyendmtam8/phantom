import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_CASES,
} from "./tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs";

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
];

function replayCase(sourceReplayCaseIndex) {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_CASES.find(
    (caseItem) => caseItem.index === sourceReplayCaseIndex,
  );
}

function failureCase(caseIndex, sourceReplayCaseIndex, caseName, failureTrigger, expectedLocalState, retryPolicy) {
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

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_CASES = [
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
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
];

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
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-failure-rollback-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_failure_rollback_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    replayHarness: options.replayHarness,
    failureCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_CASES,
    forbiddenFailureActions: FORBIDDEN_FAILURE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      replayHarnessSourceFile: options.replayHarnessSourceFile,
      failureRollbackHarnessSourceFile: options.failureRollbackHarnessSourceFile,
      sharedFailureRollbackHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
      replayHarnessRef: options.replayHarnessSourceFile,
      callbackInterface: options.callbackInterface,
      rollbackContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md#failure-rollback-cases",
    },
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
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessMarkers() {
  return [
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
  ];
}
