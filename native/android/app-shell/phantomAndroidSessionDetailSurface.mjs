import {
  NATIVE_SESSION_DETAIL_SURFACE,
} from "../../shared/app-shell/nativeSessionDetailSurface.mjs";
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
  PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE,
} from "./phantomAndroidCallVerificationSurface.mjs";

export const PHANTOM_ANDROID_SESSION_DETAIL_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-session-detail-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomSessionDetailSurface.kt",
  surface: NATIVE_SESSION_DETAIL_SURFACE,
  sessionShellSurfaceManifest: PHANTOM_ANDROID_SESSION_SHELL_SURFACE,
  contactWarningEntrySurfaceManifest: PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE,
  messageComposerSurfaceManifest: PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE,
  attachmentSurfaceManifest: PHANTOM_ANDROID_ATTACHMENT_SURFACE,
  callVerificationSurfaceManifest: PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_session_detail_shell_only",
  outputPolicy: "redacted_session_detail_metadata_only",
  networkAccess: "forbidden",
  sessionMutation: "forbidden",
  serverMessageMutation: "forbidden",
  serverAttachmentMutation: "forbidden",
  plaintextMessages: "forbidden",
  plaintextMessageStorage: "forbidden",
  plaintextAttachments: "forbidden",
  plaintextAttachmentStorage: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  senderKeyExport: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidSessionDetailSurface() {
  return PHANTOM_ANDROID_SESSION_DETAIL_SURFACE;
}
