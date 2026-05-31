import {
  NATIVE_APP_SHELL_CONTRACT,
} from "../../shared/app-shell/nativeAppShellContract.mjs";
import {
  PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
} from "./phantomAndroidSecureStorageBoundary.mjs";
import {
  PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
} from "./phantomAndroidIdentityOnboardingSurface.mjs";
import {
  PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
} from "./phantomAndroidRegistrationIntentSurface.mjs";
import {
  PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER,
} from "./phantomAndroidRegistrationTransportAdapter.mjs";
import {
  PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "./phantomAndroidRegistrationAuthContextSurface.mjs";
import {
  PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER,
} from "./phantomAndroidProtocolVectorRunner.mjs";
import {
  PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
} from "./phantomAndroidSafetyVerificationSurface.mjs";
import {
  PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE,
} from "./phantomAndroidCallVerificationSurface.mjs";
import {
  PHANTOM_ANDROID_SESSION_SHELL_SURFACE,
} from "./phantomAndroidSessionShellSurface.mjs";
import {
  PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE,
} from "./phantomAndroidContactWarningEntrySurface.mjs";
import {
  PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE,
} from "./phantomAndroidMessageComposerSurface.mjs";
import {
  PHANTOM_ANDROID_ATTACHMENT_SURFACE,
} from "./phantomAndroidAttachmentSurface.mjs";
import {
  PHANTOM_ANDROID_SESSION_DETAIL_SURFACE,
} from "./phantomAndroidSessionDetailSurface.mjs";

export const PHANTOM_ANDROID_APP_SHELL = Object.freeze({
  v: 1,
  kind: "phantom-android-app-shell",
  platform: "android",
  packageName: "app.phantom.appshell",
  nativeSourceRef: "native/android/app-shell/PhantomAppShell.kt",
  contract: NATIVE_APP_SHELL_CONTRACT,
  secureStorageBoundary: PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
  identityOnboardingSurfaceManifest: PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
  registrationIntentSurfaceManifest: PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
  registrationAuthContextSurfaceManifest: PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
  registrationTransportAdapterManifest: PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER,
  protocolVectorRunner: PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER,
  safetyVerificationSurfaceManifest: PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
  callVerificationSurfaceManifest: PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE,
  sessionShellSurfaceManifest: PHANTOM_ANDROID_SESSION_SHELL_SURFACE,
  contactWarningEntrySurfaceManifest: PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE,
  messageComposerSurfaceManifest: PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE,
  attachmentSurfaceManifest: PHANTOM_ANDROID_ATTACHMENT_SURFACE,
  sessionDetailSurfaceManifest: PHANTOM_ANDROID_SESSION_DETAIL_SURFACE,
  storageBoundary: "android_keystore_boundary_required",
  identityOnboardingSurface: "android_identity_onboarding_surface_required",
  registrationIntentSurface: "android_registration_intent_surface_required",
  registrationAuthContextSurface: "android_registration_auth_context_surface_disabled",
  registrationTransportAdapter: "android_registration_transport_adapter_disabled",
  localIdentityBoundary: "android_local_device_identity_boundary_required",
  safetyVerificationSurface: "android_safety_number_or_qr_surface_required",
  callVerificationSurface: "android_call_sas_surface_required",
  sessionShellSurface: "android_session_list_join_create_shell_required",
  contactWarningEntrySurface: "android_contact_warning_entry_surface_required",
  messageComposerSurface: "android_message_composer_surface_required",
  attachmentSurface: "android_attachment_surface_required",
  sessionDetailSurface: "android_session_detail_surface_required",
  relayOnlyCallMode: "required",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
  telegramNativeIdentity: "forbidden",
  publicTokenIssuance: "disabled",
  productionRelease: "forbidden",
});

export function loadPhantomAndroidAppShell() {
  return PHANTOM_ANDROID_APP_SHELL;
}
