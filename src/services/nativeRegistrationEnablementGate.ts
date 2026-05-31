export type NativeRegistrationEnablementGateStatus =
  | "native_registration_enablement_gate_ready_but_runtime_disabled"
  | "native_registration_enablement_gate_rejected";

export type NativeRegistrationEnablementGateIssueStatus =
  | "invalid_declaration"
  | "missing_dependency_status"
  | "dependency_not_ready"
  | "missing_required_evidence"
  | "runtime_network_enabled"
  | "native_route_mounted"
  | "server_mutation_enabled"
  | "telegram_auth_dependency"
  | "token_issuance_enabled"
  | "plaintext_token_exposed"
  | "private_material_exposed"
  | "raw_identifier_diagnostics_enabled"
  | "persistent_logs_enabled"
  | "production_mutation_enabled"
  | "unsafe_source_marker";

export type NativeRegistrationEnablementGateIssue = {
  status: NativeRegistrationEnablementGateIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationEnablementGateDeclaration = ReturnType<
  typeof createNativeRegistrationEnablementGateDeclaration
>;

export type NativeRegistrationEnablementGateFixtureSet = ReturnType<
  typeof createNativeRegistrationEnablementGateFixtureSet
>;

const requiredDependencyStatuses = {
  nativePhaseAReadiness: "planning_gate_ready",
  registrationIntentSurface: "local_registration_intent_package_only",
  registrationAuthContextSurface: "disabled_auth_context_contract",
  registrationTransportAdapter: "disabled_guarded_adapter",
  registrationRequestResponseContract: "disabled_request_response_contract",
  appOwnedAuth: "disabled_app_owned_auth_runtime_candidate",
  localConfirmation: "disabled_local_confirmation_runtime_candidate",
  rateLimitPlan: "disabled_rate_limit_operations_plan",
  operationsSmokePlan: "disabled_rate_limit_operations_plan",
  runtimeRouteSkeleton: "disabled_runtime_route_skeleton",
} as const;

const requiredEvidence = [
  "native_phase_a_readiness_gate_passed",
  "registration_request_response_contract_gate_passed",
  "app_owned_auth_context_gate_passed",
  "local_confirmation_gate_passed",
  "rate_limit_plan_checked",
  "operations_smoke_plan_checked",
  "runtime_route_skeleton_checked",
  "runtime_mount_absent",
  "verify_wiring_present",
  "docs_wiring_present",
] as const;

const forbiddenRuntimeMarkers = [
  "createNativeRegistrationRuntimeRouter(",
  "mountNativeRegistrationRoute(",
  "nativeRegistrationRuntimeNetworkAccess: enabled",
  "nativeRegistrationRouteMount: mounted",
  "POST /api/native/identity-devices/register mounted",
] as const;

export function createNativeRegistrationEnablementGateDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-enablement-gate",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_enablement_gate",
    currentRuntimeState: "unmounted_disabled",
    targetRuntimeState: "native_registration_runtime_candidate",
    futureEndpoint: "POST /api/native/identity-devices/register",
    publicEndpointEnablement: "forbidden_until_gate_ready",
    runtimeNetworkAccess: "forbidden",
    nativeRegistrationRouteMount: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    plaintextTokenStorage: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentRegistrationLogs: "forbidden",
    productionMutation: "forbidden",
    requiredDependencyStatuses: { ...requiredDependencyStatuses },
    requiredEvidence: [...requiredEvidence],
    protocolRefs: [
      "docs/NATIVE_PHASE_A_READINESS.md",
      "docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md",
      "docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md",
      "docs/OPERATIONS_RUNBOOK.md",
      "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
      "native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs",
      "native/shared/app-shell/nativeRegistrationTransportAdapter.mjs",
      "native/shared/app-shell/nativeRegistrationRequestResponseContract.mjs",
      "native/shared/app-shell/nativeRegistrationEnablementGate.mjs",
      "native/shared/app-shell/nativeRegistrationAppOwnedAuthRuntimeCandidate.mjs",
      "native/shared/app-shell/nativeRegistrationLocalConfirmationRuntimeCandidate.mjs",
      "native/shared/app-shell/nativeRegistrationRateLimitOperationsPlan.mjs",
      "native/shared/app-shell/nativeRegistrationRuntimeRouteSkeleton.mjs",
      "tests/fixtures/native-registration-enablement-gate.v1.json",
    ],
    forbiddenRuntimeMarkers: [...forbiddenRuntimeMarkers],
  } as const;
}

export function createNativeRegistrationEnablementGateFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-enablement-gate-fixture",
    declaration: createNativeRegistrationEnablementGateDeclaration(),
    dependencyStatusSnapshot: {
      ...requiredDependencyStatuses,
    },
    evidenceSnapshot: [...requiredEvidence],
    runtimeSourceSnapshot: {
      nativeRegistrationRouteMounted: false,
      runtimeNetworkAccessEnabled: false,
      serverRegistrationMutationEnabled: false,
      telegramAuthDependencyEnabled: false,
      tokenIssuanceEnabled: false,
      plaintextTokenReturnEnabled: false,
      plaintextTokenStorageEnabled: false,
      privateMaterialAccessEnabled: false,
      rawIdentifierDiagnosticsEnabled: false,
      persistentRegistrationLogsEnabled: false,
      productionMutationEnabled: false,
    },
    rejectionVectors: {
      missingLocalConfirmation: {
        localConfirmation: "missing",
      },
      mountedRuntimeRoute: {
        sourceMarker: "createNativeRegistrationRuntimeRouter(",
      },
      tokenIssuanceEnabled: {
        tokenIssuance: "enabled",
      },
      telegramDependencyEnabled: {
        telegramAuthDependency: "required",
      },
      productionMutationEnabled: {
        productionMutation: "enabled",
      },
    },
  } as const;
}

export function evaluateNativeRegistrationEnablementGate(input: {
  declaration: NativeRegistrationEnablementGateDeclaration;
  fixture: NativeRegistrationEnablementGateFixtureSet;
  dependencyStatusSnapshot?: Record<string, string>;
  evidenceSnapshot?: readonly string[];
  sources?: {
    runtimeSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): { status: NativeRegistrationEnablementGateStatus; issues: NativeRegistrationEnablementGateIssue[] } {
  const issues: NativeRegistrationEnablementGateIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-enablement-gate") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected native registration enablement gate identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
    publicEndpointEnablement: "forbidden_until_gate_ready",
    runtimeNetworkAccess: "forbidden",
    nativeRegistrationRouteMount: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    plaintextTokenStorage: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentRegistrationLogs: "forbidden",
    productionMutation: "forbidden",
  })) {
    if ((declaration as Record<string, unknown>)[key] !== expected) {
      const status =
        key === "runtimeNetworkAccess" ? "runtime_network_enabled"
        : key === "nativeRegistrationRouteMount" || key === "publicEndpointEnablement" ? "native_route_mounted"
        : key === "serverRegistrationMutation" ? "server_mutation_enabled"
        : key === "telegramAuthDependency" ? "telegram_auth_dependency"
        : key === "tokenIssuance" ? "token_issuance_enabled"
        : key === "plaintextTokenReturn" || key === "plaintextTokenStorage" ? "plaintext_token_exposed"
        : key === "privateMaterialAccess" || key === "privateKeyExport" ? "private_material_exposed"
        : key === "rawIdentifierDiagnostics" ? "raw_identifier_diagnostics_enabled"
        : key === "persistentRegistrationLogs" ? "persistent_logs_enabled"
        : key === "productionMutation" ? "production_mutation_enabled"
        : "invalid_declaration";
      issues.push({ status, detail: `${key} must be ${expected}.` });
    }
  }

  const dependencySnapshot: Record<string, string> = input.dependencyStatusSnapshot ?? fixture.dependencyStatusSnapshot;
  for (const [name, expected] of Object.entries(requiredDependencyStatuses)) {
    const actual = dependencySnapshot[name];
    if (!actual) {
      issues.push({ status: "missing_dependency_status", section: name, detail: "Required dependency status is missing." });
    } else if (actual !== expected) {
      issues.push({ status: "dependency_not_ready", section: name, detail: `${name} must be ${expected}.` });
    }
  }

  const evidenceSnapshot = new Set(input.evidenceSnapshot ?? fixture.evidenceSnapshot);
  for (const evidence of requiredEvidence) {
    if (!evidenceSnapshot.has(evidence)) {
      issues.push({ status: "missing_required_evidence", section: evidence, detail: "Required enablement evidence is missing." });
    }
  }

  const runtimeSource = input.sources?.runtimeSource ?? "";
  for (const marker of declaration.forbiddenRuntimeMarkers) {
    if (runtimeSource.includes(marker)) {
      issues.push({ status: "unsafe_source_marker", detail: `Runtime source contains forbidden marker ${marker}.` });
    }
  }

  return {
    status: issues.length === 0
      ? "native_registration_enablement_gate_ready_but_runtime_disabled"
      : "native_registration_enablement_gate_rejected",
    issues,
  };
}
