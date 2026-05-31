import {
  TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN,
} from "../../android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN,
} from "../../desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN,
} from "../../ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
} from "./tokenBootstrapLocalConfirmationReducer.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY = {
  v: 1,
  kind: "device-lifecycle-token-bootstrap-native-local-confirmation-sdk-boundary",
  boundaryName: "@phantom/native-token-bootstrap-local-confirmation-sdk-boundary",
  currentServerState: "challenge_submit_public/disabled",
  publicTokenIssuance: "disabled",
  networkAccess: "forbidden",
  productionMutation: "forbidden",
  persistentStorageWrites: "forbidden",
  requiredDependencyStatuses: {
    reducer: "native_local_confirmation_reducer_harness_ready",
    androidScreen: "android_local_confirmation_screen_prototype_ready",
    iosScreen: "ios_local_confirmation_screen_prototype_ready",
    desktopScreen: "desktop_local_confirmation_screen_prototype_ready",
  },
  reducerHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
  platformScreens: [
    {
      platform: "android",
      moduleRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
      declaration: TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN,
    },
    {
      platform: "ios",
      moduleRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
      declaration: TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN,
    },
    {
      platform: "desktop",
      moduleRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
      declaration: TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN,
    },
  ],
  sdkActions: [
    "load_challenge_readonly",
    "start_platform_local_auth",
    "reduce_screen_event",
    "reduce_sdk_event",
    "build_signed_envelope_local_only",
    "prepare_encrypted_delivery_preview",
    "rollback_to_disabled",
  ],
  forbiddenSdkActions: [
    "issue_challenge",
    "submit_signed_envelope",
    "issue_lifecycle_token",
    "rotate_lifecycle_token",
    "persist_lifecycle_token",
    "network_request",
  ],
  scenarioNames: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS.scenarioTraces.map((scenario) => scenario.name),
  guards: {
    typedReducerApiOnly: true,
    platformScreensRequired: true,
    noSubmitAction: true,
    noNetworkRequests: true,
    noProductionMutation: true,
    noPersistentStorageWrites: true,
    noTokenIssuance: true,
    noPlaintextRequesterToken: true,
    noProductionSecrets: true,
  },
};

export function loadTokenBootstrapNativeLocalConfirmationSdkBoundary() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY;
}
