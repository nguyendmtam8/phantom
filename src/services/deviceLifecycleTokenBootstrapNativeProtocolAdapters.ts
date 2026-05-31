import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import {
  createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeProtocolPackage.js";
import {
  createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
} from "./deviceLifecycleTokenBootstrapNativeUxHarness.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER_KIND =
  "device-lifecycle-token-bootstrap-native-protocol-adapter";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-protocol-adapters-fixtures";

export type DeviceLifecycleTokenBootstrapNativeProtocolAdapterSurface =
  | "protocol_package_import"
  | "bootstrap_intent_builder"
  | "challenge_display_view_model"
  | "local_confirmation_gate"
  | "linked_device_delivery_decoder"
  | "recovery_rollback_view_model";

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdapterBindings {
  protocolPackageImport: "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs" | string;
  secureStorageContractRef: string;
  localAuthContractRef: string;
  uxHarnessRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdapterRuntimeGuards {
  appOwnedAuthRequired: boolean;
  noTelegramBridgeAuth: boolean;
  localConfirmationBeforeSigning: boolean;
  linkedDeviceDeliveryEncryptedOnly: boolean;
  noPlaintextRequesterToken: boolean;
  rollbackToDisabledState: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  adapterName: string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  sharedProtocolPackage: DeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration;
  platformHarness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration;
  surfaces: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdapterSurface[];
  bindings: DeviceLifecycleTokenBootstrapNativeProtocolAdapterBindings;
  runtimeGuards: DeviceLifecycleTokenBootstrapNativeProtocolAdapterRuntimeGuards;
}

export type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssueStatus =
  | "adapter_version_mismatch"
  | "adapter_kind_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_protocol_package_missing"
  | "native_protocol_package_not_ready"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "shared_package_mismatch"
  | "platform_harness_mismatch"
  | "surface_missing"
  | "binding_missing"
  | "runtime_guard_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersComponent =
  | "protocol-adapters"
  | "native-protocol-package"
  | "current-public-server"
  | "platform-adapter"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue {
  component: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersComponent;
  status: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  surface?: DeviceLifecycleTokenBootstrapNativeProtocolAdapterSurface;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdaptersSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdaptersInput {
  adapters: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersSourceSnapshot;
  native_protocol_package_evaluation?: DeviceLifecycleTokenBootstrapNativeProtocolPackageEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation =
  | {
      status: "native_protocol_adapters_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdaptersNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_FIXTURE_KIND;
  required_native_protocol_package_status: "native_protocol_package_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_surfaces: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdapterSurface[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdaptersNegativeFixtureCase[];
}

const REQUIRED_SURFACES = [
  "protocol_package_import",
  "bootstrap_intent_builder",
  "challenge_display_view_model",
  "local_confirmation_gate",
  "linked_device_delivery_decoder",
  "recovery_rollback_view_model",
] as const;

const PLATFORM_BINDINGS: Record<
  DeviceLifecycleTokenBootstrapNativePlatform,
  DeviceLifecycleTokenBootstrapNativeProtocolAdapterBindings
> = {
  android: {
    protocolPackageImport: "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs",
    secureStorageContractRef: "docs/ANDROID_SECURE_STORAGE_CONTRACT.md",
    localAuthContractRef: "docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md",
    uxHarnessRef: "native/android/token-bootstrap/tokenBootstrapUxHarness.mjs",
  },
  ios: {
    protocolPackageImport: "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs",
    secureStorageContractRef: "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    localAuthContractRef: "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    uxHarnessRef: "native/ios/token-bootstrap/tokenBootstrapUxHarness.mjs",
  },
  desktop: {
    protocolPackageImport: "native/shared/token-bootstrap/tokenBootstrapNativeProtocolPackage.mjs",
    secureStorageContractRef: "docs/DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    localAuthContractRef: "docs/DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md",
    uxHarnessRef: "native/desktop/token-bootstrap/tokenBootstrapUxHarness.mjs",
  },
};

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
  "native_protocol_adapters",
  "platform-local native token-bootstrap protocol adapters",
  "adapter declarations consume the shared native protocol package",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_protocol_adapters",
  "npm run check:token-bootstrap-native-protocol-adapters",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS=0",
  "platform-local native token-bootstrap protocol adapters",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersComponent,
  status: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string):
  value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[],
  component: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native protocol adapter checks`));
    return null;
  }
  return source;
}

function missingRequired<T extends string>(actual: readonly T[], required: readonly T[]): T[] {
  return required.filter((entry) => !actual.includes(entry));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersInput,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[],
) {
  if (!input.native_protocol_package_evaluation) {
    issues.push(issue(
      "native-protocol-package",
      "native_protocol_package_missing",
      "native protocol adapters must depend on the shared native protocol package guard",
    ));
    return;
  }

  if (input.native_protocol_package_evaluation.status !== "native_protocol_package_ready") {
    issues.push(issue(
      "native-protocol-package",
      "native_protocol_package_not_ready",
      "shared native protocol package must be ready before adapters are accepted",
    ));
  }
}

function evaluatePlatformAdapter(
  adapter: DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration,
  expectedHarness: DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration | undefined,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[],
) {
  if (adapter.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION) {
    issues.push(issue("platform-adapter", "adapter_version_mismatch", "native protocol adapter version mismatch", { platform: adapter.platform }));
  }
  if (adapter.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER_KIND) {
    issues.push(issue("platform-adapter", "adapter_kind_mismatch", "native protocol adapter kind mismatch", { platform: adapter.platform }));
  }
  if (adapter.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-adapter", "invalid_current_state", "native protocol adapter must describe disabled public bootstrap state", { platform: adapter.platform }));
  }
  if (adapter.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-adapter", "public_issuance_enabled", "native protocol adapter must not enable public token issuance", { platform: adapter.platform }));
  }
  if (adapter.networkAccess !== "forbidden" || adapter.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter", "network_or_mutation_allowed", "native protocol adapter must not allow network access or production mutation", { platform: adapter.platform }));
  }
  if (adapter.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-adapter", "persistent_storage_write_allowed", "native protocol adapter must not write native persistent storage", { platform: adapter.platform }));
  }
  if (JSON.stringify(adapter.sharedProtocolPackage) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration())) {
    issues.push(issue("platform-adapter", "shared_package_mismatch", "native protocol adapter must consume the checked shared protocol package declaration", { platform: adapter.platform }));
  }
  if (JSON.stringify(adapter.platformHarness) !== JSON.stringify(expectedHarness)) {
    issues.push(issue("platform-adapter", "platform_harness_mismatch", "native protocol adapter must bind to the checked platform UX harness", { platform: adapter.platform }));
  }

  for (const surface of missingRequired(adapter.surfaces, REQUIRED_SURFACES)) {
    issues.push(issue(
      "platform-adapter",
      "surface_missing",
      `native protocol adapter is missing required surface ${surface}`,
      { platform: adapter.platform, surface },
    ));
  }

  if (isNativePlatform(adapter.platform)) {
    const expectedBinding = PLATFORM_BINDINGS[adapter.platform];
    if (JSON.stringify(adapter.bindings) !== JSON.stringify(expectedBinding)) {
      issues.push(issue(
        "platform-adapter",
        "binding_missing",
        `${adapter.platform} native protocol adapter must keep the expected package/storage/auth/UX refs`,
        { platform: adapter.platform },
      ));
    }
  }

  const guards = adapter.runtimeGuards;
  if (
    !guards.appOwnedAuthRequired ||
    !guards.noTelegramBridgeAuth ||
    !guards.localConfirmationBeforeSigning ||
    !guards.linkedDeviceDeliveryEncryptedOnly ||
    !guards.noPlaintextRequesterToken ||
    !guards.rollbackToDisabledState
  ) {
    issues.push(issue("platform-adapter", "runtime_guard_missing", "native protocol adapter runtime guards must all be true", { platform: adapter.platform }));
  }
}

function evaluatePlatformAdapters(
  adapters: readonly DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();
  const expectedHarnesses = new Map(
    createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses().map((harness) => [harness.platform, harness]),
  );

  for (const adapter of adapters) {
    if (!isNativePlatform(adapter.platform)) {
      issues.push(issue(
        "platform-adapter",
        "unsupported_platform",
        `unsupported native protocol adapter platform: ${adapter.platform}`,
        { platform: adapter.platform },
      ));
      continue;
    }

    if (seen.has(adapter.platform)) {
      issues.push(issue(
        "platform-adapter",
        "duplicate_platform",
        `duplicate native protocol adapter platform: ${adapter.platform}`,
        { platform: adapter.platform },
      ));
    }
    seen.add(adapter.platform);
    evaluatePlatformAdapter(adapter, expectedHarnesses.get(adapter.platform), issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue(
        "platform-adapter",
        "platform_missing",
        `native protocol adapters must include ${platform}`,
        { platform },
      ));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[],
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
        issues.push(issue("contract-document", "contract_marker_missing", `contract document must include ${marker}`, { ref: marker }));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue("operations-runbook", "operations_marker_missing", `operations runbook must include ${marker}`, { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-protocol-adapters"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap native protocol adapters preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-protocol-adapters preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap native-protocol-adapters as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-protocol-adapters")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap native protocol adapters preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose native protocol adapters emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-protocol-adapters")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap native protocol adapters preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters():
  readonly DeviceLifecycleTokenBootstrapNativeProtocolAdapterDeclaration[] {
  const sharedProtocolPackage = createDeviceLifecycleTokenBootstrapNativeProtocolPackageDeclaration();
  const harnesses = new Map(
    createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses().map((harness) => [harness.platform, harness]),
  );

  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER_KIND,
    platform,
    adapterName: `phantom-${platform}-token-bootstrap-protocol-adapter`,
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    sharedProtocolPackage,
    platformHarness: harnesses.get(platform)!,
    surfaces: REQUIRED_SURFACES,
    bindings: PLATFORM_BINDINGS[platform],
    runtimeGuards: {
      appOwnedAuthRequired: true,
      noTelegramBridgeAuth: true,
      localConfirmationBeforeSigning: true,
      linkedDeviceDeliveryEncryptedOnly: true,
      noPlaintextRequesterToken: true,
      rollbackToDisabledState: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet():
  DeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS_FIXTURE_KIND,
    required_native_protocol_package_status: "native_protocol_package_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_surfaces: REQUIRED_SURFACES,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-desktop-adapter",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-shared-package-drift",
        expected_issue_statuses: ["shared_package_mismatch"],
      },
      {
        name: "ios-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "desktop-persistent-storage-write",
        expected_issue_statuses: ["persistent_storage_write_allowed"],
      },
      {
        name: "native-protocol-package-not-ready",
        expected_issue_statuses: ["native_protocol_package_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(
  input: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersInput,
): DeviceLifecycleTokenBootstrapNativeProtocolAdaptersEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeProtocolAdaptersIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformAdapters(input.adapters, issues);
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
    status: "native_protocol_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
