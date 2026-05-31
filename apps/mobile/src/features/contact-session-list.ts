export type ContactTrustState = "verified" | "verification_required" | "warning_unresolved";

export type ContactSessionListMode = "empty" | "preview_ready" | "contact_selected";

export type ContactSessionPreview = {
  localRef: string;
  displayName: string;
  trustState: ContactTrustState;
  lastLocalEvent: string;
  unreadLocalCount: number;
  sendBlockedReason: string | null;
};

export type ContactSessionListAction =
  | "load_local_preview"
  | "clear"
  | {
    type: "select_contact";
    localRef: string;
  }
  | {
    type: "mark_verified_locally";
    localRef: string;
  }
  | {
    type: "raise_warning_locally";
    localRef: string;
  };

export type ContactSessionListState = {
  mode: ContactSessionListMode;
  contacts: readonly ContactSessionPreview[];
  selectedLocalRef: string | null;
  localOnly: true;
  networkEnabled: false;
  telegramIdentityDependency: false;
};

export const initialContactSessionListState: ContactSessionListState = Object.freeze({
  mode: "empty",
  contacts: Object.freeze([]),
  selectedLocalRef: null,
  localOnly: true,
  networkEnabled: false,
  telegramIdentityDependency: false,
});

const localPreviewContacts: readonly ContactSessionPreview[] = Object.freeze([
  Object.freeze({
    localRef: "local-contact-alpha",
    displayName: "Verified Contact",
    trustState: "verified",
    lastLocalEvent: "local verified session preview",
    unreadLocalCount: 0,
    sendBlockedReason: null,
  }),
  Object.freeze({
    localRef: "local-contact-beta",
    displayName: "Needs Verification",
    trustState: "verification_required",
    lastLocalEvent: "local identity review required",
    unreadLocalCount: 1,
    sendBlockedReason: "verified_required",
  }),
  Object.freeze({
    localRef: "local-contact-gamma",
    displayName: "Lifecycle Warning",
    trustState: "warning_unresolved",
    lastLocalEvent: "local warning review required",
    unreadLocalCount: 2,
    sendBlockedReason: "contact_warning_unresolved",
  }),
]);

export function reduceContactSessionListState(
  state: ContactSessionListState,
  action: ContactSessionListAction,
): ContactSessionListState {
  if (action === "clear") {
    return initialContactSessionListState;
  }

  if (action === "load_local_preview" && state.mode === "empty") {
    return {
      ...state,
      mode: "preview_ready",
      contacts: localPreviewContacts,
    };
  }

  if (typeof action === "object" && action.type === "select_contact") {
    const exists = state.contacts.some((contact) => contact.localRef === action.localRef);
    if (!exists) {
      return state;
    }

    return {
      ...state,
      mode: "contact_selected",
      selectedLocalRef: action.localRef,
    };
  }

  if (typeof action === "object" && action.type === "mark_verified_locally") {
    return updateContact(state, action.localRef, (contact) => ({
      ...contact,
      trustState: "verified",
      sendBlockedReason: null,
      lastLocalEvent: "local verification preview recorded",
    }));
  }

  if (typeof action === "object" && action.type === "raise_warning_locally") {
    return updateContact(state, action.localRef, (contact) => ({
      ...contact,
      trustState: "warning_unresolved",
      sendBlockedReason: "contact_warning_unresolved",
      lastLocalEvent: "local lifecycle warning preview raised",
    }));
  }

  return state;
}

function updateContact(
  state: ContactSessionListState,
  localRef: string,
  update: (contact: ContactSessionPreview) => ContactSessionPreview,
): ContactSessionListState {
  let found = false;
  const contacts = state.contacts.map((contact) => {
    if (contact.localRef !== localRef) {
      return contact;
    }

    found = true;
    return Object.freeze(update(contact));
  });

  if (!found) {
    return state;
  }

  return {
    ...state,
    contacts: Object.freeze(contacts),
  };
}

export function describeContactTrustState(trustState: ContactTrustState): string {
  switch (trustState) {
    case "verified":
      return "Local preview allows entering the session shell; transport is still disabled.";
    case "verification_required":
      return "Sending remains blocked until explicit verification is completed.";
    case "warning_unresolved":
      return "Sending remains blocked until the warning action is reviewed and resolved locally.";
  }
}

export function selectedContact(
  state: ContactSessionListState,
): ContactSessionPreview | null {
  return state.contacts.find((contact) => contact.localRef === state.selectedLocalRef) ?? null;
}
