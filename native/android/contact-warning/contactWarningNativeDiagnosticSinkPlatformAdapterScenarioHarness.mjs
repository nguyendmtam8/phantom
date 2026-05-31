import {
  createContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS =
  createContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness(
    "android",
    CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS,
  );

export function runContactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS;
}
