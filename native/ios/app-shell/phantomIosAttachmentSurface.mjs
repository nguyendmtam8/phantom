import {
  NATIVE_ATTACHMENT_SURFACE,
} from "../../shared/app-shell/nativeAttachmentSurface.mjs";

export const PHANTOM_IOS_ATTACHMENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-attachment-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomAttachmentSurface.swift",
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

export function loadPhantomIosAttachmentSurface() {
  return PHANTOM_IOS_ATTACHMENT_SURFACE;
}
