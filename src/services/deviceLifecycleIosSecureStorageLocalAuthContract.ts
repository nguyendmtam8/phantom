import {
  createDeviceLifecycleTokenBootstrapNativeClientReferenceContract,
  evaluateDeviceLifecycleTokenBootstrapNativeClientContract,
  type DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
  type DeviceLifecycleTokenBootstrapNativeSecretKind,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type { DeviceLifecycleTokenBootstrapUserConfirmationKind } from "./deviceLifecycleTokenBootstrapPolicy.js";

export const DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND =
  "device-lifecycle-ios-secure-storage-local-auth-adapter-fixtures";
export const DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION = 15;

export type DeviceLifecycleIosSecretStorageMode =
  | "keychain-generic-password"
  | "secure-enclave-private-key-when-available"
  | "plaintext-user-defaults";

export type DeviceLifecycleIosKeychainAccessibility =
  | "kSecAttrAccessibleWhenUnlockedThisDeviceOnly"
  | "kSecAttrAccessibleAfterFirstUnlock";

export type DeviceLifecycleIosAccessControl =
  | "userPresence"
  | "biometryCurrentSetOrDevicePasscode"
  | "none";

export type DeviceLifecycleIosLocalAuthPromptKind =
  | "LAContext.biometryOrDevicePasscode"
  | "LAContext.userPresence";

export type DeviceLifecycleIosLocalAuthOperationKind =
  | "token_bootstrap_signing"
  | "linked_device_token_decrypt";

export type DeviceLifecycleIosLocalAuthSecretKind =
  | "signing_private_key"
  | "device_private_key";

export interface DeviceLifecycleIosSecretStorageDeclaration {
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind;
  keychain_label: string;
  storage_mode: DeviceLifecycleIosSecretStorageMode;
  accessibility: DeviceLifecycleIosKeychainAccessibility | string;
  access_control: DeviceLifecycleIosAccessControl | string;
  synchronizable: boolean;
  this_device_only: boolean;
  plaintext_at_rest: boolean;
  exportable: boolean;
  included_in_backup: boolean;
  logs_plaintext: boolean;
  requires_device_unlock: boolean;
  local_auth_required: boolean;
  biometric_set_bound: boolean;
}

export interface DeviceLifecycleIosKeychainPolicy {
  provider: "AppleKeychain" | string;
  min_ios_major_version: number;
  access_group_scoped_to_app: boolean;
  use_secure_enclave_when_available: boolean;
  private_keys_generated_on_device: boolean;
  private_keys_non_exportable: boolean;
  fallback_keychain_keys_non_exportable: boolean;
}

export interface DeviceLifecycleIosBackupPolicy {
  icloud_keychain_sync_allowed: boolean;
  icloud_backup_allowed: boolean;
  device_migration_allowed: boolean;
}

export interface DeviceLifecycleIosTelemetryPolicy {
  logs_secret_material: boolean;
  crash_reports_include_secret_material: boolean;
  clipboard_export_allowed: boolean;
  debug_export_allowed: boolean;
}

export interface DeviceLifecycleIosLocalAuthOperationDeclaration {
  operation: DeviceLifecycleIosLocalAuthOperationKind;
  uses_secret: DeviceLifecycleIosLocalAuthSecretKind | string;
  prompt: DeviceLifecycleIosLocalAuthPromptKind | string;
  user_presence_required: boolean;
  per_use_authentication: boolean;
  allowable_reuse_duration_sec: number;
  requires_unlocked_device: boolean;
  background_use_allowed: boolean;
  remote_approval_allowed: boolean;
  reuses_previous_auth: boolean;
  binds_to_server_challenge: boolean;
  shows_action_account_requester_target: boolean;
  nonce_in_prompt_or_confirmation: boolean;
  signs_only_after_prompt_success?: boolean;
  decrypts_only_after_prompt_success?: boolean;
  validates_delivery_context_before_storage?: boolean;
  stores_token_after_decrypt_in_secure_storage?: boolean;
  produces_user_confirmation_kind?: DeviceLifecycleTokenBootstrapUserConfirmationKind | string;
}

export interface DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION;
  platform: "ios" | string;
  native_contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
  keychain: DeviceLifecycleIosKeychainPolicy;
  backup: DeviceLifecycleIosBackupPolicy;
  telemetry: DeviceLifecycleIosTelemetryPolicy;
  secrets: Partial<Record<
    DeviceLifecycleTokenBootstrapNativeSecretKind,
    DeviceLifecycleIosSecretStorageDeclaration
  >>;
  operations: Partial<Record<
    DeviceLifecycleIosLocalAuthOperationKind,
    DeviceLifecycleIosLocalAuthOperationDeclaration
  >>;
}

export type DeviceLifecycleIosSecureStorageLocalAuthIssueStatus =
  | "unsupported_platform"
  | "native_contract_not_ready"
  | "min_ios_version_too_low"
  | "keychain_provider_mismatch"
  | "keychain_scope_missing"
  | "secure_enclave_not_preferred"
  | "private_keys_not_device_generated"
  | "private_keys_exportable"
  | "backup_or_sync_enabled"
  | "telemetry_leaks_secrets"
  | "secret_storage_missing"
  | "secret_label_invalid"
  | "secret_storage_mode_mismatch"
  | "secret_accessibility_mismatch"
  | "secret_access_control_mismatch"
  | "secret_sync_enabled"
  | "secret_not_this_device_only"
  | "secret_plaintext_at_rest"
  | "secret_exportable"
  | "secret_backup_enabled"
  | "secret_logs_plaintext"
  | "secret_not_device_unlock_bound"
  | "secret_local_auth_missing"
  | "secret_biometric_binding_missing"
  | "operation_missing"
  | "wrong_operation_key"
  | "local_auth_prompt_missing"
  | "user_presence_missing"
  | "per_use_auth_missing"
  | "auth_reuse_allowed"
  | "device_unlock_missing"
  | "background_use_allowed"
  | "remote_approval_allowed"
  | "previous_auth_reused"
  | "challenge_binding_missing"
  | "confirmation_context_missing"
  | "signing_before_prompt_allowed"
  | "confirmation_kind_mismatch"
  | "decrypt_before_prompt_allowed"
  | "delivery_context_not_validated"
  | "token_storage_after_decrypt_missing";

export interface DeviceLifecycleIosSecureStorageLocalAuthIssue {
  status: DeviceLifecycleIosSecureStorageLocalAuthIssueStatus;
  detail: string;
}

export type DeviceLifecycleIosSecureStorageLocalAuthEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleIosSecureStorageLocalAuthIssue[] };

export interface DeviceLifecycleIosSecureStorageLocalAuthNegativeFixture {
  name: string;
  adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration;
  expected_issue_statuses: DeviceLifecycleIosSecureStorageLocalAuthIssueStatus[];
}

export interface DeviceLifecycleIosSecureStorageLocalAuthFixtureSet {
  v: typeof DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND;
  ready_adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration;
  negative_adapters: DeviceLifecycleIosSecureStorageLocalAuthNegativeFixture[];
}

const IOS_KEYCHAIN_LABEL_RE = /^phantom\.[a-z0-9_.-]{8,96}$/;
const SECRET_KINDS: DeviceLifecycleTokenBootstrapNativeSecretKind[] = [
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
];
const REQUIRED_OPERATIONS: readonly DeviceLifecycleIosLocalAuthOperationKind[] = [
  "token_bootstrap_signing",
  "linked_device_token_decrypt",
];
const REQUIRED_SECRET_BY_OPERATION: Record<
  DeviceLifecycleIosLocalAuthOperationKind,
  DeviceLifecycleIosLocalAuthSecretKind
> = {
  token_bootstrap_signing: "signing_private_key",
  linked_device_token_decrypt: "device_private_key",
};
const ALLOWED_PROMPTS: readonly DeviceLifecycleIosLocalAuthPromptKind[] = [
  "LAContext.biometryOrDevicePasscode",
  "LAContext.userPresence",
];

function issue(
  status: DeviceLifecycleIosSecureStorageLocalAuthIssueStatus,
  detail: string,
): DeviceLifecycleIosSecureStorageLocalAuthIssue {
  return { status, detail };
}

function expectedStorageMode(
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleIosSecretStorageMode {
  return secret === "lifecycle_auth_token"
    ? "keychain-generic-password"
    : "secure-enclave-private-key-when-available";
}

function expectedAccessControl(secret: DeviceLifecycleTokenBootstrapNativeSecretKind):
  DeviceLifecycleIosAccessControl {
  return secret === "lifecycle_auth_token"
    ? "userPresence"
    : "biometryCurrentSetOrDevicePasscode";
}

function referenceSecret(
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleIosSecretStorageDeclaration {
  return {
    secret,
    keychain_label: `phantom.lifecycle.${secret.replaceAll("_", ".")}`,
    storage_mode: expectedStorageMode(secret),
    accessibility: "kSecAttrAccessibleWhenUnlockedThisDeviceOnly",
    access_control: expectedAccessControl(secret),
    synchronizable: false,
    this_device_only: true,
    plaintext_at_rest: false,
    exportable: false,
    included_in_backup: false,
    logs_plaintext: false,
    requires_device_unlock: true,
    local_auth_required: true,
    biometric_set_bound: secret !== "lifecycle_auth_token",
  };
}

function referenceOperation(
  operation: DeviceLifecycleIosLocalAuthOperationKind,
): DeviceLifecycleIosLocalAuthOperationDeclaration {
  const base = {
    operation,
    uses_secret: REQUIRED_SECRET_BY_OPERATION[operation],
    prompt: "LAContext.biometryOrDevicePasscode",
    user_presence_required: true,
    per_use_authentication: true,
    allowable_reuse_duration_sec: 0,
    requires_unlocked_device: true,
    background_use_allowed: false,
    remote_approval_allowed: false,
    reuses_previous_auth: false,
    binds_to_server_challenge: true,
    shows_action_account_requester_target: true,
    nonce_in_prompt_or_confirmation: true,
  } satisfies DeviceLifecycleIosLocalAuthOperationDeclaration;

  if (operation === "token_bootstrap_signing") {
    return {
      ...base,
      signs_only_after_prompt_success: true,
      produces_user_confirmation_kind: "native-local-auth",
    };
  }

  return {
    ...base,
    decrypts_only_after_prompt_success: true,
    validates_delivery_context_before_storage: true,
    stores_token_after_decrypt_in_secure_storage: true,
  };
}

export function createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter():
  DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration {
  return {
    v: DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION,
    platform: "ios",
    native_contract: createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("ios"),
    keychain: {
      provider: "AppleKeychain",
      min_ios_major_version: DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION,
      access_group_scoped_to_app: true,
      use_secure_enclave_when_available: true,
      private_keys_generated_on_device: true,
      private_keys_non_exportable: true,
      fallback_keychain_keys_non_exportable: true,
    },
    backup: {
      icloud_keychain_sync_allowed: false,
      icloud_backup_allowed: false,
      device_migration_allowed: false,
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
    operations: {
      token_bootstrap_signing: referenceOperation("token_bootstrap_signing"),
      linked_device_token_decrypt: referenceOperation("linked_device_token_decrypt"),
    },
  };
}

function cloneAdapter(
  adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration;
}

function evaluateSecret(
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
  storage: DeviceLifecycleIosSecretStorageDeclaration | undefined,
  issues: DeviceLifecycleIosSecureStorageLocalAuthIssue[],
): void {
  if (!storage || storage.secret !== secret) {
    issues.push(issue("secret_storage_missing", `Missing iOS storage declaration for ${secret}`));
    return;
  }
  if (!IOS_KEYCHAIN_LABEL_RE.test(storage.keychain_label)) {
    issues.push(issue("secret_label_invalid", `${secret} must use a scoped Phantom Keychain label`));
  }
  if (storage.storage_mode !== expectedStorageMode(secret)) {
    issues.push(issue("secret_storage_mode_mismatch", `${secret} uses the wrong iOS storage mode`));
  }
  if (storage.accessibility !== "kSecAttrAccessibleWhenUnlockedThisDeviceOnly") {
    issues.push(issue(
      "secret_accessibility_mismatch",
      `${secret} must use WhenUnlockedThisDeviceOnly Keychain accessibility`,
    ));
  }
  if (storage.access_control !== expectedAccessControl(secret)) {
    issues.push(issue("secret_access_control_mismatch", `${secret} uses the wrong iOS access-control policy`));
  }
  if (storage.synchronizable) {
    issues.push(issue("secret_sync_enabled", `${secret} must not be synchronizable through iCloud Keychain`));
  }
  if (!storage.this_device_only) {
    issues.push(issue("secret_not_this_device_only", `${secret} must be ThisDeviceOnly`));
  }
  if (storage.plaintext_at_rest) {
    issues.push(issue("secret_plaintext_at_rest", `${secret} must never be plaintext at rest`));
  }
  if (storage.exportable) {
    issues.push(issue("secret_exportable", `${secret} must be non-exportable`));
  }
  if (storage.included_in_backup) {
    issues.push(issue("secret_backup_enabled", `${secret} must be excluded from backup and migration`));
  }
  if (storage.logs_plaintext) {
    issues.push(issue("secret_logs_plaintext", `${secret} must never be logged in plaintext`));
  }
  if (!storage.requires_device_unlock) {
    issues.push(issue("secret_not_device_unlock_bound", `${secret} must require local device unlock`));
  }
  if (!storage.local_auth_required) {
    issues.push(issue("secret_local_auth_missing", `${secret} must require LocalAuthentication before use`));
  }
  if (secret !== "lifecycle_auth_token" && !storage.biometric_set_bound) {
    issues.push(issue(
      "secret_biometric_binding_missing",
      `${secret} must bind private-key use to the current biometric set or device passcode`,
    ));
  }
}

function evaluateOperation(
  operationKind: DeviceLifecycleIosLocalAuthOperationKind,
  operation: DeviceLifecycleIosLocalAuthOperationDeclaration | undefined,
  issues: DeviceLifecycleIosSecureStorageLocalAuthIssue[],
): void {
  if (!operation || operation.operation !== operationKind) {
    issues.push(issue("operation_missing", `Missing iOS local-auth operation ${operationKind}`));
    return;
  }
  if (operation.uses_secret !== REQUIRED_SECRET_BY_OPERATION[operationKind]) {
    issues.push(issue(
      "wrong_operation_key",
      `${operationKind} must use ${REQUIRED_SECRET_BY_OPERATION[operationKind]}`,
    ));
  }
  if (!ALLOWED_PROMPTS.includes(operation.prompt as DeviceLifecycleIosLocalAuthPromptKind)) {
    issues.push(issue("local_auth_prompt_missing", `${operationKind} must use LocalAuthentication`));
  }
  if (!operation.user_presence_required) {
    issues.push(issue("user_presence_missing", `${operationKind} must require local user presence`));
  }
  if (!operation.per_use_authentication) {
    issues.push(issue("per_use_auth_missing", `${operationKind} must require per-use authentication`));
  }
  if (
    !Number.isSafeInteger(operation.allowable_reuse_duration_sec)
    || operation.allowable_reuse_duration_sec !== 0
  ) {
    issues.push(issue(
      "auth_reuse_allowed",
      `${operationKind} must set allowable reuse duration to zero seconds`,
    ));
  }
  if (!operation.requires_unlocked_device) {
    issues.push(issue("device_unlock_missing", `${operationKind} must require an unlocked device`));
  }
  if (operation.background_use_allowed) {
    issues.push(issue("background_use_allowed", `${operationKind} must not run from the background`));
  }
  if (operation.remote_approval_allowed) {
    issues.push(issue("remote_approval_allowed", `${operationKind} must not accept remote approval`));
  }
  if (operation.reuses_previous_auth) {
    issues.push(issue("previous_auth_reused", `${operationKind} must not reuse a previous auth grant`));
  }
  if (!operation.binds_to_server_challenge) {
    issues.push(issue("challenge_binding_missing", `${operationKind} must bind the server challenge`));
  }
  if (
    !operation.shows_action_account_requester_target
    || !operation.nonce_in_prompt_or_confirmation
  ) {
    issues.push(issue(
      "confirmation_context_missing",
      `${operationKind} must show action/account/requester/target and include a nonce in confirmation context`,
    ));
  }

  if (operationKind === "token_bootstrap_signing") {
    if (!operation.signs_only_after_prompt_success) {
      issues.push(issue(
        "signing_before_prompt_allowed",
        "Token-bootstrap signing must happen only after successful LocalAuthentication",
      ));
    }
    if (operation.produces_user_confirmation_kind !== "native-local-auth") {
      issues.push(issue(
        "confirmation_kind_mismatch",
        "Token-bootstrap signing must produce native-local-auth confirmation",
      ));
    }
    return;
  }

  if (!operation.decrypts_only_after_prompt_success) {
    issues.push(issue(
      "decrypt_before_prompt_allowed",
      "Linked-device token decrypt must happen only after successful LocalAuthentication",
    ));
  }
  if (!operation.validates_delivery_context_before_storage) {
    issues.push(issue(
      "delivery_context_not_validated",
      "Linked-device token delivery context must be validated before token storage",
    ));
  }
  if (!operation.stores_token_after_decrypt_in_secure_storage) {
    issues.push(issue(
      "token_storage_after_decrypt_missing",
      "Linked-device plaintext token must be stored in Keychain immediately after decrypt",
    ));
  }
}

export function evaluateDeviceLifecycleIosSecureStorageLocalAuthAdapter(
  adapter: DeviceLifecycleIosSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleIosSecureStorageLocalAuthEvaluation {
  const issues: DeviceLifecycleIosSecureStorageLocalAuthIssue[] = [];

  if (adapter.platform !== "ios") {
    issues.push(issue("unsupported_platform", "iOS secure-storage/local-auth adapter must declare platform ios"));
  }

  if (evaluateDeviceLifecycleTokenBootstrapNativeClientContract(adapter.native_contract).status !== "ready") {
    issues.push(issue("native_contract_not_ready", "iOS adapter must satisfy the native token-bootstrap contract"));
  }

  if (adapter.keychain.provider !== "AppleKeychain") {
    issues.push(issue("keychain_provider_mismatch", "iOS adapter must use Apple Keychain"));
  }
  if (
    !Number.isSafeInteger(adapter.keychain.min_ios_major_version)
    || adapter.keychain.min_ios_major_version < DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION
  ) {
    issues.push(issue(
      "min_ios_version_too_low",
      `iOS adapter must target iOS ${DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION} or newer`,
    ));
  }
  if (!adapter.keychain.access_group_scoped_to_app) {
    issues.push(issue("keychain_scope_missing", "Keychain access group must be scoped to the Phantom app"));
  }
  if (!adapter.keychain.use_secure_enclave_when_available) {
    issues.push(issue("secure_enclave_not_preferred", "Secure Enclave must be used for private keys when available"));
  }
  if (!adapter.keychain.private_keys_generated_on_device) {
    issues.push(issue("private_keys_not_device_generated", "Private keys must be generated on the device"));
  }
  if (
    !adapter.keychain.private_keys_non_exportable
    || !adapter.keychain.fallback_keychain_keys_non_exportable
  ) {
    issues.push(issue("private_keys_exportable", "Private keys and fallback Keychain keys must be non-exportable"));
  }

  if (
    adapter.backup.icloud_keychain_sync_allowed
    || adapter.backup.icloud_backup_allowed
    || adapter.backup.device_migration_allowed
  ) {
    issues.push(issue("backup_or_sync_enabled", "Lifecycle secrets must not sync or migrate through iCloud/backup"));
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
    evaluateSecret(secret, adapter.secrets[secret], issues);
  }

  for (const operation of REQUIRED_OPERATIONS) {
    evaluateOperation(operation, adapter.operations[operation], issues);
  }

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}

export function createDeviceLifecycleIosSecureStorageLocalAuthFixtureSet():
  DeviceLifecycleIosSecureStorageLocalAuthFixtureSet {
  const readyAdapter = createDeviceLifecycleIosSecureStorageLocalAuthReferenceAdapter();

  const syncedTokenStorage = cloneAdapter(readyAdapter);
  syncedTokenStorage.backup = {
    icloud_keychain_sync_allowed: true,
    icloud_backup_allowed: true,
    device_migration_allowed: true,
  };
  syncedTokenStorage.secrets.lifecycle_auth_token = {
    ...referenceSecret("lifecycle_auth_token"),
    keychain_label: "token",
    storage_mode: "plaintext-user-defaults",
    accessibility: "kSecAttrAccessibleAfterFirstUnlock",
    access_control: "none",
    synchronizable: true,
    this_device_only: false,
    plaintext_at_rest: true,
    included_in_backup: true,
    logs_plaintext: true,
    requires_device_unlock: false,
    local_auth_required: false,
  };

  const exportablePrivateKeys = cloneAdapter(readyAdapter);
  exportablePrivateKeys.keychain = {
    ...exportablePrivateKeys.keychain,
    min_ios_major_version: DEVICE_LIFECYCLE_IOS_MIN_MAJOR_VERSION - 1,
    access_group_scoped_to_app: false,
    use_secure_enclave_when_available: false,
    private_keys_generated_on_device: false,
    private_keys_non_exportable: false,
    fallback_keychain_keys_non_exportable: false,
  };
  exportablePrivateKeys.secrets.signing_private_key = {
    ...referenceSecret("signing_private_key"),
    storage_mode: "keychain-generic-password",
    access_control: "userPresence",
    exportable: true,
    biometric_set_bound: false,
  };
  exportablePrivateKeys.secrets.device_private_key = {
    ...referenceSecret("device_private_key"),
    storage_mode: "keychain-generic-password",
    access_control: "userPresence",
    exportable: true,
    biometric_set_bound: false,
  };

  const silentBootstrapSigning = cloneAdapter(readyAdapter);
  silentBootstrapSigning.operations.token_bootstrap_signing = {
    ...referenceOperation("token_bootstrap_signing"),
    user_presence_required: false,
    per_use_authentication: false,
    allowable_reuse_duration_sec: 300,
    requires_unlocked_device: false,
    background_use_allowed: true,
    remote_approval_allowed: true,
    reuses_previous_auth: true,
    binds_to_server_challenge: false,
    shows_action_account_requester_target: false,
    nonce_in_prompt_or_confirmation: false,
    signs_only_after_prompt_success: false,
    produces_user_confirmation_kind: "explicit-confirm",
  };

  const linkedDecryptWithoutContextValidation = cloneAdapter(readyAdapter);
  linkedDecryptWithoutContextValidation.operations.linked_device_token_decrypt = {
    ...referenceOperation("linked_device_token_decrypt"),
    uses_secret: "signing_private_key",
    binds_to_server_challenge: false,
    shows_action_account_requester_target: false,
    nonce_in_prompt_or_confirmation: false,
    decrypts_only_after_prompt_success: false,
    validates_delivery_context_before_storage: false,
    stores_token_after_decrypt_in_secure_storage: false,
  };

  return {
    v: DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_IOS_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
    ready_adapter: readyAdapter,
    negative_adapters: [
      {
        name: "ios-icloud-synced-token-storage",
        adapter: syncedTokenStorage,
        expected_issue_statuses: [
          "backup_or_sync_enabled",
          "secret_label_invalid",
          "secret_storage_mode_mismatch",
          "secret_accessibility_mismatch",
          "secret_access_control_mismatch",
          "secret_sync_enabled",
          "secret_not_this_device_only",
          "secret_plaintext_at_rest",
          "secret_backup_enabled",
          "secret_logs_plaintext",
          "secret_not_device_unlock_bound",
          "secret_local_auth_missing",
        ],
      },
      {
        name: "ios-exportable-private-keys",
        adapter: exportablePrivateKeys,
        expected_issue_statuses: [
          "min_ios_version_too_low",
          "keychain_scope_missing",
          "secure_enclave_not_preferred",
          "private_keys_not_device_generated",
          "private_keys_exportable",
          "secret_storage_mode_mismatch",
          "secret_access_control_mismatch",
          "secret_exportable",
          "secret_biometric_binding_missing",
          "secret_storage_mode_mismatch",
          "secret_access_control_mismatch",
          "secret_exportable",
          "secret_biometric_binding_missing",
        ],
      },
      {
        name: "ios-silent-bootstrap-signing",
        adapter: silentBootstrapSigning,
        expected_issue_statuses: [
          "user_presence_missing",
          "per_use_auth_missing",
          "auth_reuse_allowed",
          "device_unlock_missing",
          "background_use_allowed",
          "remote_approval_allowed",
          "previous_auth_reused",
          "challenge_binding_missing",
          "confirmation_context_missing",
          "signing_before_prompt_allowed",
          "confirmation_kind_mismatch",
        ],
      },
      {
        name: "ios-linked-decrypt-without-context-validation",
        adapter: linkedDecryptWithoutContextValidation,
        expected_issue_statuses: [
          "wrong_operation_key",
          "challenge_binding_missing",
          "confirmation_context_missing",
          "decrypt_before_prompt_allowed",
          "delivery_context_not_validated",
          "token_storage_after_decrypt_missing",
        ],
      },
    ],
  };
}
