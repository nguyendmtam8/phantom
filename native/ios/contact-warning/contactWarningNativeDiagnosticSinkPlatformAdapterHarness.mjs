import {
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS,
} from "./contactWarningNativeDiagnosticSinkHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS =
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness("ios", CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS, [
    "ios_network_analytics_binding",
    "ios_crash_reporting_binding",
    "ios_os_log_export_binding",
    "ios_file_telemetry_binding",
    "ios_clipboard_export_binding",
    "ios_debug_export_binding",
    "ios_background_upload_binding",
  ]);

export function runContactWarningNativeDiagnosticSinkPlatformAdapterHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS;
}
