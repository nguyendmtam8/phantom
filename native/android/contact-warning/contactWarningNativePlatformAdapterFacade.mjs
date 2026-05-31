import {
  createContactWarningNativePlatformAdapterFacade,
} from "../../shared/contact-warning/contactWarningNativePlatformAdapterFacade.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE = createContactWarningNativePlatformAdapterFacade("android", [
  "AndroidContactWarningPlatformAdapterFacade",
  "AndroidContactWarningInboxReader",
  "AndroidContactWarningVerificationNavigator",
  "AndroidContactWarningLocalTrustStore",
]);

export function runContactWarningNativePlatformAdapterFacade() {
  return CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FACADE;
}
