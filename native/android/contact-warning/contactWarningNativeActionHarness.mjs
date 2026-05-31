import {
  createContactWarningNativeActionHarness,
} from "../../shared/contact-warning/contactWarningNativeActionHarness.mjs";

export const CONTACT_WARNING_NATIVE_ACTION_HARNESS = createContactWarningNativeActionHarness("android", [
  "Android lifecycle warning UI",
  "Android explicit confirmation dialog",
  "Android local identity-trust storage",
]);

export function runContactWarningNativeActionHarness() {
  return CONTACT_WARNING_NATIVE_ACTION_HARNESS;
}
