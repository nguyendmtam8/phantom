export type NativeRegistrationRuntimeRouteSkeletonStatus =
  | "native_registration_runtime_route_skeleton_ready"
  | "native_registration_runtime_route_skeleton_rejected";

export type NativeRegistrationRuntimeRouteSkeletonIssueStatus =
  | "invalid_declaration"
  | "missing_required_dependency"
  | "dependency_not_ready"
  | "missing_required_stage"
  | "missing_failure_mapping"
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

export type NativeRegistrationRuntimeRouteSkeletonIssue = {
  status: NativeRegistrationRuntimeRouteSkeletonIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationRuntimeRouteSkeletonDeclaration = ReturnType<
  typeof createNativeRegistrationRuntimeRouteSkeletonDeclaration
>;

export type NativeRegistrationRuntimeRouteSkeletonFixtureSet = ReturnType<
  typeof createNativeRegistrationRuntimeRouteSkeletonFixtureSet
>;

const requiredDependencyStatuses = {
  nativePhaseAReadiness: "planning_gate_ready",
  requestResponseContract: "disabled_request_response_contract",
  enablementGate: "disabled_enablement_gate",
  appOwnedAuthRuntimeCandidate: "disabled_app_owned_auth_runtime_candidate",
  localConfirmationRuntimeCandidate: "disabled_local_confirmation_runtime_candidate",
  rateLimitOperationsPlan: "disabled_rate_limit_operations_plan",
} as const;

const requiredHandlerStages = [
  "reject_when_runtime_disabled",
  "validate_request_envelope_before_auth",
  "reject_telegram_auth_artifacts",
  "resolve_app_owned_auth_context_hash_only",
  "verify_local_confirmation_ref",
  "check_rate_limit_scopes_fail_closed",
  "check_enablement_gate_before_mutation",
  "perform_no_registration_mutation",
  "return_disabled_response_without_tokens",
  "emit_redacted_diagnostics_only",
] as const;

const requiredFailureMappings = [
  "native_registration_disabled",
  "invalid_registration_request",
  "telegram_auth_rejected",
  "auth_context_rejected",
  "local_confirmation_required",
  "rate_limited_retryable",
  "enablement_gate_not_ready",
  "mutation_adapter_absent",
] as const;

const forbiddenRuntimeMarkers = [
  "createNativeRegistrationRuntimeRouter(",
  "mountNativeRegistrationRoute(",
  "nativeRegistrationRuntimeNetworkAccess: enabled",
  "nativeRegistrationRouteMount: mounted",
  "POST /api/native/identity-devices/register mounted",
] as const;

export function createNativeRegistrationRuntimeRouteSkeletonDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-runtime-route-skeleton",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_runtime_route_skeleton",
    currentRuntimeState: "unmounted_disabled",
    futureEndpoint: "POST /api/native/identity-devices/register",
    routeFactoryPolicy: "factory_shape_only_no_mount",
    handlerPolicy: "fail_closed_before_registration_mutation",
    responsePolicy: "disabled_503_without_token_or_mutation",
    diagnosticsPolicy: "redacted_metadata_only",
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
    requiredHandlerStages: [...requiredHandlerStages],
    requiredFailureMappings: [...requiredFailureMappings],
    protocolRefs: [
      "docs/NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON.md",
      "docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md",
      "docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md",
      "docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md",
      "docs/NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE.md",
      "docs/NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN.md",
      "native/shared/app-shell/nativeRegistrationRuntimeRouteSkeleton.mjs",
      "tests/fixtures/native-registration-runtime-route-skeleton.v1.json",
    ],
    forbiddenRuntimeMarkers: [...forbiddenRuntimeMarkers],
  } as const;
}

export function createNativeRegistrationRuntimeRouteSkeletonFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-runtime-route-skeleton-fixture",
    declaration: createNativeRegistrationRuntimeRouteSkeletonDeclaration(),
    dependencyStatusSnapshot: {
      ...requiredDependencyStatuses,
    },
    routeSkeleton: {
      method: "POST",
      path: "/api/native/identity-devices/register",
      mount_state: "unmounted_disabled",
      route_factory: "native_registration_runtime_route_skeleton_only",
      handler: "disabled_fail_closed_handler_shape",
      mutation_adapter: null,
      token_issuer: null,
    },
    handlerStageTrace: [...requiredHandlerStages],
    disabledResponse: {
      ok: false,
      error: "native_registration_disabled",
      http_status: 503,
      retryable: false,
      token: null,
      plaintext_token: null,
      diagnostic_ref: "diag:nreg_runtime_route_skeleton_disabled",
    },
    failureMappings: {
      native_registration_disabled: {
        http_status: 503,
        retryable: false,
        before_stage: "resolve_app_owned_auth_context_hash_only",
      },
      invalid_registration_request: {
        http_status: 400,
        retryable: false,
        before_stage: "resolve_app_owned_auth_context_hash_only",
      },
      telegram_auth_rejected: {
        http_status: 401,
        retryable: false,
        before_stage: "resolve_app_owned_auth_context_hash_only",
      },
      auth_context_rejected: {
        http_status: 401,
        retryable: false,
        before_stage: "verify_local_confirmation_ref",
      },
      local_confirmation_required: {
        http_status: 412,
        retryable: false,
        before_stage: "check_enablement_gate_before_mutation",
      },
      rate_limited_retryable: {
        http_status: 429,
        retryable: true,
        retry_after_ms: 30000,
        before_stage: "check_enablement_gate_before_mutation",
      },
      enablement_gate_not_ready: {
        http_status: 503,
        retryable: false,
        before_stage: "perform_no_registration_mutation",
      },
      mutation_adapter_absent: {
        http_status: 503,
        retryable: false,
        before_stage: "perform_no_registration_mutation",
      },
    },
    rejectionVectors: {
      routeMounted: {
        sourceMarker: "mountNativeRegistrationRoute(app);",
      },
      missingAuthStage: {
        removedStage: "resolve_app_owned_auth_context_hash_only",
      },
      tokenReturnEnabled: {
        token: "plaintext-token-forbidden",
      },
      mutationAdapterEnabled: {
        mutation_adapter: "identity-device-registration-writer",
      },
      telegramDependencyEnabled: {
        auth: "telegram_init_data",
      },
    },
  } as const;
}

export function evaluateNativeRegistrationRuntimeRouteSkeleton(input: {
  declaration: NativeRegistrationRuntimeRouteSkeletonDeclaration;
  fixture: NativeRegistrationRuntimeRouteSkeletonFixtureSet;
  dependencyStatusSnapshot?: Record<string, string>;
  handlerStageTrace?: readonly string[];
  sources?: {
    runtimeSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): { status: NativeRegistrationRuntimeRouteSkeletonStatus; issues: NativeRegistrationRuntimeRouteSkeletonIssue[] } {
  const issues: NativeRegistrationRuntimeRouteSkeletonIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-runtime-route-skeleton") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected native registration runtime route skeleton identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
    routeFactoryPolicy: "factory_shape_only_no_mount",
    handlerPolicy: "fail_closed_before_registration_mutation",
    responsePolicy: "disabled_503_without_token_or_mutation",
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
        : key === "nativeRegistrationRouteMount" || key === "routeFactoryPolicy" ? "native_route_mounted"
        : key === "serverRegistrationMutation" ? "server_mutation_enabled"
        : key === "telegramAuthDependency" ? "telegram_auth_dependency"
        : key === "tokenIssuance" ? "token_issuance_enabled"
        : key === "plaintextTokenReturn" || key === "plaintextTokenStorage" || key === "responsePolicy" ? "plaintext_token_exposed"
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
      issues.push({ status: "missing_required_dependency", section: name, detail: "Required dependency status is missing." });
    } else if (actual !== expected) {
      issues.push({ status: "dependency_not_ready", section: name, detail: `${name} must be ${expected}.` });
    }
  }

  const stageTrace = new Set(input.handlerStageTrace ?? fixture.handlerStageTrace);
  for (const stage of requiredHandlerStages) {
    if (!declaration.requiredHandlerStages.includes(stage) || !stageTrace.has(stage)) {
      issues.push({ status: "missing_required_stage", section: stage, detail: "Required disabled handler stage is missing." });
    }
  }

  for (const mapping of requiredFailureMappings) {
    if (!declaration.requiredFailureMappings.includes(mapping) || !(mapping in fixture.failureMappings)) {
      issues.push({ status: "missing_failure_mapping", section: mapping, detail: "Required failure mapping is missing." });
    }
  }

  if (fixture.routeSkeleton.mount_state !== "unmounted_disabled" || fixture.routeSkeleton.mutation_adapter !== null) {
    issues.push({ status: "server_mutation_enabled", detail: "Route skeleton must remain unmounted and mutation-free." });
  }

  if (fixture.disabledResponse.token !== null || fixture.disabledResponse.plaintext_token !== null) {
    issues.push({ status: "plaintext_token_exposed", detail: "Disabled response must not expose tokens." });
  }

  const runtimeSource = input.sources?.runtimeSource ?? "";
  for (const marker of declaration.forbiddenRuntimeMarkers) {
    if (runtimeSource.includes(marker)) {
      issues.push({ status: "unsafe_source_marker", detail: `Runtime source contains forbidden marker ${marker}.` });
    }
  }

  return {
    status: issues.length === 0
      ? "native_registration_runtime_route_skeleton_ready"
      : "native_registration_runtime_route_skeleton_rejected",
    issues,
  };
}
