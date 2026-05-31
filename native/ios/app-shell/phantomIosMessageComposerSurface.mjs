import {
  NATIVE_MESSAGE_COMPOSER_SURFACE,
} from "../../shared/app-shell/nativeMessageComposerSurface.mjs";

export const PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-ios-message-composer-surface",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomMessageComposerSurface.swift",
  surface: NATIVE_MESSAGE_COMPOSER_SURFACE,
  messageEnvelopeCoreRef: "src/shared/messageEnvelopeProtocolCore.ts",
  contactWarningCoreRef: "src/shared/contactWarningProtocolCore.ts",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_encrypted_message_intent_only",
  outputPolicy: "redacted_message_metadata_only",
  networkAccess: "forbidden",
  serverMessageMutation: "forbidden",
  plaintextMessageSend: "forbidden",
  plaintextMessageStorage: "forbidden",
  attachmentSend: "forbidden",
  telegramAuthDependency: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  senderKeyExport: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomIosMessageComposerSurface() {
  return PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE;
}
