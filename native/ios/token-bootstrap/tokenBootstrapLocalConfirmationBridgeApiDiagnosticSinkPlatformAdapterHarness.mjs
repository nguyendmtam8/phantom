import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    platform: "ios",
    diagnosticSinkStubs: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS,
    diagnosticSinkStubsSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    platformAdapterInterface: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapter",
    deniedPlatformBindings: [
      "ios_network_analytics_binding",
      "ios_crash_reporting_binding",
      "ios_os_log_export_binding",
      "ios_file_telemetry_binding",
      "ios_clipboard_export_binding",
      "ios_debug_export_binding",
    ],
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS;
}
