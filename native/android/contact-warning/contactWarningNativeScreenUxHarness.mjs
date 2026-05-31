import {
  createContactWarningNativeScreenUxHarness,
} from "../../shared/contact-warning/contactWarningNativeScreenUxHarness.mjs";

export const CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS = createContactWarningNativeScreenUxHarness("android", [
  "AndroidContactWarningInboxScreen",
  "AndroidContactWarningDetailSheet",
  "AndroidContactWarningVerificationRoute",
  "AndroidContactWarningConfirmationDialog",
  "AndroidContactWarningLocalTrustProgress",
  "AndroidContactWarningBlockedError",
]);

export function runContactWarningNativeScreenUxHarness() {
  return CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS;
}
