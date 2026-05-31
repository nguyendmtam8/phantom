import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type {
  DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation,
} from "./deviceLifecycleTokenBootstrapCrossPlatformGate.js";
import {
  createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeUxHarness.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_KIND =
  "device-lifecycle-token-bootstrap-native-protocol-package";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-protocol-package-fixtures";

export type DeviceLifecycleTokenBootstrapNativeProtocolPackageSection =
  | "signed_lifecycle_events"
  | "token_bootstrap_contract"
  | "token_delivery_aad"
  | "secure_storage_contract"
  | "local_auth_context"
  | "native_ux_harness"
  | "runtime_mount_state";

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_KIND | string;
  packageName: "@phantom/native-token-bootstrap-protocol" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    crossPlatformGate: "ready" | string;
    nativeUxHarness: "native_ux_harness_ready" | string;
  };
  sections: readonly DeviceLifecycleTokenBootstrapNativeProtocolPackageSection[];
  protocolVectorRefs: readonly string[];
  sourceModuleRefs: readonly string[];
  platformHarnesses: readonly DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration[];
  runtimeGuards: {
    noPublicTokenIssuance: boolean;
    challengeSubmitPublicDisabled: boolean;
    noProductionSecrets: boolean;
    noNetworkAccess: boolean;
    noProductionMutation: boolean;
  };
}

export type DeviceLifecycleTokenBootstrapNativeProtocolPackageIssueStatus =
  | "package_version_mismatch"
  | "package_kind_mismatch"
  | "package_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "cross_platform_gate_missing"
  | "cross_platform_gate_not_ready"
  | "native_ux_harness_missing"
  | "native_ux_harness_not_ready"
  | "section_missing"
  | "protocol_vector_missing"
  | "source_module_missing"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "platform_harness_mismatch"
  | "runtime_guard_missing"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeProtocolPackageComponent =
  | "protocol-package"
  | "cross-platform-gate"
  | "native-ux-harness"
  | "platform-harness"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue {
  component: DeviceLifecycleTokenBootstrapNativeProtocolPackageComponent;
  status: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  section?: DeviceLifecycleTokenBootstrapNativeProtocolPackageSection;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageInput {
  declaration: DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration;
  sources: DeviceLifecycleTokenBootstrapNativeProtocolPackageSourceSnapshot;
  cross_platform_gate_evaluation?: DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation;
  native_ux_harness_evaluation?: DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation =
  | {
      status: "native_protocol_package_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeProtocolPackageIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_FIXTURE_KIND;
  required_cross_platform_gate_status: "ready";
  required_native_ux_harness_status: "native_ux_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_sections: readonly DeviceLifecycleTokenBootstrapNativeProtocolPackageSection[];
  required_protocol_vector_refs: readonly string[];
  required_source_module_refs: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeProtocolPackageNegativeFixtureCase[];
}

const REQUIRED_SECTIONS = [
  "signed_lifecycle_events",
  "token_bootstrap_contract",
  "token_delivery_aad",
  "secure_storage_contract",
  "local_auth_context",
  "native_ux_harness",
  "runtime_mount_state",
] as const;

const REQUIRED_PROTOCOL_VECTOR_REFS = [
  "tests/fixtures/protocol-vectors.v1.json",
  "tests/fixtures/native-token-bootstrap-client-contract.v1.json",
  "tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json",
  "tests/fixtures/native-token-bootstrap-native-ux-harness.v1.json",
  "tests/fixtures/native-token-bootstrap-production-issuance-smoke-plan.v1.json",
] as const;

const REQUIRED_SOURCE_MODULE_REFS = [
  "src/services/deviceLifecycleTokenBootstrapNativeClientContract.ts",
  "src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.ts",
  "src/services/deviceLifecycleTokenBootstrapNativeUxHarness.ts",
  "src/services/deviceLifecycleTokenBootstrapApiContract.ts",
  "src/services/deviceLifecycleTokenDeliveryEnvelope.ts",
  "mini-app/src/deviceLifecycle.ts",
] as const;

const FORBIDDEN_CURRENT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "issueDeviceLifecycleAppAuthToken",
  "rotateDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_protocol_package",
  "shared native token-bootstrap protocol package",
  "single importable native protocol package",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_protocol_package",
  "npm run check:token-bootstrap-native-protocol-package",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE=0",
  "shared native token-bootstrap protocol package",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeProtocolPackageComponent,
  status: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[],
  component: DeviceLifecycleTokenBootstrapNativeProtocolPackageComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native protocol package checks`));
    return null;
  }
  return source;
}

function pushMissingRefs(
  actual: readonly string[],
  required: readonly string[],
  component: DeviceLifecycleTokenBootstrapNativeProtocolPackageComponent,
  status: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssueStatus,
  detailPrefix: string,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[],
) {
  for (const ref of required) {
    if (!actual.includes(ref)) {
      issues.push(issue(component, status, `${detailPrefix}: ${ref}`, { ref }));
    }
  }
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapNativeProtocolPackageInput,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[],
) {
  if (!input.cross_platform_gate_evaluation) {
    issues.push(issue(
      "cross-platform-gate",
      "cross_platform_gate_missing",
      "native protocol package must depend on the combined cross-platform gate",
    ));
  } else if (input.cross_platform_gate_evaluation.status !== "ready") {
    issues.push(issue(
      "cross-platform-gate",
      "cross_platform_gate_not_ready",
      "combined cross-platform gate must be ready before a native protocol package is accepted",
    ));
  }

  if (!input.native_ux_harness_evaluation) {
    issues.push(issue(
      "native-ux-harness",
      "native_ux_harness_missing",
      "native protocol package must depend on runnable native UX harness checks",
    ));
  } else if (input.native_ux_harness_evaluation.status !== "native_ux_harness_ready") {
    issues.push(issue(
      "native-ux-harness",
      "native_ux_harness_not_ready",
      "native UX harness must be ready before a native protocol package is accepted",
    ));
  }
}

function evaluatePlatformHarnesses(
  declaration: DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const expected = new Map(
    createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses().map((harness) => [harness.platform, harness]),
  );

  for (const harness of declaration.platformHarnesses) {
    if (!isNativePlatform(harness.platform)) {
      issues.push(issue(
        "platform-harness",
        "unsupported_platform",
        `unsupported native platform in protocol package: ${harness.platform}`,
        { platform: harness.platform },
      ));
      continue;
    }

    if (seen.has(harness.platform)) {
      issues.push(issue(
        "platform-harness",
        "duplicate_platform",
        `duplicate native platform in protocol package: ${harness.platform}`,
        { platform: harness.platform },
      ));
    }
    seen.add(harness.platform);

    const expectedHarness = expected.get(harness.platform);
    if (JSON.stringify(harness) !== JSON.stringify(expectedHarness)) {
      issues.push(issue(
        "platform-harness",
        "platform_harness_mismatch",
        `${harness.platform} protocol package harness must match the checked native UX harness declaration`,
        { platform: harness.platform },
      ));
    }
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue(
        "platform-harness",
        "platform_missing",
        `native protocol package must include ${platform}`,
        { platform },
      ));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeProtocolPackageSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[],
) {
  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue(
          "current-public-server",
          "current_public_issuance_marker_forbidden",
          `current public server source must not include runtime issuance marker ${marker}`,
          { ref: marker },
        ));
      }
    }
  }

  const contractSource = requireSource(issues, "contract-document", sources.contract_document_source);
  if (contractSource) {
    for (const marker of REQUIRED_CONTRACT_MARKERS) {
      if (!contractSource.includes(marker)) {
        issues.push(issue(
          "contract-document",
          "contract_marker_missing",
          `contract document must include ${marker}`,
          { ref: marker },
        ));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue(
          "operations-runbook",
          "operations_marker_missing",
          `operations runbook must include ${marker}`,
          { ref: marker },
        ));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-protocol-package"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap native protocol package preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-protocol-package preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap native-protocol-package as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-protocol-package")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap native protocol package preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose native protocol package emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-protocol-package")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap native protocol package preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration():
  DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_KIND,
    packageName: "@phantom/native-token-bootstrap-protocol",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      crossPlatformGate: "ready",
      nativeUxHarness: "native_ux_harness_ready",
    },
    sections: REQUIRED_SECTIONS,
    protocolVectorRefs: REQUIRED_PROTOCOL_VECTOR_REFS,
    sourceModuleRefs: REQUIRED_SOURCE_MODULE_REFS,
    platformHarnesses: createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses(),
    runtimeGuards: {
      noPublicTokenIssuance: true,
      challengeSubmitPublicDisabled: true,
      noProductionSecrets: true,
      noNetworkAccess: true,
      noProductionMutation: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet():
  DeviceLifecycleTokenBootstrapNativeProtocolPackageFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_FIXTURE_KIND,
    required_cross_platform_gate_status: "ready",
    required_native_ux_harness_status: "native_ux_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_sections: REQUIRED_SECTIONS,
    required_protocol_vector_refs: REQUIRED_PROTOCOL_VECTOR_REFS,
    required_source_module_refs: REQUIRED_SOURCE_MODULE_REFS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-ios-platform",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "missing-protocol-vector",
        expected_issue_statuses: ["protocol_vector_missing"],
      },
      {
        name: "dependency-harness-not-ready",
        expected_issue_statuses: ["native_ux_harness_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeProtocolPackage(
  input: DeviceLifecycleTokenBootstrapNativeProtocolPackageInput,
): DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeProtocolPackageIssue[] = [];
  const declaration = input.declaration;

  evaluateDependencies(input, issues);

  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_VERSION) {
    issues.push(issue("protocol-package", "package_version_mismatch", "native protocol package version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE_KIND) {
    issues.push(issue("protocol-package", "package_kind_mismatch", "native protocol package kind mismatch"));
  }
  if (declaration.packageName !== "@phantom/native-token-bootstrap-protocol") {
    issues.push(issue("protocol-package", "package_name_mismatch", "native protocol package name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("protocol-package", "invalid_current_state", "native protocol package must describe disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("protocol-package", "public_issuance_enabled", "native protocol package must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("protocol-package", "network_or_mutation_allowed", "native protocol package must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("protocol-package", "persistent_storage_write_allowed", "native protocol package must not write native persistent storage"));
  }
  if (declaration.requiredDependencyStatuses.crossPlatformGate !== "ready") {
    issues.push(issue("protocol-package", "cross_platform_gate_not_ready", "native protocol package must require cross-platform gate readiness"));
  }
  if (declaration.requiredDependencyStatuses.nativeUxHarness !== "native_ux_harness_ready") {
    issues.push(issue("protocol-package", "native_ux_harness_not_ready", "native protocol package must require native UX harness readiness"));
  }

  pushMissingRefs(
    declaration.sections,
    REQUIRED_SECTIONS,
    "protocol-package",
    "section_missing",
    "native protocol package is missing required section",
    issues,
  );
  pushMissingRefs(
    declaration.protocolVectorRefs,
    REQUIRED_PROTOCOL_VECTOR_REFS,
    "protocol-package",
    "protocol_vector_missing",
    "native protocol package is missing protocol vector ref",
    issues,
  );
  pushMissingRefs(
    declaration.sourceModuleRefs,
    REQUIRED_SOURCE_MODULE_REFS,
    "protocol-package",
    "source_module_missing",
    "native protocol package is missing source module ref",
    issues,
  );

  const runtimeGuards = declaration.runtimeGuards;
  if (
    !runtimeGuards.noPublicTokenIssuance ||
    !runtimeGuards.challengeSubmitPublicDisabled ||
    !runtimeGuards.noProductionSecrets ||
    !runtimeGuards.noNetworkAccess ||
    !runtimeGuards.noProductionMutation
  ) {
    issues.push(issue("protocol-package", "runtime_guard_missing", "native protocol package runtime guards must all be true"));
  }

  evaluatePlatformHarnesses(declaration, issues);
  evaluateSources(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues,
    };
  }

  return {
    status: "native_protocol_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
