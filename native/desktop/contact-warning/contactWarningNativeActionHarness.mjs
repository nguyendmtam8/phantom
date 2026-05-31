import {
  createContactWarningNativeActionHarness,
} from "../../shared/contact-warning/contactWarningNativeActionHarness.mjs";

export const CONTACT_WARNING_NATIVE_ACTION_HARNESS = createContactWarningNativeActionHarness("desktop", [
  "desktop lifecycle warning UI",
  "desktop explicit confirmation prompt",
  "desktop local identity-trust storage",
]);

export function runContactWarningNativeActionHarness() {
  return CONTACT_WARNING_NATIVE_ACTION_HARNESS;
}
