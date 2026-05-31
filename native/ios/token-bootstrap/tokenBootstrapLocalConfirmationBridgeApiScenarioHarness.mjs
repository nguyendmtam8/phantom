import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
} from "./tokenBootstrapLocalConfirmationBridgeAdapter.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    platform: "ios",
    bridgeAdapter: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
    bridgeAdapterRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    harnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    platformSourceFile: "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
    localAuthApiRef: "LAContext local-only API callback",
    localSignerApiRef: "Secure Enclave local-only signing API callback",
    uiEventApiRef: "iOS UI event reducer bridge API",
    rollbackApiRef: "iOS rollback bridge API",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS;
}
