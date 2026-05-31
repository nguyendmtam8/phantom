import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE as ANDROID_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
} from "../../android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE as IOS_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
} from "../../ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE as DESKTOP_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
} from "../../desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-local-confirmation-state-machine",
  machineName: "@phantom/native-token-bootstrap-local-confirmation-state-machine",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  localConfirmationPrototypes: [
    ANDROID_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
    IOS_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
    DESKTOP_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
  ],
  screenTransitions: [
    { from: "challenge_context_review", to: "platform_local_auth_prompt", event: "review_challenge" },
    { from: "challenge_context_review", to: "rollback_to_disabled", event: "cancel_review" },
    { from: "platform_local_auth_prompt", to: "explicit_approve_or_cancel", event: "local_auth_success" },
    { from: "platform_local_auth_prompt", to: "rollback_to_disabled", event: "local_auth_failed" },
    { from: "explicit_approve_or_cancel", to: "signed_envelope_ready_local_only", event: "approve" },
    { from: "explicit_approve_or_cancel", to: "rollback_to_disabled", event: "cancel_approval" },
    { from: "signed_envelope_ready_local_only", to: "encrypted_delivery_preview", event: "prepare_encrypted_delivery_preview" },
    { from: "signed_envelope_ready_local_only", to: "rollback_to_disabled", event: "discard_signed_envelope" },
    { from: "encrypted_delivery_preview", to: "rollback_to_disabled", event: "finish_or_abort" },
  ],
  sdkTransitions: [
    { from: "idle_disabled", to: "challenge_loaded_readonly", event: "load_challenge" },
    { from: "challenge_loaded_readonly", to: "awaiting_local_confirmation", event: "start_local_confirmation" },
    { from: "challenge_loaded_readonly", to: "rollback_to_disabled", event: "cancel_challenge" },
    { from: "awaiting_local_confirmation", to: "local_confirmation_approved", event: "local_auth_success" },
    { from: "awaiting_local_confirmation", to: "rollback_to_disabled", event: "local_auth_failed" },
    { from: "local_confirmation_approved", to: "signing_envelope_local_only", event: "build_signed_envelope" },
    { from: "signing_envelope_local_only", to: "awaiting_encrypted_delivery", event: "prepare_encrypted_delivery" },
    { from: "signing_envelope_local_only", to: "rollback_to_disabled", event: "discard_signed_envelope" },
    { from: "awaiting_encrypted_delivery", to: "rollback_to_disabled", event: "finish_or_abort" },
  ],
  forbiddenScreenTransitions: [
    { from: "challenge_context_review", to: "signed_envelope_ready_local_only", event: "forbidden_bypass" },
    { from: "platform_local_auth_prompt", to: "signed_envelope_ready_local_only", event: "forbidden_bypass" },
    { from: "explicit_approve_or_cancel", to: "encrypted_delivery_preview", event: "forbidden_bypass" },
  ],
  forbiddenSdkTransitions: [
    { from: "idle_disabled", to: "signing_envelope_local_only", event: "forbidden_bypass" },
    { from: "challenge_loaded_readonly", to: "signing_envelope_local_only", event: "forbidden_bypass" },
    { from: "awaiting_local_confirmation", to: "signing_envelope_local_only", event: "forbidden_bypass" },
  ],
  guards: {
    requiresChallengeReviewBeforeLocalAuth: true,
    requiresLocalAuthBeforeApproval: true,
    requiresExplicitApprovalBeforeSigning: true,
    signingIsLocalOnly: true,
    noSubmitTransition: true,
    noDirectReviewToSigning: true,
    noAuthBypassTransition: true,
    rollbackFromEveryNonTerminalState: true,
  },
};

export function loadTokenBootstrapNativeLocalConfirmationStateMachine() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE;
}
