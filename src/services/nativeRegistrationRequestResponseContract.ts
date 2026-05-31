export type NativeRegistrationContractStatus =
  | "native_registration_request_response_contract_ready"
  | "native_registration_request_response_contract_rejected";

export type NativeRegistrationContractIssueStatus =
  | "invalid_declaration"
  | "runtime_network_enabled"
  | "server_mutation_enabled"
  | "telegram_auth_dependency"
  | "token_issuance_enabled"
  | "plaintext_token_exposed"
  | "private_material_exposed"
  | "raw_identifier_diagnostics_enabled"
  | "persistent_logs_enabled"
  | "missing_required_section"
  | "missing_request_field"
  | "missing_response_case"
  | "missing_error_mapping"
  | "unsafe_source_marker";

export type NativeRegistrationContractIssue = {
  status: NativeRegistrationContractIssueStatus;
  detail: string;
  section?: string;
};

export type NativeRegistrationRequestResponseContract = ReturnType<
  typeof createNativeRegistrationRequestResponseContractDeclaration
>;

export type NativeRegistrationRequestResponseFixtureSet = ReturnType<
  typeof createNativeRegistrationRequestResponseFixtureSet
>;

const requiredSections = [
  "public_registration_intent_package",
  "app_owned_auth_context_reference",
  "registration_request_envelope",
  "registration_success_without_tokens",
  "registration_conflict_errors",
  "registration_retryable_errors",
  "redacted_diagnostics",
  "runtime_enablement_gate",
] as const;

const requiredRequestFields = [
  "v",
  "kind",
  "request_id",
  "registration_intent",
  "auth_context",
  "client",
  "protocol_version",
] as const;

const requiredResponseCases = [
  "registered_without_tokens",
  "already_registered_idempotent",
  "account_ownership_conflict",
  "account_identity_key_mismatch",
  "device_id_conflict",
  "invalid_registration_intent",
  "auth_context_rejected",
  "rate_limited_retryable",
  "service_unavailable_retryable",
] as const;

export function createNativeRegistrationRequestResponseContractDeclaration() {
  return {
    v: 1,
    kind: "phantom-native-registration-request-response-contract",
    phase: "native_phase_a_protocol_compatible_app_shells",
    status: "disabled_request_response_contract",
    currentRuntimeState: "unmounted_disabled",
    futureEndpoint: "POST /api/native/identity-devices/register",
    currentBridgeEndpoint: "POST /api/me/identity-devices",
    currentBridgeAuth: "Telegram X-Init-Data only",
    targetNativeAuth: "Phantom-App-Device-V1 app-owned auth context",
    requestPolicy: "public_registration_intent_plus_hash_only_auth_context",
    responsePolicy: "success_without_tokens_and_typed_errors",
    retryPolicy: "retry_after_metadata_only",
    diagnosticsPolicy: "redacted_metadata_only",
    runtimeNetworkAccess: "forbidden",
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
    requiredSections: [...requiredSections],
    requiredRequestFields: [...requiredRequestFields],
    requiredResponseCases: [...requiredResponseCases],
    protocolRefs: [
      "docs/PROTOCOL.md",
      "docs/SECURITY_MODEL.md",
      "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
      "docs/NATIVE_PHASE_A_READINESS.md",
      "native/shared/app-shell/nativeRegistrationIntentSurface.mjs",
      "native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs",
      "native/shared/app-shell/nativeRegistrationTransportAdapter.mjs",
      "src/services/identityDeviceValidation.ts",
      "src/services/appAccountService.ts",
      "src/services/deviceLifecycleAppTokenResolver.ts",
      "tests/fixtures/protocol-vectors.v1.json",
      "tests/fixtures/native-registration-request-response-contract.v1.json",
    ],
    forbiddenFields: [
      "telegram_init_data",
      "init_data",
      "token",
      "plaintext_token",
      "private_key",
      "identity_private_key",
      "device_private_key",
      "signing_private_key",
      "raw_user_id",
      "database_user_id",
    ],
  } as const;
}

export function createNativeRegistrationRequestResponseFixtureSet() {
  return {
    version: 1,
    kind: "phantom-native-registration-request-response-contract-fixture",
    declaration: createNativeRegistrationRequestResponseContractDeclaration(),
    requestEnvelope: {
      v: 1,
      kind: "native_registration_request",
      request_id: "nreg_req_vector_01",
      registration_intent: {
        account_id: "acct_alice_vector",
        device_id: "dev_alice_phone",
        account_identity_public_key_ref: "sha256:d879cf0eb48792adec3c7af203ec33da6c0c9a15e356ba95638f6e0b3e5dcab4",
        device_identity_public_key_ref: "sha256:d473c8ceea109a2a3d5db273f75c0956c9880fbe809df8c9bad512bdc301f1f2",
        device_signing_public_key_ref: "sha256:d310714e3a2366141a18c1a785c0a5fe1af7e634f01ed5011430e58006570bee",
        safety_number_material_ref: "protocol-vector:identityDevice.safetyMaterial",
        qr_verification_material_ref: "protocol-vector:identityDevice.aliceVerificationQr",
        client_protocol_version: "phantom-protocol-vectors-v1",
      },
      auth_context: {
        scheme: "Phantom-App-Device-V1",
        account_id_ref: "hashref:acct_alice_vector",
        device_id_ref: "hashref:dev_alice_phone",
        active_identity_device_ref: "hashref:identity-device-active-vector",
        active_app_account_ref: "hashref:app-account-active-vector",
        token_hash_ref: "sha256:token-hash-reference-only",
        registration_intent_binding_hash: "sha256:registration-intent-binding-vector",
        local_confirmation_ref: "local-confirmation:nreg_confirm_vector_01",
      },
      client: {
        platform: "android",
        app_shell_phase: "native_phase_a_protocol_compatible_app_shells",
        runtime_enablement: "disabled_until_native_registration_enablement_gate",
      },
      protocol_version: "phantom-native-registration-v1",
    },
    successResponses: {
      registered_without_tokens: {
        ok: true,
        status: "registered_without_tokens",
        device_ref: "hashref:dev_alice_phone",
        account_ref: "hashref:acct_alice_vector",
        token: null,
        plaintext_token: null,
        contact_warning: null,
      },
      already_registered_idempotent: {
        ok: true,
        status: "already_registered_idempotent",
        device_ref: "hashref:dev_alice_phone",
        account_ref: "hashref:acct_alice_vector",
        token: null,
        plaintext_token: null,
      },
    },
    errorResponses: {
      account_ownership_conflict: {
        ok: false,
        error: "account_ownership_conflict",
        http_status: 409,
        retryable: false,
        diagnostic_ref: "diag:nreg_conflict_account_ownership",
      },
      account_identity_key_mismatch: {
        ok: false,
        error: "account_identity_key_mismatch",
        http_status: 409,
        retryable: false,
        diagnostic_ref: "diag:nreg_account_identity_key_mismatch",
      },
      device_id_conflict: {
        ok: false,
        error: "device_id_conflict",
        http_status: 409,
        retryable: false,
        diagnostic_ref: "diag:nreg_device_id_conflict",
      },
      invalid_registration_intent: {
        ok: false,
        error: "invalid_registration_intent",
        http_status: 400,
        retryable: false,
        diagnostic_ref: "diag:nreg_invalid_intent",
      },
      auth_context_rejected: {
        ok: false,
        error: "auth_context_rejected",
        http_status: 401,
        retryable: false,
        diagnostic_ref: "diag:nreg_auth_context_rejected",
      },
      rate_limited_retryable: {
        ok: false,
        error: "rate_limited",
        http_status: 429,
        retryable: true,
        retry_after_ms: 30000,
        diagnostic_ref: "diag:nreg_retry_rate_limited",
      },
      service_unavailable_retryable: {
        ok: false,
        error: "service_unavailable",
        http_status: 503,
        retryable: true,
        retry_after_ms: 5000,
        diagnostic_ref: "diag:nreg_retry_service_unavailable",
      },
    },
    forbiddenRuntimeMarkers: [
      "createNativeRegistrationRuntimeRouter(",
      "mountNativeRegistrationRoute(",
      "nativeRegistrationRuntimeNetworkAccess: enabled",
      "telegram_init_data",
      "plaintext_token",
      "identity_private_key",
      "device_private_key",
      "signing_private_key",
    ],
  } as const;
}

export function evaluateNativeRegistrationRequestResponseContract(input: {
  declaration: NativeRegistrationRequestResponseContract;
  fixture: NativeRegistrationRequestResponseFixtureSet;
  sources?: {
    currentPublicServerSource?: string;
    docsSource?: string;
    verifyScriptSource?: string;
    packageJsonSource?: string;
  };
}): { status: NativeRegistrationContractStatus; issues: NativeRegistrationContractIssue[] } {
  const issues: NativeRegistrationContractIssue[] = [];
  const { declaration, fixture } = input;

  if (!declaration || declaration.kind !== "phantom-native-registration-request-response-contract") {
    issues.push({ status: "invalid_declaration", detail: "Unexpected contract declaration identity." });
  }

  for (const [key, expected] of Object.entries({
    currentRuntimeState: "unmounted_disabled",
    runtimeNetworkAccess: "forbidden",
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
        : key === "serverRegistrationMutation" || key === "productionMutation" ? "server_mutation_enabled"
        : key === "telegramAuthDependency" ? "telegram_auth_dependency"
        : key === "tokenIssuance" ? "token_issuance_enabled"
        : key === "plaintextTokenReturn" || key === "plaintextTokenStorage" ? "plaintext_token_exposed"
        : key === "privateMaterialAccess" || key === "privateKeyExport" ? "private_material_exposed"
        : key === "rawIdentifierDiagnostics" ? "raw_identifier_diagnostics_enabled"
        : "persistent_logs_enabled";
      issues.push({ status, detail: `${key} must be ${expected}.` });
    }
  }

  for (const section of requiredSections) {
    if (!declaration.requiredSections.includes(section)) {
      issues.push({ status: "missing_required_section", section, detail: "Required contract section is missing." });
    }
  }

  for (const field of requiredRequestFields) {
    if (!declaration.requiredRequestFields.includes(field) || !(field in fixture.requestEnvelope)) {
      issues.push({ status: "missing_request_field", section: field, detail: "Required request field is missing." });
    }
  }

  const responseCases = new Set([
    ...Object.keys(fixture.successResponses),
    ...Object.keys(fixture.errorResponses),
  ]);
  for (const responseCase of requiredResponseCases) {
    if (!declaration.requiredResponseCases.includes(responseCase) || !responseCases.has(responseCase)) {
      issues.push({ status: "missing_response_case", section: responseCase, detail: "Required response case is missing." });
    }
  }

  for (const [name, response] of Object.entries(fixture.errorResponses)) {
    if (typeof response.http_status !== "number" || typeof response.retryable !== "boolean" || !response.diagnostic_ref) {
      issues.push({ status: "missing_error_mapping", section: name, detail: "Error response lacks stable HTTP, retry, or diagnostic mapping." });
    }
  }

  const source = input.sources?.currentPublicServerSource ?? "";
  for (const marker of fixture.forbiddenRuntimeMarkers) {
    if (source.includes(marker)) {
      issues.push({ status: "unsafe_source_marker", detail: `Current public server source contains forbidden marker ${marker}.` });
    }
  }

  return {
    status: issues.length === 0
      ? "native_registration_request_response_contract_ready"
      : "native_registration_request_response_contract_rejected",
    issues,
  };
}
