export type NativeProofPlatformId = "android" | "ios";

export type NativeProofPlatformStatus = "blocked" | "planned";

export type NativeProofPlatformEvidenceStatus = "blocked" | "planned";

export type NativeProofPlatformRequirementId =
  | "secure_storage"
  | "local_auth"
  | "media_permissions"
  | "protocol_boundary";

export type NativeProofPlatformEvidencePointId =
  | "android_keystore_non_secret_canary"
  | "android_keystore_non_exportable_key_ref"
  | "android_biometricprompt_user_presence"
  | "android_biometricprompt_background_reject"
  | "android_runtime_camera_permission_prompt"
  | "android_runtime_microphone_permission_prompt"
  | "android_shared_protocol_vectors_device_runner"
  | "android_forbidden_plaintext_regression"
  | "ios_keychain_non_secret_canary"
  | "ios_keychain_access_control_user_presence"
  | "ios_localauthentication_user_presence"
  | "ios_localauthentication_background_reject"
  | "ios_camera_permission_prompt"
  | "ios_microphone_permission_prompt"
  | "ios_shared_protocol_vectors_device_runner"
  | "ios_forbidden_plaintext_regression";

export type NativeProofPlatformEvidencePoint = {
  id: NativeProofPlatformEvidencePointId;
  title: string;
  status: NativeProofPlatformEvidenceStatus;
  blocker: string;
  localOnly: true;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  nativePermissionPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  localAuthPromptEnabled: false;
  mediaCaptureEnabled: false;
  networkEnabled: false;
};

export type NativeProofPlatformRequirement = {
  id: NativeProofPlatformRequirementId;
  title: string;
  status: NativeProofPlatformStatus;
  blocker: string;
  evidence: readonly NativeProofPlatformEvidencePoint[];
};

export type NativeProofPlatformEntry = {
  platform: NativeProofPlatformId;
  title: string;
  buildProfile: "development";
  artifactKind: "internal_apk" | "internal_ios_device_build";
  requirements: readonly NativeProofPlatformRequirement[];
  devClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  nativePermissionPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  localAuthPromptEnabled: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
};

export type NativeProofPlatformMatrixState = {
  loaded: boolean;
  localOnly: true;
  entries: readonly NativeProofPlatformEntry[];
  devClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  nativePermissionPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  localAuthPromptEnabled: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
};

export type NativeProofPlatformMatrixAction =
  | "load_native_proof_platform_matrix"
  | "reset"
  | {
    type: "mark_requirement_planned";
    platform: NativeProofPlatformId;
    requirement: NativeProofPlatformRequirementId;
  }
  | {
    type: "mark_requirement_evidence_planned";
    platform: NativeProofPlatformId;
    requirement: NativeProofPlatformRequirementId;
  };

export const initialNativeProofPlatformMatrixState: NativeProofPlatformMatrixState = Object.freeze({
  loaded: false,
  localOnly: true,
  entries: Object.freeze([]),
  devClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  nativePermissionPromptEnabled: false,
  secureStorageSecretWriteEnabled: false,
  localAuthPromptEnabled: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionReady: false,
});

const closedRuntimeGates = Object.freeze({
  devClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  nativePermissionPromptEnabled: false,
  secureStorageSecretWriteEnabled: false,
  localAuthPromptEnabled: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionReady: false,
} satisfies Omit<
  NativeProofPlatformEntry,
  "platform" | "title" | "buildProfile" | "artifactKind" | "requirements"
>);

const closedEvidenceGates = Object.freeze({
  localOnly: true,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  nativePermissionPromptEnabled: false,
  secureStorageSecretWriteEnabled: false,
  localAuthPromptEnabled: false,
  mediaCaptureEnabled: false,
  networkEnabled: false,
} satisfies Omit<NativeProofPlatformEvidencePoint, "id" | "title" | "status" | "blocker">);

const nativeProofPlatformEntries: readonly NativeProofPlatformEntry[] = Object.freeze([
  Object.freeze({
    platform: "android",
    title: "Android Native Proof",
    buildProfile: "development",
    artifactKind: "internal_apk",
    ...closedRuntimeGates,
    requirements: Object.freeze([
      Object.freeze({
        id: "secure_storage",
        title: "Android Keystore Secure Storage",
        status: "blocked",
        blocker: "android_keystore_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "android_keystore_non_secret_canary",
            title: "Keystore-backed non-secret canary",
            status: "blocked",
            blocker: "android_keystore_non_secret_canary_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "android_keystore_non_exportable_key_ref",
            title: "Non-exportable key reference check",
            status: "blocked",
            blocker: "android_keystore_non_exportable_key_ref_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "local_auth",
        title: "Android BiometricPrompt Local Auth",
        status: "blocked",
        blocker: "android_biometricprompt_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "android_biometricprompt_user_presence",
            title: "User-presence confirmation plan",
            status: "blocked",
            blocker: "android_biometricprompt_user_presence_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "android_biometricprompt_background_reject",
            title: "Background attempt rejection plan",
            status: "blocked",
            blocker: "android_biometricprompt_background_reject_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "media_permissions",
        title: "Android Camera/Microphone Permissions",
        status: "blocked",
        blocker: "android_camera_microphone_permission_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "android_runtime_camera_permission_prompt",
            title: "Camera permission prompt plan",
            status: "blocked",
            blocker: "android_runtime_camera_permission_prompt_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "android_runtime_microphone_permission_prompt",
            title: "Microphone permission prompt plan",
            status: "blocked",
            blocker: "android_runtime_microphone_permission_prompt_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "protocol_boundary",
        title: "Android Shared Protocol Boundary",
        status: "blocked",
        blocker: "shared_protocol_vector_gate_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "android_shared_protocol_vectors_device_runner",
            title: "Shared protocol vector device runner",
            status: "blocked",
            blocker: "android_shared_protocol_vectors_device_runner_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "android_forbidden_plaintext_regression",
            title: "No-plaintext regression review",
            status: "blocked",
            blocker: "android_forbidden_plaintext_regression_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
    ]),
  }),
  Object.freeze({
    platform: "ios",
    title: "iOS Native Proof",
    buildProfile: "development",
    artifactKind: "internal_ios_device_build",
    ...closedRuntimeGates,
    requirements: Object.freeze([
      Object.freeze({
        id: "secure_storage",
        title: "iOS Keychain/Secure Enclave Storage",
        status: "blocked",
        blocker: "ios_keychain_secure_enclave_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "ios_keychain_non_secret_canary",
            title: "Keychain non-secret canary",
            status: "blocked",
            blocker: "ios_keychain_non_secret_canary_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "ios_keychain_access_control_user_presence",
            title: "Access-control user-presence plan",
            status: "blocked",
            blocker: "ios_keychain_access_control_user_presence_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "local_auth",
        title: "iOS LocalAuthentication Local Auth",
        status: "blocked",
        blocker: "ios_localauthentication_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "ios_localauthentication_user_presence",
            title: "LocalAuthentication user-presence plan",
            status: "blocked",
            blocker: "ios_localauthentication_user_presence_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "ios_localauthentication_background_reject",
            title: "Background attempt rejection plan",
            status: "blocked",
            blocker: "ios_localauthentication_background_reject_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "media_permissions",
        title: "iOS Camera/Microphone Permissions",
        status: "blocked",
        blocker: "ios_camera_microphone_permission_probe_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "ios_camera_permission_prompt",
            title: "Camera permission prompt plan",
            status: "blocked",
            blocker: "ios_camera_permission_prompt_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "ios_microphone_permission_prompt",
            title: "Microphone permission prompt plan",
            status: "blocked",
            blocker: "ios_microphone_permission_prompt_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
      Object.freeze({
        id: "protocol_boundary",
        title: "iOS Shared Protocol Boundary",
        status: "blocked",
        blocker: "shared_protocol_vector_gate_required",
        evidence: Object.freeze([
          Object.freeze({
            id: "ios_shared_protocol_vectors_device_runner",
            title: "Shared protocol vector device runner",
            status: "blocked",
            blocker: "ios_shared_protocol_vectors_device_runner_required",
            ...closedEvidenceGates,
          }),
          Object.freeze({
            id: "ios_forbidden_plaintext_regression",
            title: "No-plaintext regression review",
            status: "blocked",
            blocker: "ios_forbidden_plaintext_regression_required",
            ...closedEvidenceGates,
          }),
        ]),
      }),
    ]),
  }),
]);

export function reduceNativeProofPlatformMatrixState(
  state: NativeProofPlatformMatrixState,
  action: NativeProofPlatformMatrixAction,
): NativeProofPlatformMatrixState {
  if (action === "reset") {
    return initialNativeProofPlatformMatrixState;
  }

  if (action === "load_native_proof_platform_matrix" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      entries: nativeProofPlatformEntries,
    };
  }

  if (
    typeof action === "object"
    && (action.type === "mark_requirement_planned" || action.type === "mark_requirement_evidence_planned")
  ) {
    if (!state.loaded) {
      return state;
    }

    return {
      ...state,
      entries: Object.freeze(
        state.entries.map((entry) => {
          if (entry.platform !== action.platform) {
            return entry;
          }

          return Object.freeze({
            ...entry,
            requirements: Object.freeze(
              entry.requirements.map((requirement) => {
                if (requirement.id !== action.requirement) {
                  return requirement;
                }

                return Object.freeze({
                  ...requirement,
                  status: "planned" as const,
                  blocker: "planned_only_no_native_runtime_enabled",
                  evidence: Object.freeze(
                    requirement.evidence.map((evidence) => Object.freeze({
                      ...evidence,
                      status: "planned" as const,
                      blocker: "planned_only_no_native_runtime_enabled",
                    })),
                  ),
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

export function nativeProofPlatformMatrixSummary(state: NativeProofPlatformMatrixState): string {
  if (!state.loaded) {
    return "Native proof platform matrix is not loaded.";
  }

  const requirements = state.entries.flatMap((entry) => entry.requirements);
  const evidence = requirements.flatMap((requirement) => requirement.evidence);
  const planned = requirements.filter((requirement) => requirement.status === "planned").length;
  const plannedEvidence = evidence.filter((point) => point.status === "planned").length;

  return `${planned}/${requirements.length} Android/iOS proof requirements and ${plannedEvidence}/${evidence.length} evidence points planned; dev-client dependency, builds, native code, prompts, evidence export, network, tokens, media capture, and production remain disabled.`;
}
