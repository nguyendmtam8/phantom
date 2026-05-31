import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE,
} from "./tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    platform: "android",
    adapterFacade: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE,
    adapterFacadeSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    replayHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS;
}
