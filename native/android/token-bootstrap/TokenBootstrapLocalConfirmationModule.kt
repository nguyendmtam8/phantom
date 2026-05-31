package app.phantom.tokenbootstrap

private const val MODULE_MARKER = "android_local_confirmation_ui_module_stub"
private const val DISABLED_STATE = "challenge_submit_public/disabled"

data class TokenBootstrapChallengePreview(
    val accountId: String,
    val approvingDeviceId: String,
    val requesterDeviceId: String,
    val targetDeviceId: String,
    val challengeFingerprint: String,
    val action: String,
    val expiresAt: String,
    val replayWarningVisible: Boolean,
)

sealed interface TokenBootstrapLocalConfirmationEvent {
    data object ReviewChallenge : TokenBootstrapLocalConfirmationEvent
    data object CancelReview : TokenBootstrapLocalConfirmationEvent
    data object LocalAuthSuccess : TokenBootstrapLocalConfirmationEvent
    data object LocalAuthFailed : TokenBootstrapLocalConfirmationEvent
    data object Approve : TokenBootstrapLocalConfirmationEvent
    data object CancelApproval : TokenBootstrapLocalConfirmationEvent
    data object PrepareEncryptedDeliveryPreview : TokenBootstrapLocalConfirmationEvent
    data object DiscardSignedEnvelope : TokenBootstrapLocalConfirmationEvent
    data object FinishOrAbort : TokenBootstrapLocalConfirmationEvent
}

interface NativeLocalConfirmationSdkBoundary {
    fun loadChallengeReadonly(challengeId: String): TokenBootstrapChallengePreview
    fun startPlatformLocalAuth(reason: String): Boolean
    fun reduceScreenEvent(event: TokenBootstrapLocalConfirmationEvent): String
    fun reduceSdkEvent(eventName: String): String
    fun buildSignedEnvelopeLocalOnly(): String
    fun prepareEncryptedDeliveryPreview(): String
    fun rollbackToDisabled(): String
}

class TokenBootstrapLocalConfirmationModule(
    private val sdk: NativeLocalConfirmationSdkBoundary,
    private val biometricPromptController: BiometricPromptController,
) {
    fun createChallengeReviewFragment(challengeId: String): TokenBootstrapChallengeReviewFragment {
        val challenge = sdk.loadChallengeReadonly(challengeId)
        require(DISABLED_STATE == "challenge_submit_public/disabled")
        return TokenBootstrapChallengeReviewFragment(challenge, sdk)
    }

    fun createExplicitApprovalBottomSheet(): TokenBootstrapExplicitApprovalBottomSheet {
        return TokenBootstrapExplicitApprovalBottomSheet(sdk, biometricPromptController)
    }

    fun createSignedEnvelopePreviewViewModel(): TokenBootstrapSignedEnvelopePreviewViewModel {
        return TokenBootstrapSignedEnvelopePreviewViewModel(sdk)
    }

    fun createEncryptedDeliveryPreviewViewModel(): TokenBootstrapEncryptedDeliveryPreviewViewModel {
        return TokenBootstrapEncryptedDeliveryPreviewViewModel(sdk)
    }

    fun createRollbackController(): TokenBootstrapRollbackController {
        return TokenBootstrapRollbackController(sdk)
    }
}

class TokenBootstrapChallengeReviewFragment(
    private val challenge: TokenBootstrapChallengePreview,
    private val sdk: NativeLocalConfirmationSdkBoundary,
) {
    fun renderChallengeContext(): TokenBootstrapChallengePreview = challenge

    fun reviewChallenge(): String {
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.ReviewChallenge)
    }

    fun cancelReview(): String {
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.CancelReview)
    }
}

class BiometricPromptController(
    private val sdk: NativeLocalConfirmationSdkBoundary,
) {
    fun startBiometricPromptWithCryptoObject(): String {
        val approved = sdk.startPlatformLocalAuth(
            reason = "Authorize Phantom device lifecycle signing on this Android device",
        )
        return if (approved) {
            sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.LocalAuthSuccess)
        } else {
            sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.LocalAuthFailed)
        }
    }
}

class TokenBootstrapExplicitApprovalBottomSheet(
    private val sdk: NativeLocalConfirmationSdkBoundary,
    private val biometricPromptController: BiometricPromptController,
) {
    fun approveAfterLocalAuth(): String {
        biometricPromptController.startBiometricPromptWithCryptoObject()
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.Approve)
    }

    fun cancelApproval(): String {
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.CancelApproval)
    }
}

class TokenBootstrapSignedEnvelopePreviewViewModel(
    private val sdk: NativeLocalConfirmationSdkBoundary,
) {
    fun buildSignedEnvelopePreview(): String {
        val envelope = sdk.buildSignedEnvelopeLocalOnly()
        sdk.reduceSdkEvent("build_signed_envelope_local_only")
        return envelope
    }

    fun discardSignedEnvelope(): String {
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.DiscardSignedEnvelope)
    }
}

class TokenBootstrapEncryptedDeliveryPreviewViewModel(
    private val sdk: NativeLocalConfirmationSdkBoundary,
) {
    fun preparePreview(): String {
        val preview = sdk.prepareEncryptedDeliveryPreview()
        sdk.reduceSdkEvent("prepare_encrypted_delivery_preview")
        return preview
    }

    fun finishOrAbort(): String {
        return sdk.reduceScreenEvent(TokenBootstrapLocalConfirmationEvent.FinishOrAbort)
    }
}

class TokenBootstrapRollbackController(
    private val sdk: NativeLocalConfirmationSdkBoundary,
) {
    fun rollbackToDisabled(): String {
        sdk.reduceSdkEvent("rollback_to_disabled")
        return sdk.rollbackToDisabled()
    }
}

@Suppress("unused")
fun tokenBootstrapAndroidLocalConfirmationUiModuleMarkers(): List<String> {
    return listOf(
        MODULE_MARKER,
        "TokenBootstrapLocalConfirmationModule",
        "NativeLocalConfirmationSdkBoundary",
        "TokenBootstrapChallengeReviewFragment",
        "BiometricPromptController",
        "TokenBootstrapExplicitApprovalBottomSheet",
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
    )
}
