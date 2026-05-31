import {
  TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE,
} from "../../android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
import {
  TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE,
} from "../../desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
import {
  TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE,
} from "../../ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
} from "./tokenBootstrapLocalConfirmationSdkBoundary.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-local-confirmation-runtime-package",
  packageName: "@phantom/native-token-bootstrap-local-confirmation-runtime",
  runtimeMarker: "native_local_confirmation_runtime_package",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
    androidUiModule: "android_local_confirmation_ui_module_stub_ready",
    iosUiModule: "ios_local_confirmation_ui_module_stub_ready",
    desktopUiModule: "desktop_local_confirmation_ui_module_stub_ready",
  },
  sdkBoundary: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY,
  platformUiModules: [
    {
      platform: "android",
      moduleRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
      declaration: TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE,
    },
    {
      platform: "ios",
      moduleRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
      declaration: TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE,
    },
    {
      platform: "desktop",
      moduleRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
      declaration: TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE,
    },
  ],
  sections: [
    "shared_sdk_boundary",
    "android_ui_module",
    "ios_ui_module",
    "desktop_ui_module",
    "local_challenge_review",
    "platform_local_auth",
    "explicit_approval",
    "local_only_signed_envelope_preview",
    "encrypted_delivery_preview",
    "rollback_to_disabled",
  ],
  runtimeActions: [
    "load_challenge_readonly",
    "start_platform_local_auth",
    "reduce_screen_event",
    "reduce_sdk_event",
    "build_signed_envelope_local_only",
    "prepare_encrypted_delivery_preview",
    "rollback_to_disabled",
  ],
  forbiddenRuntimeActions: [
    "issue_challenge",
    "submit_signed_envelope",
    "issue_lifecycle_token",
    "rotate_lifecycle_token",
    "persist_lifecycle_token",
    "network_request",
    "background_signing",
    "auto_approve",
  ],
  sourceFiles: [
    "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
    "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
    "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt",
    "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift",
    "native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts",
  ],
  packageExports: [
    "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE",
    "loadTokenBootstrapNativeLocalConfirmationRuntimePackage",
  ],
  platformMarkers: [
    "android_local_confirmation_ui_module_stub",
    "ios_local_confirmation_ui_module_stub",
    "desktop_local_confirmation_ui_module_stub",
  ],
  guards: {
    sharedSdkBoundaryRequired: true,
    platformUiModulesRequired: true,
    commonRuntimeActionsOnly: true,
    noSubmitAction: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noPersistentStorageWrites: true,
    noTokenIssuance: true,
    noBackgroundSigning: true,
    noPlaintextRequesterToken: true,
    rollbackAlwaysAvailable: true,
    telemetryRedacted: true,
  },
};

export function loadTokenBootstrapNativeLocalConfirmationRuntimePackage() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE;
}
