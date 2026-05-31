export type LocalConfirmationReadinessAction =
  | "prepare_confirmation_plan"
  | "mark_user_presence_prompt"
  | "mark_fresh_confirmation_ref"
  | "mark_background_rejection"
  | "mark_remote_rejection"
  | "reset";

export type LocalConfirmationReadinessState = {
  confirmationPlanReady: boolean;
  userPresencePromptReady: boolean;
  freshConfirmationRefReady: boolean;
  backgroundAttemptRejected: boolean;
  remoteAttemptRejected: boolean;
  blockers: readonly string[];
  systemBiometricPromptEnabled: false;
  signingEnabled: false;
  tokenBootstrapEnabled: false;
  registrationRequestEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialLocalConfirmationReadinessState: LocalConfirmationReadinessState = Object.freeze({
  confirmationPlanReady: false,
  userPresencePromptReady: false,
  freshConfirmationRefReady: false,
  backgroundAttemptRejected: false,
  remoteAttemptRejected: false,
  blockers: Object.freeze([
    "secure_storage_readiness_required",
    "native_local_auth_adapter_required",
    "registration_enablement_required",
  ]),
  systemBiometricPromptEnabled: false,
  signingEnabled: false,
  tokenBootstrapEnabled: false,
  registrationRequestEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceLocalConfirmationReadinessState(
  state: LocalConfirmationReadinessState,
  action: LocalConfirmationReadinessAction,
): LocalConfirmationReadinessState {
  if (action === "reset") {
    return initialLocalConfirmationReadinessState;
  }

  if (action === "prepare_confirmation_plan") {
    return {
      ...state,
      confirmationPlanReady: true,
    };
  }

  if (!state.confirmationPlanReady) {
    return state;
  }

  if (action === "mark_user_presence_prompt") {
    return {
      ...state,
      userPresencePromptReady: true,
    };
  }

  if (action === "mark_fresh_confirmation_ref") {
    return {
      ...state,
      freshConfirmationRefReady: true,
    };
  }

  if (action === "mark_background_rejection") {
    return {
      ...state,
      backgroundAttemptRejected: true,
    };
  }

  if (action === "mark_remote_rejection") {
    return {
      ...state,
      remoteAttemptRejected: true,
    };
  }

  return state;
}

export function localConfirmationReadinessSummary(state: LocalConfirmationReadinessState): string {
  if (!state.confirmationPlanReady) {
    return "Local confirmation readiness plan is not prepared.";
  }

  const readyCount = [
    state.userPresencePromptReady,
    state.freshConfirmationRefReady,
    state.backgroundAttemptRejected,
    state.remoteAttemptRejected,
  ].filter(Boolean).length;

  return `${readyCount} local confirmation checks prepared; signing, token bootstrap, registration, and network remain blocked.`;
}
