package app.phantom.appshell

private const val CALL_SURFACE_MARKER = "phantom_android_call_verification_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomCallVerificationState(
    val localCallSasVisible: Boolean,
    val peerCallSasVisible: Boolean,
    val sasMismatchVisible: Boolean,
    val relayOnlyVisible: Boolean,
    val connectionTypeVisible: Boolean,
)

interface PhantomCallVerificationBoundary {
    fun displayLocalCallSas(): String
    fun displayPeerCallSas(peerDeviceId: String): String
    fun compareCallSas(peerDeviceId: String, sasCode: String): Boolean
    fun showSasMismatchWarning(peerDeviceId: String): Boolean
    fun showRelayOnlyCallMode(): Boolean
    fun toggleRelayOnlyCallMode(enabled: Boolean): Boolean
    fun showConnectionTypeMetadata(): String
    fun clearCallTrustOnRekey(peerDeviceId: String): Boolean
}

class PhantomAndroidCallVerificationSurface(
    private val boundary: PhantomCallVerificationBoundary,
) {
    fun initialState(): PhantomCallVerificationState {
        return PhantomCallVerificationState(
            localCallSasVisible = false,
            peerCallSasVisible = false,
            sasMismatchVisible = false,
            relayOnlyVisible = true,
            connectionTypeVisible = false,
        )
    }

    fun openCallTrustMaterial(peerDeviceId: String): Pair<String, String> {
        return Pair(boundary.displayLocalCallSas(), boundary.displayPeerCallSas(peerDeviceId))
    }

    fun compareVisibleSas(peerDeviceId: String, sasCode: String): Boolean {
        if (!boundary.compareCallSas(peerDeviceId, sasCode)) {
            return boundary.showSasMismatchWarning(peerDeviceId)
        }
        return true
    }

    fun enforceRelayOnlyVisibility(enabled: Boolean): Boolean {
        boundary.showRelayOnlyCallMode()
        return boundary.toggleRelayOnlyCallMode(enabled)
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "webrtc_media_capture",
            "sdp_or_ice_relay",
            "turn_credential_fetch",
            "network_access",
            "auth_refresh",
            "token_issuance",
            "private_key_access",
            "silent_call_trust_update",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidCallVerificationMarkers(): List<String> {
    return listOf(
        CALL_SURFACE_MARKER,
        PHASE_MARKER,
        "PhantomAndroidCallVerificationSurface",
        "PhantomCallVerificationBoundary",
        "src/shared/callVerificationProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "display_local_call_sas",
        "display_peer_call_sas",
        "compare_call_sas",
        "show_sas_mismatch_warning",
        "show_relay_only_call_mode",
        "toggle_relay_only_call_mode",
        "show_connection_type_metadata",
        "clear_call_trust_on_rekey",
        "local_public_call_metadata_only",
        "call_trust_visible_comparison_only",
        "user_visible_required",
        "webrtc_media_capture",
        "sdp_or_ice_relay",
        "turn_credential_fetch",
        "network_access",
        "auth_refresh",
        "token_issuance",
        "private_key_access",
        "silent_call_trust_update",
        "plaintext_message_send",
        "plaintext_attachment_send",
        "production_mutation",
    )
}
