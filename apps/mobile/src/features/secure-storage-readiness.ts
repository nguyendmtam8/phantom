export type SecureStorageContainerId =
  | "device_state"
  | "lifecycle_session"
  | "identity_key_ref"
  | "signing_key_ref";

export type SecureStorageReadinessAction =
  | "prepare_storage_plan"
  | "mark_device_container"
  | "mark_lifecycle_container"
  | "mark_identity_key_ref"
  | "mark_signing_key_ref"
  | "reset";

export type SecureStorageReadinessState = {
  storagePlanReady: boolean;
  deviceStateContainerReady: boolean;
  lifecycleSessionContainerReady: boolean;
  identityKeyRefContainerReady: boolean;
  signingKeyRefContainerReady: boolean;
  blockers: readonly string[];
  secureStoreProbeRequired: true;
  localPresenceRequired: true;
  productionSecretWritesEnabled: false;
  lifecycleSecretStorageEnabled: false;
  keyMaterialStorageEnabled: false;
  rawIdentifierStorageEnabled: false;
  networkEnabled: false;
};

export const secureStorageContainerLabels: Record<SecureStorageContainerId, string> = Object.freeze({
  device_state: "Device state container",
  lifecycle_session: "Lifecycle session container",
  identity_key_ref: "Identity key reference container",
  signing_key_ref: "Signing key reference container",
});

export const initialSecureStorageReadinessState: SecureStorageReadinessState = Object.freeze({
  storagePlanReady: false,
  deviceStateContainerReady: false,
  lifecycleSessionContainerReady: false,
  identityKeyRefContainerReady: false,
  signingKeyRefContainerReady: false,
  blockers: Object.freeze([
    "secure_store_probe_required",
    "local_presence_required",
    "native_registration_enablement_required",
  ]),
  secureStoreProbeRequired: true,
  localPresenceRequired: true,
  productionSecretWritesEnabled: false,
  lifecycleSecretStorageEnabled: false,
  keyMaterialStorageEnabled: false,
  rawIdentifierStorageEnabled: false,
  networkEnabled: false,
});

export function reduceSecureStorageReadinessState(
  state: SecureStorageReadinessState,
  action: SecureStorageReadinessAction,
): SecureStorageReadinessState {
  if (action === "reset") {
    return initialSecureStorageReadinessState;
  }

  if (action === "prepare_storage_plan") {
    return {
      ...state,
      storagePlanReady: true,
    };
  }

  if (!state.storagePlanReady) {
    return state;
  }

  if (action === "mark_device_container") {
    return {
      ...state,
      deviceStateContainerReady: true,
    };
  }

  if (action === "mark_lifecycle_container") {
    return {
      ...state,
      lifecycleSessionContainerReady: true,
    };
  }

  if (action === "mark_identity_key_ref") {
    return {
      ...state,
      identityKeyRefContainerReady: true,
    };
  }

  if (action === "mark_signing_key_ref") {
    return {
      ...state,
      signingKeyRefContainerReady: true,
    };
  }

  return state;
}

export function secureStorageReadinessSummary(state: SecureStorageReadinessState): string {
  if (!state.storagePlanReady) {
    return "Secure storage readiness plan is not prepared.";
  }

  const readyCount = [
    state.deviceStateContainerReady,
    state.lifecycleSessionContainerReady,
    state.identityKeyRefContainerReady,
    state.signingKeyRefContainerReady,
  ].filter(Boolean).length;

  return `${readyCount} local storage containers marked ready; production secret writes remain disabled.`;
}
