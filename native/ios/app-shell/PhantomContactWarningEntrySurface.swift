import Foundation

private let CONTACT_WARNING_ENTRY_MARKER = "phantom_ios_contact_warning_entry_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomContactWarningEntryState {
    let badgeVisible: Bool
    let listEntryVisible: Bool
    let detailSurfaceOpen: Bool
    let sendBlocked: Bool
}

protocol PhantomContactWarningEntryBoundary {
    func renderWarningEntryBadge() -> Bool
    func renderWarningListEntry() -> [String]
    func openWarningDetailSurface(warningRef: String) -> Bool
    func routeVerifyNewDeviceAction(warningRef: String) -> String
    func routeReverifyAccountAction(warningRef: String) -> String
    func routeStopUsingRevokedDeviceAction(warningRef: String) -> String
    func routeReviewLostDeviceAction(warningRef: String) -> String
    func showSendBlockerFromWarning(warningRef: String) -> Bool
    func keepSeenOnlyVerificationUnresolved(warningRef: String) -> Bool
    func requireConfirmationForDestructiveReview(warningRef: String) -> Bool
}

final class PhantomIosContactWarningEntrySurface {
    private let boundary: PhantomContactWarningEntryBoundary

    init(boundary: PhantomContactWarningEntryBoundary) {
        self.boundary = boundary
    }

    func initialState(warningRef: String) -> PhantomContactWarningEntryState {
        return PhantomContactWarningEntryState(
            badgeVisible: boundary.renderWarningEntryBadge(),
            listEntryVisible: !boundary.renderWarningListEntry().isEmpty,
            detailSurfaceOpen: false,
            sendBlocked: boundary.showSendBlockerFromWarning(warningRef: warningRef)
        )
    }

    func openDetail(warningRef: String) -> Bool {
        return boundary.openWarningDetailSurface(warningRef: warningRef)
    }

    func routeVerificationAction(warningRef: String, accountLevel: Bool) -> String {
        if accountLevel {
            return boundary.routeReverifyAccountAction(warningRef: warningRef)
        }
        return boundary.routeVerifyNewDeviceAction(warningRef: warningRef)
    }

    func routeDestructiveReview(warningRef: String, lostDevice: Bool) -> String {
        if !boundary.requireConfirmationForDestructiveReview(warningRef: warningRef) {
            return "blocked_confirmation_required"
        }
        if lostDevice {
            return boundary.routeReviewLostDeviceAction(warningRef: warningRef)
        }
        return boundary.routeStopUsingRevokedDeviceAction(warningRef: warningRef)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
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
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosContactWarningEntryMarkers() -> [String] {
    return [
        CONTACT_WARNING_ENTRY_MARKER,
        PHASE_MARKER,
        "PhantomIosContactWarningEntrySurface",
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
    ]
}
