export type NativeLocalAuthProofPlatformId = "android" | "ios";

export type NativeLocalAuthProofEvidenceStatus = "blocked" | "planned";

export type NativeLocalAuthProofEvidenceId =
  | "android_local_auth_contract_fixture_ref"
  | "android_biometricprompt_controller_source_ref"
  | "android_user_presence_prompt_plan"
  | "android_background_attempt_rejection_plan"
  | "android_signing_after_local_auth_plan"
  | "android_linked_device_decrypt_after_local_auth_plan"
  | "ios_local_auth_contract_fixture_ref"
  | "ios_localauthentication_controller_source_ref"
  | "ios_user_presence_prompt_plan"
  | "ios_background_attempt_rejection_plan"
  | "ios_signing_after_local_auth_plan"
  | "ios_linked_device_decrypt_after_local_auth_plan";

export type NativeLocalAuthProofEvidence = {
  id: NativeLocalAuthProofEvidenceId;
  title: string;
  status: NativeLocalAuthProofEvidenceStatus;
  blocker: string;
  localOnly: true;
  metadataOnly: true;
  nativeLocalAuthPromptEnabled: false;
  nativeLocalAuthRuntimeInvoked: false;
  nativeSourceExecutionEnabled: false;
  signingEnabled: false;
  linkedDeviceDecryptEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthResultPersisted: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  tokenBootstrapEnabled: false;
  tokenIssuanceEnabled: false;
  backgroundAttemptAllowed: false;
  remoteTriggerAllowed: false;
  productionReady: false;
};

export type NativeLocalAuthProofPlatform = {
  platform: NativeLocalAuthProofPlatformId;
  title: string;
  localAuthContractRef: "docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md" | "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md";
  fixtureRef: "tests/fixtures/android-local-auth-signing-adapter.v1.json" | "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json";
  nativeSourceRef:
    | "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt"
    | "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift";
  provider: "BiometricPrompt" | "LocalAuthentication";
  confirmationKind: "native-local-auth";
  evidence: readonly NativeLocalAuthProofEvidence[];
  localOnly: true;
  metadataOnly: true;
  nativeLocalAuthPromptEnabled: false;
  nativeLocalAuthRuntimeInvoked: false;
  nativeSourceExecutionEnabled: false;
  signingEnabled: false;
  linkedDeviceDecryptEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthResultPersisted: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  tokenBootstrapEnabled: false;
  tokenIssuanceEnabled: false;
  backgroundAttemptAllowed: false;
  remoteTriggerAllowed: false;
  productionReady: false;
};

export type NativeLocalAuthProofState = {
  loaded: boolean;
  localOnly: true;
  platforms: readonly NativeLocalAuthProofPlatform[];
  nativeLocalAuthPromptEnabled: false;
  nativeLocalAuthRuntimeInvoked: false;
  nativeSourceExecutionEnabled: false;
  signingEnabled: false;
  linkedDeviceDecryptEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthResultPersisted: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  tokenBootstrapEnabled: false;
  tokenIssuanceEnabled: false;
  backgroundAttemptAllowed: false;
  remoteTriggerAllowed: false;
  productionReady: false;
};

export type NativeLocalAuthProofGateState = {
  localOnly: true;
  loaded: boolean;
  platformsPlanned: number;
  platformsTotal: number;
  evidencePlanned: number;
  evidenceTotal: number;
  allowsLocalAuthProofPlanning: boolean;
  allowsNativeLocalAuthPrompt: false;
  nativeLocalAuthPromptEnabled: false;
  nativeLocalAuthRuntimeInvoked: false;
  nativeSourceExecutionEnabled: false;
  signingEnabled: false;
  linkedDeviceDecryptEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthResultPersisted: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  tokenBootstrapEnabled: false;
  tokenIssuanceEnabled: false;
  backgroundAttemptAllowed: false;
  remoteTriggerAllowed: false;
  productionReady: false;
  blockers: readonly string[];
};

export type NativeLocalAuthProofAction =
  | "load_native_local_auth_proof"
  | "reset"
  | {
    type: "mark_evidence_planned";
    platform: NativeLocalAuthProofPlatformId;
    evidence: NativeLocalAuthProofEvidenceId;
  }
  | {
    type: "mark_platform_evidence_planned";
    platform: NativeLocalAuthProofPlatformId;
  };

export const initialNativeLocalAuthProofState: NativeLocalAuthProofState = Object.freeze({
  loaded: false,
  localOnly: true,
  platforms: Object.freeze([]),
  nativeLocalAuthPromptEnabled: false,
  nativeLocalAuthRuntimeInvoked: false,
  nativeSourceExecutionEnabled: false,
  signingEnabled: false,
  linkedDeviceDecryptEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthResultPersisted: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  tokenBootstrapEnabled: false,
  tokenIssuanceEnabled: false,
  backgroundAttemptAllowed: false,
  remoteTriggerAllowed: false,
  productionReady: false,
});

const closedEvidenceGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativeLocalAuthPromptEnabled: false,
  nativeLocalAuthRuntimeInvoked: false,
  nativeSourceExecutionEnabled: false,
  signingEnabled: false,
  linkedDeviceDecryptEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthResultPersisted: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  tokenBootstrapEnabled: false,
  tokenIssuanceEnabled: false,
  backgroundAttemptAllowed: false,
  remoteTriggerAllowed: false,
  productionReady: false,
} satisfies Omit<NativeLocalAuthProofEvidence, "id" | "title" | "status" | "blocker">);

const closedPlatformGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativeLocalAuthPromptEnabled: false,
  nativeLocalAuthRuntimeInvoked: false,
  nativeSourceExecutionEnabled: false,
  signingEnabled: false,
  linkedDeviceDecryptEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthResultPersisted: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  tokenBootstrapEnabled: false,
  tokenIssuanceEnabled: false,
  backgroundAttemptAllowed: false,
  remoteTriggerAllowed: false,
  productionReady: false,
} satisfies Omit<
  NativeLocalAuthProofPlatform,
  "platform" | "title" | "localAuthContractRef" | "fixtureRef" | "nativeSourceRef" | "provider" | "confirmationKind" | "evidence"
>);

const nativeLocalAuthProofPlatforms: readonly NativeLocalAuthProofPlatform[] = Object.freeze([
  Object.freeze({
    platform: "android",
    title: "Android Local Auth Proof",
    localAuthContractRef: "docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md",
    fixtureRef: "tests/fixtures/android-local-auth-signing-adapter.v1.json",
    nativeSourceRef: "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt",
    provider: "BiometricPrompt",
    confirmationKind: "native-local-auth",
    evidence: Object.freeze([
      Object.freeze({
        id: "android_local_auth_contract_fixture_ref",
        title: "Android local-auth fixture reference",
        status: "blocked",
        blocker: "android_local_auth_fixture_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_biometricprompt_controller_source_ref",
        title: "Android BiometricPrompt controller source reference",
        status: "blocked",
        blocker: "android_biometricprompt_source_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_user_presence_prompt_plan",
        title: "Android user-presence prompt plan",
        status: "blocked",
        blocker: "android_user_presence_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_background_attempt_rejection_plan",
        title: "Android background attempt rejection plan",
        status: "blocked",
        blocker: "android_background_attempt_rejection_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_signing_after_local_auth_plan",
        title: "Android signing after local auth plan",
        status: "blocked",
        blocker: "android_signing_after_local_auth_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_linked_device_decrypt_after_local_auth_plan",
        title: "Android linked-device decrypt after local auth plan",
        status: "blocked",
        blocker: "android_linked_device_decrypt_after_local_auth_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
  Object.freeze({
    platform: "ios",
    title: "iOS Local Auth Proof",
    localAuthContractRef: "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    fixtureRef: "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json",
    nativeSourceRef: "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift",
    provider: "LocalAuthentication",
    confirmationKind: "native-local-auth",
    evidence: Object.freeze([
      Object.freeze({
        id: "ios_local_auth_contract_fixture_ref",
        title: "iOS secure-storage/local-auth fixture reference",
        status: "blocked",
        blocker: "ios_local_auth_fixture_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_localauthentication_controller_source_ref",
        title: "iOS LocalAuthentication controller source reference",
        status: "blocked",
        blocker: "ios_localauthentication_source_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_user_presence_prompt_plan",
        title: "iOS user-presence prompt plan",
        status: "blocked",
        blocker: "ios_user_presence_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_background_attempt_rejection_plan",
        title: "iOS background attempt rejection plan",
        status: "blocked",
        blocker: "ios_background_attempt_rejection_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_signing_after_local_auth_plan",
        title: "iOS signing after local auth plan",
        status: "blocked",
        blocker: "ios_signing_after_local_auth_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_linked_device_decrypt_after_local_auth_plan",
        title: "iOS linked-device decrypt after local auth plan",
        status: "blocked",
        blocker: "ios_linked_device_decrypt_after_local_auth_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
]);

export function reduceNativeLocalAuthProofState(
  state: NativeLocalAuthProofState,
  action: NativeLocalAuthProofAction,
): NativeLocalAuthProofState {
  if (action === "reset") {
    return initialNativeLocalAuthProofState;
  }

  if (action === "load_native_local_auth_proof" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      platforms: nativeLocalAuthProofPlatforms,
    };
  }

  if (typeof action === "object") {
    if (!state.loaded) {
      return state;
    }

    return {
      ...state,
      platforms: Object.freeze(
        state.platforms.map((platform) => {
          if (platform.platform !== action.platform) {
            return platform;
          }

          return Object.freeze({
            ...platform,
            evidence: Object.freeze(
              platform.evidence.map((evidence) => {
                const shouldPlan = action.type === "mark_platform_evidence_planned" || evidence.id === action.evidence;
                if (!shouldPlan) {
                  return evidence;
                }

                return Object.freeze({
                  ...evidence,
                  status: "planned" as const,
                  blocker: "planned_only_no_native_local_auth_runtime_enabled",
                });
              }),
            ),
          });
        }),
      ),
    };
  }

  return state;
}

export function deriveNativeLocalAuthProofGate(state: NativeLocalAuthProofState): NativeLocalAuthProofGateState {
  const evidence = state.platforms.flatMap((platform) => platform.evidence);
  const evidencePlanned = evidence.filter((row) => row.status === "planned").length;
  const platformsPlanned = state.platforms.filter((platform) =>
    platform.evidence.length > 0 && platform.evidence.every((row) => row.status === "planned")
  ).length;

  const runtimeGatesClosed =
    !state.nativeLocalAuthPromptEnabled
    && !state.nativeLocalAuthRuntimeInvoked
    && !state.nativeSourceExecutionEnabled
    && !state.signingEnabled
    && !state.linkedDeviceDecryptEnabled
    && !state.privateKeyMaterialAccessible
    && !state.localAuthResultPersisted
    && !state.persistentEvidenceEnabled
    && !state.diagnosticsExportEnabled
    && !state.networkEnabled
    && !state.tokenBootstrapEnabled
    && !state.tokenIssuanceEnabled
    && !state.backgroundAttemptAllowed
    && !state.remoteTriggerAllowed
    && !state.productionReady;

  const blockers = [
    !state.loaded ? "native_local_auth_proof_not_loaded" : null,
    state.platforms.length !== 2 ? "native_local_auth_platforms_missing" : null,
    evidence.length === 0 || evidencePlanned !== evidence.length ? "native_local_auth_evidence_incomplete" : null,
    runtimeGatesClosed ? null : "native_local_auth_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return {
    localOnly: true,
    loaded: state.loaded,
    platformsPlanned,
    platformsTotal: state.platforms.length,
    evidencePlanned,
    evidenceTotal: evidence.length,
    allowsLocalAuthProofPlanning: blockers.length === 0,
    allowsNativeLocalAuthPrompt: false,
    nativeLocalAuthPromptEnabled: false,
    nativeLocalAuthRuntimeInvoked: false,
    nativeSourceExecutionEnabled: false,
    signingEnabled: false,
    linkedDeviceDecryptEnabled: false,
    privateKeyMaterialAccessible: false,
    localAuthResultPersisted: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    networkEnabled: false,
    tokenBootstrapEnabled: false,
    tokenIssuanceEnabled: false,
    backgroundAttemptAllowed: false,
    remoteTriggerAllowed: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  };
}

export function nativeLocalAuthProofSummary(state: NativeLocalAuthProofState): string {
  if (!state.loaded) {
    return "Native local-auth proof is not loaded.";
  }

  const gate = deriveNativeLocalAuthProofGate(state);
  return `${gate.evidencePlanned}/${gate.evidenceTotal} Android/iOS local-auth evidence rows planned; native prompts, native source execution, signing, linked-device decrypt, private-key access, local-auth result persistence, evidence persistence, diagnostics export, network, token bootstrap, token issuance, background triggers, remote triggers, and production remain disabled.`;
}

export function nativeLocalAuthProofGateSummary(gate: NativeLocalAuthProofGateState): string {
  if (!gate.allowsLocalAuthProofPlanning) {
    return `Native local-auth proof is blocked: ${gate.blockers.join(", ")}. Native local-auth prompts remain disabled.`;
  }

  return "Native local-auth proof allows planning evidence only; Android BiometricPrompt/iOS LocalAuthentication prompts, signing, linked-device decrypt, private-key access, diagnostics export, network, token bootstrap, token issuance, remote triggers, and production remain disabled.";
}
