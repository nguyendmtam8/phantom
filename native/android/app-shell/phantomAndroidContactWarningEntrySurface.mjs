import {
  NATIVE_CONTACT_WARNING_ENTRY_SURFACE,
} from "../../shared/app-shell/nativeContactWarningEntrySurface.mjs";

export const PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-contact-warning-entry-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomContactWarningEntrySurface.kt",
  surface: NATIVE_CONTACT_WARNING_ENTRY_SURFACE,
  contactWarningCoreRef: "src/shared/contactWarningProtocolCore.ts",
  screenUxHarnessRef: "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
  fixtureRef: "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
  executionMode: "local_warning_action_entry_only",
  resolutionPolicy: "shared_contact_warning_harness_controls_resolution",
  outputPolicy: "redacted_warning_metadata_only",
  networkAccess: "forbidden",
  serverLifecycleMutation: "forbidden",
  silentTrustUpdate: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  rawIdentifierExport: "forbidden",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidContactWarningEntrySurface() {
  return PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE;
}
