import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs";

export const TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-desktop-local-confirmation-screen",
  platform: "desktop",
  screenName: "phantom-desktop-token-bootstrap-local-confirmation-screen",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  reducerHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
  screenBindings: [
    {
      screenState: "challenge_context_review",
      desktopSurface: "TokenBootstrapChallengeReviewWindow",
      reducerEvents: ["review_challenge", "cancel_review"],
    },
    {
      screenState: "platform_local_auth_prompt",
      desktopSurface: "DesktopLocalAuthPrompt",
      reducerEvents: ["local_auth_success", "local_auth_failed"],
    },
    {
      screenState: "explicit_approve_or_cancel",
      desktopSurface: "TokenBootstrapExplicitApprovalDialog",
      reducerEvents: ["approve", "cancel_approval"],
    },
    {
      screenState: "signed_envelope_ready_local_only",
      desktopSurface: "TokenBootstrapSignedEnvelopePreview",
      reducerEvents: ["prepare_encrypted_delivery_preview", "discard_signed_envelope"],
    },
    {
      screenState: "encrypted_delivery_preview",
      desktopSurface: "TokenBootstrapEncryptedDeliveryPreview",
      reducerEvents: ["finish_or_abort"],
    },
    {
      screenState: "rollback_to_disabled",
      desktopSurface: "TokenBootstrapRollbackWindow",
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
    usesDesktopLocalAuthPrompt: true,
    supportsWindowsHello: true,
    supportsMacosLocalAuthentication: true,
    supportsLinuxExplicitLocalConfirmation: true,
    freshUserPresencePerSignature: true,
    localAuthBeforeSigning: true,
    cancelIsNonDestructive: true,
  },
  vault: {
    usesOsCredentialVault: true,
    windowsCredentialManagerOrDpapi: true,
    macosKeychainSecureEnclaveWhenAvailable: true,
    linuxSecretServiceLibsecret: true,
    privateKeyNonExportableWhenAvailable: true,
    keyUseRequiresAuth: true,
    plaintextFileFallbackForbidden: true,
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

export function loadTokenBootstrapDesktopLocalConfirmationScreen() {
  return TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN;
}
