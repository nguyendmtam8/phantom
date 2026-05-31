export type OnboardingStep =
  | "secure_storage"
  | "local_confirmation"
  | "public_intent"
  | "blocked_until_enablement";

export type OnboardingAction =
  | "confirm_secure_storage"
  | "confirm_local_presence"
  | "prepare_public_intent"
  | "reset";

export type OnboardingState = {
  step: OnboardingStep;
  secureStorageChecked: boolean;
  localPresenceChecked: boolean;
  publicIntentPrepared: boolean;
  networkEnabled: false;
  productionReady: false;
};

export const initialOnboardingState: OnboardingState = Object.freeze({
  step: "secure_storage",
  secureStorageChecked: false,
  localPresenceChecked: false,
  publicIntentPrepared: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceOnboardingState(state: OnboardingState, action: OnboardingAction): OnboardingState {
  if (action === "reset") {
    return initialOnboardingState;
  }

  if (action === "confirm_secure_storage" && state.step === "secure_storage") {
    return {
      ...state,
      step: "local_confirmation",
      secureStorageChecked: true,
    };
  }

  if (action === "confirm_local_presence" && state.step === "local_confirmation" && state.secureStorageChecked) {
    return {
      ...state,
      step: "public_intent",
      localPresenceChecked: true,
    };
  }

  if (
    action === "prepare_public_intent"
    && state.step === "public_intent"
    && state.secureStorageChecked
    && state.localPresenceChecked
  ) {
    return {
      ...state,
      step: "blocked_until_enablement",
      publicIntentPrepared: true,
    };
  }

  return state;
}

export function describeOnboardingStep(step: OnboardingStep): string {
  switch (step) {
    case "secure_storage":
      return "Check that platform secure storage is available before local identity work.";
    case "local_confirmation":
      return "Require explicit local user presence before preparing any registration material.";
    case "public_intent":
      return "Prepare public registration intent metadata only; no server mutation is allowed.";
    case "blocked_until_enablement":
      return "Ready for review, still blocked until native registration enablement advances.";
  }
}

