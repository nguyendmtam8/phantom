import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
} from "./tokenBootstrapLocalConfirmationBridgeAdapter.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    platform: "android",
    bridgeAdapter: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
    bridgeAdapterRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    harnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    platformSourceFile: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
    localAuthApiRef: "BiometricPrompt local-only API callback",
    localSignerApiRef: "Android Keystore local-only signing API callback",
    uiEventApiRef: "Android UI event reducer bridge API",
    rollbackApiRef: "Android rollback bridge API",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS;
}
