import {
  createContactWarningNativePlatformAdapterScenarioHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE,
} from "./contactWarningNativePlatformAdapterFacade.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS =
  createContactWarningNativePlatformAdapterScenarioHarness("desktop", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE, [
    "DesktopContactWarningPlatformAdapterScenarioHarness",
    "DesktopContactWarningPlatformOperationTraceRunner",
    "DesktopContactWarningForbiddenBypassTraceRunner",
  ]);

export function runContactWarningNativePlatformAdapterScenarioHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SCENARIO_HARNESS;
}
