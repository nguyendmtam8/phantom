import {
  TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN,
} from "./tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs";

export const TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-android-local-confirmation-ui-module",
  platform: "android",
  moduleName: "phantom-android-token-bootstrap-local-confirmation-ui-module",
  moduleKind: "kotlin-android-stub",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
    androidScreen: "android_local_confirmation_screen_prototype_ready",
  },
  sdkBoundary: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
  androidScreen: TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN,
  sourceFiles: [
    "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt",
    "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
  ],
  uiSurfaces: [
    {
      screenState: "challenge_context_review",
      androidClass: "TokenBootstrapChallengeReviewFragment",
      sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "platform_local_auth_prompt",
      androidClass: "BiometricPromptController",
      sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "explicit_approve_or_cancel",
      androidClass: "TokenBootstrapExplicitApprovalBottomSheet",
      sdkActions: ["reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "signed_envelope_ready_local_only",
      androidClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
      sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "encrypted_delivery_preview",
      androidClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
      sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "rollback_to_disabled",
      androidClass: "TokenBootstrapRollbackController",
      sdkActions: ["rollback_to_disabled"],
      localOnly: true,
    },
  ],
  guards: {
    importsSharedSdkBoundary: true,
    usesAndroidScreenDeclaration: true,
    biometricPromptRequired: true,
    keystoreCryptoObjectRequired: true,
    explicitApprovalRequired: true,
    noSubmitAction: true,
    noNetworkClient: true,
    noRepositoryWrites: true,
    noPlaintextTokenRender: true,
    noBackgroundSigning: true,
    rollbackAlwaysAvailable: true,
    telemetryRedacted: true,
  },
};

export function loadTokenBootstrapAndroidLocalConfirmationUiModule() {
  return TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE;
}
