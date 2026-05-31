import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_TRACE,
} from "./tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs";

const FACADE_METHODS_BY_INDEX = {
  1: "loadChallengeReadonly",
  2: "reduceScreenReviewChallenge",
  3: "reduceSdkLoadChallenge",
  4: "startPlatformLocalAuth",
  5: "reduceScreenLocalAuthSuccess",
  6: "reduceSdkLocalAuthSuccess",
  7: "reduceScreenExplicitApproval",
  8: "buildSignedEnvelopeLocalOnlyPreview",
  9: "prepareEncryptedDeliveryPreview",
  10: "rollbackToDisabled",
};

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_CALLBACK_BINDINGS =
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_TRACE.map((step) => ({
    index: step.index,
    callback: step.callback,
    phase: step.phase,
    facadeMethod: FACADE_METHODS_BY_INDEX[step.index],
    requestPayloadKind: step.request.kind,
    responsePayloadKind: step.response.kind,
    requiredRequestFields: step.request.requiredFields,
    requiredResponseFields: step.response.requiredFields,
    callbackDispatch: "local_in_process_native_bridge",
    payloadSource: "typed_payload_fixture_trace",
    localOnly: true,
    sensitiveFieldsAbsent: step.sensitiveFieldsAbsent,
  }));

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
];

const FORBIDDEN_FACADE_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
  "background_signing",
  "auto_approve",
];

export function createTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(options) {
  return {
    v: 1,
    kind: "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade",
    platform: options.platform,
    facadeName: `phantom-${options.platform}-token-bootstrap-local-confirmation-bridge-api-adapter-facade`,
    facadeMarker: "native_local_confirmation_bridge_api_adapter_facade",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    payloadFixtures: options.payloadFixtures,
    callbackBindings: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_CALLBACK_BINDINGS,
    facadeEntrypoints: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_CALLBACK_BINDINGS.map(
      (binding) => binding.facadeMethod,
    ),
    forbiddenFacadeActions: FORBIDDEN_FACADE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      payloadFixtureSourceFile: options.payloadFixtureSourceFile,
      adapterFacadeSourceFile: options.adapterFacadeSourceFile,
      bridgeApiStubSourceFile: options.bridgeApiStubSourceFile,
      bridgeAdapterSourceFile: options.bridgeAdapterSourceFile,
      sharedAdapterFacadeRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
      payloadFixtureRef: options.payloadFixtureSourceFile,
      callbackInterface: options.callbackInterface,
      typedPayloadRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
    },
    guards: {
      payloadFixturesRequired: true,
      facadeConsumesTypedPayloadFixtures: true,
      callbacksMirrorPayloadTrace: true,
      requestResponsePayloadKindsPinned: true,
      localInProcessOnly: true,
      noSubmitAction: true,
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

export function tokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeMarkers() {
  return [
    "native_local_confirmation_bridge_api_adapter_facade",
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE",
    "typed_bridge_api_adapter_facade",
    "facade_callback_bindings",
    "typed_payload_fixture_trace",
    "adapter_facade_consumes_payload_fixtures",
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
