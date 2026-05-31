import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE,
} from "./tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    platform: "ios",
    adapterFacade: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE,
    adapterFacadeSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    replayHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS;
}
