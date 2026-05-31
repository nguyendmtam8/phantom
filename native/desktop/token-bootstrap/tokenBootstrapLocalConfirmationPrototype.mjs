import {
  TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER,
} from "./tokenBootstrapProtocolAdapter.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-local-confirmation-prototype",
  platform: "desktop",
  prototypeName: "phantom-desktop-token-bootstrap-local-confirmation-prototype",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  protocolAdapter: TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER,
  screenStates: [
    "challenge_context_review",
    "platform_local_auth_prompt",
    "explicit_approve_or_cancel",
    "signed_envelope_ready_local_only",
    "encrypted_delivery_preview",
    "rollback_to_disabled",
  ],
  sdkStates: [
    "idle_disabled",
    "challenge_loaded_readonly",
    "awaiting_local_confirmation",
    "local_confirmation_approved",
    "signing_envelope_local_only",
    "awaiting_encrypted_delivery",
    "rollback_to_disabled",
  ],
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

export function loadTokenBootstrapNativeLocalConfirmationPrototype() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE;
}
