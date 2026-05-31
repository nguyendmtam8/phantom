import {
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES,
} from "./contactWarningNativePlatformAdapterPayloadFixtures.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS =
  createContactWarningNativePlatformAdapterReplayIdempotencyHarness("android", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_PAYLOAD_FIXTURES, [
    "AndroidContactWarningPlatformAdapterReplayIdempotencyHarness",
    "AndroidContactWarningReplayCaseRunner",
    "AndroidContactWarningReplayDedupeStore",
  ]);

export function runContactWarningNativePlatformAdapterReplayIdempotencyHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS;
}
