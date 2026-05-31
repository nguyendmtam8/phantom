import {
  NATIVE_APP_SHELL_CONTRACT,
} from "../../shared/app-shell/nativeAppShellContract.mjs";
import {
  PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
} from "./phantomIosSecureStorageBoundary.mjs";
import {
  PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
} from "./phantomIosIdentityOnboardingSurface.mjs";
import {
  PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
} from "./phantomIosRegistrationIntentSurface.mjs";
import {
  PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER,
} from "./phantomIosRegistrationTransportAdapter.mjs";
import {
  PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "./phantomIosRegistrationAuthContextSurface.mjs";
import {
  PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER,
} from "./phantomIosProtocolVectorRunner.mjs";
import {
  PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
} from "./phantomIosSafetyVerificationSurface.mjs";
import {
  PHANTOM_IOS_CALL_VERIFICATION_SURFACE,
} from "./phantomIosCallVerificationSurface.mjs";
import {
  PHANTOM_IOS_SESSION_SHELL_SURFACE,
} from "./phantomIosSessionShellSurface.mjs";
import {
  PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE,
} from "./phantomIosContactWarningEntrySurface.mjs";
import {
  PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE,
} from "./phantomIosMessageComposerSurface.mjs";
import {
  PHANTOM_IOS_ATTACHMENT_SURFACE,
} from "./phantomIosAttachmentSurface.mjs";
import {
  PHANTOM_IOS_SESSION_DETAIL_SURFACE,
} from "./phantomIosSessionDetailSurface.mjs";

export const PHANTOM_IOS_APP_SHELL = Object.freeze({
  v: 1,
  kind: "phantom-ios-app-shell",
  platform: "ios",
  moduleName: "PhantomAppShell",
  nativeSourceRef: "native/ios/app-shell/PhantomAppShell.swift",
  contract: NATIVE_APP_SHELL_CONTRACT,
  secureStorageBoundary: PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
  identityOnboardingSurfaceManifest: PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
  registrationIntentSurfaceManifest: PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
  registrationAuthContextSurfaceManifest: PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
  registrationTransportAdapterManifest: PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER,
  protocolVectorRunner: PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER,
  safetyVerificationSurfaceManifest: PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
  callVerificationSurfaceManifest: PHANTOM_IOS_CALL_VERIFICATION_SURFACE,
  sessionShellSurfaceManifest: PHANTOM_IOS_SESSION_SHELL_SURFACE,
  contactWarningEntrySurfaceManifest: PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE,
  messageComposerSurfaceManifest: PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE,
  attachmentSurfaceManifest: PHANTOM_IOS_ATTACHMENT_SURFACE,
  sessionDetailSurfaceManifest: PHANTOM_IOS_SESSION_DETAIL_SURFACE,
  storageBoundary: "ios_keychain_secure_enclave_boundary_required",
  identityOnboardingSurface: "ios_identity_onboarding_surface_required",
  registrationIntentSurface: "ios_registration_intent_surface_required",
  registrationAuthContextSurface: "ios_registration_auth_context_surface_disabled",
  registrationTransportAdapter: "ios_registration_transport_adapter_disabled",
  localIdentityBoundary: "ios_local_device_identity_boundary_required",
  safetyVerificationSurface: "ios_safety_number_or_qr_surface_required",
  callVerificationSurface: "ios_call_sas_surface_required",
  sessionShellSurface: "ios_session_list_join_create_shell_required",
  contactWarningEntrySurface: "ios_contact_warning_entry_surface_required",
  messageComposerSurface: "ios_message_composer_surface_required",
  attachmentSurface: "ios_attachment_surface_required",
  sessionDetailSurface: "ios_session_detail_surface_required",
  relayOnlyCallMode: "required",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
  telegramNativeIdentity: "forbidden",
  publicTokenIssuance: "disabled",
  productionRelease: "forbidden",
});

export function loadPhantomIosAppShell() {
  return PHANTOM_IOS_APP_SHELL;
}
