package app.phantom.tokenbootstrap

private const val BRIDGE_API_STUB_MARKER = "native_local_confirmation_bridge_api_stub"
private const val DISABLED_STATE = "challenge_submit_public/disabled"
private const val BRIDGE_TRANSPORT = "local_in_process_native_bridge"

data class NativeLocalConfirmationBridgeRequest(
    val challengeId: String,
    val screenState: String,
    val payloadFingerprint: String,
)

data class NativeLocalConfirmationBridgePreview(
    val state: String,
    val payloadFingerprint: String,
    val localOnly: Boolean,
)

interface NativeLocalConfirmationBridgeAdapterCallbacks {
    fun loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest): NativeLocalConfirmationBridgePreview
    fun startPlatformLocalAuthBridge(reason: String): Boolean
    fun reduceScreenEventBridge(eventName: String): NativeLocalConfirmationBridgePreview
    fun reduceSdkEventBridge(eventName: String): NativeLocalConfirmationBridgePreview
    fun buildSignedEnvelopeLocalOnlyBridge(): NativeLocalConfirmationBridgePreview
    fun prepareEncryptedDeliveryPreviewBridge(): NativeLocalConfirmationBridgePreview
    fun rollbackToDisabledBridge(): NativeLocalConfirmationBridgePreview
}

class NativeLocalConfirmationBridgeAdapter(
    private val callbacks: NativeLocalConfirmationBridgeAdapterCallbacks,
) {
    init {
        require(DISABLED_STATE == "challenge_submit_public/disabled")
        require(BRIDGE_TRANSPORT == "local_in_process_native_bridge")
    }

    fun loadChallengeReadonlyBridge(request: NativeLocalConfirmationBridgeRequest): NativeLocalConfirmationBridgePreview {
        return callbacks.loadChallengeReadonlyBridge(request)
    }

    fun startPlatformLocalAuthBridge(reason: String): Boolean {
        return callbacks.startPlatformLocalAuthBridge(reason)
    }

    fun reduceScreenEventBridge(eventName: String): NativeLocalConfirmationBridgePreview {
        return callbacks.reduceScreenEventBridge(eventName)
    }

    fun reduceSdkEventBridge(eventName: String): NativeLocalConfirmationBridgePreview {
        return callbacks.reduceSdkEventBridge(eventName)
    }

    fun buildSignedEnvelopeLocalOnlyBridge(): NativeLocalConfirmationBridgePreview {
        return callbacks.buildSignedEnvelopeLocalOnlyBridge()
    }

    fun prepareEncryptedDeliveryPreviewBridge(): NativeLocalConfirmationBridgePreview {
        return callbacks.prepareEncryptedDeliveryPreviewBridge()
    }

    fun rollbackToDisabledBridge(): NativeLocalConfirmationBridgePreview {
        return callbacks.rollbackToDisabledBridge()
    }
}

@Suppress("unused")
fun tokenBootstrapAndroidLocalConfirmationBridgeApiStubMarkers(): List<String> {
    return listOf(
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
    )
}
