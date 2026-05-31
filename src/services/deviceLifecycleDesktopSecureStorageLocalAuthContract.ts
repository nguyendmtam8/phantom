import {
  createDeviceLifecycleTokenBootstrapNativeClientReferenceContract,
  evaluateDeviceLifecycleTokenBootstrapNativeClientContract,
  type DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
  type DeviceLifecycleTokenBootstrapNativeSecretKind,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";
import type { DeviceLifecycleTokenBootstrapUserConfirmationKind } from "./deviceLifecycleTokenBootstrapPolicy.js";

export const DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND =
  "device-lifecycle-desktop-secure-storage-local-auth-adapter-fixtures";

export const DEVICE_LIFECYCLE_DESKTOP_OSES = [
  "windows",
  "macos",
  "linux",
] as const;

export type DeviceLifecycleDesktopOs = typeof DEVICE_LIFECYCLE_DESKTOP_OSES[number];

export type DeviceLifecycleDesktopStorageBackend =
  | "windows-credential-manager"
  | "windows-dpapi-cng-nonexportable-key"
  | "macos-keychain"
  | "macos-secure-enclave-when-available"
  | "linux-secret-service-libsecret"
  | "plaintext-local-file";

export type DeviceLifecycleDesktopLocalConfirmationPrompt =
  | "WindowsHelloOrCredentialUI"
  | "LocalAuthentication"
  | "PolkitOrExplicitConfirm"
  | "None";

export type DeviceLifecycleDesktopLocalAuthOperationKind =
  | "token_bootstrap_signing"
  | "linked_device_token_decrypt";

export type DeviceLifecycleDesktopLocalAuthSecretKind =
  | "signing_private_key"
  | "device_private_key";

export interface DeviceLifecycleDesktopStoragePolicy {
  supported_oses: readonly DeviceLifecycleDesktopOs[];
  windows_credential_manager_required: boolean;
  windows_dpapi_cng_nonexportable_keys_when_available: boolean;
  macos_keychain_required: boolean;
  macos_secure_enclave_when_available: boolean;
  linux_secret_service_libsecret_required: boolean;
  plaintext_file_fallback_forbidden: boolean;
  current_user_scope_required: boolean;
  auto_unlock_without_user_session_forbidden: boolean;
}

export interface DeviceLifecycleDesktopBackupPolicy {
  cloud_sync_allowed: boolean;
  roaming_profile_sync_allowed: boolean;
  filesystem_backup_allowed: boolean;
}

export interface DeviceLifecycleDesktopTelemetryPolicy {
  logs_secret_material: boolean;
  crash_reports_include_secret_material: boolean;
  clipboard_export_allowed: boolean;
  debug_export_allowed: boolean;
}

export interface DeviceLifecycleDesktopSecretStorageDeclaration {
  os: DeviceLifecycleDesktopOs;
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind;
  label: string;
  backend: DeviceLifecycleDesktopStorageBackend | string;
  plaintext_at_rest: boolean;
  exportable: boolean;
  cloud_sync: boolean;
  system_backup: boolean;
  logs_plaintext: boolean;
  current_user_scoped: boolean;
  requires_unlocked_user_session: boolean;
  local_confirmation_required_before_use: boolean;
}

export interface DeviceLifecycleDesktopLocalAuthOperationDeclaration {
  os: DeviceLifecycleDesktopOs;
  operation: DeviceLifecycleDesktopLocalAuthOperationKind;
  uses_secret: DeviceLifecycleDesktopLocalAuthSecretKind | string;
  prompt: DeviceLifecycleDesktopLocalConfirmationPrompt | string;
  user_presence_required: boolean;
  per_use_authentication: boolean;
  auth_reuse_window_sec: number;
  requires_unlocked_user_session: boolean;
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

export interface DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION;
  platform: "desktop" | string;
  native_contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
  storage_policy: DeviceLifecycleDesktopStoragePolicy;
  backup: DeviceLifecycleDesktopBackupPolicy;
  telemetry: DeviceLifecycleDesktopTelemetryPolicy;
  secrets: Partial<Record<
    DeviceLifecycleDesktopOs,
    Partial<Record<DeviceLifecycleTokenBootstrapNativeSecretKind, DeviceLifecycleDesktopSecretStorageDeclaration>>
  >>;
  operations: Partial<Record<
    DeviceLifecycleDesktopLocalAuthOperationKind,
    Partial<Record<DeviceLifecycleDesktopOs, DeviceLifecycleDesktopLocalAuthOperationDeclaration>>
  >>;
}

export type DeviceLifecycleDesktopSecureStorageLocalAuthIssueStatus =
  | "unsupported_platform"
  | "native_contract_not_ready"
  | "os_support_missing"
  | "credential_provider_missing"
  | "private_key_backend_not_preferred"
  | "plaintext_file_fallback_allowed"
  | "current_user_scope_missing"
  | "auto_unlock_without_user_session_allowed"
  | "backup_or_sync_enabled"
  | "telemetry_leaks_secrets"
  | "secret_storage_missing"
  | "secret_label_invalid"
  | "secret_backend_mismatch"
  | "secret_plaintext_at_rest"
  | "secret_exportable"
  | "secret_sync_enabled"
  | "secret_backup_enabled"
  | "secret_logs_plaintext"
  | "secret_not_current_user_scoped"
  | "secret_not_session_unlock_bound"
  | "secret_local_confirmation_missing"
  | "operation_missing"
  | "wrong_operation_key"
  | "local_confirmation_prompt_missing"
  | "user_presence_missing"
  | "per_use_auth_missing"
  | "auth_reuse_allowed"
  | "session_unlock_missing"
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

export interface DeviceLifecycleDesktopSecureStorageLocalAuthIssue {
  status: DeviceLifecycleDesktopSecureStorageLocalAuthIssueStatus;
  detail: string;
}

export type DeviceLifecycleDesktopSecureStorageLocalAuthEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleDesktopSecureStorageLocalAuthIssue[] };

export interface DeviceLifecycleDesktopSecureStorageLocalAuthNegativeFixture {
  name: string;
  adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration;
  expected_issue_statuses: DeviceLifecycleDesktopSecureStorageLocalAuthIssueStatus[];
}

export interface DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet {
  v: typeof DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND;
  ready_adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration;
  negative_adapters: DeviceLifecycleDesktopSecureStorageLocalAuthNegativeFixture[];
}

const SECRET_KINDS: DeviceLifecycleTokenBootstrapNativeSecretKind[] = [
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
];
const REQUIRED_OPERATIONS: readonly DeviceLifecycleDesktopLocalAuthOperationKind[] = [
  "token_bootstrap_signing",
  "linked_device_token_decrypt",
];
const REQUIRED_SECRET_BY_OPERATION: Record<
  DeviceLifecycleDesktopLocalAuthOperationKind,
  DeviceLifecycleDesktopLocalAuthSecretKind
> = {
  token_bootstrap_signing: "signing_private_key",
  linked_device_token_decrypt: "device_private_key",
};
const DESKTOP_SECRET_LABEL_RE = /^phantom\.desktop\.(windows|macos|linux)\.[a-z0-9_.-]{8,96}$/;

function issue(
  status: DeviceLifecycleDesktopSecureStorageLocalAuthIssueStatus,
  detail: string,
): DeviceLifecycleDesktopSecureStorageLocalAuthIssue {
  return { status, detail };
}

function expectedBackend(
  os: DeviceLifecycleDesktopOs,
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleDesktopStorageBackend {
  if (os === "windows") {
    return secret === "lifecycle_auth_token"
      ? "windows-credential-manager"
      : "windows-dpapi-cng-nonexportable-key";
  }
  if (os === "macos") {
    return secret === "lifecycle_auth_token"
      ? "macos-keychain"
      : "macos-secure-enclave-when-available";
  }
  return "linux-secret-service-libsecret";
}

function expectedPrompt(os: DeviceLifecycleDesktopOs): DeviceLifecycleDesktopLocalConfirmationPrompt {
  if (os === "windows") return "WindowsHelloOrCredentialUI";
  if (os === "macos") return "LocalAuthentication";
  return "PolkitOrExplicitConfirm";
}

function expectedConfirmationKind(
  os: DeviceLifecycleDesktopOs,
): DeviceLifecycleTokenBootstrapUserConfirmationKind {
  return os === "linux" ? "explicit-confirm" : "native-local-auth";
}

function referenceSecret(
  os: DeviceLifecycleDesktopOs,
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleDesktopSecretStorageDeclaration {
  return {
    os,
    secret,
    label: `phantom.desktop.${os}.${secret.replaceAll("_", ".")}`,
    backend: expectedBackend(os, secret),
    plaintext_at_rest: false,
    exportable: false,
    cloud_sync: false,
    system_backup: false,
    logs_plaintext: false,
    current_user_scoped: true,
    requires_unlocked_user_session: true,
    local_confirmation_required_before_use: true,
  };
}

function referenceOperation(
  os: DeviceLifecycleDesktopOs,
  operation: DeviceLifecycleDesktopLocalAuthOperationKind,
): DeviceLifecycleDesktopLocalAuthOperationDeclaration {
  const base = {
    os,
    operation,
    uses_secret: REQUIRED_SECRET_BY_OPERATION[operation],
    prompt: expectedPrompt(os),
    user_presence_required: true,
    per_use_authentication: true,
    auth_reuse_window_sec: 0,
    requires_unlocked_user_session: true,
    background_use_allowed: false,
    remote_approval_allowed: false,
    reuses_previous_auth: false,
    binds_to_server_challenge: true,
    shows_action_account_requester_target: true,
    nonce_in_prompt_or_confirmation: true,
  } satisfies DeviceLifecycleDesktopLocalAuthOperationDeclaration;

  if (operation === "token_bootstrap_signing") {
    return {
      ...base,
      signs_only_after_prompt_success: true,
      produces_user_confirmation_kind: expectedConfirmationKind(os),
    };
  }

  return {
    ...base,
    decrypts_only_after_prompt_success: true,
    validates_delivery_context_before_storage: true,
    stores_token_after_decrypt_in_secure_storage: true,
  };
}

function referenceSecretsByOs(
  os: DeviceLifecycleDesktopOs,
): Partial<Record<DeviceLifecycleTokenBootstrapNativeSecretKind, DeviceLifecycleDesktopSecretStorageDeclaration>> {
  return {
    lifecycle_auth_token: referenceSecret(os, "lifecycle_auth_token"),
    signing_private_key: referenceSecret(os, "signing_private_key"),
    device_private_key: referenceSecret(os, "device_private_key"),
  };
}

function referenceOperationsByKind(
  operation: DeviceLifecycleDesktopLocalAuthOperationKind,
): Partial<Record<DeviceLifecycleDesktopOs, DeviceLifecycleDesktopLocalAuthOperationDeclaration>> {
  return {
    windows: referenceOperation("windows", operation),
    macos: referenceOperation("macos", operation),
    linux: referenceOperation("linux", operation),
  };
}

export function createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter():
  DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration {
  return {
    v: DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION,
    platform: "desktop",
    native_contract: createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("desktop"),
    storage_policy: {
      supported_oses: DEVICE_LIFECYCLE_DESKTOP_OSES,
      windows_credential_manager_required: true,
      windows_dpapi_cng_nonexportable_keys_when_available: true,
      macos_keychain_required: true,
      macos_secure_enclave_when_available: true,
      linux_secret_service_libsecret_required: true,
      plaintext_file_fallback_forbidden: true,
      current_user_scope_required: true,
      auto_unlock_without_user_session_forbidden: true,
    },
    backup: {
      cloud_sync_allowed: false,
      roaming_profile_sync_allowed: false,
      filesystem_backup_allowed: false,
    },
    telemetry: {
      logs_secret_material: false,
      crash_reports_include_secret_material: false,
      clipboard_export_allowed: false,
      debug_export_allowed: false,
    },
    secrets: {
      windows: referenceSecretsByOs("windows"),
      macos: referenceSecretsByOs("macos"),
      linux: referenceSecretsByOs("linux"),
    },
    operations: {
      token_bootstrap_signing: referenceOperationsByKind("token_bootstrap_signing"),
      linked_device_token_decrypt: referenceOperationsByKind("linked_device_token_decrypt"),
    },
  };
}

function cloneAdapter(
  adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration;
}

function evaluateStoragePolicy(
  adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration,
  issues: DeviceLifecycleDesktopSecureStorageLocalAuthIssue[],
): void {
  for (const os of DEVICE_LIFECYCLE_DESKTOP_OSES) {
    if (!adapter.storage_policy.supported_oses.includes(os)) {
      issues.push(issue("os_support_missing", `Desktop adapter must declare support for ${os}`));
    }
  }
  if (
    !adapter.storage_policy.windows_credential_manager_required
    || !adapter.storage_policy.macos_keychain_required
    || !adapter.storage_policy.linux_secret_service_libsecret_required
  ) {
    issues.push(issue("credential_provider_missing", "Desktop adapter must use OS credential vaults on every OS"));
  }
  if (
    !adapter.storage_policy.windows_dpapi_cng_nonexportable_keys_when_available
    || !adapter.storage_policy.macos_secure_enclave_when_available
  ) {
    issues.push(issue(
      "private_key_backend_not_preferred",
      "Desktop private keys must prefer non-exportable OS-backed key material where available",
    ));
  }
  if (!adapter.storage_policy.plaintext_file_fallback_forbidden) {
    issues.push(issue("plaintext_file_fallback_allowed", "Plaintext filesystem fallback must be forbidden"));
  }
  if (!adapter.storage_policy.current_user_scope_required) {
    issues.push(issue("current_user_scope_missing", "Desktop secrets must be scoped to the current OS user"));
  }
  if (!adapter.storage_policy.auto_unlock_without_user_session_forbidden) {
    issues.push(issue(
      "auto_unlock_without_user_session_allowed",
      "Desktop secret use must not auto-unlock without a local user session",
    ));
  }
}

function evaluateSecret(
  os: DeviceLifecycleDesktopOs,
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
  storage: DeviceLifecycleDesktopSecretStorageDeclaration | undefined,
  issues: DeviceLifecycleDesktopSecureStorageLocalAuthIssue[],
): void {
  if (!storage || storage.os !== os || storage.secret !== secret) {
    issues.push(issue("secret_storage_missing", `Missing desktop storage declaration for ${os}:${secret}`));
    return;
  }
  if (!DESKTOP_SECRET_LABEL_RE.test(storage.label)) {
    issues.push(issue("secret_label_invalid", `${os}:${secret} must use a scoped Phantom desktop label`));
  }
  if (storage.backend !== expectedBackend(os, secret)) {
    issues.push(issue("secret_backend_mismatch", `${os}:${secret} uses the wrong desktop storage backend`));
  }
  if (storage.plaintext_at_rest || storage.backend === "plaintext-local-file") {
    issues.push(issue("secret_plaintext_at_rest", `${os}:${secret} must never be plaintext at rest`));
  }
  if (storage.exportable) {
    issues.push(issue("secret_exportable", `${os}:${secret} must be non-exportable from app storage`));
  }
  if (storage.cloud_sync) {
    issues.push(issue("secret_sync_enabled", `${os}:${secret} must not sync through cloud storage`));
  }
  if (storage.system_backup) {
    issues.push(issue("secret_backup_enabled", `${os}:${secret} must be excluded from system backups`));
  }
  if (storage.logs_plaintext) {
    issues.push(issue("secret_logs_plaintext", `${os}:${secret} must never be logged in plaintext`));
  }
  if (!storage.current_user_scoped) {
    issues.push(issue("secret_not_current_user_scoped", `${os}:${secret} must be scoped to the current OS user`));
  }
  if (!storage.requires_unlocked_user_session) {
    issues.push(issue("secret_not_session_unlock_bound", `${os}:${secret} must require an unlocked user session`));
  }
  if (!storage.local_confirmation_required_before_use) {
    issues.push(issue("secret_local_confirmation_missing", `${os}:${secret} must require local confirmation before use`));
  }
}

function evaluateOperation(
  os: DeviceLifecycleDesktopOs,
  operationKind: DeviceLifecycleDesktopLocalAuthOperationKind,
  operation: DeviceLifecycleDesktopLocalAuthOperationDeclaration | undefined,
  issues: DeviceLifecycleDesktopSecureStorageLocalAuthIssue[],
): void {
  if (!operation || operation.os !== os || operation.operation !== operationKind) {
    issues.push(issue("operation_missing", `Missing desktop local-auth operation ${os}:${operationKind}`));
    return;
  }
  if (operation.uses_secret !== REQUIRED_SECRET_BY_OPERATION[operationKind]) {
    issues.push(issue(
      "wrong_operation_key",
      `${os}:${operationKind} must use ${REQUIRED_SECRET_BY_OPERATION[operationKind]}`,
    ));
  }
  if (operation.prompt !== expectedPrompt(os)) {
    issues.push(issue("local_confirmation_prompt_missing", `${os}:${operationKind} must use the expected OS prompt`));
  }
  if (!operation.user_presence_required) {
    issues.push(issue("user_presence_missing", `${os}:${operationKind} must require local user presence`));
  }
  if (!operation.per_use_authentication) {
    issues.push(issue("per_use_auth_missing", `${os}:${operationKind} must require per-use authentication`));
  }
  if (!Number.isSafeInteger(operation.auth_reuse_window_sec) || operation.auth_reuse_window_sec !== 0) {
    issues.push(issue("auth_reuse_allowed", `${os}:${operationKind} must use a zero-second auth reuse window`));
  }
  if (!operation.requires_unlocked_user_session) {
    issues.push(issue("session_unlock_missing", `${os}:${operationKind} must require an unlocked user session`));
  }
  if (operation.background_use_allowed) {
    issues.push(issue("background_use_allowed", `${os}:${operationKind} must not run from the background`));
  }
  if (operation.remote_approval_allowed) {
    issues.push(issue("remote_approval_allowed", `${os}:${operationKind} must not accept remote approval`));
  }
  if (operation.reuses_previous_auth) {
    issues.push(issue("previous_auth_reused", `${os}:${operationKind} must not reuse a previous auth grant`));
  }
  if (!operation.binds_to_server_challenge) {
    issues.push(issue("challenge_binding_missing", `${os}:${operationKind} must bind the server challenge`));
  }
  if (
    !operation.shows_action_account_requester_target
    || !operation.nonce_in_prompt_or_confirmation
  ) {
    issues.push(issue(
      "confirmation_context_missing",
      `${os}:${operationKind} must show action/account/requester/target and include a nonce`,
    ));
  }

  if (operationKind === "token_bootstrap_signing") {
    if (!operation.signs_only_after_prompt_success) {
      issues.push(issue(
        "signing_before_prompt_allowed",
        `${os}: token-bootstrap signing must happen only after successful local confirmation`,
      ));
    }
    if (operation.produces_user_confirmation_kind !== expectedConfirmationKind(os)) {
      issues.push(issue(
        "confirmation_kind_mismatch",
        `${os}: token-bootstrap signing produces the wrong confirmation kind`,
      ));
    }
    return;
  }

  if (!operation.decrypts_only_after_prompt_success) {
    issues.push(issue(
      "decrypt_before_prompt_allowed",
      `${os}: linked-device token decrypt must happen only after successful local confirmation`,
    ));
  }
  if (!operation.validates_delivery_context_before_storage) {
    issues.push(issue(
      "delivery_context_not_validated",
      `${os}: linked-device token delivery context must be validated before storage`,
    ));
  }
  if (!operation.stores_token_after_decrypt_in_secure_storage) {
    issues.push(issue(
      "token_storage_after_decrypt_missing",
      `${os}: linked-device plaintext token must be stored in OS secure storage immediately after decrypt`,
    ));
  }
}

export function evaluateDeviceLifecycleDesktopSecureStorageLocalAuthAdapter(
  adapter: DeviceLifecycleDesktopSecureStorageLocalAuthAdapterDeclaration,
): DeviceLifecycleDesktopSecureStorageLocalAuthEvaluation {
  const issues: DeviceLifecycleDesktopSecureStorageLocalAuthIssue[] = [];

  if (adapter.platform !== "desktop") {
    issues.push(issue("unsupported_platform", "Desktop secure-storage/local-auth adapter must declare platform desktop"));
  }

  if (evaluateDeviceLifecycleTokenBootstrapNativeClientContract(adapter.native_contract).status !== "ready") {
    issues.push(issue("native_contract_not_ready", "Desktop adapter must satisfy the native token-bootstrap contract"));
  }

  evaluateStoragePolicy(adapter, issues);

  if (
    adapter.backup.cloud_sync_allowed
    || adapter.backup.roaming_profile_sync_allowed
    || adapter.backup.filesystem_backup_allowed
  ) {
    issues.push(issue("backup_or_sync_enabled", "Desktop lifecycle secrets must not sync or backup"));
  }

  if (
    adapter.telemetry.logs_secret_material
    || adapter.telemetry.crash_reports_include_secret_material
    || adapter.telemetry.clipboard_export_allowed
    || adapter.telemetry.debug_export_allowed
  ) {
    issues.push(issue("telemetry_leaks_secrets", "Telemetry, clipboard, and debug export must not expose secrets"));
  }

  for (const os of DEVICE_LIFECYCLE_DESKTOP_OSES) {
    for (const secret of SECRET_KINDS) {
      evaluateSecret(os, secret, adapter.secrets[os]?.[secret], issues);
    }
    for (const operation of REQUIRED_OPERATIONS) {
      evaluateOperation(os, operation, adapter.operations[operation]?.[os], issues);
    }
  }

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}

export function createDeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet():
  DeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet {
  const readyAdapter = createDeviceLifecycleDesktopSecureStorageLocalAuthReferenceAdapter();

  const windowsPlaintextTokenStorage = cloneAdapter(readyAdapter);
  windowsPlaintextTokenStorage.backup = {
    cloud_sync_allowed: true,
    roaming_profile_sync_allowed: true,
    filesystem_backup_allowed: true,
  };
  windowsPlaintextTokenStorage.secrets.windows!.lifecycle_auth_token = {
    ...referenceSecret("windows", "lifecycle_auth_token"),
    label: "token",
    backend: "plaintext-local-file",
    plaintext_at_rest: true,
    cloud_sync: true,
    system_backup: true,
    logs_plaintext: true,
    current_user_scoped: false,
    requires_unlocked_user_session: false,
    local_confirmation_required_before_use: false,
  };

  const exportablePrivateKeys = cloneAdapter(readyAdapter);
  exportablePrivateKeys.storage_policy = {
    ...exportablePrivateKeys.storage_policy,
    windows_dpapi_cng_nonexportable_keys_when_available: false,
    macos_secure_enclave_when_available: false,
  };
  exportablePrivateKeys.secrets.macos!.signing_private_key = {
    ...referenceSecret("macos", "signing_private_key"),
    backend: "macos-keychain",
    exportable: true,
  };
  exportablePrivateKeys.secrets.windows!.device_private_key = {
    ...referenceSecret("windows", "device_private_key"),
    backend: "windows-credential-manager",
    exportable: true,
  };

  const silentBootstrapSigning = cloneAdapter(readyAdapter);
  silentBootstrapSigning.operations.token_bootstrap_signing!.windows = {
    ...referenceOperation("windows", "token_bootstrap_signing"),
    prompt: "None",
    user_presence_required: false,
    per_use_authentication: false,
    auth_reuse_window_sec: 300,
    requires_unlocked_user_session: false,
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
  linkedDecryptWithoutContextValidation.operations.linked_device_token_decrypt!.linux = {
    ...referenceOperation("linux", "linked_device_token_decrypt"),
    uses_secret: "signing_private_key",
    binds_to_server_challenge: false,
    shows_action_account_requester_target: false,
    nonce_in_prompt_or_confirmation: false,
    decrypts_only_after_prompt_success: false,
    validates_delivery_context_before_storage: false,
    stores_token_after_decrypt_in_secure_storage: false,
  };

  const unsupportedDesktopPolicy = cloneAdapter(readyAdapter);
  unsupportedDesktopPolicy.platform = "web";
  unsupportedDesktopPolicy.native_contract.platform = "telegram-mini-app";
  unsupportedDesktopPolicy.storage_policy = {
    ...unsupportedDesktopPolicy.storage_policy,
    supported_oses: ["windows"],
    windows_credential_manager_required: false,
    linux_secret_service_libsecret_required: false,
    plaintext_file_fallback_forbidden: false,
    current_user_scope_required: false,
    auto_unlock_without_user_session_forbidden: false,
  };

  return {
    v: DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_DESKTOP_SECURE_STORAGE_LOCAL_AUTH_FIXTURE_KIND,
    ready_adapter: readyAdapter,
    negative_adapters: [
      {
        name: "desktop-windows-plaintext-token-storage",
        adapter: windowsPlaintextTokenStorage,
        expected_issue_statuses: [
          "backup_or_sync_enabled",
          "secret_label_invalid",
          "secret_backend_mismatch",
          "secret_plaintext_at_rest",
          "secret_sync_enabled",
          "secret_backup_enabled",
          "secret_logs_plaintext",
          "secret_not_current_user_scoped",
          "secret_not_session_unlock_bound",
          "secret_local_confirmation_missing",
        ],
      },
      {
        name: "desktop-exportable-private-keys",
        adapter: exportablePrivateKeys,
        expected_issue_statuses: [
          "private_key_backend_not_preferred",
          "secret_backend_mismatch",
          "secret_exportable",
          "secret_backend_mismatch",
          "secret_exportable",
        ],
      },
      {
        name: "desktop-silent-bootstrap-signing",
        adapter: silentBootstrapSigning,
        expected_issue_statuses: [
          "local_confirmation_prompt_missing",
          "user_presence_missing",
          "per_use_auth_missing",
          "auth_reuse_allowed",
          "session_unlock_missing",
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
        name: "desktop-linked-decrypt-without-context-validation",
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
      {
        name: "desktop-unsupported-platform-policy",
        adapter: unsupportedDesktopPolicy,
        expected_issue_statuses: [
          "unsupported_platform",
          "native_contract_not_ready",
          "os_support_missing",
          "os_support_missing",
          "credential_provider_missing",
          "plaintext_file_fallback_allowed",
          "current_user_scope_missing",
          "auto_unlock_without_user_session_allowed",
        ],
      },
    ],
  };
}
