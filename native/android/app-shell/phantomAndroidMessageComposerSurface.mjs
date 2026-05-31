import {
  NATIVE_MESSAGE_COMPOSER_SURFACE,
} from "../../shared/app-shell/nativeMessageComposerSurface.mjs";

export const PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-message-composer-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomMessageComposerSurface.kt",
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

export function loadPhantomAndroidMessageComposerSurface() {
  return PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE;
}
