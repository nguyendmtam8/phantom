import {
  createContactWarningNativeDiagnosticSinkHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS,
} from "./contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS =
  createContactWarningNativeDiagnosticSinkHarness("desktop", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS, [
    "DesktopContactWarningNativeDiagnosticSinkHarness",
    "DesktopContactWarningInMemoryRedactedDiagnosticSink",
    "DesktopContactWarningDiagnosticSinkShapeValidator",
  ]);

export function runContactWarningNativeDiagnosticSinkHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS;
}
