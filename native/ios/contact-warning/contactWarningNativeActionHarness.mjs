import {
  createContactWarningNativeActionHarness,
} from "../../shared/contact-warning/contactWarningNativeActionHarness.mjs";

export const CONTACT_WARNING_NATIVE_ACTION_HARNESS = createContactWarningNativeActionHarness("ios", [
  "iOS lifecycle warning UI",
  "iOS explicit confirmation alert",
  "iOS local identity-trust storage",
]);

export function runContactWarningNativeActionHarness() {
  return CONTACT_WARNING_NATIVE_ACTION_HARNESS;
}
