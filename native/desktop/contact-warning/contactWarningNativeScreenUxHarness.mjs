import {
  createContactWarningNativeScreenUxHarness,
} from "../../shared/contact-warning/contactWarningNativeScreenUxHarness.mjs";

export const CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS = createContactWarningNativeScreenUxHarness("desktop", [
  "DesktopContactWarningInboxPanel",
  "DesktopContactWarningDetailPanel",
  "DesktopContactWarningVerificationWindow",
  "DesktopContactWarningConfirmationPrompt",
  "DesktopContactWarningLocalTrustProgress",
  "DesktopContactWarningBlockedError",
]);

export function runContactWarningNativeScreenUxHarness() {
  return CONTACT_WARNING_NATIVE_SCREEN_UX_HARNESS;
}
