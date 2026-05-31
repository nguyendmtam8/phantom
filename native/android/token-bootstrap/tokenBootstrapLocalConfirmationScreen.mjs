import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs";

export const TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-android-local-confirmation-screen",
  platform: "android",
  screenName: "phantom-android-token-bootstrap-local-confirmation-screen",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  reducerHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
  screenBindings: [
    {
      screenState: "challenge_context_review",
      androidSurface: "TokenBootstrapChallengeReviewScreen",
      reducerEvents: ["review_challenge", "cancel_review"],
    },
    {
      screenState: "platform_local_auth_prompt",
      androidSurface: "BiometricPrompt",
      reducerEvents: ["local_auth_success", "local_auth_failed"],
    },
    {
      screenState: "explicit_approve_or_cancel",
      androidSurface: "TokenBootstrapExplicitApprovalSheet",
      reducerEvents: ["approve", "cancel_approval"],
    },
    {
      screenState: "signed_envelope_ready_local_only",
      androidSurface: "TokenBootstrapSignedEnvelopePreview",
      reducerEvents: ["prepare_encrypted_delivery_preview", "discard_signed_envelope"],
    },
    {
      screenState: "encrypted_delivery_preview",
      androidSurface: "TokenBootstrapEncryptedDeliveryPreview",
      reducerEvents: ["finish_or_abort"],
    },
    {
      screenState: "rollback_to_disabled",
      androidSurface: "TokenBootstrapRollbackScreen",
      reducerEvents: [],
    },
  ],
  visibleChallengeFields: [
    "account_id",
    "approving_device_id",
    "requester_device_id",
    "target_device_id",
    "challenge_fingerprint",
    "action",
    "expires_at",
    "replay_warning",
  ],
  reducerScenarioNames: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS.scenarioTraces.map((scenario) => scenario.name),
  localAuth: {
    usesBiometricPrompt: true,
    deviceCredentialAllowed: true,
    freshUserPresencePerSignature: true,
    cryptoObjectBoundToSigningKey: true,
    localAuthBeforeSigning: true,
    cancelIsNonDestructive: true,
  },
  keystore: {
    usesAndroidKeystore: true,
    signingKeyNonExportable: true,
    keyUseRequiresAuth: true,
    authValidityDurationSeconds: 0,
    backupExcluded: true,
  },
  telemetry: {
    noPlaintextTokenLogs: true,
    noAccountIdTelemetry: true,
    noDeviceIdTelemetry: true,
    noChallengeBodyTelemetry: true,
    noSignatureMaterialTelemetry: true,
  },
  rollback: {
    rollbackTargetState: "challenge_submit_public/disabled",
    localAuthFailureRollback: true,
    cancelRollback: true,
    discardSignedEnvelopeRollback: true,
    encryptedPreviewFinishRollback: true,
  },
  runtimeGuards: {
    reducerScenarioTraceCompatibility: true,
    noSubmitAction: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noPersistentStorageWrites: true,
    noBackgroundSigning: true,
    noAutoApprove: true,
    noRequesterPlaintextToken: true,
  },
};

export function loadTokenBootstrapAndroidLocalConfirmationScreen() {
  return TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN;
}
