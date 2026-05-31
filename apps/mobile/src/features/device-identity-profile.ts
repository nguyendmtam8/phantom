export type DeviceIdentityProfileAction =
  | "prepare_device_profile"
  | "mark_device_label"
  | "mark_local_device_ref"
  | "mark_public_identity_preview"
  | "mark_verification_preview"
  | "reset";

export type DeviceIdentityProfileState = {
  profilePlanReady: boolean;
  deviceLabelReady: boolean;
  localDeviceRefReady: boolean;
  publicIdentityPreviewReady: boolean;
  verificationPreviewReady: boolean;
  blockers: readonly string[];
  localOnly: true;
  keyGenerationEnabled: false;
  privateKeyMaterialAccessible: false;
  tokenIssuanceEnabled: false;
  registrationEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialDeviceIdentityProfileState: DeviceIdentityProfileState = Object.freeze({
  profilePlanReady: false,
  deviceLabelReady: false,
  localDeviceRefReady: false,
  publicIdentityPreviewReady: false,
  verificationPreviewReady: false,
  blockers: Object.freeze([
    "secure_storage_readiness_required",
    "local_confirmation_required",
    "native_registration_enablement_required",
  ]),
  localOnly: true,
  keyGenerationEnabled: false,
  privateKeyMaterialAccessible: false,
  tokenIssuanceEnabled: false,
  registrationEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceDeviceIdentityProfileState(
  state: DeviceIdentityProfileState,
  action: DeviceIdentityProfileAction,
): DeviceIdentityProfileState {
  if (action === "reset") {
    return initialDeviceIdentityProfileState;
  }

  if (action === "prepare_device_profile") {
    return {
      ...state,
      profilePlanReady: true,
    };
  }

  if (!state.profilePlanReady) {
    return state;
  }

  if (action === "mark_device_label") {
    return {
      ...state,
      deviceLabelReady: true,
    };
  }

  if (action === "mark_local_device_ref") {
    return {
      ...state,
      localDeviceRefReady: true,
    };
  }

  if (action === "mark_public_identity_preview") {
    return {
      ...state,
      publicIdentityPreviewReady: true,
    };
  }

  if (action === "mark_verification_preview") {
    return {
      ...state,
      verificationPreviewReady: true,
    };
  }

  return state;
}

export function deviceIdentityProfileSummary(state: DeviceIdentityProfileState): string {
  if (!state.profilePlanReady) {
    return "Device identity profile plan is not prepared.";
  }

  const readyCount = [
    state.deviceLabelReady,
    state.localDeviceRefReady,
    state.publicIdentityPreviewReady,
    state.verificationPreviewReady,
  ].filter(Boolean).length;

  return `${readyCount} device identity profile checks prepared; key generation, registration, token issuance, and network remain blocked.`;
}
