import {
  TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN,
} from "./tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs";

export const TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-ios-local-confirmation-ui-module",
  platform: "ios",
  moduleName: "phantom-ios-token-bootstrap-local-confirmation-ui-module",
  moduleKind: "swift-ios-stub",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
    iosScreen: "ios_local_confirmation_screen_prototype_ready",
  },
  sdkBoundary: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
  iosScreen: TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN,
  sourceFiles: [
    "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift",
    "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
  ],
  uiSurfaces: [
    {
      screenState: "challenge_context_review",
      iosClass: "TokenBootstrapChallengeReviewView",
      sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "platform_local_auth_prompt",
      iosClass: "LocalAuthenticationController",
      sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "explicit_approve_or_cancel",
      iosClass: "TokenBootstrapExplicitApprovalSheet",
      sdkActions: ["reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "signed_envelope_ready_local_only",
      iosClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
      sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "encrypted_delivery_preview",
      iosClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
      sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "rollback_to_disabled",
      iosClass: "TokenBootstrapRollbackController",
      sdkActions: ["rollback_to_disabled"],
      localOnly: true,
    },
  ],
  guards: {
    importsSharedSdkBoundary: true,
    usesIosScreenDeclaration: true,
    laContextRequired: true,
    keychainAccessControlRequired: true,
    secureEnclavePreferred: true,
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

export function loadTokenBootstrapIosLocalConfirmationUiModule() {
  return TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE;
}
