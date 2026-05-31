import {
  createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures,
} from "../../shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs";
import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterScenarioHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES =
  createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures(
    "desktop",
    CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS,
  );

export function runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures() {
  return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES;
}
