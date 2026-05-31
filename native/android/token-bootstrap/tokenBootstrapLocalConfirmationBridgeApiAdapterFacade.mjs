import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES,
} from "./tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE =
  createTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    platform: "android",
    payloadFixtures: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES,
    payloadFixtureSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    adapterFacadeSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    bridgeApiStubSourceFile: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
    bridgeAdapterSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE;
}
