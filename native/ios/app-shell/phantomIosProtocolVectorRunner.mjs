import {
  NATIVE_PROTOCOL_VECTOR_RUNNER,
} from "../../shared/app-shell/nativeProtocolVectorRunner.mjs";

export const PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER = Object.freeze({
  v: 1,
  kind: "phantom-ios-protocol-vector-runner",
  platform: "ios",
  nativeSourceRef: "native/ios/app-shell/PhantomProtocolVectorRunner.swift",
  runner: NATIVE_PROTOCOL_VECTOR_RUNNER,
  executionMode: "local_deterministic_harness",
  networkAccess: "forbidden",
  authRefresh: "forbidden",
  tokenIssuance: "disabled",
  privateMaterialAccess: "forbidden",
  productionMutation: "forbidden",
});

export function loadPhantomIosProtocolVectorRunner() {
  return PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER;
}
