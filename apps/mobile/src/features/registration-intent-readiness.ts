export type RegistrationIntentReadinessAction =
  | "prepare_intent_plan"
  | "mark_account_ref"
  | "mark_device_ref"
  | "mark_public_identity_ref"
  | "mark_local_confirmation_binding"
  | "reset";

export type RegistrationIntentReadinessState = {
  intentPlanReady: boolean;
  accountRefReady: boolean;
  deviceRefReady: boolean;
  publicIdentityRefReady: boolean;
  localConfirmationBindingReady: boolean;
  blockers: readonly string[];
  requestDispatchEnabled: false;
  tokenIssuanceEnabled: false;
  serverMutationEnabled: false;
  telegramAuthEnabled: false;
  rawIdentifierExportEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialRegistrationIntentReadinessState: RegistrationIntentReadinessState = Object.freeze({
  intentPlanReady: false,
  accountRefReady: false,
  deviceRefReady: false,
  publicIdentityRefReady: false,
  localConfirmationBindingReady: false,
  blockers: Object.freeze([
    "secure_storage_readiness_required",
    "local_confirmation_readiness_required",
    "native_registration_enablement_required",
  ]),
  requestDispatchEnabled: false,
  tokenIssuanceEnabled: false,
  serverMutationEnabled: false,
  telegramAuthEnabled: false,
  rawIdentifierExportEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceRegistrationIntentReadinessState(
  state: RegistrationIntentReadinessState,
  action: RegistrationIntentReadinessAction,
): RegistrationIntentReadinessState {
  if (action === "reset") {
    return initialRegistrationIntentReadinessState;
  }

  if (action === "prepare_intent_plan") {
    return {
      ...state,
      intentPlanReady: true,
    };
  }

  if (!state.intentPlanReady) {
    return state;
  }

  if (action === "mark_account_ref") {
    return {
      ...state,
      accountRefReady: true,
    };
  }

  if (action === "mark_device_ref") {
    return {
      ...state,
      deviceRefReady: true,
    };
  }

  if (action === "mark_public_identity_ref") {
    return {
      ...state,
      publicIdentityRefReady: true,
    };
  }

  if (action === "mark_local_confirmation_binding") {
    return {
      ...state,
      localConfirmationBindingReady: true,
    };
  }

  return state;
}

export function registrationIntentReadinessSummary(state: RegistrationIntentReadinessState): string {
  if (!state.intentPlanReady) {
    return "Registration intent readiness plan is not prepared.";
  }

  const readyCount = [
    state.accountRefReady,
    state.deviceRefReady,
    state.publicIdentityRefReady,
    state.localConfirmationBindingReady,
  ].filter(Boolean).length;

  return `${readyCount} local registration intent parts prepared; dispatch, issuance, mutation, Telegram auth, and network remain blocked.`;
}
