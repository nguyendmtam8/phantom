import {
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness,
} from "../../shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs";
import {
  TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS,
} from "./tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs";

export const TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS =
  createTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    platform: "desktop",
    diagnosticSinkStubs: TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS,
    diagnosticSinkStubsSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
    platformAdapterHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
    platformAdapterInterface: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapter",
    deniedPlatformBindings: [
      "desktop_network_analytics_binding",
      "desktop_crash_reporting_binding",
      "desktop_console_export_binding",
      "desktop_file_telemetry_binding",
      "desktop_clipboard_export_binding",
      "desktop_debug_export_binding",
    ],
  });

export function loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness() {
  return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS;
}
