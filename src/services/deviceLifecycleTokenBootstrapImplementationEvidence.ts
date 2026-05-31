import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_REGISTRY_KIND =
  "device-lifecycle-token-bootstrap-implementation-evidence-registry";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-implementation-evidence-fixtures";

export type DeviceLifecycleTokenBootstrapImplementationEvidenceCategory =
  | "secure_storage"
  | "local_auth"
  | "linked_device_decrypt"
  | "release";

export interface DeviceLifecycleTokenBootstrapEvidenceReference {
  implementation_ref: string;
  test_ref: string;
  test_command: string;
  passed_at: string;
  artifact_ref: string;
  reviewed_by: string;
}

export interface DeviceLifecycleTokenBootstrapSecureStorageEvidence
  extends DeviceLifecycleTokenBootstrapEvidenceReference {
  platform_keystore_used: boolean;
  no_plaintext_at_rest: boolean;
  no_cloud_sync: boolean;
  backup_excluded: boolean;
  non_exportable_private_keys: boolean;
  no_secret_logging: boolean;
}

export interface DeviceLifecycleTokenBootstrapLocalAuthEvidence
  extends DeviceLifecycleTokenBootstrapEvidenceReference {
  fresh_per_use: boolean;
  no_silent_signing: boolean;
  no_background_approval: boolean;
  challenge_context_displayed: boolean;
  signs_only_after_local_auth: boolean;
}

export interface DeviceLifecycleTokenBootstrapLinkedDeviceDecryptEvidence
  extends DeviceLifecycleTokenBootstrapEvidenceReference {
  target_device_only: boolean;
  aad_context_verified: boolean;
  local_auth_before_decrypt: boolean;
  plaintext_not_exposed_to_requester: boolean;
  stored_only_in_secure_storage: boolean;
}

export interface DeviceLifecycleTokenBootstrapReleaseEvidence
  extends DeviceLifecycleTokenBootstrapEvidenceReference {
  signed_release: boolean;
  ci_green: boolean;
  negative_tests_green: boolean;
  reviewed: boolean;
}

export interface DeviceLifecycleTokenBootstrapPlatformImplementationEvidence {
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  secure_storage?: DeviceLifecycleTokenBootstrapSecureStorageEvidence;
  local_auth?: DeviceLifecycleTokenBootstrapLocalAuthEvidence;
  linked_device_decrypt?: DeviceLifecycleTokenBootstrapLinkedDeviceDecryptEvidence;
  release?: DeviceLifecycleTokenBootstrapReleaseEvidence;
}

export interface DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_REGISTRY_KIND | string;
  registry_name: string;
  platforms: readonly DeviceLifecycleTokenBootstrapPlatformImplementationEvidence[];
}

export interface DeviceLifecycleTokenBootstrapImplementationEvidencePublicGuard {
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  required_state: "token_issuance_blocked_until_implementation_evidence_ready";
  forbidden_server_references: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapImplementationEvidenceNegativeFixtureCase {
  name: string;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_FIXTURE_KIND;
  public_guard: DeviceLifecycleTokenBootstrapImplementationEvidencePublicGuard;
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_categories: readonly DeviceLifecycleTokenBootstrapImplementationEvidenceCategory[];
  required_reference_fields: readonly string[];
  required_secure_storage_flags: readonly string[];
  required_local_auth_flags: readonly string[];
  required_linked_device_decrypt_flags: readonly string[];
  required_release_flags: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapImplementationEvidenceNegativeFixtureCase[];
}

export type DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus =
  | "registry_version_mismatch"
  | "registry_kind_mismatch"
  | "registry_reference_missing"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "evidence_missing"
  | "evidence_reference_missing"
  | "evidence_timestamp_invalid"
  | "secure_storage_requirement_missing"
  | "local_auth_requirement_missing"
  | "linked_device_decrypt_requirement_missing"
  | "release_requirement_missing"
  | "public_token_bootstrap_route_mounted";

export interface DeviceLifecycleTokenBootstrapImplementationEvidenceIssue {
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string | "registry" | "public-server";
  category?: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory;
  status: DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus;
  detail: string;
}

export type DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[] };

export interface DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluationOptions {
  public_server_source?: string;
}

const REFERENCE_FIELDS = [
  "implementation_ref",
  "test_ref",
  "test_command",
  "artifact_ref",
  "reviewed_by",
] as const;

const SECURE_STORAGE_REQUIREMENTS = [
  "platform_keystore_used",
  "no_plaintext_at_rest",
  "no_cloud_sync",
  "backup_excluded",
  "non_exportable_private_keys",
  "no_secret_logging",
] as const;

const LOCAL_AUTH_REQUIREMENTS = [
  "fresh_per_use",
  "no_silent_signing",
  "no_background_approval",
  "challenge_context_displayed",
  "signs_only_after_local_auth",
] as const;

const LINKED_DEVICE_DECRYPT_REQUIREMENTS = [
  "target_device_only",
  "aad_context_verified",
  "local_auth_before_decrypt",
  "plaintext_not_exposed_to_requester",
  "stored_only_in_secure_storage",
] as const;

const RELEASE_REQUIREMENTS = [
  "signed_release",
  "ci_green",
  "negative_tests_green",
  "reviewed",
] as const;

const PUBLIC_TOKEN_BOOTSTRAP_REFERENCES = [
  "deviceLifecycleTokenBootstrapRoutes",
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
] as const;

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function issue(
  platform: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue["platform"],
  status: DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus,
  detail: string,
  category?: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory,
): DeviceLifecycleTokenBootstrapImplementationEvidenceIssue {
  return { platform, category, status, detail };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasValidIsoTimestamp(value: string): boolean {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === value;
}

function evidenceBase(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  category: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory,
): DeviceLifecycleTokenBootstrapEvidenceReference {
  return {
    implementation_ref: `native/${platform}/token-bootstrap/${category}.ts`,
    test_ref: `native/${platform}/token-bootstrap/__tests__/${category}.test.ts`,
    test_command: `npm run native:${platform}:test -- token-bootstrap-${category}`,
    passed_at: "2026-05-23T00:00:00.000Z",
    artifact_ref: `ci://phantom/native-token-bootstrap/${platform}/${category}/reference`,
    reviewed_by: "security-review",
  };
}

function referencePlatformEvidence(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapPlatformImplementationEvidence {
  return {
    platform,
    secure_storage: {
      ...evidenceBase(platform, "secure_storage"),
      platform_keystore_used: true,
      no_plaintext_at_rest: true,
      no_cloud_sync: true,
      backup_excluded: true,
      non_exportable_private_keys: true,
      no_secret_logging: true,
    },
    local_auth: {
      ...evidenceBase(platform, "local_auth"),
      fresh_per_use: true,
      no_silent_signing: true,
      no_background_approval: true,
      challenge_context_displayed: true,
      signs_only_after_local_auth: true,
    },
    linked_device_decrypt: {
      ...evidenceBase(platform, "linked_device_decrypt"),
      target_device_only: true,
      aad_context_verified: true,
      local_auth_before_decrypt: true,
      plaintext_not_exposed_to_requester: true,
      stored_only_in_secure_storage: true,
    },
    release: {
      ...evidenceBase(platform, "release"),
      signed_release: true,
      ci_green: true,
      negative_tests_green: true,
      reviewed: true,
    },
  };
}

function evaluateReferenceFields(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory,
  evidence: DeviceLifecycleTokenBootstrapEvidenceReference,
  issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[],
): void {
  for (const field of REFERENCE_FIELDS) {
    if (!isNonEmptyString(evidence[field])) {
      issues.push(issue(
        platform,
        "evidence_reference_missing",
        `${category}.${field} must be a non-empty evidence reference`,
        category,
      ));
    }
  }

  if (!isNonEmptyString(evidence.passed_at)) {
    issues.push(issue(
      platform,
      "evidence_reference_missing",
      `${category}.passed_at must be a non-empty ISO timestamp`,
      category,
    ));
  } else if (!hasValidIsoTimestamp(evidence.passed_at)) {
    issues.push(issue(
      platform,
      "evidence_timestamp_invalid",
      `${category}.passed_at must be an ISO timestamp with millisecond precision and Z suffix`,
      category,
    ));
  }
}

function evaluateRequiredFlags(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory,
  evidence: Record<string, unknown>,
  flags: readonly string[],
  status: DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus,
  issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[],
): void {
  for (const flag of flags) {
    if (evidence[flag] !== true) {
      issues.push(issue(
        platform,
        status,
        `${category}.${flag} must be true before native token-bootstrap token issuance`,
        category,
      ));
    }
  }
}

function evaluateCategoryEvidence(
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string,
  category: DeviceLifecycleTokenBootstrapImplementationEvidenceCategory,
  evidence: DeviceLifecycleTokenBootstrapEvidenceReference | undefined,
  flags: readonly string[],
  status: DeviceLifecycleTokenBootstrapImplementationEvidenceIssueStatus,
  issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[],
): void {
  if (!evidence) {
    issues.push(issue(platform, "evidence_missing", `${category} evidence is required`, category));
    return;
  }

  evaluateReferenceFields(platform, category, evidence, issues);
  evaluateRequiredFlags(platform, category, evidence as unknown as Record<string, unknown>, flags, status, issues);
}

function evaluatePlatformEvidence(
  platformEvidence: DeviceLifecycleTokenBootstrapPlatformImplementationEvidence,
  issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[],
): void {
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "secure_storage",
    platformEvidence.secure_storage,
    SECURE_STORAGE_REQUIREMENTS,
    "secure_storage_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "local_auth",
    platformEvidence.local_auth,
    LOCAL_AUTH_REQUIREMENTS,
    "local_auth_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "linked_device_decrypt",
    platformEvidence.linked_device_decrypt,
    LINKED_DEVICE_DECRYPT_REQUIREMENTS,
    "linked_device_decrypt_requirement_missing",
    issues,
  );
  evaluateCategoryEvidence(
    platformEvidence.platform,
    "release",
    platformEvidence.release,
    RELEASE_REQUIREMENTS,
    "release_requirement_missing",
    issues,
  );
}

function evaluatePublicServerSource(
  source: string | undefined,
  issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[],
): void {
  if (!source) return;

  for (const reference of PUBLIC_TOKEN_BOOTSTRAP_REFERENCES) {
    if (source.includes(reference)) {
      issues.push(issue(
        "public-server",
        "public_token_bootstrap_route_mounted",
        `Public server source must not reference ${reference} before token-bootstrap implementation evidence is ready`,
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapImplementationEvidencePublicGuard():
  DeviceLifecycleTokenBootstrapImplementationEvidencePublicGuard {
  return {
    route_prefix: "/api/me/device-lifecycle/token-bootstrap",
    required_state: "token_issuance_blocked_until_implementation_evidence_ready",
    forbidden_server_references: PUBLIC_TOKEN_BOOTSTRAP_REFERENCES,
  };
}

export function createDeviceLifecycleTokenBootstrapReferenceImplementationEvidenceRegistry():
  DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_REGISTRY_KIND,
    registry_name: "reference-native-token-bootstrap-implementation-evidence",
    platforms: [
      referencePlatformEvidence("android"),
      referencePlatformEvidence("ios"),
      referencePlatformEvidence("desktop"),
    ],
  };
}

export function createDeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet():
  DeviceLifecycleTokenBootstrapImplementationEvidenceFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_FIXTURE_KIND,
    public_guard: createDeviceLifecycleTokenBootstrapImplementationEvidencePublicGuard(),
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_categories: [
      "secure_storage",
      "local_auth",
      "linked_device_decrypt",
      "release",
    ],
    required_reference_fields: [
      ...REFERENCE_FIELDS,
      "passed_at",
    ],
    required_secure_storage_flags: SECURE_STORAGE_REQUIREMENTS,
    required_local_auth_flags: LOCAL_AUTH_REQUIREMENTS,
    required_linked_device_decrypt_flags: LINKED_DEVICE_DECRYPT_REQUIREMENTS,
    required_release_flags: RELEASE_REQUIREMENTS,
    negative_fixture_cases: [
      {
        name: "missing-ios-release-evidence",
        expected_issue_statuses: ["evidence_missing"],
      },
      {
        name: "android-blank-references",
        expected_issue_statuses: [
          "evidence_reference_missing",
          "evidence_reference_missing",
          "evidence_timestamp_invalid",
        ],
      },
      {
        name: "desktop-weak-evidence",
        expected_issue_statuses: [
          "secure_storage_requirement_missing",
          "secure_storage_requirement_missing",
          "local_auth_requirement_missing",
          "linked_device_decrypt_requirement_missing",
          "release_requirement_missing",
        ],
      },
      {
        name: "unsupported-platform",
        expected_issue_statuses: [
          "unsupported_platform",
          "platform_missing",
        ],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapImplementationEvidenceRegistry(
  registry: DeviceLifecycleTokenBootstrapImplementationEvidenceRegistry,
  options: DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluationOptions = {},
): DeviceLifecycleTokenBootstrapImplementationEvidenceEvaluation {
  const issues: DeviceLifecycleTokenBootstrapImplementationEvidenceIssue[] = [];

  if (registry.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_VERSION) {
    issues.push(issue("registry", "registry_version_mismatch", "implementation evidence registry version mismatch"));
  }
  if (registry.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE_REGISTRY_KIND) {
    issues.push(issue("registry", "registry_kind_mismatch", "implementation evidence registry kind mismatch"));
  }
  if (!isNonEmptyString(registry.registry_name)) {
    issues.push(issue("registry", "registry_reference_missing", "registry_name must be non-empty"));
  }

  const platformEntries = Array.isArray(registry.platforms) ? registry.platforms : [];
  const seenPlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const availablePlatforms = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const platformEvidence of platformEntries) {
    const platform = platformEvidence.platform;
    if (!isNativePlatform(platform)) {
      issues.push(issue(platform, "unsupported_platform", `Unsupported native platform: ${platform}`));
      continue;
    }

    if (seenPlatforms.has(platform)) {
      issues.push(issue(platform, "duplicate_platform", `${platform} implementation evidence is duplicated`));
      continue;
    }

    seenPlatforms.add(platform);
    availablePlatforms.add(platform);
    evaluatePlatformEvidence(platformEvidence, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!availablePlatforms.has(platform)) {
      issues.push(issue(platform, "platform_missing", `${platform} implementation evidence is required`));
    }
  }

  evaluatePublicServerSource(options.public_server_source, issues);

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}
