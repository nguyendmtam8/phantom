package app.phantom.appshell

private const val CONTACT_WARNING_ENTRY_MARKER = "phantom_android_contact_warning_entry_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomContactWarningEntryState(
    val badgeVisible: Boolean,
    val listEntryVisible: Boolean,
    val detailSurfaceOpen: Boolean,
    val sendBlocked: Boolean,
)

interface PhantomContactWarningEntryBoundary {
    fun renderWarningEntryBadge(): Boolean
    fun renderWarningListEntry(): List<String>
    fun openWarningDetailSurface(warningRef: String): Boolean
    fun routeVerifyNewDeviceAction(warningRef: String): String
    fun routeReverifyAccountAction(warningRef: String): String
    fun routeStopUsingRevokedDeviceAction(warningRef: String): String
    fun routeReviewLostDeviceAction(warningRef: String): String
    fun showSendBlockerFromWarning(warningRef: String): Boolean
    fun keepSeenOnlyVerificationUnresolved(warningRef: String): Boolean
    fun requireConfirmationForDestructiveReview(warningRef: String): Boolean
}

class PhantomAndroidContactWarningEntrySurface(
    private val boundary: PhantomContactWarningEntryBoundary,
) {
    fun initialState(warningRef: String): PhantomContactWarningEntryState {
        return PhantomContactWarningEntryState(
            badgeVisible = boundary.renderWarningEntryBadge(),
            listEntryVisible = boundary.renderWarningListEntry().isNotEmpty(),
            detailSurfaceOpen = false,
            sendBlocked = boundary.showSendBlockerFromWarning(warningRef),
        )
    }

    fun openDetail(warningRef: String): Boolean {
        return boundary.openWarningDetailSurface(warningRef)
    }

    fun routeVerificationAction(warningRef: String, accountLevel: Boolean): String {
        return if (accountLevel) {
            boundary.routeReverifyAccountAction(warningRef)
        } else {
            boundary.routeVerifyNewDeviceAction(warningRef)
        }
    }

    fun routeDestructiveReview(warningRef: String, lostDevice: Boolean): String {
        if (!boundary.requireConfirmationForDestructiveReview(warningRef)) {
            return "blocked_confirmation_required"
        }
        return if (lostDevice) {
            boundary.routeReviewLostDeviceAction(warningRef)
        } else {
            boundary.routeStopUsingRevokedDeviceAction(warningRef)
        }
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "network_access",
            "server_lifecycle_mutation",
            "silent_trust_update",
            "telegram_auth_dependency",
            "token_issuance",
            "private_key_access",
            "raw_identifier_export",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidContactWarningEntryMarkers(): List<String> {
    return listOf(
        CONTACT_WARNING_ENTRY_MARKER,
        PHASE_MARKER,
        "PhantomAndroidContactWarningEntrySurface",
        "PhantomContactWarningEntryBoundary",
        "src/shared/contactWarningProtocolCore.ts",
        "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
        "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
        "render_warning_entry_badge",
        "render_warning_list_entry",
        "open_warning_detail_surface",
        "route_verify_new_device_action",
        "route_reverify_account_action",
        "route_stop_using_revoked_device_action",
        "route_review_lost_device_action",
        "show_send_blocker_from_warning",
        "keep_seen_only_verification_unresolved",
        "require_confirmation_for_destructive_review",
        "local_warning_action_entry_only",
        "shared_contact_warning_harness_controls_resolution",
        "redacted_warning_metadata_only",
        "network_access",
        "server_lifecycle_mutation",
        "silent_trust_update",
        "telegram_auth_dependency",
        "token_issuance",
        "private_key_access",
        "raw_identifier_export",
        "plaintext_message_send",
        "plaintext_attachment_send",
        "production_mutation",
    )
}
