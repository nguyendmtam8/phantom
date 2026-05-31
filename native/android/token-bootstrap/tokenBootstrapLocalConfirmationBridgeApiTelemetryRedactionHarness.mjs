import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS,
} from "./tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    platform: "android",
    failureRollbackHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS,
    failureRollbackHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    telemetryRedactionHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS;
}
