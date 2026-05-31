export type NativeSecureStorageProofPlatformId = "android" | "ios";

export type NativeSecureStorageProofEvidenceStatus = "blocked" | "planned";

export type NativeSecureStorageProofEvidenceId =
  | "android_contract_fixture_ref"
  | "android_keystore_boundary_source_ref"
  | "android_non_secret_canary_plan"
  | "android_non_exportable_key_ref_plan"
  | "android_backup_exclusion_plan"
  | "ios_contract_fixture_ref"
  | "ios_keychain_boundary_source_ref"
  | "ios_secure_enclave_when_available_plan"
  | "ios_keychain_access_control_plan"
  | "ios_backup_sync_exclusion_plan";

export type NativeSecureStorageProofEvidence = {
  id: NativeSecureStorageProofEvidenceId;
  title: string;
  status: NativeSecureStorageProofEvidenceStatus;
  blocker: string;
  localOnly: true;
  metadataOnly: true;
  nativeStorageAdapterInvoked: false;
  nativeSourceExecutionEnabled: false;
  secureStorageSecretWriteEnabled: false;
  nonSecretCanaryWriteEnabled: false;
  lifecycleTokenStorageEnabled: false;
  privateKeyGenerationEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthPromptEnabled: false;
  platformSecureStorageAccessEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  plaintextAtRestAllowed: false;
  cloudBackupAllowed: false;
  tokenIssuanceEnabled: false;
  productionReady: false;
};

export type NativeSecureStorageProofPlatform = {
  platform: NativeSecureStorageProofPlatformId;
  title: string;
  storageContractRef: "docs/ANDROID_SECURE_STORAGE_CONTRACT.md" | "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md";
  fixtureRef: "tests/fixtures/android-secure-storage-adapter.v1.json" | "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json";
  nativeSourceRef: "native/android/app-shell/PhantomSecureStorageBoundary.kt" | "native/ios/app-shell/PhantomSecureStorageBoundary.swift";
  provider: "AndroidKeyStore" | "AppleKeychain";
  privateKeyStorage: "keystore-generated-private-key" | "secure-enclave-private-key-when-available";
  lifecycleTokenStorage: "keystore-encrypted-secret" | "keychain-generic-password";
  evidence: readonly NativeSecureStorageProofEvidence[];
  localOnly: true;
  metadataOnly: true;
  nativeStorageAdapterInvoked: false;
  nativeSourceExecutionEnabled: false;
  secureStorageSecretWriteEnabled: false;
  nonSecretCanaryWriteEnabled: false;
  lifecycleTokenStorageEnabled: false;
  privateKeyGenerationEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthPromptEnabled: false;
  platformSecureStorageAccessEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  plaintextAtRestAllowed: false;
  cloudBackupAllowed: false;
  tokenIssuanceEnabled: false;
  productionReady: false;
};

export type NativeSecureStorageProofState = {
  loaded: boolean;
  localOnly: true;
  platforms: readonly NativeSecureStorageProofPlatform[];
  nativeStorageAdapterInvoked: false;
  nativeSourceExecutionEnabled: false;
  secureStorageSecretWriteEnabled: false;
  nonSecretCanaryWriteEnabled: false;
  lifecycleTokenStorageEnabled: false;
  privateKeyGenerationEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthPromptEnabled: false;
  platformSecureStorageAccessEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  plaintextAtRestAllowed: false;
  cloudBackupAllowed: false;
  tokenIssuanceEnabled: false;
  productionReady: false;
};

export type NativeSecureStorageProofGateState = {
  localOnly: true;
  loaded: boolean;
  platformsPlanned: number;
  platformsTotal: number;
  evidencePlanned: number;
  evidenceTotal: number;
  allowsSecureStorageProofPlanning: boolean;
  allowsNativeSecureStorageProbe: false;
  nativeStorageAdapterInvoked: false;
  nativeSourceExecutionEnabled: false;
  secureStorageSecretWriteEnabled: false;
  nonSecretCanaryWriteEnabled: false;
  lifecycleTokenStorageEnabled: false;
  privateKeyGenerationEnabled: false;
  privateKeyMaterialAccessible: false;
  localAuthPromptEnabled: false;
  platformSecureStorageAccessEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  plaintextAtRestAllowed: false;
  cloudBackupAllowed: false;
  tokenIssuanceEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

export type NativeSecureStorageProofAction =
  | "load_native_secure_storage_proof"
  | "reset"
  | {
    type: "mark_evidence_planned";
    platform: NativeSecureStorageProofPlatformId;
    evidence: NativeSecureStorageProofEvidenceId;
  }
  | {
    type: "mark_platform_evidence_planned";
    platform: NativeSecureStorageProofPlatformId;
  };

export const initialNativeSecureStorageProofState: NativeSecureStorageProofState = Object.freeze({
  loaded: false,
  localOnly: true,
  platforms: Object.freeze([]),
  nativeStorageAdapterInvoked: false,
  nativeSourceExecutionEnabled: false,
  secureStorageSecretWriteEnabled: false,
  nonSecretCanaryWriteEnabled: false,
  lifecycleTokenStorageEnabled: false,
  privateKeyGenerationEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthPromptEnabled: false,
  platformSecureStorageAccessEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  plaintextAtRestAllowed: false,
  cloudBackupAllowed: false,
  tokenIssuanceEnabled: false,
  productionReady: false,
});

const closedEvidenceGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativeStorageAdapterInvoked: false,
  nativeSourceExecutionEnabled: false,
  secureStorageSecretWriteEnabled: false,
  nonSecretCanaryWriteEnabled: false,
  lifecycleTokenStorageEnabled: false,
  privateKeyGenerationEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthPromptEnabled: false,
  platformSecureStorageAccessEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  plaintextAtRestAllowed: false,
  cloudBackupAllowed: false,
  tokenIssuanceEnabled: false,
  productionReady: false,
} satisfies Omit<NativeSecureStorageProofEvidence, "id" | "title" | "status" | "blocker">);

const closedPlatformGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativeStorageAdapterInvoked: false,
  nativeSourceExecutionEnabled: false,
  secureStorageSecretWriteEnabled: false,
  nonSecretCanaryWriteEnabled: false,
  lifecycleTokenStorageEnabled: false,
  privateKeyGenerationEnabled: false,
  privateKeyMaterialAccessible: false,
  localAuthPromptEnabled: false,
  platformSecureStorageAccessEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  plaintextAtRestAllowed: false,
  cloudBackupAllowed: false,
  tokenIssuanceEnabled: false,
  productionReady: false,
} satisfies Omit<
  NativeSecureStorageProofPlatform,
  "platform" | "title" | "storageContractRef" | "fixtureRef" | "nativeSourceRef" | "provider" | "privateKeyStorage" | "lifecycleTokenStorage" | "evidence"
>);

const nativeSecureStorageProofPlatforms: readonly NativeSecureStorageProofPlatform[] = Object.freeze([
  Object.freeze({
    platform: "android",
    title: "Android Keystore Proof",
    storageContractRef: "docs/ANDROID_SECURE_STORAGE_CONTRACT.md",
    fixtureRef: "tests/fixtures/android-secure-storage-adapter.v1.json",
    nativeSourceRef: "native/android/app-shell/PhantomSecureStorageBoundary.kt",
    provider: "AndroidKeyStore",
    privateKeyStorage: "keystore-generated-private-key",
    lifecycleTokenStorage: "keystore-encrypted-secret",
    evidence: Object.freeze([
      Object.freeze({
        id: "android_contract_fixture_ref",
        title: "Android secure-storage fixture reference",
        status: "blocked",
        blocker: "android_secure_storage_fixture_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_keystore_boundary_source_ref",
        title: "Android Keystore boundary source reference",
        status: "blocked",
        blocker: "android_keystore_boundary_source_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_non_secret_canary_plan",
        title: "Android non-secret canary plan",
        status: "blocked",
        blocker: "android_non_secret_canary_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_non_exportable_key_ref_plan",
        title: "Android non-exportable key-reference plan",
        status: "blocked",
        blocker: "android_non_exportable_key_ref_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_backup_exclusion_plan",
        title: "Android backup exclusion plan",
        status: "blocked",
        blocker: "android_backup_exclusion_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
  Object.freeze({
    platform: "ios",
    title: "iOS Keychain Proof",
    storageContractRef: "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    fixtureRef: "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json",
    nativeSourceRef: "native/ios/app-shell/PhantomSecureStorageBoundary.swift",
    provider: "AppleKeychain",
    privateKeyStorage: "secure-enclave-private-key-when-available",
    lifecycleTokenStorage: "keychain-generic-password",
    evidence: Object.freeze([
      Object.freeze({
        id: "ios_contract_fixture_ref",
        title: "iOS secure-storage/local-auth fixture reference",
        status: "blocked",
        blocker: "ios_secure_storage_fixture_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_keychain_boundary_source_ref",
        title: "iOS Keychain boundary source reference",
        status: "blocked",
        blocker: "ios_keychain_boundary_source_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_secure_enclave_when_available_plan",
        title: "Secure Enclave when-available plan",
        status: "blocked",
        blocker: "ios_secure_enclave_when_available_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_keychain_access_control_plan",
        title: "Keychain access-control plan",
        status: "blocked",
        blocker: "ios_keychain_access_control_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_backup_sync_exclusion_plan",
        title: "iCloud backup/sync exclusion plan",
        status: "blocked",
        blocker: "ios_backup_sync_exclusion_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
]);

export function reduceNativeSecureStorageProofState(
  state: NativeSecureStorageProofState,
  action: NativeSecureStorageProofAction,
): NativeSecureStorageProofState {
  if (action === "reset") {
    return initialNativeSecureStorageProofState;
  }

  if (action === "load_native_secure_storage_proof" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      platforms: nativeSecureStorageProofPlatforms,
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
                  blocker: "planned_only_no_secure_storage_runtime_enabled",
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

export function deriveNativeSecureStorageProofGate(
  state: NativeSecureStorageProofState,
): NativeSecureStorageProofGateState {
  const evidence = state.platforms.flatMap((platform) => platform.evidence);
  const evidencePlanned = evidence.filter((row) => row.status === "planned").length;
  const platformsPlanned = state.platforms.filter((platform) =>
    platform.evidence.length > 0 && platform.evidence.every((row) => row.status === "planned")
  ).length;

  const runtimeGatesClosed =
    !state.nativeStorageAdapterInvoked
    && !state.nativeSourceExecutionEnabled
    && !state.secureStorageSecretWriteEnabled
    && !state.nonSecretCanaryWriteEnabled
    && !state.lifecycleTokenStorageEnabled
    && !state.privateKeyGenerationEnabled
    && !state.privateKeyMaterialAccessible
    && !state.localAuthPromptEnabled
    && !state.platformSecureStorageAccessEnabled
    && !state.persistentEvidenceEnabled
    && !state.diagnosticsExportEnabled
    && !state.networkEnabled
    && !state.plaintextAtRestAllowed
    && !state.cloudBackupAllowed
    && !state.tokenIssuanceEnabled
    && !state.productionReady;

  const blockers = [
    !state.loaded ? "native_secure_storage_proof_not_loaded" : null,
    state.platforms.length !== 2 ? "native_secure_storage_platforms_missing" : null,
    evidence.length === 0 || evidencePlanned !== evidence.length ? "native_secure_storage_evidence_incomplete" : null,
    runtimeGatesClosed ? null : "native_secure_storage_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return {
    localOnly: true,
    loaded: state.loaded,
    platformsPlanned,
    platformsTotal: state.platforms.length,
    evidencePlanned,
    evidenceTotal: evidence.length,
    allowsSecureStorageProofPlanning: blockers.length === 0,
    allowsNativeSecureStorageProbe: false,
    nativeStorageAdapterInvoked: false,
    nativeSourceExecutionEnabled: false,
    secureStorageSecretWriteEnabled: false,
    nonSecretCanaryWriteEnabled: false,
    lifecycleTokenStorageEnabled: false,
    privateKeyGenerationEnabled: false,
    privateKeyMaterialAccessible: false,
    localAuthPromptEnabled: false,
    platformSecureStorageAccessEnabled: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    networkEnabled: false,
    plaintextAtRestAllowed: false,
    cloudBackupAllowed: false,
    tokenIssuanceEnabled: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  };
}

export function nativeSecureStorageProofSummary(state: NativeSecureStorageProofState): string {
  if (!state.loaded) {
    return "Native secure-storage proof is not loaded.";
  }

  const gate = deriveNativeSecureStorageProofGate(state);
  return `${gate.evidencePlanned}/${gate.evidenceTotal} Android/iOS secure-storage evidence rows planned; native storage adapters, source execution, canary writes, secret writes, lifecycle token storage, private-key generation, local-auth prompts, evidence persistence, diagnostics export, network, and production remain disabled.`;
}

export function nativeSecureStorageProofGateSummary(gate: NativeSecureStorageProofGateState): string {
  if (!gate.allowsSecureStorageProofPlanning) {
    return `Native secure-storage proof is blocked: ${gate.blockers.join(", ")}. Native secure-storage probes remain disabled.`;
  }

  return "Native secure-storage proof allows planning evidence only; Android Keystore/iOS Keychain access, canary writes, secret writes, lifecycle token storage, private-key generation, local-auth prompts, diagnostics export, network, and production remain disabled.";
}
