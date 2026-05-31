import {
  NATIVE_SESSION_DETAIL_SURFACE,
} from "../../shared/app-shell/nativeSessionDetailSurface.mjs";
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
  PHANTOM_IOS_CALL_VERIFICATION_SURFACE,
} from "./phantomIosCallVerificationSurface.mjs";

export const PHANTOM_IOS_SESSION_DETAIL_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-session-detail-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomSessionDetailSurface.swift",
  surface: NATIVE_SESSION_DETAIL_SURFACE,
  sessionShellSurfaceManifest: PHANTOM_IOS_SESSION_SHELL_SURFACE,
  contactWarningEntrySurfaceManifest: PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE,
  messageComposerSurfaceManifest: PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE,
  attachmentSurfaceManifest: PHANTOM_IOS_ATTACHMENT_SURFACE,
  callVerificationSurfaceManifest: PHANTOM_IOS_CALL_VERIFICATION_SURFACE,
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

export function loadPhantomIosSessionDetailSurface() {
  return PHANTOM_IOS_SESSION_DETAIL_SURFACE;
}
