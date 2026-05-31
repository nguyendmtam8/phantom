import {
  NATIVE_PROTOCOL_VECTOR_RUNNER,
} from "../../shared/app-shell/nativeProtocolVectorRunner.mjs";

export const PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER = Object.freeze({
  v: 1,
  kind: "phantom-android-protocol-vector-runner",
  platform: "android",
  nativeSourceRef: "native/android/app-shell/PhantomProtocolVectorRunner.kt",
  runner: NATIVE_PROTOCOL_VECTOR_RUNNER,
  executionMode: "local_deterministic_harness",
  networkAccess: "forbidden",
  authRefresh: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomAndroidProtocolVectorRunner() {
  return PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER;
}
