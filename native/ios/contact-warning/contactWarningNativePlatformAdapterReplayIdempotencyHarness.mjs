import {
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
} from "./contactWarningNativePlatformAdapterPayloadFixtures.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS =
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness("ios", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES, [
    "IosContactWarningPlatformAdapterReplayIdempotencyHarness",
    "IosContactWarningReplayCaseRunner",
    "IosContactWarningReplayDedupeStore",
  ]);

export function runContactWarningNativePlatformAdapterReplayIdempotencyHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS;
}
