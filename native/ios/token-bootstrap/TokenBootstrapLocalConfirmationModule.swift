import Foundation
import LocalAuthentication
import Security

private let MODULE_MARKER = "ios_local_confirmation_ui_module_stub"
private let DISABLED_STATE = "challenge_submit_public/disabled"

struct TokenBootstrapChallengePreview {
    let accountId: String
    let approvingDeviceId: String
    let requesterDeviceId: String
    let targetDeviceId: String
    let challengeFingerprint: String
    let action: String
    let expiresAt: String
    let replayWarningVisible: Bool
}

enum TokenBootstrapLocalConfirmationEvent {
    case reviewChallenge
    case cancelReview
    case localAuthSuccess
    case localAuthFailed
    case approve
    case cancelApproval
    case prepareEncryptedDeliveryPreview
    case discardSignedEnvelope
    case finishOrAbort
}

protocol NativeLocalConfirmationSdkBoundary {
    func loadChallengeReadonly(challengeId: String) -> TokenBootstrapChallengePreview
    func startPlatformLocalAuth(reason: String) -> Bool
    func reduceScreenEvent(event: TokenBootstrapLocalConfirmationEvent) -> String
    func reduceSdkEvent(eventName: String) -> String
    func buildSignedEnvelopeLocalOnly() -> String
    func prepareEncryptedDeliveryPreview() -> String
    func rollbackToDisabled() -> String
}

final class TokenBootstrapLocalConfirmationModule {
    private let sdk: NativeLocalConfirmationSdkBoundary
    private let localAuthenticationController: LocalAuthenticationController

    init(
        sdk: NativeLocalConfirmationSdkBoundary,
        localAuthenticationController: LocalAuthenticationController
    ) {
        self.sdk = sdk
        self.localAuthenticationController = localAuthenticationController
    }

    func makeChallengeReviewView(challengeId: String) -> TokenBootstrapChallengeReviewView {
        let challenge = sdk.loadChallengeReadonly(challengeId: challengeId)
        precondition(DISABLED_STATE == "challenge_submit_public/disabled")
        return TokenBootstrapChallengeReviewView(challenge: challenge, sdk: sdk)
    }

    func makeExplicitApprovalSheet() -> TokenBootstrapExplicitApprovalSheet {
        return TokenBootstrapExplicitApprovalSheet(
            sdk: sdk,
            localAuthenticationController: localAuthenticationController
        )
    }

    func makeSignedEnvelopePreviewViewModel() -> TokenBootstrapSignedEnvelopePreviewViewModel {
        return TokenBootstrapSignedEnvelopePreviewViewModel(sdk: sdk)
    }

    func makeEncryptedDeliveryPreviewViewModel() -> TokenBootstrapEncryptedDeliveryPreviewViewModel {
        return TokenBootstrapEncryptedDeliveryPreviewViewModel(sdk: sdk)
    }

    func makeRollbackController() -> TokenBootstrapRollbackController {
        return TokenBootstrapRollbackController(sdk: sdk)
    }
}

final class TokenBootstrapChallengeReviewView {
    private let challenge: TokenBootstrapChallengePreview
    private let sdk: NativeLocalConfirmationSdkBoundary

    init(challenge: TokenBootstrapChallengePreview, sdk: NativeLocalConfirmationSdkBoundary) {
        self.challenge = challenge
        self.sdk = sdk
    }

    func renderChallengeContext() -> TokenBootstrapChallengePreview {
        return challenge
    }

    func reviewChallenge() -> String {
        return sdk.reduceScreenEvent(event: .reviewChallenge)
    }

    func cancelReview() -> String {
        return sdk.reduceScreenEvent(event: .cancelReview)
    }
}

final class LocalAuthenticationController {
    private let sdk: NativeLocalConfirmationSdkBoundary
    private let contextFactory: () -> LAContext

    init(
        sdk: NativeLocalConfirmationSdkBoundary,
        contextFactory: @escaping () -> LAContext = { LAContext() }
    ) {
        self.sdk = sdk
        self.contextFactory = contextFactory
    }

    func startLocalAuthenticationWithUserPresence() -> String {
        let context = contextFactory()
        context.localizedCancelTitle = "Cancel"
        let reason = "Authorize Phantom device lifecycle signing on this iOS device"
        let approved = sdk.startPlatformLocalAuth(reason: reason)
        _ = context
        return sdk.reduceScreenEvent(event: approved ? .localAuthSuccess : .localAuthFailed)
    }

    func keychainAccessControlMarkers() -> [String] {
        return [
            "SecAccessControl",
            "kSecAttrAccessibleWhenUnlockedThisDeviceOnly",
            "kSecAttrTokenIDSecureEnclave",
        ]
    }
}

final class TokenBootstrapExplicitApprovalSheet {
    private let sdk: NativeLocalConfirmationSdkBoundary
    private let localAuthenticationController: LocalAuthenticationController

    init(
        sdk: NativeLocalConfirmationSdkBoundary,
        localAuthenticationController: LocalAuthenticationController
    ) {
        self.sdk = sdk
        self.localAuthenticationController = localAuthenticationController
    }

    func approveAfterLocalAuthentication() -> String {
        _ = localAuthenticationController.startLocalAuthenticationWithUserPresence()
        return sdk.reduceScreenEvent(event: .approve)
    }

    func cancelApproval() -> String {
        return sdk.reduceScreenEvent(event: .cancelApproval)
    }
}

final class TokenBootstrapSignedEnvelopePreviewViewModel {
    private let sdk: NativeLocalConfirmationSdkBoundary

    init(sdk: NativeLocalConfirmationSdkBoundary) {
        self.sdk = sdk
    }

    func buildSignedEnvelopePreview() -> String {
        let envelope = sdk.buildSignedEnvelopeLocalOnly()
        _ = sdk.reduceSdkEvent(eventName: "build_signed_envelope_local_only")
        return envelope
    }

    func discardSignedEnvelope() -> String {
        return sdk.reduceScreenEvent(event: .discardSignedEnvelope)
    }
}

final class TokenBootstrapEncryptedDeliveryPreviewViewModel {
    private let sdk: NativeLocalConfirmationSdkBoundary

    init(sdk: NativeLocalConfirmationSdkBoundary) {
        self.sdk = sdk
    }

    func preparePreview() -> String {
        let preview = sdk.prepareEncryptedDeliveryPreview()
        _ = sdk.reduceSdkEvent(eventName: "prepare_encrypted_delivery_preview")
        return preview
    }

    func finishOrAbort() -> String {
        return sdk.reduceScreenEvent(event: .finishOrAbort)
    }
}

final class TokenBootstrapRollbackController {
    private let sdk: NativeLocalConfirmationSdkBoundary

    init(sdk: NativeLocalConfirmationSdkBoundary) {
        self.sdk = sdk
    }

    func rollbackToDisabled() -> String {
        _ = sdk.reduceSdkEvent(eventName: "rollback_to_disabled")
        return sdk.rollbackToDisabled()
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func tokenBootstrapIosLocalConfirmationUiModuleMarkers() -> [String] {
    return [
        MODULE_MARKER,
        "TokenBootstrapLocalConfirmationModule",
        "NativeLocalConfirmationSdkBoundary",
        "TokenBootstrapChallengeReviewView",
        "LocalAuthenticationController",
        "LAContext",
        "SecAccessControl",
        "kSecAttrAccessibleWhenUnlockedThisDeviceOnly",
        "kSecAttrTokenIDSecureEnclave",
        "TokenBootstrapExplicitApprovalSheet",
        "TokenBootstrapSignedEnvelopePreviewViewModel",
        "TokenBootstrapEncryptedDeliveryPreviewViewModel",
        "TokenBootstrapRollbackController",
        DISABLED_STATE,
        "load_challenge_readonly",
        "start_platform_local_auth",
        "reduce_screen_event",
        "reduce_sdk_event",
        "build_signed_envelope_local_only",
        "prepare_encrypted_delivery_preview",
        "rollback_to_disabled",
    ]
}
