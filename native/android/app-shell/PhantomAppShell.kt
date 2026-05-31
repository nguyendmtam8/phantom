package app.phantom.appshell

private const val APP_SHELL_MARKER = "phantom_android_app_shell_phase_a"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomAppShellState(
    val onboardingVisible: Boolean,
    val localDeviceIdentityReady: Boolean,
    val secureStorageReady: Boolean,
    val protocolVectorsReady: Boolean,
    val safetyVerificationVisible: Boolean,
    val sessionShellVisible: Boolean,
    val callSasVisible: Boolean,
    val relayOnlyCallModeEnabled: Boolean,
)

interface PhantomProtocolBoundary {
    fun loadProtocolVectorsLocalOnly(): Boolean
    fun loadLocalDeviceIdentityBoundary(): Boolean
    fun loadSecureStorageBoundary(): Boolean
    fun renderSafetyNumberOrQrSurface(): String
    fun renderCallSasSurface(): String
    fun setRelayOnlyCallMode(enabled: Boolean): Boolean
}

class PhantomAndroidAppShell(
    private val protocolBoundary: PhantomProtocolBoundary,
) {
    fun initialState(): PhantomAppShellState {
        return PhantomAppShellState(
            onboardingVisible = true,
            localDeviceIdentityReady = protocolBoundary.loadLocalDeviceIdentityBoundary(),
            secureStorageReady = protocolBoundary.loadSecureStorageBoundary(),
            protocolVectorsReady = protocolBoundary.loadProtocolVectorsLocalOnly(),
            safetyVerificationVisible = false,
            sessionShellVisible = false,
            callSasVisible = false,
            relayOnlyCallModeEnabled = true,
        )
    }

    fun openSafetyVerification(): String {
        return protocolBoundary.renderSafetyNumberOrQrSurface()
    }

    fun openCallVerification(): String {
        protocolBoundary.setRelayOnlyCallMode(true)
        return protocolBoundary.renderCallSasSurface()
    }

    fun forbiddenRuntimeCapabilities(): List<String> {
        return listOf(
            "plaintext_message_send",
            "plaintext_attachment_send",
            "telegram_init_data_native_identity",
            "public_token_issuance",
            "production_store_release",
            "background_key_export",
        )
    }
}

@Suppress("unused")
fun phantomAndroidAppShellMarkers(): List<String> {
    return listOf(
        APP_SHELL_MARKER,
        PHASE_MARKER,
        "PhantomAndroidAppShell",
        "PhantomProtocolBoundary",
        "Android Keystore boundary",
        "local_device_identity_boundary",
        "shared_protocol_vectors_required",
        "safety_number_or_qr_required",
        "call_sas_required",
        "relay_only_call_mode_required",
        "plaintext_messages_forbidden",
        "plaintext_attachments_forbidden",
        "telegram_auth_for_native_identity_forbidden",
        "public_token_issuance_forbidden",
        "production_release_forbidden",
    )
}
