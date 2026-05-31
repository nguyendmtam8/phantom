import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS,
} from "./tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    platform: "android",
    telemetryRedactionHarness: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS,
    telemetryRedactionHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    diagnosticSinkStubsSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    diagnosticSinkInterface: "AndroidNativeLocalConfirmationDiagnosticSink",
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS;
}
