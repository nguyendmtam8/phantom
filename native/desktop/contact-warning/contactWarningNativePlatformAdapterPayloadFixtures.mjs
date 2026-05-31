import {
  createContactWarningNativePlatformAdapterPayloadFixtures,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS,
} from "./contactWarningNativePlatformAdapterScenarioHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES =
  createContactWarningNativePlatformAdapterPayloadFixtures("desktop", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS, [
    "DesktopContactWarningPlatformAdapterPayloadFixtures",
    "DesktopContactWarningOperationPayloadSchemas",
    "DesktopContactWarningScenarioPayloadTrace",
  ]);

export function runContactWarningNativePlatformAdapterPayloadFixtures() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES;
}
