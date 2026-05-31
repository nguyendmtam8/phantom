import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS,
} from "./tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness({
    platform: "ios",
    replayHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS,
    replayHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    failureRollbackHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS;
}
