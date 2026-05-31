import {
  createDeviceLifecycleTokenBootstrapNativeClientReferenceContract,
  evaluateDeviceLifecycleTokenBootstrapNativeClientContract,
  type DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
  type DeviceLifecycleTokenBootstrapNativeSecretKind,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_FIXTURE_KIND =
  "device-lifecycle-android-secure-storage-adapter-fixtures";
export const DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL = 23;
export const DEVICE_LIFECYCLE_ANDROID_MAX_AUTH_VALIDITY_WINDOW_SEC = 300;

export type DeviceLifecycleAndroidSecretStorageMode =
  | "keystore-encrypted-secret"
  | "keystore-generated-private-key"
  | "plaintext-shared-preferences";

export interface DeviceLifecycleAndroidSecretStorageDeclaration {
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind;
  android_keystore_alias: string;
  storage_mode: DeviceLifecycleAndroidSecretStorageMode;
  plaintext_at_rest: boolean;
  exportable: boolean;
  cloud_backup: boolean;
  adb_backup: boolean;
  logs_plaintext: boolean;
  requires_device_unlock: boolean;
  user_auth_required: boolean;
  auth_validity_window_sec: number;
  invalidated_by_biometric_enrollment: boolean;
}

export interface DeviceLifecycleAndroidSecureStorageKeystorePolicy {
  provider: "AndroidKeyStore";
  min_api_level: number;
  use_hardware_backed_when_available: boolean;
  use_strongbox_when_available: boolean;
  private_keys_generated_in_keystore: boolean;
  private_keys_non_exportable: boolean;
}

export interface DeviceLifecycleAndroidSecureStorageBackupPolicy {
  android_allow_backup: boolean;
  cloud_backup_excluded: boolean;
  adb_backup_excluded: boolean;
}

export interface DeviceLifecycleAndroidSecureStorageTelemetryPolicy {
  logs_secret_material: boolean;
  crash_reports_include_secret_material: boolean;
  clipboard_export_allowed: boolean;
  debug_export_allowed: boolean;
}

export interface DeviceLifecycleAndroidSecureStorageAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_CONTRACT_VERSION;
  platform: "android" | string;
  native_contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
  keystore: DeviceLifecycleAndroidSecureStorageKeystorePolicy;
  backup: DeviceLifecycleAndroidSecureStorageBackupPolicy;
  telemetry: DeviceLifecycleAndroidSecureStorageTelemetryPolicy;
  secrets: Partial<Record<
    DeviceLifecycleTokenBootstrapNativeSecretKind,
    DeviceLifecycleAndroidSecretStorageDeclaration
  >>;
}

export type DeviceLifecycleAndroidSecureStorageIssueStatus =
  | "unsupported_platform"
  | "native_contract_not_ready"
  | "min_api_level_too_low"
  | "keystore_provider_mismatch"
  | "hardware_backing_not_preferred"
  | "strongbox_not_preferred"
  | "private_keys_not_keystore_generated"
  | "private_keys_exportable"
  | "backup_enabled"
  | "telemetry_leaks_secrets"
  | "secret_storage_missing"
  | "secret_alias_invalid"
  | "secret_storage_mode_mismatch"
  | "secret_plaintext_at_rest"
  | "secret_exportable"
  | "secret_backup_enabled"
  | "secret_logs_plaintext"
  | "secret_not_device_unlock_bound"
  | "secret_user_auth_missing"
  | "secret_auth_window_too_long"
  | "secret_not_invalidated_by_biometric_enrollment";

export interface DeviceLifecycleAndroidSecureStorageIssue {
  status: DeviceLifecycleAndroidSecureStorageIssueStatus;
  detail: string;
}

export type DeviceLifecycleAndroidSecureStorageEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleAndroidSecureStorageIssue[] };

export interface DeviceLifecycleAndroidSecureStorageNegativeFixture {
  name: string;
  adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration;
  expected_issue_statuses: DeviceLifecycleAndroidSecureStorageIssueStatus[];
}

export interface DeviceLifecycleAndroidSecureStorageFixtureSet {
  v: typeof DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_FIXTURE_KIND;
  ready_adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration;
  negative_adapters: DeviceLifecycleAndroidSecureStorageNegativeFixture[];
}

const ANDROID_KEY_ALIAS_RE = /^phantom\.[a-z0-9_.-]{8,96}$/;
const SECRET_KINDS: DeviceLifecycleTokenBootstrapNativeSecretKind[] = [
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
];

function issue(
  status: DeviceLifecycleAndroidSecureStorageIssueStatus,
  detail: string,
): DeviceLifecycleAndroidSecureStorageIssue {
  return { status, detail };
}

function expectedStorageMode(
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleAndroidSecretStorageMode {
  return secret === "lifecycle_auth_token"
    ? "keystore-encrypted-secret"
    : "keystore-generated-private-key";
}

function referenceSecret(
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleAndroidSecretStorageDeclaration {
  return {
    secret,
    android_keystore_alias: `phantom.lifecycle.${secret.replaceAll("_", ".")}`,
    storage_mode: expectedStorageMode(secret),
    plaintext_at_rest: false,
    exportable: false,
    cloud_backup: false,
    adb_backup: false,
    logs_plaintext: false,
    requires_device_unlock: true,
    user_auth_required: true,
    auth_validity_window_sec: 0,
    invalidated_by_biometric_enrollment: true,
  };
}

export function createDeviceLifecycleAndroidSecureStorageReferenceAdapter():
  DeviceLifecycleAndroidSecureStorageAdapterDeclaration {
  return {
    v: DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_CONTRACT_VERSION,
    platform: "android",
    native_contract: createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("android"),
    keystore: {
      provider: "AndroidKeyStore",
      min_api_level: DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL,
      use_hardware_backed_when_available: true,
      use_strongbox_when_available: true,
      private_keys_generated_in_keystore: true,
      private_keys_non_exportable: true,
    },
    backup: {
      android_allow_backup: false,
      cloud_backup_excluded: true,
      adb_backup_excluded: true,
    },
    telemetry: {
      logs_secret_material: false,
      crash_reports_include_secret_material: false,
      clipboard_export_allowed: false,
      debug_export_allowed: false,
    },
    secrets: {
      lifecycle_auth_token: referenceSecret("lifecycle_auth_token"),
      signing_private_key: referenceSecret("signing_private_key"),
      device_private_key: referenceSecret("device_private_key"),
    },
  };
}

function cloneAdapter(
  adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration,
): DeviceLifecycleAndroidSecureStorageAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleAndroidSecureStorageAdapterDeclaration;
}

export function evaluateDeviceLifecycleAndroidSecureStorageAdapter(
  adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration,
): DeviceLifecycleAndroidSecureStorageEvaluation {
  const issues: DeviceLifecycleAndroidSecureStorageIssue[] = [];

  if (adapter.platform !== "android") {
    issues.push(issue("unsupported_platform", "Android secure-storage adapter must declare platform android"));
  }

  if (evaluateDeviceLifecycleTokenBootstrapNativeClientContract(adapter.native_contract).status !== "ready") {
    issues.push(issue("native_contract_not_ready", "Android adapter must satisfy the native token-bootstrap contract"));
  }

  if (adapter.keystore.provider !== "AndroidKeyStore") {
    issues.push(issue("keystore_provider_mismatch", "Android adapter must use AndroidKeyStore"));
  }
  if (
    !Number.isSafeInteger(adapter.keystore.min_api_level)
    || adapter.keystore.min_api_level < DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL
  ) {
    issues.push(issue(
      "min_api_level_too_low",
      `Android adapter must target API ${DEVICE_LIFECYCLE_ANDROID_MIN_API_LEVEL} or newer`,
    ));
  }
  if (!adapter.keystore.use_hardware_backed_when_available) {
    issues.push(issue("hardware_backing_not_preferred", "Hardware-backed keys must be used when available"));
  }
  if (!adapter.keystore.use_strongbox_when_available) {
    issues.push(issue("strongbox_not_preferred", "StrongBox must be used when available"));
  }
  if (!adapter.keystore.private_keys_generated_in_keystore) {
    issues.push(issue("private_keys_not_keystore_generated", "Private keys must be generated inside AndroidKeyStore"));
  }
  if (!adapter.keystore.private_keys_non_exportable) {
    issues.push(issue("private_keys_exportable", "Private keys must be non-exportable"));
  }

  if (
    adapter.backup.android_allow_backup
    || !adapter.backup.cloud_backup_excluded
    || !adapter.backup.adb_backup_excluded
  ) {
    issues.push(issue("backup_enabled", "Lifecycle tokens and private keys must be excluded from Android backups"));
  }

  if (
    adapter.telemetry.logs_secret_material
    || adapter.telemetry.crash_reports_include_secret_material
    || adapter.telemetry.clipboard_export_allowed
    || adapter.telemetry.debug_export_allowed
  ) {
    issues.push(issue("telemetry_leaks_secrets", "Telemetry, clipboard, and debug export must not expose secrets"));
  }

  for (const secret of SECRET_KINDS) {
    const storage = adapter.secrets[secret];
    if (!storage || storage.secret !== secret) {
      issues.push(issue("secret_storage_missing", `Missing Android storage declaration for ${secret}`));
      continue;
    }
    if (!ANDROID_KEY_ALIAS_RE.test(storage.android_keystore_alias)) {
      issues.push(issue("secret_alias_invalid", `${secret} must use a scoped Phantom AndroidKeyStore alias`));
    }
    if (storage.storage_mode !== expectedStorageMode(secret)) {
      issues.push(issue("secret_storage_mode_mismatch", `${secret} uses the wrong Android storage mode`));
    }
    if (storage.plaintext_at_rest) {
      issues.push(issue("secret_plaintext_at_rest", `${secret} must never be plaintext at rest`));
    }
    if (storage.exportable) {
      issues.push(issue("secret_exportable", `${secret} must be non-exportable`));
    }
    if (storage.cloud_backup || storage.adb_backup) {
      issues.push(issue("secret_backup_enabled", `${secret} must be excluded from cloud and adb backups`));
    }
    if (storage.logs_plaintext) {
      issues.push(issue("secret_logs_plaintext", `${secret} must never be logged in plaintext`));
    }
    if (!storage.requires_device_unlock) {
      issues.push(issue("secret_not_device_unlock_bound", `${secret} must require local device unlock`));
    }
    if (!storage.user_auth_required) {
      issues.push(issue("secret_user_auth_missing", `${secret} must require local user authentication before use`));
    }
    if (
      !Number.isSafeInteger(storage.auth_validity_window_sec)
      || storage.auth_validity_window_sec < 0
      || storage.auth_validity_window_sec > DEVICE_LIFECYCLE_ANDROID_MAX_AUTH_VALIDITY_WINDOW_SEC
    ) {
      issues.push(issue(
        "secret_auth_window_too_long",
        `${secret} auth validity window must be at most ${DEVICE_LIFECYCLE_ANDROID_MAX_AUTH_VALIDITY_WINDOW_SEC} seconds`,
      ));
    }
    if (!storage.invalidated_by_biometric_enrollment) {
      issues.push(issue(
        "secret_not_invalidated_by_biometric_enrollment",
        `${secret} keys must be invalidated by biometric enrollment changes`,
      ));
    }
  }

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}

export function createDeviceLifecycleAndroidSecureStorageFixtureSet():
  DeviceLifecycleAndroidSecureStorageFixtureSet {
  const readyAdapter = createDeviceLifecycleAndroidSecureStorageReferenceAdapter();

  const weakTokenStorage = cloneAdapter(readyAdapter);
  weakTokenStorage.secrets.lifecycle_auth_token = {
    ...referenceSecret("lifecycle_auth_token"),
    android_keystore_alias: "token",
    storage_mode: "plaintext-shared-preferences",
    plaintext_at_rest: true,
    cloud_backup: true,
    logs_plaintext: true,
    requires_device_unlock: false,
    user_auth_required: false,
    auth_validity_window_sec: 900,
    invalidated_by_biometric_enrollment: false,
  };

  const exportablePrivateKeys = cloneAdapter(readyAdapter);
  exportablePrivateKeys.keystore = {
    ...exportablePrivateKeys.keystore,
    min_api_level: 22,
    use_hardware_backed_when_available: false,
    use_strongbox_when_available: false,
    private_keys_generated_in_keystore: false,
    private_keys_non_exportable: false,
  };
  exportablePrivateKeys.secrets.signing_private_key = {
    ...referenceSecret("signing_private_key"),
    storage_mode: "keystore-encrypted-secret",
    exportable: true,
  };
  exportablePrivateKeys.secrets.device_private_key = {
    ...referenceSecret("device_private_key"),
    storage_mode: "keystore-encrypted-secret",
    exportable: true,
  };

  const backupAndTelemetryLeaks = cloneAdapter(readyAdapter);
  backupAndTelemetryLeaks.backup = {
    android_allow_backup: true,
    cloud_backup_excluded: false,
    adb_backup_excluded: false,
  };
  backupAndTelemetryLeaks.telemetry = {
    logs_secret_material: true,
    crash_reports_include_secret_material: true,
    clipboard_export_allowed: true,
    debug_export_allowed: true,
  };

  return {
    v: DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_ANDROID_SECURE_STORAGE_FIXTURE_KIND,
    ready_adapter: readyAdapter,
    negative_adapters: [
      {
        name: "android-weak-token-storage",
        adapter: weakTokenStorage,
        expected_issue_statuses: [
          "secret_alias_invalid",
          "secret_storage_mode_mismatch",
          "secret_plaintext_at_rest",
          "secret_backup_enabled",
          "secret_logs_plaintext",
          "secret_not_device_unlock_bound",
          "secret_user_auth_missing",
          "secret_auth_window_too_long",
          "secret_not_invalidated_by_biometric_enrollment",
        ],
      },
      {
        name: "android-exportable-private-keys",
        adapter: exportablePrivateKeys,
        expected_issue_statuses: [
          "min_api_level_too_low",
          "hardware_backing_not_preferred",
          "strongbox_not_preferred",
          "private_keys_not_keystore_generated",
          "private_keys_exportable",
          "secret_storage_mode_mismatch",
          "secret_exportable",
          "secret_storage_mode_mismatch",
          "secret_exportable",
        ],
      },
      {
        name: "android-backup-and-telemetry-leaks",
        adapter: backupAndTelemetryLeaks,
        expected_issue_statuses: [
          "backup_enabled",
          "telemetry_leaks_secrets",
        ],
      },
    ],
  };
}
