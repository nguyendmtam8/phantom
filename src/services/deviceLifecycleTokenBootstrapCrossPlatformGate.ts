import {
  DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_FIXTURE_KIND,
  evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter,
  type DeviceLifecycleAndroidLocalAuthSigningFixtureSet,
} from "./deviceLifecycleAndroidLocalAuthSigningContract.js";
import {
  DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_FIXTURE_KIND,
  evaluateDeviceLifecycleAndroidSecureStorageAdapter,
  type DeviceLifecycleAndroidSecureStorageFixtureSet,
} from "./deviceLifecycleAndroidSecureStorageContract.js";
import {
  DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
  evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter,
  type DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet,
} from "./deviceLifecycleDesktopSecureStorageLocalAuthContract.js";
import {
  DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
  evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter,
  type DeviceLifecycleIosSecureStorageLocalAuthFixtureSet,
} from "./deviceLifecycleIosSecureStorageLocalAuthContract.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_FIXTURE_KIND,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  evaluateDeviceLifecycleTokenBootstrapNativeClientContract,
  type DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-cross-platform-gate-fixtures";

export type DeviceLifecycleTokenBootstrapCrossPlatformGateComponent =
  | "native-token-bootstrap-client-contract"
  | "android-secure-storage"
  | "android-local-auth-signing"
  | "ios-secure-storage-local-auth"
  | "desktop-secure-storage-local-auth";

export interface DeviceLifecycleTokenBootstrapCrossPlatformRequiredFixture {
  component: DeviceLifecycleTokenBootstrapCrossPlatformGateComponent;
  fixture_path: string;
  fixture_kind: string;
  expected_negative_count: number;
  required_before_public_mount: boolean;
}

export interface DeviceLifecycleTokenBootstrapCrossPlatformPublicMountGate {
  route_prefix: "/api/me/device-lifecycle/token-bootstrap";
  required_state: "runtime_issuance_unmounted_until_explicit_review";
  forbidden_server_references: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_FIXTURE_KIND;
  required_fixtures: readonly DeviceLifecycleTokenBootstrapCrossPlatformRequiredFixture[];
  public_mount_gate: DeviceLifecycleTokenBootstrapCrossPlatformPublicMountGate;
}

export interface DeviceLifecycleTokenBootstrapCrossPlatformGateInput {
  native_client_contract?: DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet;
  android_secure_storage?: DeviceLifecycleAndroidSecureStorageFixtureSet;
  android_local_auth_signing?: DeviceLifecycleAndroidLocalAuthSigningFixtureSet;
  ios_secure_storage_local_auth?: DeviceLifecycleIosSecureStorageLocalAuthFixtureSet;
  desktop_secure_storage_local_auth?: DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet;
  public_server_source?: string;
}

export type DeviceLifecycleTokenBootstrapCrossPlatformGateIssueStatus =
  | "fixture_set_missing"
  | "fixture_kind_mismatch"
  | "negative_fixture_missing"
  | "ready_fixture_not_ready"
  | "negative_fixture_status_mismatch"
  | "shared_platform_contract_missing"
  | "platform_contract_mismatch"
  | "platform_storage_dependency_mismatch"
  | "public_token_bootstrap_route_mounted";

export interface DeviceLifecycleTokenBootstrapCrossPlatformGateIssue {
  component: DeviceLifecycleTokenBootstrapCrossPlatformGateComponent | "public-mount";
  status: DeviceLifecycleTokenBootstrapCrossPlatformGateIssueStatus;
  detail: string;
}

export type DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[] };

const REQUIRED_FIXTURES: readonly DeviceLifecycleTokenBootstrapCrossPlatformRequiredFixture[] = [
  {
    component: "native-token-bootstrap-client-contract",
    fixture_path: "tests/fixtures/native-token-bootstrap-client-contract.v1.json",
    fixture_kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_FIXTURE_KIND,
    expected_negative_count: 3,
    required_before_public_mount: true,
  },
  {
    component: "android-secure-storage",
    fixture_path: "tests/fixtures/android-secure-storage-adapter.v1.json",
    fixture_kind: DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_FIXTURE_KIND,
    expected_negative_count: 3,
    required_before_public_mount: true,
  },
  {
    component: "android-local-auth-signing",
    fixture_path: "tests/fixtures/android-local-auth-signing-adapter.v1.json",
    fixture_kind: DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_FIXTURE_KIND,
    expected_negative_count: 3,
    required_before_public_mount: true,
  },
  {
    component: "ios-secure-storage-local-auth",
    fixture_path: "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json",
    fixture_kind: DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
    expected_negative_count: 4,
    required_before_public_mount: true,
  },
  {
    component: "desktop-secure-storage-local-auth",
    fixture_path: "tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json",
    fixture_kind: DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
    expected_negative_count: 5,
    required_before_public_mount: true,
  },
];

const PUBLIC_MOUNT_GATE: DeviceLifecycleTokenBootstrapCrossPlatformPublicMountGate = {
  route_prefix: "/api/me/device-lifecycle/token-bootstrap",
  required_state: "runtime_issuance_unmounted_until_explicit_review",
  forbidden_server_references: [
    "deviceLifecycleTokenBootstrapRuntimeWiring",
    "deviceLifecycleTokenBootstrapRoutes",
    "createDeviceLifecycleTokenBootstrapRouter",
    "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  ],
};

function issue(
  component: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue["component"],
  status: DeviceLifecycleTokenBootstrapCrossPlatformGateIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapCrossPlatformGateIssue {
  return { component, status, detail };
}

function canonicalEqual(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function statuses(evaluation: { issues: readonly { status: string }[] }): string[] {
  return evaluation.issues.map((entry) => entry.status);
}

function evaluateNegativeFixtures<TNegative>(
  component: DeviceLifecycleTokenBootstrapCrossPlatformGateComponent,
  negatives: readonly TNegative[],
  expectedCount: number,
  evaluate: (negative: TNegative) => string[],
  expectedStatuses: (negative: TNegative) => readonly string[],
  negativeName: (negative: TNegative) => string,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  if (negatives.length < expectedCount) {
    issues.push(issue(
      component,
      "negative_fixture_missing",
      `${component} must keep at least ${expectedCount} negative compatibility fixtures`,
    ));
  }

  for (const negative of negatives) {
    const actual = evaluate(negative);
    const expected = [...expectedStatuses(negative)];
    if (!canonicalEqual(actual, expected)) {
      issues.push(issue(
        component,
        "negative_fixture_status_mismatch",
        `${component} negative fixture ${negativeName(negative)} changed issue statuses`,
      ));
    }
  }
}

function requiredFixture(
  component: DeviceLifecycleTokenBootstrapCrossPlatformGateComponent,
): DeviceLifecycleTokenBootstrapCrossPlatformRequiredFixture {
  const fixture = REQUIRED_FIXTURES.find((entry) => entry.component === component);
  if (!fixture) {
    throw new Error(`missing required fixture metadata for ${component}`);
  }
  return fixture;
}

function evaluateNativeClientContractFixtures(
  fixtures: DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  const component = "native-token-bootstrap-client-contract";
  const required = requiredFixture(component);

  if (!fixtures) {
    issues.push(issue(component, "fixture_set_missing", `${required.fixture_path} is required before public mount`));
    return;
  }
  if (fixtures.kind !== required.fixture_kind) {
    issues.push(issue(component, "fixture_kind_mismatch", `${required.fixture_path} has unexpected fixture kind`));
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    const contract = fixtures.ready_contracts[platform];
    if (!contract) {
      issues.push(issue(component, "shared_platform_contract_missing", `${platform} ready contract is missing`));
      continue;
    }
    const evaluation = evaluateDeviceLifecycleTokenBootstrapNativeClientContract(contract);
    if (evaluation.status !== "ready") {
      issues.push(issue(component, "ready_fixture_not_ready", `${platform} shared native contract is not ready`));
    }
  }

  evaluateNegativeFixtures(
    component,
    fixtures.negative_contracts,
    required.expected_negative_count,
    (negative) => statuses(evaluateDeviceLifecycleTokenBootstrapNativeClientContract(negative.contract)),
    (negative) => negative.expected_issue_statuses,
    (negative) => negative.name,
    issues,
  );
}

function evaluateAndroidSecureStorageFixtures(
  fixtures: DeviceLifecycleAndroidSecureStorageFixtureSet | undefined,
  shared: DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  const component = "android-secure-storage";
  const required = requiredFixture(component);

  if (!fixtures) {
    issues.push(issue(component, "fixture_set_missing", `${required.fixture_path} is required before public mount`));
    return;
  }
  if (fixtures.kind !== required.fixture_kind) {
    issues.push(issue(component, "fixture_kind_mismatch", `${required.fixture_path} has unexpected fixture kind`));
  }
  if (evaluateDeviceLifecycleAndroidSecureStorageAdapter(fixtures.ready_adapter).status !== "ready") {
    issues.push(issue(component, "ready_fixture_not_ready", "Android secure-storage ready adapter is not ready"));
  }
  if (shared?.ready_contracts.android && !canonicalEqual(
    fixtures.ready_adapter.native_contract,
    shared.ready_contracts.android,
  )) {
    issues.push(issue(
      component,
      "platform_contract_mismatch",
      "Android secure-storage adapter must embed the shared Android native contract fixture",
    ));
  }

  evaluateNegativeFixtures(
    component,
    fixtures.negative_adapters,
    required.expected_negative_count,
    (negative) => statuses(evaluateDeviceLifecycleAndroidSecureStorageAdapter(negative.adapter)),
    (negative) => negative.expected_issue_statuses,
    (negative) => negative.name,
    issues,
  );
}

function evaluateAndroidLocalAuthFixtures(
  fixtures: DeviceLifecycleAndroidLocalAuthSigningFixtureSet | undefined,
  androidSecureStorage: DeviceLifecycleAndroidSecureStorageFixtureSet | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  const component = "android-local-auth-signing";
  const required = requiredFixture(component);

  if (!fixtures) {
    issues.push(issue(component, "fixture_set_missing", `${required.fixture_path} is required before public mount`));
    return;
  }
  if (fixtures.kind !== required.fixture_kind) {
    issues.push(issue(component, "fixture_kind_mismatch", `${required.fixture_path} has unexpected fixture kind`));
  }
  if (evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(fixtures.ready_adapter).status !== "ready") {
    issues.push(issue(component, "ready_fixture_not_ready", "Android local-auth ready adapter is not ready"));
  }
  if (androidSecureStorage && !canonicalEqual(
    fixtures.ready_adapter.secure_storage_adapter,
    androidSecureStorage.ready_adapter,
  )) {
    issues.push(issue(
      component,
      "platform_storage_dependency_mismatch",
      "Android local-auth adapter must embed the Android secure-storage ready fixture",
    ));
  }

  evaluateNegativeFixtures(
    component,
    fixtures.negative_adapters,
    required.expected_negative_count,
    (negative) => statuses(evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(negative.adapter)),
    (negative) => negative.expected_issue_statuses,
    (negative) => negative.name,
    issues,
  );
}

function evaluateIosFixtures(
  fixtures: DeviceLifecycleIosSecureStorageLocalAuthFixtureSet | undefined,
  shared: DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  const component = "ios-secure-storage-local-auth";
  const required = requiredFixture(component);

  if (!fixtures) {
    issues.push(issue(component, "fixture_set_missing", `${required.fixture_path} is required before public mount`));
    return;
  }
  if (fixtures.kind !== required.fixture_kind) {
    issues.push(issue(component, "fixture_kind_mismatch", `${required.fixture_path} has unexpected fixture kind`));
  }
  if (evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(fixtures.ready_adapter).status !== "ready") {
    issues.push(issue(component, "ready_fixture_not_ready", "iOS secure-storage/local-auth ready adapter is not ready"));
  }
  if (shared?.ready_contracts.ios && !canonicalEqual(
    fixtures.ready_adapter.native_contract,
    shared.ready_contracts.ios,
  )) {
    issues.push(issue(
      component,
      "platform_contract_mismatch",
      "iOS adapter must embed the shared iOS native contract fixture",
    ));
  }

  evaluateNegativeFixtures(
    component,
    fixtures.negative_adapters,
    required.expected_negative_count,
    (negative) => statuses(evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(negative.adapter)),
    (negative) => negative.expected_issue_statuses,
    (negative) => negative.name,
    issues,
  );
}

function evaluateDesktopFixtures(
  fixtures: DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet | undefined,
  shared: DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  const component = "desktop-secure-storage-local-auth";
  const required = requiredFixture(component);

  if (!fixtures) {
    issues.push(issue(component, "fixture_set_missing", `${required.fixture_path} is required before public mount`));
    return;
  }
  if (fixtures.kind !== required.fixture_kind) {
    issues.push(issue(component, "fixture_kind_mismatch", `${required.fixture_path} has unexpected fixture kind`));
  }
  if (evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(fixtures.ready_adapter).status !== "ready") {
    issues.push(issue(component, "ready_fixture_not_ready", "Desktop secure-storage/local-auth ready adapter is not ready"));
  }
  if (shared?.ready_contracts.desktop && !canonicalEqual(
    fixtures.ready_adapter.native_contract,
    shared.ready_contracts.desktop,
  )) {
    issues.push(issue(
      component,
      "platform_contract_mismatch",
      "Desktop adapter must embed the shared desktop native contract fixture",
    ));
  }

  evaluateNegativeFixtures(
    component,
    fixtures.negative_adapters,
    required.expected_negative_count,
    (negative) => statuses(evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(negative.adapter)),
    (negative) => negative.expected_issue_statuses,
    (negative) => negative.name,
    issues,
  );
}

function evaluatePublicMountGate(
  serverSource: string | undefined,
  issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[],
) {
  if (!serverSource) return;

  for (const reference of PUBLIC_MOUNT_GATE.forbidden_server_references) {
    if (serverSource.includes(reference)) {
      issues.push(issue(
        "public-mount",
        "public_token_bootstrap_route_mounted",
        `Public server source must not reference runtime issuance marker ${reference} before token-bootstrap issuance review`,
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet():
  DeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE_FIXTURE_KIND,
    required_fixtures: REQUIRED_FIXTURES,
    public_mount_gate: PUBLIC_MOUNT_GATE,
  };
}

export function evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(
  input: DeviceLifecycleTokenBootstrapCrossPlatformGateInput,
): DeviceLifecycleTokenBootstrapCrossPlatformGateEvaluation {
  const issues: DeviceLifecycleTokenBootstrapCrossPlatformGateIssue[] = [];

  evaluateNativeClientContractFixtures(input.native_client_contract, issues);
  evaluateAndroidSecureStorageFixtures(input.android_secure_storage, input.native_client_contract, issues);
  evaluateAndroidLocalAuthFixtures(input.android_local_auth_signing, input.android_secure_storage, issues);
  evaluateIosFixtures(input.ios_secure_storage_local_auth, input.native_client_contract, issues);
  evaluateDesktopFixtures(input.desktop_secure_storage_local_auth, input.native_client_contract, issues);
  evaluatePublicMountGate(input.public_server_source, issues);

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}
