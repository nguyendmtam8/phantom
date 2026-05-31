import {
  createContactWarningNativePlatformAdapterPayloadFixtures,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS,
} from "./contactWarningNativePlatformAdapterScenarioHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES =
  createContactWarningNativePlatformAdapterPayloadFixtures("ios", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS, [
    "IosContactWarningPlatformAdapterPayloadFixtures",
    "IosContactWarningOperationPayloadSchemas",
    "IosContactWarningScenarioPayloadTrace",
  ]);

export function runContactWarningNativePlatformAdapterPayloadFixtures() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES;
}
