export type NativeRegistrationRateLimitOperationsPlanStatus =
  | "native_registration_rate_limit_operations_plan_ready"
  | "native_registration_rate_limit_operations_plan_rejected";

export type NativeRegistrationRateLimitOperationsPlanIssueStatus =
  | "invalid_declaration"
  | "missing_rate_limit_scope"
  | "missing_smoke_check"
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

export type NativeRegistrationRateLimitOperationsPlanIssue = {
  status: NativeRegistrationRateLimitOperationsPlanIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationRateLimitOperationsPlanDeclaration = ReturnType<
  typeof createNativeRegistrationRateLimitOperationsPlanDeclaration
>;

export type NativeRegistrationRateLimitOperationsPlanFixtureSet = ReturnType<
  typeof createNativeRegistrationRateLimitOperationsPlanFixtureSet
>;

const requiredRateLimitScopes = [
  "per_account_registration_attempt",
  "per_device_registration_attempt",
  "per_token_hash_registration_attempt",
  "per_ip_abuse_floor",
] as const;

const requiredSmokeChecks = [
  "route_unmounted_until_enablement_gate",
  "missing_auth_rejected",
  "bad_auth_rejected",
  "telegram_auth_artifact_rejected",
  "malformed_request_rejected",
  "rate_limit_returns_429_retry_after",
  "success_without_plaintext_tokens",
  "typed_conflict_responses",
  "no_mutation_when_gate_disabled",
  "redacted_diagnostics_only",
] as const;

const requiredEvidence = [
  "rate_limit_scopes_declared",
  "rate_limit_fail_closed_declared",
  "operations_smoke_checks_declared",
  "retry_after_metadata_only_declared",
  "runtime_mount_absent",
  "verify_wiring_present",
  "docs_wiring_present",
] as const;

const forbiddenRuntimeMarkers = [
  "createNativeRegistrationRuntimeRouter(",
  "mountNativeRegistrationRoute(",
  "nativeRegistrationRuntimeNetworkAccess: enabled",
  "nativeRegistrationRateLimitOperationsRuntime: enabled",
  "POST /api/native/identity-devices/register mounted",
] as const;

export function createNativeRegistrationRateLimitOperationsPlanDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-rate-limit-operations-plan",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_rate_limit_operations_plan",
    currentRuntimeState: "unmounted_disabled",
    futureEndpoint: "POST /api/native/identity-devices/register",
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
    rateLimitStore: "redis_required_before_runtime_enablement",
    rateLimitFailureMode: "fail_closed_before_registration_mutation",
    retryPolicy: "retry_after_metadata_only",
    diagnosticsPolicy: "redacted_metadata_only",
    requiredRateLimitScopes: [...requiredRateLimitScopes],
    requiredSmokeChecks: [...requiredSmokeChecks],
    requiredEvidence: [...requiredEvidence],
    protocolRefs: [
      "docs/NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN.md",
      "docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md",
      "docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md",
      "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
      "docs/OPERATIONS_RUNBOOK.md",
      "native/shared/app-shell/nativeRegistrationRateLimitOperationsPlan.mjs",
      "tests/fixtures/native-registration-rate-limit-operations-plan.v1.json",
    ],
    forbiddenRuntimeMarkers: [...forbiddenRuntimeMarkers],
  } as const;
}

export function createNativeRegistrationRateLimitOperationsPlanFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-rate-limit-operations-plan-fixture",
    declaration: createNativeRegistrationRateLimitOperationsPlanDeclaration(),
    rateLimitPlan: {
      per_account_registration_attempt: {
        keyPrefix: "native_registration_rate:v1:account:",
        windowMs: 60000,
        maxAttempts: 5,
        failClosed: true,
      },
      per_device_registration_attempt: {
        keyPrefix: "native_registration_rate:v1:device:",
        windowMs: 60000,
        maxAttempts: 5,
        failClosed: true,
      },
      per_token_hash_registration_attempt: {
        keyPrefix: "native_registration_rate:v1:token_hash:",
        windowMs: 60000,
        maxAttempts: 5,
        failClosed: true,
      },
      per_ip_abuse_floor: {
        keyPrefix: "native_registration_rate:v1:ip:",
        windowMs: 60000,
        maxAttempts: 30,
        failClosed: true,
      },
    },
    smokePlan: {
      route_unmounted_until_enablement_gate: {
        expected: "native_registration_endpoint_not_mounted",
      },
      missing_auth_rejected: {
        expectedStatus: 401,
        expectedError: "auth_required",
      },
      bad_auth_rejected: {
        expectedStatus: 401,
        expectedError: "auth_invalid",
      },
      telegram_auth_artifact_rejected: {
        expectedStatus: 401,
        expectedError: "auth_invalid",
      },
      malformed_request_rejected: {
        expectedStatus: 400,
        expectedError: "invalid_registration_intent",
      },
      rate_limit_returns_429_retry_after: {
        expectedStatus: 429,
        expectedError: "rate_limited",
        retryAfter: "required",
      },
      success_without_plaintext_tokens: {
        expectedStatus: 200,
        token: null,
        plaintext_token: null,
      },
      typed_conflict_responses: {
        expectedStatuses: ["account_ownership_conflict", "account_identity_key_mismatch", "device_id_conflict"],
      },
      no_mutation_when_gate_disabled: {
        expected: "no_database_write",
      },
      redacted_diagnostics_only: {
        expected: "metadata_only_refs",
      },
    },
    evidenceSnapshot: [...requiredEvidence],
    rejectionVectors: {
      missingPerAccountRateLimit: {
        removeRateLimitScope: "per_account_registration_attempt",
      },
      missingRateLimitSmoke: {
        removeSmokeCheck: "rate_limit_returns_429_retry_after",
      },
      tokenIssuanceEnabled: {
        tokenIssuance: "enabled",
      },
      mountedRuntimeRoute: {
        sourceMarker: "mountNativeRegistrationRoute(",
      },
      productionMutationEnabled: {
        productionMutation: "enabled",
      },
    },
  } as const;
}

export function evaluateNativeRegistrationRateLimitOperationsPlan(input: {
  declaration: NativeRegistrationRateLimitOperationsPlanDeclaration;
  fixture: NativeRegistrationRateLimitOperationsPlanFixtureSet;
  evidenceSnapshot?: readonly string[];
  sources?: {
    runtimeSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): {
  status: NativeRegistrationRateLimitOperationsPlanStatus;
  issues: NativeRegistrationRateLimitOperationsPlanIssue[];
} {
  const issues: NativeRegistrationRateLimitOperationsPlanIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-rate-limit-operations-plan") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected native registration rate-limit operations plan identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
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
        : key === "nativeRegistrationRouteMount" ? "native_route_mounted"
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

  for (const scope of requiredRateLimitScopes) {
    const plan = fixture.rateLimitPlan[scope];
    if (!declaration.requiredRateLimitScopes.includes(scope) || !plan || plan.failClosed !== true) {
      issues.push({ status: "missing_rate_limit_scope", section: scope, detail: "Required fail-closed rate-limit scope is missing." });
    }
  }

  for (const smokeCheck of requiredSmokeChecks) {
    if (!declaration.requiredSmokeChecks.includes(smokeCheck) || !(smokeCheck in fixture.smokePlan)) {
      issues.push({ status: "missing_smoke_check", section: smokeCheck, detail: "Required operations smoke check is missing." });
    }
  }

  const evidenceSnapshot = new Set(input.evidenceSnapshot ?? fixture.evidenceSnapshot);
  for (const evidence of requiredEvidence) {
    if (!evidenceSnapshot.has(evidence)) {
      issues.push({ status: "missing_required_evidence", section: evidence, detail: "Required operations evidence is missing." });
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
      ? "native_registration_rate_limit_operations_plan_ready"
      : "native_registration_rate_limit_operations_plan_rejected",
    issues,
  };
}
