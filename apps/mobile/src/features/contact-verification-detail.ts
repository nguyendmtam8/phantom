export type ContactVerificationDetailMode =
  | "overview"
  | "safety_number_open"
  | "qr_placeholder_open"
  | "warning_review_open";

export type ContactVerificationDetailAction =
  | "open_safety_number"
  | "open_qr_placeholder"
  | "mark_warning_seen"
  | "open_warning_review"
  | "confirm_local_review"
  | "reset";

export type ContactVerificationDetailState = {
  mode: ContactVerificationDetailMode;
  localContactRef: string;
  displayName: string;
  safetyNumberPreview: string;
  qrPlaceholder: string;
  blockerReasons: readonly string[];
  warningSeen: boolean;
  warningResolved: false;
  localReviewConfirmed: boolean;
  serverMutationEnabled: false;
  networkEnabled: false;
  rawIdentifierVisible: false;
};

export const initialContactVerificationDetailState: ContactVerificationDetailState = Object.freeze({
  mode: "overview",
  localContactRef: "local-contact-beta",
  displayName: "Needs Verification",
  safetyNumberPreview: "PHANTOM LOCAL SAFETY PREVIEW 18 42 77 03",
  qrPlaceholder: "phantom-idv1 local preview placeholder",
  blockerReasons: Object.freeze(["verified_required", "contact_warning_review_required"]),
  warningSeen: false,
  warningResolved: false,
  localReviewConfirmed: false,
  serverMutationEnabled: false,
  networkEnabled: false,
  rawIdentifierVisible: false,
});

export function reduceContactVerificationDetailState(
  state: ContactVerificationDetailState,
  action: ContactVerificationDetailAction,
): ContactVerificationDetailState {
  if (action === "reset") {
    return initialContactVerificationDetailState;
  }

  if (action === "open_safety_number") {
    return {
      ...state,
      mode: "safety_number_open",
    };
  }

  if (action === "open_qr_placeholder") {
    return {
      ...state,
      mode: "qr_placeholder_open",
    };
  }

  if (action === "mark_warning_seen") {
    return {
      ...state,
      warningSeen: true,
    };
  }

  if (action === "open_warning_review" && state.warningSeen) {
    return {
      ...state,
      mode: "warning_review_open",
    };
  }

  if (action === "confirm_local_review" && state.mode === "warning_review_open" && state.warningSeen) {
    return {
      ...state,
      localReviewConfirmed: true,
      warningResolved: false,
    };
  }

  return state;
}

export function describeContactVerificationMode(mode: ContactVerificationDetailMode): string {
  switch (mode) {
    case "overview":
      return "Verification detail overview keeps blockers visible before trust can change.";
    case "safety_number_open":
      return "Safety-number preview is local only and does not mark the contact verified.";
    case "qr_placeholder_open":
      return "QR placeholder is display-only until shared identity scan evidence is enabled.";
    case "warning_review_open":
      return "Warning review can be confirmed locally, but it cannot resolve trust or mutate the server.";
  }
}
