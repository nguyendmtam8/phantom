package app.phantom.appshell

private const val SAFETY_SURFACE_MARKER = "phantom_android_safety_verification_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomSafetyVerificationState(
    val ownSafetyNumberVisible: Boolean,
    val peerSafetyNumberVisible: Boolean,
    val ownQrPayloadVisible: Boolean,
    val peerQrParsed: Boolean,
    val changedKeyBlocked: Boolean,
)

interface PhantomSafetyVerificationBoundary {
    fun displayOwnSafetyNumber(): String
    fun displayPeerSafetyNumber(peerDeviceId: String): String
    fun displayOwnQrPayload(): String
    fun scanPeerQrPayload(): String?
    fun parsePeerQrPayload(payload: String): Boolean
    fun compareSafetyNumber(peerDeviceId: String, digits: String): Boolean
    fun markDeviceVerifiedAfterExplicitAction(peerDeviceId: String): Boolean
    fun showChangedKeyBlocker(peerDeviceId: String): Boolean
}

class PhantomAndroidSafetyVerificationSurface(
    private val boundary: PhantomSafetyVerificationBoundary,
) {
    fun initialState(): PhantomSafetyVerificationState {
        return PhantomSafetyVerificationState(
            ownSafetyNumberVisible = false,
            peerSafetyNumberVisible = false,
            ownQrPayloadVisible = false,
            peerQrParsed = false,
            changedKeyBlocked = false,
        )
    }

    fun openOwnVerificationMaterial(): Pair<String, String> {
        return Pair(boundary.displayOwnSafetyNumber(), boundary.displayOwnQrPayload())
    }

    fun verifyPeerAfterExplicitAction(peerDeviceId: String, digits: String): Boolean {
        if (!boundary.compareSafetyNumber(peerDeviceId, digits)) {
            return boundary.showChangedKeyBlocker(peerDeviceId)
        }
        return boundary.markDeviceVerifiedAfterExplicitAction(peerDeviceId)
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "silent_trust_update",
            "server_trust_mutation",
            "telegram_auth_dependency",
            "private_key_access",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidSafetyVerificationMarkers(): List<String> {
    return listOf(
        SAFETY_SURFACE_MARKER,
        PHASE_MARKER,
        "PhantomAndroidSafetyVerificationSurface",
        "PhantomSafetyVerificationBoundary",
        "src/shared/identityProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "display_own_safety_number",
        "display_peer_safety_number",
        "display_own_qr_payload",
        "scan_peer_qr_payload",
        "parse_peer_qr_payload",
        "compare_safety_number",
        "explicit_mark_device_verified",
        "changed_key_blocker",
        "local_public_metadata_only",
        "local_explicit_user_action_only",
        "silent_trust_update",
        "server_trust_mutation",
        "telegram_auth_dependency",
        "private_key_access",
        "plaintext_message_send",
        "plaintext_attachment_send",
        "production_mutation",
    )
}
