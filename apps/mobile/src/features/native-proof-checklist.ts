export type NativeProofChecklistStepId =
  | "expo_go_smoke_gate"
  | "eas_profile_plan"
  | "secure_storage_probe"
  | "local_auth_probe"
  | "media_permission_probe"
  | "protocol_boundary_review";

export type NativeProofChecklistStatus = "blocked" | "review_required" | "planned";

export type NativeProofChecklistAction =
  | "load_native_proof_checklist"
  | "reset"
  | {
    type: "mark_planned";
    step: NativeProofChecklistStepId;
  };

export type NativeProofChecklistStep = {
  id: NativeProofChecklistStepId;
  title: string;
  status: NativeProofChecklistStatus;
  blocker: string;
};

export type NativeProofChecklistState = {
  loaded: boolean;
  localOnly: true;
  devClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
  steps: readonly NativeProofChecklistStep[];
};

export const initialNativeProofChecklistState: NativeProofChecklistState = Object.freeze({
  loaded: false,
  localOnly: true,
  devClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionReady: false,
  steps: Object.freeze([]),
});

const nativeProofSteps: readonly NativeProofChecklistStep[] = Object.freeze([
  Object.freeze({
    id: "expo_go_smoke_gate",
    title: "Expo Go Smoke Gate",
    status: "review_required",
    blocker: "all_phone_smoke_evidence_rows_must_pass",
  }),
  Object.freeze({
    id: "eas_profile_plan",
    title: "EAS Development Profile",
    status: "planned",
    blocker: "profile_declared_without_build_script",
  }),
  Object.freeze({
    id: "secure_storage_probe",
    title: "Secure Storage Native Probe",
    status: "blocked",
    blocker: "native_secure_storage_probe_required",
  }),
  Object.freeze({
    id: "local_auth_probe",
    title: "Local Auth Native Probe",
    status: "blocked",
    blocker: "native_local_auth_probe_required",
  }),
  Object.freeze({
    id: "media_permission_probe",
    title: "Media Permission Native Probe",
    status: "blocked",
    blocker: "native_media_permission_probe_required",
  }),
  Object.freeze({
    id: "protocol_boundary_review",
    title: "Protocol Boundary Review",
    status: "review_required",
    blocker: "shared_protocol_and_native_registration_gates_required",
  }),
]);

export function reduceNativeProofChecklistState(
  state: NativeProofChecklistState,
  action: NativeProofChecklistAction,
): NativeProofChecklistState {
  if (action === "reset") {
    return initialNativeProofChecklistState;
  }

  if (action === "load_native_proof_checklist" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      steps: nativeProofSteps,
    };
  }

  if (typeof action === "object" && action.type === "mark_planned") {
    if (!state.loaded) {
      return state;
    }

    return {
      ...state,
      steps: Object.freeze(
        state.steps.map((step) => {
          if (step.id !== action.step) {
            return step;
          }

          return Object.freeze({
            ...step,
            status: "planned" as const,
            blocker: "planned_only_no_native_runtime_enabled",
          });
        }),
      ),
    };
  }

  return state;
}

export function nativeProofChecklistSummary(state: NativeProofChecklistState): string {
  if (!state.loaded) {
    return "Native proof checklist is not loaded.";
  }

  const planned = state.steps.filter((step) => step.status === "planned").length;
  return `${planned}/${state.steps.length} native proof checks planned; dev-client dependency, builds, native code, network, tokens, media capture, and production remain disabled.`;
}
