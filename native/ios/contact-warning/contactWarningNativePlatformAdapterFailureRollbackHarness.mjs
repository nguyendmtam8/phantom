import {
  createContactWarningNativePlatformAdapterFailureRollbackHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS,
} from "./contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS =
  createContactWarningNativePlatformAdapterFailureRollbackHarness("ios", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS, [
    "IosContactWarningPlatformAdapterFailureRollbackHarness",
    "IosContactWarningFailureCaseRunner",
    "IosContactWarningRollbackStore",
  ]);

export function runContactWarningNativePlatformAdapterFailureRollbackHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS;
}
