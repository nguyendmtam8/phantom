import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS,
} from "./tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES =
  createTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    platform: "desktop",
    scenarioHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS,
    scenarioHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    bridgeApiStubSourceFile: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
    payloadFixtureSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES;
}
