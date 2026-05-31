import {
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS,
} from "./contactWarningNativeDiagnosticSinkHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS =
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness("desktop", CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS, [
    "desktop_network_analytics_binding",
    "desktop_crash_reporting_binding",
    "desktop_console_export_binding",
    "desktop_file_telemetry_binding",
    "desktop_clipboard_export_binding",
    "desktop_debug_export_binding",
    "desktop_background_upload_binding",
  ]);

export function runContactWarningNativeDiagnosticSinkPlatformAdapterHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS;
}
