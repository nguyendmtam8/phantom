import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE,
} from "./tokenBootstrapLocalConfirmationStateMachine.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-local-confirmation-reducer",
  harnessName: "@phantom/native-token-bootstrap-local-confirmation-reducer",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  stateMachine: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE,
  initialScreenState: "challenge_context_review",
  initialSdkState: "idle_disabled",
  terminalRollbackState: "rollback_to_disabled",
  scenarioTraces: [
    {
      name: "happy-path-preview-then-rollback",
      description: "review challenge, pass local auth, approve signing, preview encrypted delivery, then rollback to disabled state",
      screenTrace: [
        { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
        { from: "platform_local_auth_prompt", event: "local_auth_success", to: "explicit_approve_or_cancel" },
        { from: "explicit_approve_or_cancel", event: "approve", to: "signed_envelope_ready_local_only" },
        { from: "signed_envelope_ready_local_only", event: "prepare_encrypted_delivery_preview", to: "encrypted_delivery_preview" },
        { from: "encrypted_delivery_preview", event: "finish_or_abort", to: "rollback_to_disabled" },
      ],
      sdkTrace: [
        { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
        { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
        { from: "awaiting_local_confirmation", event: "local_auth_success", to: "local_confirmation_approved" },
        { from: "local_confirmation_approved", event: "build_signed_envelope", to: "signing_envelope_local_only" },
        { from: "signing_envelope_local_only", event: "prepare_encrypted_delivery", to: "awaiting_encrypted_delivery" },
        { from: "awaiting_encrypted_delivery", event: "finish_or_abort", to: "rollback_to_disabled" },
      ],
      expectedFinalScreenState: "rollback_to_disabled",
      expectedFinalSdkState: "rollback_to_disabled",
    },
    {
      name: "local-auth-failure-rollback",
      description: "review challenge, fail local auth, then rollback without signing",
      screenTrace: [
        { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
        { from: "platform_local_auth_prompt", event: "local_auth_failed", to: "rollback_to_disabled" },
      ],
      sdkTrace: [
        { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
        { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
        { from: "awaiting_local_confirmation", event: "local_auth_failed", to: "rollback_to_disabled" },
      ],
      expectedFinalScreenState: "rollback_to_disabled",
      expectedFinalSdkState: "rollback_to_disabled",
    },
    {
      name: "challenge-review-cancel-rollback",
      description: "cancel during challenge review and rollback without local auth or signing",
      screenTrace: [
        { from: "challenge_context_review", event: "cancel_review", to: "rollback_to_disabled" },
      ],
      sdkTrace: [
        { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
        { from: "challenge_loaded_readonly", event: "cancel_challenge", to: "rollback_to_disabled" },
      ],
      expectedFinalScreenState: "rollback_to_disabled",
      expectedFinalSdkState: "rollback_to_disabled",
    },
    {
      name: "signed-envelope-discard-rollback",
      description: "discard a local-only signed envelope before encrypted delivery and rollback",
      screenTrace: [
        { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
        { from: "platform_local_auth_prompt", event: "local_auth_success", to: "explicit_approve_or_cancel" },
        { from: "explicit_approve_or_cancel", event: "approve", to: "signed_envelope_ready_local_only" },
        { from: "signed_envelope_ready_local_only", event: "discard_signed_envelope", to: "rollback_to_disabled" },
      ],
      sdkTrace: [
        { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
        { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
        { from: "awaiting_local_confirmation", event: "local_auth_success", to: "local_confirmation_approved" },
        { from: "local_confirmation_approved", event: "build_signed_envelope", to: "signing_envelope_local_only" },
        { from: "signing_envelope_local_only", event: "discard_signed_envelope", to: "rollback_to_disabled" },
      ],
      expectedFinalScreenState: "rollback_to_disabled",
      expectedFinalSdkState: "rollback_to_disabled",
    },
  ],
  reducerGuards: {
    deterministicReducer: true,
    rejectsUnknownTransitions: true,
    returnsTypedInvalidTransition: true,
    scenarioTracesRequired: true,
    scenarioFinalRollbackRequired: true,
    noSubmitAction: true,
    noNetworkAccess: true,
    noProductionMutation: true,
    noPersistentStorageWrites: true,
  },
};

export function loadTokenBootstrapNativeLocalConfirmationReducerHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS;
}
