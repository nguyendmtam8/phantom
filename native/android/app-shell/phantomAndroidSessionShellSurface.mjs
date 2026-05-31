import {
  NATIVE_SESSION_SHELL_SURFACE,
} from "../../shared/app-shell/nativeSessionShellSurface.mjs";

export const PHANTOM_ANDROID_SESSION_SHELL_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-android-session-shell-surface",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomSessionShellSurface.kt",
  surface: NATIVE_SESSION_SHELL_SURFACE,
  protocolDocRef: "docs/PROTOCOL.md",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  executionMode: "local_pending_intent_only",
  outputPolicy: "public_session_metadata_only",
  networkAccess: "forbidden",
  sessionMutation: "forbidden",
  messageSend: "forbidden",
  attachmentSend: "forbidden",
  telegramNativeAuth: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  plaintextStorage: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidSessionShellSurface() {
  return PHANTOM_ANDROID_SESSION_SHELL_SURFACE;
}
