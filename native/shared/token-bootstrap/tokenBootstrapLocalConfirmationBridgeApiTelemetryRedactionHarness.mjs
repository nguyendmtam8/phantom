import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_CASES,
} from "./tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs";

const ALLOWED_TELEMETRY_FIELDS = [
  "event",
  "platform",
  "phase",
  "callback",
  "case_name",
  "status",
  "severity",
  "retry_policy",
  "rollback_target",
  "redaction_version",
  "correlation_scope",
];

const FORBIDDEN_TELEMETRY_FIELDS = [
  "challenge_secret",
  "challenge_nonce",
  "challenge_ref",
  "signed_envelope",
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "token_hash",
  "signing_private_key",
  "device_private_key",
  "private_key_ref",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
];

function failureCase(sourceFailureCaseIndex) {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_CASES.find(
    (caseItem) => caseItem.caseIndex === sourceFailureCaseIndex,
  );
}

function telemetryCase(caseIndex, sourceFailureCaseIndex, caseName, telemetryEventName, severity) {
  const source = failureCase(sourceFailureCaseIndex);
  return {
    caseIndex,
    caseName,
    sourceFailureCaseIndex,
    callback: source.callback,
    phase: source.phase,
    facadeMethod: source.facadeMethod,
    telemetryEventName,
    severity,
    allowedFields: ALLOWED_TELEMETRY_FIELDS,
    redactedFields: FORBIDDEN_TELEMETRY_FIELDS,
    localOnly: true,
    deterministicEvent: true,
    noNetworkTelemetry: true,
    noPersistentTelemetry: true,
    noChallengeSecret: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    noDeviceIdentifyingMetadata: true,
    boundedValueLengths: true,
    rollbackTargetState: "challenge_submit_public/disabled",
  };
}

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_CASES = [
  telemetryCase(1, 1, "challenge_read_failure_diagnostic", "token_bootstrap.challenge_read_failure", "warn"),
  telemetryCase(2, 2, "screen_review_cancel_diagnostic", "token_bootstrap.screen_review_cancel", "info"),
  telemetryCase(3, 3, "sdk_challenge_load_failure_diagnostic", "token_bootstrap.sdk_challenge_load_failure", "warn"),
  telemetryCase(4, 4, "platform_local_auth_cancel_diagnostic", "token_bootstrap.platform_local_auth_cancel", "info"),
  telemetryCase(5, 5, "platform_local_auth_timeout_diagnostic", "token_bootstrap.platform_local_auth_timeout", "warn"),
  telemetryCase(6, 6, "screen_local_auth_rejected_diagnostic", "token_bootstrap.screen_local_auth_rejected", "warn"),
  telemetryCase(7, 7, "sdk_local_auth_rejected_diagnostic", "token_bootstrap.sdk_local_auth_rejected", "warn"),
  telemetryCase(8, 8, "explicit_approval_cancel_diagnostic", "token_bootstrap.explicit_approval_cancel", "info"),
  telemetryCase(9, 9, "signing_preview_failure_diagnostic", "token_bootstrap.signing_preview_failure", "warn"),
  telemetryCase(10, 10, "encrypted_delivery_preview_failure_diagnostic", "token_bootstrap.encrypted_delivery_preview_failure", "warn"),
  telemetryCase(11, 11, "rollback_after_failure_diagnostic", "token_bootstrap.rollback_after_failure", "info"),
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-telemetry-redaction-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_telemetry_redaction_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    failureRollbackHarness: options.failureRollbackHarness,
    telemetryCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_CASES,
    forbiddenTelemetryFields: FORBIDDEN_TELEMETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      failureRollbackHarnessSourceFile: options.failureRollbackHarnessSourceFile,
      telemetryRedactionHarnessSourceFile: options.telemetryRedactionHarnessSourceFile,
      sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
      failureRollbackHarnessRef: options.failureRollbackHarnessSourceFile,
      callbackInterface: options.callbackInterface,
      telemetryContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
    },
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCallbacks: true,
      localInProcessOnly: true,
      deterministicEventsOnly: true,
      noNetworkTelemetry: true,
      noPersistentTelemetry: true,
      challengeSecretRedacted: true,
      tokenMaterialRedacted: true,
      privateKeyReferenceRedacted: true,
      telegramAuthRedacted: true,
      deviceIdentifyingMetadataRedacted: true,
      boundedValueLengths: true,
      noProductionMutation: true,
      noPublicTokenIssuance: true,
    },
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessMarkers() {
  return [
    "native_local_confirmation_bridge_api_telemetry_redaction_harness",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS",
    "typed_bridge_api_telemetry_redaction_harness",
    "telemetry_redaction_cases",
    "failure_rollback_harness_required",
    "diagnostic_event_local_only",
    "deterministic_diagnostic_event",
    "challenge_secret_redacted",
    "token_material_redacted",
    "private_key_reference_redacted",
    "telegram_auth_redacted",
    "device_identifying_metadata_redacted",
    "no_network_telemetry",
    "no_persistent_telemetry",
    "bounded_telemetry_values",
    "challenge_submit_public/disabled",
    "load_challenge_readonly_bridge",
    "start_platform_local_auth_bridge",
    "reduce_screen_event_bridge",
    "reduce_sdk_event_bridge",
    "build_signed_envelope_local_only_bridge",
    "prepare_encrypted_delivery_preview_bridge",
    "rollback_to_disabled_bridge",
    "no_public_token_issuance",
  ];
}
