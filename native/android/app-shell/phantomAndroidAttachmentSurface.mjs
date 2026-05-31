import {
  NATIVE_ATTACHMENT_SURFACE,
} from "../../shared/app-shell/nativeAttachmentSurface.mjs";

export const PHANTOM_ANDROID_ATTACHMENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-attachment-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomAttachmentSurface.kt",
  surface: NATIVE_ATTACHMENT_SURFACE,
  messageEnvelopeCoreRef: "src/shared/messageEnvelopeProtocolCore.ts",
  protocolDocRef: "docs/PROTOCOL.md",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_encrypted_attachment_intent_only",
  outputPolicy: "redacted_attachment_metadata_only",
  networkAccess: "forbidden",
  serverAttachmentMutation: "forbidden",
  plaintextAttachmentSend: "forbidden",
  plaintextAttachmentStorage: "forbidden",
  plaintextAttachmentPreviewExport: "forbidden",
  messageSend: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  senderKeyExport: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidAttachmentSurface() {
  return PHANTOM_ANDROID_ATTACHMENT_SURFACE;
}
