import {
  createContactWarningNativeUiStateContract,
} from "../../shared/contact-warning/contactWarningNativeUiStateContract.mjs";

export const CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT = createContactWarningNativeUiStateContract("android", [
  "AndroidWarningInboxSurface",
  "AndroidDeviceVerificationRoute",
  "AndroidExplicitConfirmationDialog",
  "AndroidLocalTrustRemovalProgress",
  "AndroidBlockingErrorBanner",
]);

export function runContactWarningNativeUiStateContract() {
  return CONTACT_WARNING_NATIVE_UI_STATE_CONTRACT;
}
