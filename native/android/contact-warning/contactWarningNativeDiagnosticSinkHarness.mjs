import {
  createContactWarningNativeDiagnosticSinkHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS,
} from "./contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS =
  createContactWarningNativeDiagnosticSinkHarness("android", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS, [
    "AndroidContactWarningNativeDiagnosticSinkHarness",
    "AndroidContactWarningInMemoryRedactedDiagnosticSink",
    "AndroidContactWarningDiagnosticSinkShapeValidator",
  ]);

export function runContactWarningNativeDiagnosticSinkHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS;
}
