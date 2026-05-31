import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs";

export const TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-ios-local-confirmation-screen",
  platform: "ios",
  screenName: "phantom-ios-token-bootstrap-local-confirmation-screen",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  reducerHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
  screenBindings: [
    {
      screenState: "challenge_context_review",
      iosSurface: "TokenBootstrapChallengeReviewView",
      reducerEvents: ["review_challenge", "cancel_review"],
    },
    {
      screenState: "platform_local_auth_prompt",
      iosSurface: "LAContext",
      reducerEvents: ["local_auth_success", "local_auth_failed"],
    },
    {
      screenState: "explicit_approve_or_cancel",
      iosSurface: "TokenBootstrapExplicitApprovalSheet",
      reducerEvents: ["approve", "cancel_approval"],
    },
    {
      screenState: "signed_envelope_ready_local_only",
      iosSurface: "TokenBootstrapSignedEnvelopePreview",
      reducerEvents: ["prepare_encrypted_delivery_preview", "discard_signed_envelope"],
    },
    {
      screenState: "encrypted_delivery_preview",
      iosSurface: "TokenBootstrapEncryptedDeliveryPreview",
      reducerEvents: ["finish_or_abort"],
    },
    {
      screenState: "rollback_to_disabled",
      iosSurface: "TokenBootstrapRollbackView",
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
    usesLAContext: true,
    biometryOrPasscodeAllowed: true,
    freshUserPresencePerSignature: true,
    secureEnclaveWhenAvailable: true,
    localAuthBeforeSigning: true,
    cancelIsNonDestructive: true,
  },
  keychain: {
    usesIosKeychain: true,
    privateKeyNonExportable: true,
    keyUseRequiresAuth: true,
    thisDeviceOnly: true,
    icloudSyncDisabled: true,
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

export function loadTokenBootstrapIosLocalConfirmationScreen() {
  return TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN;
}
