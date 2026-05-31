export type NativeRegistrationLocalConfirmationRuntimeCandidateStatus =
  | "native_registration_local_confirmation_runtime_candidate_ready"
  | "native_registration_local_confirmation_runtime_candidate_rejected";

export type NativeRegistrationLocalConfirmationRuntimeCandidateIssueStatus =
  | "invalid_declaration"
  | "missing_required_confirmation_check"
  | "missing_required_failure"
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

export type NativeRegistrationLocalConfirmationRuntimeCandidateIssue = {
  status: NativeRegistrationLocalConfirmationRuntimeCandidateIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationLocalConfirmationRuntimeCandidateDeclaration = ReturnType<
  typeof createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration
>;

export type NativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet = ReturnType<
  typeof createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet
>;

const requiredConfirmationChecks = [
  "local_user_presence_required",
  "confirmation_bound_to_registration_intent_hash",
  "confirmation_bound_to_auth_context_hash",
  "fresh_confirmation_window_required",
  "single_use_confirmation_ref",
  "background_confirmation_forbidden",
  "remote_confirmation_forbidden",
  "confirmation_diagnostics_redacted",
] as const;

const requiredFailures = [
  "local_confirmation_required",
  "local_confirmation_stale",
  "local_confirmation_mismatch",
  "local_confirmation_replayed",
  "local_confirmation_cancelled",
  "local_confirmation_unavailable",
] as const;

const requiredEvidence = [
  "local_user_presence_checked",
  "registration_intent_binding_checked",
  "auth_context_binding_checked",
  "freshness_window_checked",
  "single_use_ref_checked",
  "background_remote_bypass_rejected",
  "runtime_mount_absent",
  "verify_wiring_present",
  "docs_wiring_present",
] as const;

const forbiddenRuntimeMarkers = [
  "createNativeRegistrationRuntimeRouter(",
  "mountNativeRegistrationRoute(",
  "nativeRegistrationLocalConfirmationRuntime: enabled",
  "nativeRegistrationRuntimeNetworkAccess: enabled",
  "nativeRegistrationBackgroundConfirmation: enabled",
  "nativeRegistrationRemoteConfirmation: enabled",
  "POST /api/native/identity-devices/register mounted",
] as const;

export function createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-local-confirmation-runtime-candidate",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_local_confirmation_runtime_candidate",
    currentRuntimeState: "unmounted_disabled",
    futureEndpoint: "POST /api/native/identity-devices/register",
    confirmationPolicy: "local_user_present_single_use_confirmation",
    bindingPolicy: "bind_confirmation_to_registration_intent_and_auth_context",
    freshnessPolicy: "fresh_confirmation_window_required",
    failurePolicy: "fail_closed_before_registration_mutation",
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
    persistentConfirmationLogs: "forbidden",
    productionMutation: "forbidden",
    requiredConfirmationChecks: [...requiredConfirmationChecks],
    requiredFailures: [...requiredFailures],
    requiredEvidence: [...requiredEvidence],
    protocolRefs: [
      "docs/NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE.md",
      "docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md",
      "docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md",
      "native/shared/app-shell/nativeRegistrationLocalConfirmationRuntimeCandidate.mjs",
      "tests/fixtures/native-registration-local-confirmation-runtime-candidate.v1.json",
    ],
    forbiddenRuntimeMarkers: [...forbiddenRuntimeMarkers],
  } as const;
}

export function createNativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-local-confirmation-runtime-candidate-fixture",
    declaration: createNativeRegistrationLocalConfirmationRuntimeCandidateDeclaration(),
    confirmationContext: {
      ref: "local-confirmation:nreg_confirm_vector_01",
      user_presence: "local_user_present",
      registration_intent_binding_hash: "sha256:registration-intent-binding-vector",
      auth_context_binding_hash: "sha256:auth-context-binding-vector",
      issued_at_monotonic_ms: 1000,
      expires_at_monotonic_ms: 61000,
      consumed: false,
      remote_confirmation: false,
      background_confirmation: false,
    },
    successContext: {
      ok: true,
      status: "local_confirmation_ready_without_token_exposure",
      confirmation_ref: "local-confirmation:nreg_confirm_vector_01",
      token: null,
      plaintext_token: null,
    },
    failureMappings: {
      local_confirmation_required: { retryable: false },
      local_confirmation_stale: { retryable: true },
      local_confirmation_mismatch: { retryable: false },
      local_confirmation_replayed: { retryable: false },
      local_confirmation_cancelled: { retryable: true },
      local_confirmation_unavailable: { retryable: true },
    },
    evidenceSnapshot: [...requiredEvidence],
    rejectionVectors: {
      staleConfirmation: {
        expires_at_monotonic_ms: 999,
      },
      mismatchedIntentBinding: {
        registration_intent_binding_hash: "sha256:mismatch",
      },
      replayedConfirmation: {
        consumed: true,
      },
      backgroundConfirmation: {
        background_confirmation: true,
      },
      mountedRuntimeRoute: {
        sourceMarker: "mountNativeRegistrationRoute(",
      },
    },
  } as const;
}

export function evaluateNativeRegistrationLocalConfirmationRuntimeCandidate(input: {
  declaration: NativeRegistrationLocalConfirmationRuntimeCandidateDeclaration;
  fixture: NativeRegistrationLocalConfirmationRuntimeCandidateFixtureSet;
  evidenceSnapshot?: readonly string[];
  sources?: {
    runtimeSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): {
  status: NativeRegistrationLocalConfirmationRuntimeCandidateStatus;
  issues: NativeRegistrationLocalConfirmationRuntimeCandidateIssue[];
} {
  const issues: NativeRegistrationLocalConfirmationRuntimeCandidateIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-local-confirmation-runtime-candidate") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected native registration local-confirmation runtime candidate identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
    confirmationPolicy: "local_user_present_single_use_confirmation",
    bindingPolicy: "bind_confirmation_to_registration_intent_and_auth_context",
    freshnessPolicy: "fresh_confirmation_window_required",
    failurePolicy: "fail_closed_before_registration_mutation",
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
    persistentConfirmationLogs: "forbidden",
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
        : key === "persistentConfirmationLogs" ? "persistent_logs_enabled"
        : key === "productionMutation" ? "production_mutation_enabled"
        : "invalid_declaration";
      issues.push({ status, detail: `${key} must be ${expected}.` });
    }
  }

  for (const check of requiredConfirmationChecks) {
    if (!declaration.requiredConfirmationChecks.includes(check)) {
      issues.push({ status: "missing_required_confirmation_check", section: check, detail: "Required confirmation check is missing." });
    }
  }

  for (const failure of requiredFailures) {
    if (!declaration.requiredFailures.includes(failure) || !(failure in fixture.failureMappings)) {
      issues.push({ status: "missing_required_failure", section: failure, detail: "Required confirmation failure mapping is missing." });
    }
  }

  if (fixture.confirmationContext.remote_confirmation || fixture.confirmationContext.background_confirmation) {
    issues.push({ status: "missing_required_confirmation_check", detail: "Confirmation context must be local user-present only." });
  }
  if (fixture.successContext.token !== null || fixture.successContext.plaintext_token !== null) {
    issues.push({ status: "plaintext_token_exposed", detail: "Success context must not return tokens." });
  }

  const evidenceSnapshot = new Set(input.evidenceSnapshot ?? fixture.evidenceSnapshot);
  for (const evidence of requiredEvidence) {
    if (!evidenceSnapshot.has(evidence)) {
      issues.push({ status: "missing_required_evidence", section: evidence, detail: "Required local-confirmation evidence is missing." });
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
      ? "native_registration_local_confirmation_runtime_candidate_ready"
      : "native_registration_local_confirmation_runtime_candidate_rejected",
    issues,
  };
}
