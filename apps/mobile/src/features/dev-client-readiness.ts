import type { ExpoGoSmokeEvidenceState } from "./expo-go-smoke-checklist";

export type DevClientReadinessAction =
  | "prepare_dev_client_plan"
  | "mark_android_profile"
  | "mark_ios_profile"
  | "mark_secure_storage_native_probe"
  | "mark_local_auth_native_probe"
  | "mark_media_native_probe"
  | "reset";

export type DevClientReadinessState = {
  planReady: boolean;
  androidDevelopmentProfileReady: boolean;
  iosDevelopmentProfileReady: boolean;
  secureStorageNativeProbePlanned: boolean;
  localAuthNativeProbePlanned: boolean;
  mediaNativeProbePlanned: boolean;
  blockers: readonly string[];
  expoGoPreviewRequiredFirst: true;
  developmentClientBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionRelease: false;
};

export type DevClientBuildProfilePlan = {
  easConfigPath: "apps/mobile/eas.json";
  developmentProfileName: "development";
  developmentClientProfileDeclared: true;
  distribution: "internal";
  channel: "development";
  androidBuildType: "apk";
  iosSimulatorBuild: false;
  expoDevClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  developmentClientBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionRelease: false;
};

export type DevClientSmokeGateStatus =
  | "expo_go_smoke_pending"
  | "expo_go_smoke_ready_for_dev_client_planning";

export type DevClientSmokeGate = {
  status: DevClientSmokeGateStatus;
  expoGoSmokeEvidenceRequired: true;
  allRouteEvidencePassed: boolean;
  blockedRuntimeGatesConfirmed: boolean;
  volatileEvidenceOnly: true;
  allowsDevelopmentClientPlanning: boolean;
  allowsDevelopmentClientBuildStart: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionRelease: false;
};

export const initialDevClientReadinessState: DevClientReadinessState = Object.freeze({
  planReady: false,
  androidDevelopmentProfileReady: false,
  iosDevelopmentProfileReady: false,
  secureStorageNativeProbePlanned: false,
  localAuthNativeProbePlanned: false,
  mediaNativeProbePlanned: false,
  blockers: Object.freeze([
    "expo_go_phone_smoke_required",
    "eas_development_profile_required",
    "signed_device_build_required",
    "native_secure_storage_probe_required",
    "native_local_auth_probe_required",
    "media_permission_probe_required",
  ]),
  expoGoPreviewRequiredFirst: true,
  developmentClientBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionRelease: false,
});

export const devClientBuildProfilePlan: DevClientBuildProfilePlan = Object.freeze({
  easConfigPath: "apps/mobile/eas.json",
  developmentProfileName: "development",
  developmentClientProfileDeclared: true,
  distribution: "internal",
  channel: "development",
  androidBuildType: "apk",
  iosSimulatorBuild: false,
  expoDevClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  developmentClientBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionRelease: false,
});

export function deriveDevClientSmokeGateFromExpoGoEvidence(
  evidence: ExpoGoSmokeEvidenceState,
): DevClientSmokeGate {
  const allRouteEvidencePassed = evidence.loaded
    && evidence.routeEvidence.length > 0
    && evidence.routeEvidence.every((entry) => entry.status === "visual_passed" && entry.blockedGatesConfirmed);
  const blockedRuntimeGatesConfirmed = evidence.localEvidenceOnly
    && !evidence.storagePersisted
    && !evidence.diagnosticsExportEnabled
    && !evidence.screenshotCaptureEnabled
    && !evidence.rawIdentifierVisible
    && !evidence.privateKeyMaterialAccessible
    && !evidence.nativeRegistrationEnabled
    && !evidence.networkEnabled
    && !evidence.tokenIssuanceEnabled
    && !evidence.messageTransportEnabled
    && !evidence.callTransportEnabled
    && !evidence.productionReady;
  const readyForPlanning = allRouteEvidencePassed && blockedRuntimeGatesConfirmed;

  return Object.freeze({
    status: readyForPlanning
      ? "expo_go_smoke_ready_for_dev_client_planning"
      : "expo_go_smoke_pending",
    expoGoSmokeEvidenceRequired: true,
    allRouteEvidencePassed,
    blockedRuntimeGatesConfirmed,
    volatileEvidenceOnly: true,
    allowsDevelopmentClientPlanning: readyForPlanning,
    allowsDevelopmentClientBuildStart: false,
    nativeCodeExecutionEnabled: false,
    nativeRegistrationEnabled: false,
    tokenIssuanceEnabled: false,
    privateKeyMaterialAccessible: false,
    networkEnabled: false,
    mediaCaptureEnabled: false,
    productionRelease: false,
  });
}

export function reduceDevClientReadinessState(
  state: DevClientReadinessState,
  action: DevClientReadinessAction,
): DevClientReadinessState {
  if (action === "reset") {
    return initialDevClientReadinessState;
  }

  if (action === "prepare_dev_client_plan") {
    return {
      ...state,
      planReady: true,
    };
  }

  if (!state.planReady) {
    return state;
  }

  if (action === "mark_android_profile") {
    return {
      ...state,
      androidDevelopmentProfileReady: true,
    };
  }

  if (action === "mark_ios_profile") {
    return {
      ...state,
      iosDevelopmentProfileReady: true,
    };
  }

  if (action === "mark_secure_storage_native_probe") {
    return {
      ...state,
      secureStorageNativeProbePlanned: true,
    };
  }

  if (action === "mark_local_auth_native_probe") {
    return {
      ...state,
      localAuthNativeProbePlanned: true,
    };
  }

  if (action === "mark_media_native_probe") {
    return {
      ...state,
      mediaNativeProbePlanned: true,
    };
  }

  return state;
}

export function devClientReadinessSummary(state: DevClientReadinessState): string {
  if (!state.planReady) {
    return "Development client readiness plan is not prepared.";
  }

  const readyCount = [
    state.androidDevelopmentProfileReady,
    state.iosDevelopmentProfileReady,
    state.secureStorageNativeProbePlanned,
    state.localAuthNativeProbePlanned,
    state.mediaNativeProbePlanned,
  ].filter(Boolean).length;

  return `${readyCount} development-client readiness checks planned; native code, registration, tokens, network, media capture, and production release remain disabled.`;
}
