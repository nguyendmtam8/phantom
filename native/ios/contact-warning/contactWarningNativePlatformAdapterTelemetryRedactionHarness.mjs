import {
  createContactWarningNativePlatformAdapterTelemetryRedactionHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS,
} from "./contactWarningNativePlatformAdapterFailureRollbackHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS =
  createContactWarningNativePlatformAdapterTelemetryRedactionHarness("ios", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS, [
    "IosContactWarningPlatformAdapterTelemetryRedactionHarness",
    "IosContactWarningRedactedTelemetryEventBuilder",
    "IosContactWarningLocalDiagnosticSink",
  ]);

export function runContactWarningNativePlatformAdapterTelemetryRedactionHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS;
}
