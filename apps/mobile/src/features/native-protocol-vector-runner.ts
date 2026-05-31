export type NativeProtocolVectorRunnerPlatformId = "android" | "ios";

export type NativeProtocolVectorGroupId =
  | "identity_fingerprints"
  | "identity_safety_number"
  | "identity_qr_verification"
  | "device_lifecycle_signed_event"
  | "message_plaintext_envelope"
  | "message_ciphertext_aad"
  | "attachment_ciphertext_aad"
  | "call_sas";

export type NativeProtocolVectorRunnerStatus = "blocked" | "planned";

export type NativeProtocolVectorGroupState = {
  id: NativeProtocolVectorGroupId;
  title: string;
  status: NativeProtocolVectorRunnerStatus;
  blocker: string;
  localOnly: true;
  deterministic: true;
  metadataOnly: true;
  noPrivateMaterial: true;
  noTelegramAuth: true;
  nativeHarnessInvoked: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionMutationEnabled: false;
};

export type NativeProtocolVectorPlatformRunner = {
  platform: NativeProtocolVectorRunnerPlatformId;
  title: string;
  nativeSourceRef: string;
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json";
  canonicalGate: "npm run check:protocol-vectors";
  executionMode: "local_deterministic_harness";
  groups: readonly NativeProtocolVectorGroupState[];
  localOnly: true;
  deterministic: true;
  metadataOnly: true;
  noPrivateMaterial: true;
  noTelegramAuth: true;
  nativeHarnessInvoked: false;
  nativeSourceExecutionEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionMutationEnabled: false;
};

export type NativeProtocolVectorRunnerState = {
  loaded: boolean;
  localOnly: true;
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json";
  canonicalGate: "npm run check:protocol-vectors";
  requiredVectorGroups: readonly NativeProtocolVectorGroupId[];
  platformRunners: readonly NativeProtocolVectorPlatformRunner[];
  deterministic: true;
  metadataOnly: true;
  noPrivateMaterial: true;
  noTelegramAuth: true;
  nativeHarnessInvoked: false;
  nativeSourceExecutionEnabled: false;
  vectorFixtureReadEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionMutationEnabled: false;
};

export type NativeProtocolVectorRunnerGateState = {
  localOnly: true;
  loaded: boolean;
  platformsPlanned: number;
  platformsTotal: number;
  groupsPlanned: number;
  groupsTotal: number;
  allowsPlatformProtocolProofPlanning: boolean;
  allowsNativeHarnessExecution: false;
  nativeHarnessInvoked: false;
  nativeSourceExecutionEnabled: false;
  vectorFixtureReadEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionMutationEnabled: false;
  blockers: readonly string[];
};

export type NativeProtocolVectorRunnerAction =
  | "load_native_protocol_vector_runner"
  | "reset"
  | {
    type: "mark_group_planned";
    platform: NativeProtocolVectorRunnerPlatformId;
    group: NativeProtocolVectorGroupId;
  }
  | {
    type: "mark_platform_groups_planned";
    platform: NativeProtocolVectorRunnerPlatformId;
  };

export const nativeProtocolVectorGroups: readonly NativeProtocolVectorGroupId[] = Object.freeze([
  "identity_fingerprints",
  "identity_safety_number",
  "identity_qr_verification",
  "device_lifecycle_signed_event",
  "message_plaintext_envelope",
  "message_ciphertext_aad",
  "attachment_ciphertext_aad",
  "call_sas",
]);

export const initialNativeProtocolVectorRunnerState: NativeProtocolVectorRunnerState = Object.freeze({
  loaded: false,
  localOnly: true,
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  canonicalGate: "npm run check:protocol-vectors",
  requiredVectorGroups: nativeProtocolVectorGroups,
  platformRunners: Object.freeze([]),
  deterministic: true,
  metadataOnly: true,
  noPrivateMaterial: true,
  noTelegramAuth: true,
  nativeHarnessInvoked: false,
  nativeSourceExecutionEnabled: false,
  vectorFixtureReadEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionMutationEnabled: false,
});

const closedGroupGates = Object.freeze({
  localOnly: true,
  deterministic: true,
  metadataOnly: true,
  noPrivateMaterial: true,
  noTelegramAuth: true,
  nativeHarnessInvoked: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionMutationEnabled: false,
} satisfies Omit<NativeProtocolVectorGroupState, "id" | "title" | "status" | "blocker">);

const closedRunnerGates = Object.freeze({
  localOnly: true,
  deterministic: true,
  metadataOnly: true,
  noPrivateMaterial: true,
  noTelegramAuth: true,
  nativeHarnessInvoked: false,
  nativeSourceExecutionEnabled: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionMutationEnabled: false,
} satisfies Omit<
  NativeProtocolVectorPlatformRunner,
  "platform" | "title" | "nativeSourceRef" | "fixtureRef" | "canonicalGate" | "executionMode" | "groups"
>);

const vectorGroupTitles: Record<NativeProtocolVectorGroupId, string> = {
  identity_fingerprints: "Identity fingerprints",
  identity_safety_number: "Identity safety number",
  identity_qr_verification: "Identity QR verification",
  device_lifecycle_signed_event: "Device lifecycle signed event",
  message_plaintext_envelope: "Message plaintext envelope",
  message_ciphertext_aad: "Message ciphertext AAD",
  attachment_ciphertext_aad: "Attachment ciphertext AAD",
  call_sas: "Call SAS",
};

function createVectorGroups(platform: NativeProtocolVectorRunnerPlatformId): readonly NativeProtocolVectorGroupState[] {
  return Object.freeze(nativeProtocolVectorGroups.map((group) => Object.freeze({
    id: group,
    title: vectorGroupTitles[group],
    status: "blocked" as const,
    blocker: `${platform}_${group}_runner_plan_required`,
    ...closedGroupGates,
  })));
}

const nativeProtocolVectorPlatformRunners: readonly NativeProtocolVectorPlatformRunner[] = Object.freeze([
  Object.freeze({
    platform: "android",
    title: "Android Protocol Vector Runner",
    nativeSourceRef: "native/android/app-shell/PhantomProtocolVectorRunner.kt",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    canonicalGate: "npm run check:protocol-vectors",
    executionMode: "local_deterministic_harness",
    groups: createVectorGroups("android"),
    ...closedRunnerGates,
  }),
  Object.freeze({
    platform: "ios",
    title: "iOS Protocol Vector Runner",
    nativeSourceRef: "native/ios/app-shell/PhantomProtocolVectorRunner.swift",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    canonicalGate: "npm run check:protocol-vectors",
    executionMode: "local_deterministic_harness",
    groups: createVectorGroups("ios"),
    ...closedRunnerGates,
  }),
]);

export function reduceNativeProtocolVectorRunnerState(
  state: NativeProtocolVectorRunnerState,
  action: NativeProtocolVectorRunnerAction,
): NativeProtocolVectorRunnerState {
  if (action === "reset") {
    return initialNativeProtocolVectorRunnerState;
  }

  if (action === "load_native_protocol_vector_runner" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      platformRunners: nativeProtocolVectorPlatformRunners,
    };
  }

  if (typeof action === "object") {
    if (!state.loaded) {
      return state;
    }

    return {
      ...state,
      platformRunners: Object.freeze(
        state.platformRunners.map((runner) => {
          if (runner.platform !== action.platform) {
            return runner;
          }

          return Object.freeze({
            ...runner,
            groups: Object.freeze(
              runner.groups.map((group) => {
                const shouldPlan = action.type === "mark_platform_groups_planned" || group.id === action.group;
                if (!shouldPlan) {
                  return group;
                }

                return Object.freeze({
                  ...group,
                  status: "planned" as const,
                  blocker: "planned_only_no_native_harness_invoked",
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

export function deriveNativeProtocolVectorRunnerGate(
  state: NativeProtocolVectorRunnerState,
): NativeProtocolVectorRunnerGateState {
  const platformsPlanned = state.platformRunners.filter((runner) =>
    runner.groups.length > 0 && runner.groups.every((group) => group.status === "planned")
  ).length;
  const groups = state.platformRunners.flatMap((runner) => runner.groups);
  const groupsPlanned = groups.filter((group) => group.status === "planned").length;

  const runtimeGatesClosed =
    !state.nativeHarnessInvoked
    && !state.nativeSourceExecutionEnabled
    && !state.vectorFixtureReadEnabled
    && !state.persistentEvidenceEnabled
    && !state.diagnosticsExportEnabled
    && !state.networkEnabled
    && !state.authRefreshEnabled
    && !state.tokenIssuanceEnabled
    && !state.privateKeyMaterialAccessible
    && !state.plaintextMessageSendEnabled
    && !state.plaintextAttachmentSendEnabled
    && !state.productionMutationEnabled;

  const requiredGroupsPresent = state.platformRunners.every((runner) =>
    nativeProtocolVectorGroups.every((group) => runner.groups.some((row) => row.id === group))
  );

  const blockers = [
    !state.loaded ? "native_protocol_vector_runner_not_loaded" : null,
    state.platformRunners.length !== 2 ? "native_protocol_vector_platforms_missing" : null,
    !requiredGroupsPresent ? "native_protocol_vector_groups_missing" : null,
    groups.length === 0 || groupsPlanned !== groups.length ? "native_protocol_vector_groups_incomplete" : null,
    runtimeGatesClosed ? null : "native_protocol_vector_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return {
    localOnly: true,
    loaded: state.loaded,
    platformsPlanned,
    platformsTotal: state.platformRunners.length,
    groupsPlanned,
    groupsTotal: groups.length,
    allowsPlatformProtocolProofPlanning: blockers.length === 0,
    allowsNativeHarnessExecution: false,
    nativeHarnessInvoked: false,
    nativeSourceExecutionEnabled: false,
    vectorFixtureReadEnabled: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    networkEnabled: false,
    authRefreshEnabled: false,
    tokenIssuanceEnabled: false,
    privateKeyMaterialAccessible: false,
    plaintextMessageSendEnabled: false,
    plaintextAttachmentSendEnabled: false,
    productionMutationEnabled: false,
    blockers: Object.freeze(blockers),
  };
}

export function nativeProtocolVectorRunnerSummary(state: NativeProtocolVectorRunnerState): string {
  if (!state.loaded) {
    return "Native protocol vector runner is not loaded.";
  }

  const gate = deriveNativeProtocolVectorRunnerGate(state);
  return `${gate.groupsPlanned}/${gate.groupsTotal} Android/iOS protocol vector runner groups planned against ${state.fixtureRef}; native harness execution, fixture reads, network, auth refresh, tokens, private material, plaintext sends, evidence export, and production mutation remain disabled.`;
}

export function nativeProtocolVectorRunnerGateSummary(gate: NativeProtocolVectorRunnerGateState): string {
  if (!gate.allowsPlatformProtocolProofPlanning) {
    return `Native protocol vector runner is blocked: ${gate.blockers.join(", ")}. Native harness execution remains disabled.`;
  }

  return "Native protocol vector runner allows planning evidence only; Android/iOS harness execution, fixture reads, network, auth refresh, tokens, private material, plaintext sends, diagnostics export, and production mutation remain disabled.";
}
