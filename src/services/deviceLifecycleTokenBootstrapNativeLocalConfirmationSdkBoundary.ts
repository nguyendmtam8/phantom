import {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapIosLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-sdk-boundary";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-sdk-boundary-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction =
  | "load_challenge_readonly"
  | "start_platform_local_auth"
  | "reduce_screen_event"
  | "reduce_sdk_event"
  | "build_signed_envelope_local_only"
  | "prepare_encrypted_delivery_preview"
  | "rollback_to_disabled";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction =
  | "issue_challenge"
  | "submit_signed_envelope"
  | "issue_lifecycle_token"
  | "rotate_lifecycle_token"
  | "persist_lifecycle_token"
  | "network_request";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformScreenDeclaration =
  | DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration
  | DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration
  | DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration;

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformScreenBinding {
  platform: DeviceLifecycleTokenBootstrapNativePlatform;
  moduleRef: string;
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformScreenDeclaration;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryGuards {
  typedReducerApiOnly: boolean;
  platformScreensRequired: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noPlaintextRequesterToken: boolean;
  noProductionSecrets: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_KIND | string;
  boundaryName: "@phantom/native-token-bootstrap-local-confirmation-sdk-boundary" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    reducer: "native_local_confirmation_reducer_harness_ready" | string;
    androidScreen: "android_local_confirmation_screen_prototype_ready" | string;
    iosScreen: "ios_local_confirmation_screen_prototype_ready" | string;
    desktopScreen: "desktop_local_confirmation_screen_prototype_ready" | string;
  };
  reducerHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration;
  platformScreens: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformScreenBinding[];
  sdkActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];
  forbiddenSdkActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction[];
  scenarioNames: readonly string[];
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssueStatus =
  | "sdk_boundary_version_mismatch"
  | "sdk_boundary_kind_mismatch"
  | "sdk_boundary_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_reducer_missing"
  | "native_local_confirmation_reducer_not_ready"
  | "platform_screen_missing"
  | "platform_screen_not_ready"
  | "reducer_harness_mismatch"
  | "platform_screen_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "sdk_api_action_missing"
  | "forbidden_sdk_api_action_present"
  | "runtime_guard_missing"
  | "scenario_binding_mismatch"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryComponent =
  | "sdk-boundary"
  | "native-local-confirmation-reducer"
  | "platform-screen"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundarySourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryInput {
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundarySourceSnapshot;
  native_local_confirmation_reducer_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation;
  android_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation;
  ios_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation;
  desktop_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation =
  | {
      status: "native_local_confirmation_sdk_boundary_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_FIXTURE_KIND;
  required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready";
  required_platform_screen_statuses: {
    android: "android_local_confirmation_screen_prototype_ready";
    ios: "ios_local_confirmation_screen_prototype_ready";
    desktop: "desktop_local_confirmation_screen_prototype_ready";
  };
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_sdk_actions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];
  forbidden_sdk_actions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryNegativeFixtureCase[];
}

const REQUIRED_SDK_ACTIONS = [
  "load_challenge_readonly",
  "start_platform_local_auth",
  "reduce_screen_event",
  "reduce_sdk_event",
  "build_signed_envelope_local_only",
  "prepare_encrypted_delivery_preview",
  "rollback_to_disabled",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];

const FORBIDDEN_SDK_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction[];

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
  "native_local_confirmation_sdk_boundary",
  "shared native token-bootstrap local-confirmation SDK boundary",
  "Android/iOS/desktop local-confirmation screen prototypes",
  "typed reducer API",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_sdk_boundary",
  "npm run check:token-bootstrap-native-local-confirmation-sdk-boundary",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY=0",
  "shared native token-bootstrap local-confirmation SDK boundary",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation SDK boundary checks`));
    return null;
  }
  return source;
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedPlatformScreen(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformScreenDeclaration {
  if (platform === "android") {
    return createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration();
  }
  if (platform === "ios") {
    return createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration();
  }
  return createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration();
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[],
) {
  if (!input.native_local_confirmation_reducer_evaluation) {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_missing",
      "native local-confirmation SDK boundary must depend on reducer readiness",
    ));
  } else if (input.native_local_confirmation_reducer_evaluation.status !== "native_local_confirmation_reducer_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_not_ready",
      "native local-confirmation reducer must be ready before SDK boundary is accepted",
    ));
  }

  const platformDependencies = [
    {
      platform: "android" as const,
      evaluation: input.android_local_confirmation_screen_evaluation,
      readyStatus: "android_local_confirmation_screen_prototype_ready",
    },
    {
      platform: "ios" as const,
      evaluation: input.ios_local_confirmation_screen_evaluation,
      readyStatus: "ios_local_confirmation_screen_prototype_ready",
    },
    {
      platform: "desktop" as const,
      evaluation: input.desktop_local_confirmation_screen_evaluation,
      readyStatus: "desktop_local_confirmation_screen_prototype_ready",
    },
  ];

  for (const dependency of platformDependencies) {
    if (!dependency.evaluation) {
      issues.push(issue(
        "platform-screen",
        "platform_screen_missing",
        `${dependency.platform} local-confirmation screen evaluation is required`,
        { platform: dependency.platform },
      ));
      continue;
    }
    if (dependency.evaluation.status !== dependency.readyStatus) {
      issues.push(issue(
        "platform-screen",
        "platform_screen_not_ready",
        `${dependency.platform} local-confirmation screen must be ready before SDK boundary is accepted`,
        { platform: dependency.platform },
      ));
    }
  }
}

function evaluatePlatformScreens(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const binding of declaration.platformScreens) {
    if (!isNativePlatform(binding.platform)) {
      issues.push(issue("platform-screen", "unsupported_platform", `unsupported native platform ${binding.platform}`, { platform: binding.platform }));
      continue;
    }
    if (seen.has(binding.platform)) {
      issues.push(issue("platform-screen", "duplicate_platform", `duplicate native platform ${binding.platform}`, { platform: binding.platform }));
    }
    seen.add(binding.platform);

    if (JSON.stringify(binding.declaration) !== JSON.stringify(expectedPlatformScreen(binding.platform))) {
      issues.push(issue(
        "platform-screen",
        "platform_screen_mismatch",
        `${binding.platform} screen declaration must match the checked platform screen prototype`,
        { platform: binding.platform },
      ));
    }
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-screen", "platform_missing", `SDK boundary must include ${platform}`, { platform }));
    }
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION) {
    issues.push(issue("sdk-boundary", "sdk_boundary_version_mismatch", "native local-confirmation SDK boundary version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_KIND) {
    issues.push(issue("sdk-boundary", "sdk_boundary_kind_mismatch", "native local-confirmation SDK boundary kind mismatch"));
  }
  if (declaration.boundaryName !== "@phantom/native-token-bootstrap-local-confirmation-sdk-boundary") {
    issues.push(issue("sdk-boundary", "sdk_boundary_name_mismatch", "native local-confirmation SDK boundary name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("sdk-boundary", "invalid_current_state", "native local-confirmation SDK boundary must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("sdk-boundary", "public_issuance_enabled", "native local-confirmation SDK boundary must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("sdk-boundary", "network_or_mutation_allowed", "native local-confirmation SDK boundary must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("sdk-boundary", "persistent_storage_write_allowed", "native local-confirmation SDK boundary must not write native persistent storage"));
  }
  if (JSON.stringify(declaration.reducerHarness) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration())) {
    issues.push(issue("sdk-boundary", "reducer_harness_mismatch", "SDK boundary must consume the checked native reducer harness"));
  }

  for (const action of REQUIRED_SDK_ACTIONS) {
    if (!declaration.sdkActions.includes(action)) {
      issues.push(issue("sdk-boundary", "sdk_api_action_missing", `SDK boundary is missing required action ${action}`, { ref: action }));
    }
  }

  for (const forbidden of FORBIDDEN_SDK_ACTIONS) {
    if ((declaration.sdkActions as readonly string[]).includes(forbidden) || !declaration.forbiddenSdkActions.includes(forbidden)) {
      issues.push(issue("sdk-boundary", "forbidden_sdk_api_action_present", `SDK boundary must forbid ${forbidden}`, { ref: forbidden }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.typedReducerApiOnly ||
    !guards.platformScreensRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noPlaintextRequesterToken ||
    !guards.noProductionSecrets
  ) {
    issues.push(issue("sdk-boundary", "runtime_guard_missing", "native local-confirmation SDK boundary guards must all be true"));
  }

  for (const scenario of declaration.reducerHarness.scenarioTraces ?? []) {
    if (!declaration.scenarioNames.includes(scenario.name)) {
      issues.push(issue("sdk-boundary", "scenario_binding_mismatch", `SDK boundary must include reducer scenario ${scenario.name}`, { ref: scenario.name }));
    }
  }

  evaluatePlatformScreens(declaration, issues);
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundarySourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[],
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-sdk-boundary"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap native local-confirmation SDK boundary preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-sdk-boundary preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap native-local-confirmation-sdk-boundary as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-sdk-boundary")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap native local-confirmation SDK boundary preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native local-confirmation SDK boundary emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-sdk-boundary")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap native local-confirmation SDK boundary preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration {
  const reducerHarness = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_KIND,
    boundaryName: "@phantom/native-token-bootstrap-local-confirmation-sdk-boundary",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      reducer: "native_local_confirmation_reducer_harness_ready",
      androidScreen: "android_local_confirmation_screen_prototype_ready",
      iosScreen: "ios_local_confirmation_screen_prototype_ready",
      desktopScreen: "desktop_local_confirmation_screen_prototype_ready",
    },
    reducerHarness,
    platformScreens: [
      {
        platform: "android",
        moduleRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
        declaration: createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration(),
      },
      {
        platform: "ios",
        moduleRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
        declaration: createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration(),
      },
      {
        platform: "desktop",
        moduleRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs",
        declaration: createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration(),
      },
    ],
    sdkActions: REQUIRED_SDK_ACTIONS,
    forbiddenSdkActions: FORBIDDEN_SDK_ACTIONS,
    scenarioNames: reducerHarness.scenarioTraces.map((scenario) => scenario.name),
    guards: {
      typedReducerApiOnly: true,
      platformScreensRequired: true,
      noSubmitAction: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noPlaintextRequesterToken: true,
      noProductionSecrets: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY_FIXTURE_KIND,
    required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready",
    required_platform_screen_statuses: {
      android: "android_local_confirmation_screen_prototype_ready",
      ios: "ios_local_confirmation_screen_prototype_ready",
      desktop: "desktop_local_confirmation_screen_prototype_ready",
    },
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_sdk_actions: REQUIRED_SDK_ACTIONS,
    forbidden_sdk_actions: FORBIDDEN_SDK_ACTIONS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-android-platform-screen",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "desktop-screen-not-ready",
        expected_issue_statuses: ["platform_screen_not_ready"],
      },
      {
        name: "forbidden-submit-api-action",
        expected_issue_statuses: ["forbidden_sdk_api_action_present"],
      },
      {
        name: "reducer-harness-mismatch",
        expected_issue_statuses: ["reducer_harness_mismatch"],
      },
      {
        name: "missing-sdk-action",
        expected_issue_statuses: ["sdk_api_action_missing"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryIssue[] = [];

  evaluateDependencies(input, issues);
  evaluateDeclaration(input.declaration, issues);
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
    status: "native_local_confirmation_sdk_boundary_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
