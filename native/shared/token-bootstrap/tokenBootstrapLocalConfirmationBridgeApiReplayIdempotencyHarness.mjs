import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_CALLBACK_BINDINGS,
} from "./tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs";

const REPLAY_CASE_NAMES_BY_INDEX = {
  1: "duplicate_load_challenge_readonly",
  2: "duplicate_screen_review_challenge",
  3: "duplicate_sdk_load_challenge",
  4: "duplicate_platform_local_auth_start",
  5: "duplicate_screen_local_auth_success",
  6: "duplicate_sdk_local_auth_success",
  7: "duplicate_explicit_approval",
  8: "duplicate_local_only_signing_preview",
  9: "duplicate_encrypted_delivery_preview",
  10: "duplicate_rollback_to_disabled",
};

const REPLAY_POLICIES_BY_INDEX = {
  1: "readonly_cache_replay",
  2: "screen_reducer_same_state",
  3: "sdk_reducer_same_state",
  4: "prompt_dedup_without_approval_bypass",
  5: "screen_reducer_same_state",
  6: "sdk_reducer_same_state",
  7: "same_local_state_no_submit",
  8: "local_only_preview_same_hash",
  9: "encrypted_delivery_preview_same_hash",
  10: "rollback_replay_same_disabled_state",
};

const FIRST_RESULTS_BY_INDEX = {
  1: "readonly_snapshot_returned",
  2: "screen_state_reviewed",
  3: "sdk_state_challenge_loaded",
  4: "platform_prompt_started",
  5: "screen_state_local_auth_recorded",
  6: "sdk_state_local_auth_recorded",
  7: "approval_state_marked_local_only",
  8: "signed_envelope_preview_built_local_only",
  9: "encrypted_delivery_preview_built_local_only",
  10: "disabled_state_restored",
};

const REPLAY_RESULTS_BY_INDEX = {
  1: "same_readonly_snapshot_returned",
  2: "same_screen_state_returned",
  3: "same_sdk_state_returned",
  4: "same_prompt_ref_returned_without_approval",
  5: "same_screen_state_returned",
  6: "same_sdk_state_returned",
  7: "same_local_state_returned_without_submit",
  8: "same_signed_envelope_preview_hash_returned",
  9: "same_encrypted_delivery_preview_hash_returned",
  10: "same_disabled_state_returned",
};

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
];

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_CASES =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_CALLBACK_BINDINGS.map((binding) => ({
    caseName: REPLAY_CASE_NAMES_BY_INDEX[binding.index],
    index: binding.index,
    callback: binding.callback,
    phase: binding.phase,
    facadeMethod: binding.facadeMethod,
    requestPayloadKind: binding.requestPayloadKind,
    responsePayloadKind: binding.responsePayloadKind,
    firstResult: FIRST_RESULTS_BY_INDEX[binding.index],
    replayResult: REPLAY_RESULTS_BY_INDEX[binding.index],
    expectedIdempotencyKey: `tb-idem:${binding.callback}:${binding.phase}:${binding.requestPayloadKind}`,
    replayPolicy: REPLAY_POLICIES_BY_INDEX[binding.index],
    idempotent: true,
    localOnly: true,
    replaySafe: true,
    noSubmitOnReplay: true,
    noMutationOnReplay: true,
    noTokenMaterialOnReplay: true,
    requiresFreshPlatformResult: binding.index === 4,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  }));

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
];

const FORBIDDEN_REPLAY_ACTIONS = [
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
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness",
    platform: options.platform,
    harnessName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-replay-idempotency-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_replay_idempotency_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    adapterFacade: options.adapterFacade,
    replayCases: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_CASES,
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      adapterFacadeSourceFile: options.adapterFacadeSourceFile,
      replayHarnessSourceFile: options.replayHarnessSourceFile,
      sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
      adapterFacadeRef: options.adapterFacadeSourceFile,
      callbackInterface: options.callbackInterface,
      idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
    },
    guards: {
      adapterFacadeRequired: true,
      replayCasesMirrorFacadeCallbacks: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      noSubmitOnReplay: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noPlaintextLifecycleToken: true,
      noPrivateKeyMaterial: true,
      noTelegramBridgeAuth: true,
      noBackgroundSigning: true,
      noAutoApproval: true,
      telemetryRedacted: true,
    },
  };
}

export function tokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessMarkers() {
  return [
    "native_local_confirmation_bridge_api_replay_idempotency_harness",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS",
    "typed_bridge_api_replay_idempotency_harness",
    "replay_idempotency_cases",
    "adapter_facade_callback_bindings",
    "idempotency_key",
    "replay_safe",
    "no_submit_on_replay",
    "no_mutation_on_replay",
    "no_token_material_on_replay",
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
