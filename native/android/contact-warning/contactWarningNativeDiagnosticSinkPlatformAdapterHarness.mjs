import {
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS,
} from "./contactWarningNativeDiagnosticSinkHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS =
  createContactWarningNativeDiagnosticSinkPlatformAdapterHarness("android", CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS, [
    "android_network_analytics_binding",
    "android_crash_reporting_binding",
    "android_logcat_export_binding",
    "android_file_telemetry_binding",
    "android_clipboard_export_binding",
    "android_debug_export_binding",
    "android_background_upload_binding",
  ]);

export function runContactWarningNativeDiagnosticSinkPlatformAdapterHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS;
}
