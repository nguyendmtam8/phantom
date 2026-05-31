export type NativeRegistrationAppOwnedAuthRuntimeCandidateStatus =
  | "native_registration_app_owned_auth_runtime_candidate_ready"
  | "native_registration_app_owned_auth_runtime_candidate_rejected";

export type NativeRegistrationAppOwnedAuthRuntimeCandidateIssueStatus =
  | "invalid_declaration"
  | "missing_required_auth_check"
  | "missing_required_failure"
  | "missing_required_evidence"
  | "runtime_network_enabled"
  | "native_route_mounted"
  | "server_auth_mutation_enabled"
  | "server_registration_mutation_enabled"
  | "telegram_auth_dependency"
  | "token_issuance_enabled"
  | "plaintext_token_exposed"
  | "private_material_exposed"
  | "raw_identifier_diagnostics_enabled"
  | "persistent_logs_enabled"
  | "production_mutation_enabled"
  | "unsafe_source_marker";

export type NativeRegistrationAppOwnedAuthRuntimeCandidateIssue = {
  status: NativeRegistrationAppOwnedAuthRuntimeCandidateIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration = ReturnType<
  typeof createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration
>;

export type NativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet = ReturnType<
  typeof createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet
>;

const requiredAuthChecks = [
  "authorization_scheme_phantom_app_device_v1",
  "hash_only_token_resolution",
  "active_identity_device_required",
  "active_app_account_required",
  "registration_intent_binding_hash_required",
  "local_confirmation_ref_required",
  "telegram_artifacts_rejected_before_resolver",
  "auth_context_redacted_before_registration",
] as const;

const requiredFailures = [
  "auth_required",
  "auth_invalid",
  "auth_context_rejected",
  "account_ownership_conflict",
  "account_identity_key_mismatch",
  "device_id_conflict",
] as const;

const requiredEvidence = [
  "app_owned_auth_context_surface_checked",
  "hash_only_token_resolver_contract_checked",
  "active_app_account_ownership_checked",
  "active_identity_device_ownership_checked",
  "telegram_auth_rejection_checked",
  "registration_intent_binding_checked",
  "local_confirmation_reference_checked",
  "runtime_mount_absent",
  "verify_wiring_present",
  "docs_wiring_present",
] as const;

const forbiddenRuntimeMarkers = [
  "createNativeRegistrationRuntimeRouter(",
  "mountNativeRegistrationRoute(",
  "nativeRegistrationAppOwnedAuthRuntime: enabled",
  "nativeRegistrationRuntimeNetworkAccess: enabled",
  "nativeRegistrationTelegramAuthDependency: enabled",
  "nativeRegistrationPlaintextTokenReturn: enabled",
  "POST /api/native/identity-devices/register mounted",
] as const;

export function createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-app-owned-auth-runtime-candidate",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_app_owned_auth_runtime_candidate",
    currentRuntimeState: "unmounted_disabled",
    futureEndpoint: "POST /api/native/identity-devices/register",
    authScheme: "Phantom-App-Device-V1",
    contextPolicy: "app_owned_hash_only_auth_context",
    ownershipPolicy: "active_identity_device_and_active_app_account_required",
    bindingPolicy: "bind_auth_context_to_registration_intent_hash",
    localConfirmationPolicy: "local_confirmation_ref_required_before_runtime_registration",
    failurePolicy: "fail_closed_before_registration_mutation",
    runtimeNetworkAccess: "forbidden",
    nativeRegistrationRouteMount: "forbidden",
    serverAuthMutation: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    plaintextTokenStorage: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentAuthLogs: "forbidden",
    productionMutation: "forbidden",
    requiredAuthChecks: [...requiredAuthChecks],
    requiredFailures: [...requiredFailures],
    requiredEvidence: [...requiredEvidence],
    protocolRefs: [
      "docs/NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md",
      "docs/NATIVE_REGISTRATION_ENABLEMENT_GATE.md",
      "docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md",
      "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
      "native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs",
      "native/shared/app-shell/nativeRegistrationAppOwnedAuthRuntimeCandidate.mjs",
      "src/services/deviceLifecycleAppAuth.ts",
      "src/services/deviceLifecycleAppTokenResolver.ts",
      "src/services/appAccountService.ts",
      "tests/fixtures/native-registration-app-owned-auth-runtime-candidate.v1.json",
    ],
    forbiddenRuntimeMarkers: [...forbiddenRuntimeMarkers],
  } as const;
}

export function createNativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-app-owned-auth-runtime-candidate-fixture",
    declaration: createNativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration(),
    authContext: {
      scheme: "Phantom-App-Device-V1",
      account_id_ref: "hashref:acct_alice_vector",
      device_id_ref: "hashref:dev_alice_phone",
      active_identity_device_ref: "hashref:identity-device-active-vector",
      active_app_account_ref: "hashref:app-account-active-vector",
      token_hash_ref: "sha256:token-hash-reference-only",
      registration_intent_binding_hash: "sha256:registration-intent-binding-vector",
      local_confirmation_ref: "local-confirmation:nreg_confirm_vector_01",
      telegram_init_data: null,
      plaintext_token: null,
    },
    successContext: {
      ok: true,
      status: "auth_context_ready_without_token_exposure",
      account_ref: "hashref:acct_alice_vector",
      device_ref: "hashref:dev_alice_phone",
      token: null,
      plaintext_token: null,
    },
    failureMappings: {
      auth_required: { http_status: 401, retryable: false },
      auth_invalid: { http_status: 401, retryable: false },
      auth_context_rejected: { http_status: 401, retryable: false },
      account_ownership_conflict: { http_status: 409, retryable: false },
      account_identity_key_mismatch: { http_status: 409, retryable: false },
      device_id_conflict: { http_status: 409, retryable: false },
    },
    evidenceSnapshot: [...requiredEvidence],
    rejectionVectors: {
      telegramAuthArtifact: {
        header: "X-Init-Data",
        expected: "auth_invalid_before_resolver",
      },
      plaintextTokenExposure: {
        plaintext_token: "forbidden",
      },
      missingActiveAppAccount: {
        active_app_account_ref: null,
      },
      missingLocalConfirmation: {
        local_confirmation_ref: null,
      },
      mountedRuntimeRoute: {
        sourceMarker: "mountNativeRegistrationRoute(",
      },
    },
  } as const;
}

export function evaluateNativeRegistrationAppOwnedAuthRuntimeCandidate(input: {
  declaration: NativeRegistrationAppOwnedAuthRuntimeCandidateDeclaration;
  fixture: NativeRegistrationAppOwnedAuthRuntimeCandidateFixtureSet;
  evidenceSnapshot?: readonly string[];
  sources?: {
    runtimeSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): {
  status: NativeRegistrationAppOwnedAuthRuntimeCandidateStatus;
  issues: NativeRegistrationAppOwnedAuthRuntimeCandidateIssue[];
} {
  const issues: NativeRegistrationAppOwnedAuthRuntimeCandidateIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-app-owned-auth-runtime-candidate") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected native registration app-owned auth runtime candidate identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
    authScheme: "Phantom-App-Device-V1",
    contextPolicy: "app_owned_hash_only_auth_context",
    ownershipPolicy: "active_identity_device_and_active_app_account_required",
    bindingPolicy: "bind_auth_context_to_registration_intent_hash",
    localConfirmationPolicy: "local_confirmation_ref_required_before_runtime_registration",
    failurePolicy: "fail_closed_before_registration_mutation",
    runtimeNetworkAccess: "forbidden",
    nativeRegistrationRouteMount: "forbidden",
    serverAuthMutation: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    plaintextTokenStorage: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentAuthLogs: "forbidden",
    productionMutation: "forbidden",
  })) {
    if ((declaration as Record<string, unknown>)[key] !== expected) {
      const status =
        key === "runtimeNetworkAccess" ? "runtime_network_enabled"
        : key === "nativeRegistrationRouteMount" ? "native_route_mounted"
        : key === "serverAuthMutation" ? "server_auth_mutation_enabled"
        : key === "serverRegistrationMutation" ? "server_registration_mutation_enabled"
        : key === "telegramAuthDependency" ? "telegram_auth_dependency"
        : key === "tokenIssuance" ? "token_issuance_enabled"
        : key === "plaintextTokenReturn" || key === "plaintextTokenStorage" ? "plaintext_token_exposed"
        : key === "privateMaterialAccess" || key === "privateKeyExport" ? "private_material_exposed"
        : key === "rawIdentifierDiagnostics" ? "raw_identifier_diagnostics_enabled"
        : key === "persistentAuthLogs" ? "persistent_logs_enabled"
        : key === "productionMutation" ? "production_mutation_enabled"
        : "invalid_declaration";
      issues.push({ status, detail: `${key} must be ${expected}.` });
    }
  }

  for (const check of requiredAuthChecks) {
    if (!declaration.requiredAuthChecks.includes(check)) {
      issues.push({ status: "missing_required_auth_check", section: check, detail: "Required auth check is missing." });
    }
  }

  for (const failure of requiredFailures) {
    if (!declaration.requiredFailures.includes(failure) || !(failure in fixture.failureMappings)) {
      issues.push({ status: "missing_required_failure", section: failure, detail: "Required auth failure mapping is missing." });
    }
  }

  if (fixture.authContext.telegram_init_data !== null || fixture.authContext.plaintext_token !== null) {
    issues.push({ status: "plaintext_token_exposed", detail: "Auth context fixture must not expose Telegram auth or plaintext tokens." });
  }
  if (fixture.successContext.token !== null || fixture.successContext.plaintext_token !== null) {
    issues.push({ status: "plaintext_token_exposed", detail: "Success context must not return tokens." });
  }

  const evidenceSnapshot = new Set(input.evidenceSnapshot ?? fixture.evidenceSnapshot);
  for (const evidence of requiredEvidence) {
    if (!evidenceSnapshot.has(evidence)) {
      issues.push({ status: "missing_required_evidence", section: evidence, detail: "Required auth evidence is missing." });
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
      ? "native_registration_app_owned_auth_runtime_candidate_ready"
      : "native_registration_app_owned_auth_runtime_candidate_rejected",
    issues,
  };
}
