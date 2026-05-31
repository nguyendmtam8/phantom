import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
} from "./tokenBootstrapLocalConfirmationBridgeAdapter.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    platform: "desktop",
    bridgeAdapter: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
    bridgeAdapterRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    harnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    platformSourceFile: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
    localAuthApiRef: "Desktop local confirmation API callback",
    localSignerApiRef: "OS credential vault local-only signing API callback",
    uiEventApiRef: "Desktop UI event reducer bridge API",
    rollbackApiRef: "Desktop rollback bridge API",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS;
}
