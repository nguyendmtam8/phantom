import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS,
} from "./tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES =
  createTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    platform: "android",
    scenarioHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS,
    scenarioHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    bridgeApiStubSourceFile: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
    payloadFixtureSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES;
}
