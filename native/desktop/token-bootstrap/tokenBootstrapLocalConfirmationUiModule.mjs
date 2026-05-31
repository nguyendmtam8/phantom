import {
  TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN,
} from "./tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs";

export const TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-desktop-local-confirmation-ui-module",
  platform: "desktop",
  moduleName: "phantom-desktop-token-bootstrap-local-confirmation-ui-module",
  moduleKind: "typescript-desktop-stub",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
    desktopScreen: "desktop_local_confirmation_screen_prototype_ready",
  },
  sdkBoundary: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
  desktopScreen: TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN,
  sourceFiles: [
    "native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts",
    "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
  ],
  uiSurfaces: [
    {
      screenState: "challenge_context_review",
      desktopClass: "TokenBootstrapChallengeReviewWindow",
      sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "platform_local_auth_prompt",
      desktopClass: "DesktopLocalAuthPrompt",
      sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "explicit_approve_or_cancel",
      desktopClass: "TokenBootstrapExplicitApprovalDialog",
      sdkActions: ["reduce_screen_event"],
      localOnly: true,
    },
    {
      screenState: "signed_envelope_ready_local_only",
      desktopClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
      sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "encrypted_delivery_preview",
      desktopClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
      sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
      localOnly: true,
    },
    {
      screenState: "rollback_to_disabled",
      desktopClass: "TokenBootstrapRollbackController",
      sdkActions: ["rollback_to_disabled"],
      localOnly: true,
    },
  ],
  guards: {
    importsSharedSdkBoundary: true,
    usesDesktopScreenDeclaration: true,
    desktopLocalAuthRequired: true,
    osCredentialVaultRequired: true,
    windowsHelloSupported: true,
    macosLocalAuthenticationSupported: true,
    linuxExplicitConfirmationSupported: true,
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

export function loadTokenBootstrapDesktopLocalConfirmationUiModule() {
  return TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE;
}
