import {
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
} from "./contactWarningNativePlatformAdapterPayloadFixtures.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS =
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness("desktop", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES, [
    "DesktopContactWarningPlatformAdapterReplayIdempotencyHarness",
    "DesktopContactWarningReplayCaseRunner",
    "DesktopContactWarningReplayDedupeStore",
  ]);

export function runContactWarningNativePlatformAdapterReplayIdempotencyHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS;
}
