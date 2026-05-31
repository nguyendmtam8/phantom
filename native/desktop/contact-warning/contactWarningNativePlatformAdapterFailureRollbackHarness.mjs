import {
  createContactWarningNativePlatformAdapterFailureRollbackHarness,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs";
import {
  CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS,
} from "./contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS =
  createContactWarningNativePlatformAdapterFailureRollbackHarness("desktop", CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_REPLAY_IDEMPOTENCY_HARNESS, [
    "DesktopContactWarningPlatformAdapterFailureRollbackHarness",
    "DesktopContactWarningFailureCaseRunner",
    "DesktopContactWarningRollbackStore",
  ]);

export function runContactWarningNativePlatformAdapterFailureRollbackHarness() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS;
}
