export type FirstRunStepId =
  | "identity"
  | "onboarding"
  | "contacts"
  | "verification"
  | "session"
  | "security";

export type FirstRunStepStatus = "blocked" | "ready_preview" | "review_required";

export type FirstRunChecklistAction =
  | "load_preview"
  | "reset"
  | {
    type: "mark_reviewed";
    step: FirstRunStepId;
  };

export type FirstRunChecklistStep = {
  id: FirstRunStepId;
  title: string;
  route: string;
  status: FirstRunStepStatus;
  blocker: string | null;
};

export type FirstRunChecklistState = {
  loaded: boolean;
  localOnly: true;
  networkEnabled: false;
  productionReady: false;
  nativeRegistrationEnabled: false;
  steps: readonly FirstRunChecklistStep[];
};

export const initialFirstRunChecklistState: FirstRunChecklistState = Object.freeze({
  loaded: false,
  localOnly: true,
  networkEnabled: false,
  productionReady: false,
  nativeRegistrationEnabled: false,
  steps: Object.freeze([]),
});

const previewSteps: readonly FirstRunChecklistStep[] = Object.freeze([
  Object.freeze({
    id: "identity",
    title: "Identity",
    route: "/identity",
    status: "review_required",
    blocker: "native_device_profile_readiness_required",
  }),
  Object.freeze({
    id: "onboarding",
    title: "Onboarding",
    route: "/onboarding",
    status: "review_required",
    blocker: "native_registration_enablement_gate_required",
  }),
  Object.freeze({
    id: "contacts",
    title: "Contacts",
    route: "/contacts",
    status: "ready_preview",
    blocker: null,
  }),
  Object.freeze({
    id: "verification",
    title: "Verification",
    route: "/contact-detail",
    status: "review_required",
    blocker: "verified_required",
  }),
  Object.freeze({
    id: "session",
    title: "Session",
    route: "/session",
    status: "blocked",
    blocker: "message_and_call_transport_disabled",
  }),
  Object.freeze({
    id: "security",
    title: "Security",
    route: "/security",
    status: "review_required",
    blocker: "production_blockers_required",
  }),
]);

export function reduceFirstRunChecklistState(
  state: FirstRunChecklistState,
  action: FirstRunChecklistAction,
): FirstRunChecklistState {
  if (action === "reset") {
    return initialFirstRunChecklistState;
  }

  if (action === "load_preview" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      steps: previewSteps,
    };
  }

  if (typeof action === "object" && action.type === "mark_reviewed") {
    const steps = state.steps.map((step) => {
      if (step.id !== action.step || step.status === "blocked") {
        return step;
      }

      return Object.freeze({
        ...step,
        status: "ready_preview" as const,
        blocker: null,
      });
    });

    return {
      ...state,
      steps: Object.freeze(steps),
    };
  }

  return state;
}

export function firstRunChecklistSummary(state: FirstRunChecklistState): string {
  if (!state.loaded) {
    return "First-run checklist preview is not loaded.";
  }

  const ready = state.steps.filter((step) => step.status === "ready_preview").length;
  return `${ready}/${state.steps.length} preview steps ready; runtime network and production release remain disabled.`;
}
