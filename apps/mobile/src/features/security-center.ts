export type SecurityCenterMode =
  | "overview"
  | "device_state_open"
  | "bootstrap_state_open"
  | "diagnostics_preview_open"
  | "production_blockers_open";

export type SecurityCenterAction =
  | "open_device_state"
  | "open_bootstrap_state"
  | "open_diagnostics_preview"
  | "open_production_blockers"
  | "run_redaction_preview"
  | "reset";

export type RedactedDiagnosticPreview = {
  event: "native_security_center_preview";
  localRef: string;
  status: "redacted";
  fields: readonly string[];
};

export type SecurityCenterState = {
  mode: SecurityCenterMode;
  deviceState: "local_preview_only";
  tokenBootstrapState: "disabled_public_preflight_only";
  registrationRuntime: "disabled";
  lifecycleTokenPresent: false;
  productionReady: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  privateKeyMaterialAccessible: false;
  rawIdentifierVisible: false;
  redactedDiagnosticPreview: RedactedDiagnosticPreview | null;
  blockers: readonly string[];
};

export const initialSecurityCenterState: SecurityCenterState = Object.freeze({
  mode: "overview",
  deviceState: "local_preview_only",
  tokenBootstrapState: "disabled_public_preflight_only",
  registrationRuntime: "disabled",
  lifecycleTokenPresent: false,
  productionReady: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  privateKeyMaterialAccessible: false,
  rawIdentifierVisible: false,
  redactedDiagnosticPreview: null,
  blockers: Object.freeze([
    "native_registration_enablement_gate_required",
    "token_bootstrap_issuance_disabled",
    "local_confirmation_runtime_required",
    "production_smoke_required",
  ]),
});

export function reduceSecurityCenterState(
  state: SecurityCenterState,
  action: SecurityCenterAction,
): SecurityCenterState {
  if (action === "reset") {
    return initialSecurityCenterState;
  }

  if (action === "open_device_state") {
    return {
      ...state,
      mode: "device_state_open",
    };
  }

  if (action === "open_bootstrap_state") {
    return {
      ...state,
      mode: "bootstrap_state_open",
    };
  }

  if (action === "open_diagnostics_preview") {
    return {
      ...state,
      mode: "diagnostics_preview_open",
    };
  }

  if (action === "open_production_blockers") {
    return {
      ...state,
      mode: "production_blockers_open",
    };
  }

  if (action === "run_redaction_preview") {
    return {
      ...state,
      mode: "diagnostics_preview_open",
      redactedDiagnosticPreview: Object.freeze({
        event: "native_security_center_preview",
        localRef: "local-diagnostic-preview",
        status: "redacted",
        fields: Object.freeze(["mode", "deviceState", "tokenBootstrapState", "blockerCount"]),
      }),
    };
  }

  return state;
}

export function describeSecurityCenterMode(mode: SecurityCenterMode): string {
  switch (mode) {
    case "overview":
      return "Security overview keeps native release blockers visible.";
    case "device_state_open":
      return "Device state is local preview only; no lifecycle token or private key material is exposed.";
    case "bootstrap_state_open":
      return "Token bootstrap remains disabled and cannot issue native lifecycle tokens.";
    case "diagnostics_preview_open":
      return "Diagnostics preview is metadata-only, redacted, local, and not exported.";
    case "production_blockers_open":
      return "Production release remains blocked until checked native gates and smokes pass.";
  }
}
