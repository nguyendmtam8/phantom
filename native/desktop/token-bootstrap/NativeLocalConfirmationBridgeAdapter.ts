const BRIDGE_API_STUB_MARKER = "native_local_confirmation_bridge_api_stub";
const DISABLED_STATE = "challenge_submit_public/disabled";
const BRIDGE_TRANSPORT = "local_in_process_native_bridge";

export interface NativeLocalConfirmationBridgeRequest {
  challengeId: string;
  screenState: string;
  payloadFingerprint: string;
}

export interface NativeLocalConfirmationBridgePreview {
  state: string;
  payloadFingerprint: string;
  localOnly: boolean;
}

export interface NativeLocalConfirmationBridgeAdapterCallbacks {
  loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest): NativeLocalConfirmationBridgePreview;
  startPlatformLocalAuthBridge(reason: string): boolean;
  reduceScreenEventBridge(eventName: string): NativeLocalConfirmationBridgePreview;
  reduceSdkEventBridge(eventName: string): NativeLocalConfirmationBridgePreview;
  buildSignedEnvelopeLocalOnlyBridge(): NativeLocalConfirmationBridgePreview;
  prepareEncryptedDeliveryPreviewBridge(): NativeLocalConfirmationBridgePreview;
  rollbackToDisabledBridge(): NativeLocalConfirmationBridgePreview;
}

export class NativeLocalConfirmationBridgeAdapter {
  constructor(private readonly callbacks: NativeLocalConfirmationBridgeAdapterCallbacks) {
    if (DISABLED_STATE !== "challenge_submit_public/disabled") {
      throw new Error("invalid desktop token-bootstrap bridge API state");
    }
    if (BRIDGE_TRANSPORT !== "local_in_process_native_bridge") {
      throw new Error("invalid desktop token-bootstrap bridge transport");
    }
  }

  loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest): NativeLocalConfirmationBridgePreview {
    return this.callbacks.loadChallengeReadonlyBridge(request);
  }

  startPlatformLocalAuthBridge(reason: string): boolean {
    return this.callbacks.startPlatformLocalAuthBridge(reason);
  }

  reduceScreenEventBridge(eventName: string): NativeLocalConfirmationBridgePreview {
    return this.callbacks.reduceScreenEventBridge(eventName);
  }

  reduceSdkEventBridge(eventName: string): NativeLocalConfirmationBridgePreview {
    return this.callbacks.reduceSdkEventBridge(eventName);
  }

  buildSignedEnvelopeLocalOnlyBridge(): NativeLocalConfirmationBridgePreview {
    return this.callbacks.buildSignedEnvelopeLocalOnlyBridge();
  }

  prepareEncryptedDeliveryPreviewBridge(): NativeLocalConfirmationBridgePreview {
    return this.callbacks.prepareEncryptedDeliveryPreviewBridge();
  }

  rollbackToDisabledBridge(): NativeLocalConfirmationBridgePreview {
    return this.callbacks.rollbackToDisabledBridge();
  }
}

export function tokenBootstrapDesktopLocalConfirmationBridgeApiStubMarkers(): string[] {
  return [
    BRIDGE_API_STUB_MARKER,
    "NativeLocalConfirmationBridgeAdapter",
    "NativeLocalConfirmationBridgeAdapterCallbacks",
    BRIDGE_TRANSPORT,
    DISABLED_STATE,
    "load_challenge_readonly_bridge",
    "start_platform_local_auth_bridge",
    "reduce_screen_event_bridge",
    "reduce_sdk_event_bridge",
    "build_signed_envelope_local_only_bridge",
    "prepare_encrypted_delivery_preview_bridge",
    "rollback_to_disabled_bridge",
    "no_network_access",
    "no_production_mutation",
    "no_public_token_issuance",
    "no_submit_action",
  ];
}
