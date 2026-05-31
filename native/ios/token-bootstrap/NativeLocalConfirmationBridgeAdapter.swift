private let BRIDGE_API_STUB_MARKER = "native_local_confirmation_bridge_api_stub"
private let DISABLED_STATE = "challenge_submit_public/disabled"
private let BRIDGE_TRANSPORT = "local_in_process_native_bridge"

struct NativeLocalConfirmationBridgeRequest {
    let challengeId: String
    let screenState: String
    let payloadFingerprint: String
}

struct NativeLocalConfirmationBridgePreview {
    let state: String
    let payloadFingerprint: String
    let localOnly: Bool
}

protocol NativeLocalConfirmationBridgeAdapterCallbacks {
    func loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest) -> NativeLocalConfirmationBridgePreview
    func startPlatformLocalAuthBridge(reason: String) -> Bool
    func reduceScreenEventBridge(eventName: String) -> NativeLocalConfirmationBridgePreview
    func reduceSdkEventBridge(eventName: String) -> NativeLocalConfirmationBridgePreview
    func buildSignedEnvelopeLocalOnlyBridge() -> NativeLocalConfirmationBridgePreview
    func prepareEncryptedDeliveryPreviewBridge() -> NativeLocalConfirmationBridgePreview
    func rollbackToDisabledBridge() -> NativeLocalConfirmationBridgePreview
}

final class NativeLocalConfirmationBridgeAdapter {
    private let callbacks: NativeLocalConfirmationBridgeAdapterCallbacks

    init(callbacks: NativeLocalConfirmationBridgeAdapterCallbacks) {
        precondition(DISABLED_STATE == "challenge_submit_public/disabled")
        precondition(BRIDGE_TRANSPORT == "local_in_process_native_bridge")
        self.callbacks = callbacks
    }

    func loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest) -> NativeLocalConfirmationBridgePreview {
        return callbacks.loadChallengeReadonlyBridge(request: request)
    }

    func startPlatformLocalAuthBridge(reason: String) -> Bool {
        return callbacks.startPlatformLocalAuthBridge(reason: reason)
    }

    func reduceScreenEventBridge(eventName: String) -> NativeLocalConfirmationBridgePreview {
        return callbacks.reduceScreenEventBridge(eventName: eventName)
    }

    func reduceSdkEventBridge(eventName: String) -> NativeLocalConfirmationBridgePreview {
        return callbacks.reduceSdkEventBridge(eventName: eventName)
    }

    func buildSignedEnvelopeLocalOnlyBridge() -> NativeLocalConfirmationBridgePreview {
        return callbacks.buildSignedEnvelopeLocalOnlyBridge()
    }

    func prepareEncryptedDeliveryPreviewBridge() -> NativeLocalConfirmationBridgePreview {
        return callbacks.prepareEncryptedDeliveryPreviewBridge()
    }

    func rollbackToDisabledBridge() -> NativeLocalConfirmationBridgePreview {
        return callbacks.rollbackToDisabledBridge()
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func tokenBootstrapIosLocalConfirmationBridgeApiStubMarkers() -> [String] {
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
    ]
}
