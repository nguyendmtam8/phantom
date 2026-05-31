import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES,
} from "./tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE =
  createTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    platform: "desktop",
    payloadFixtures: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES,
    payloadFixtureSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    adapterFacadeSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    bridgeApiStubSourceFile: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
    bridgeAdapterSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    callbackInterface: "DesktopNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE;
}
