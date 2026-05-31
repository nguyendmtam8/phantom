import {
  createDeviceLifecycleAndroidSecureStorageReferenceAdapter,
  evaluateDeviceLifecycleAndroidSecureStorageAdapter,
  type DeviceLifecycleAndroidSecureStorageAdapterDeclaration,
} from "./deviceLifecycleAndroidSecureStorageContract.js";
import type { DeviceLifecycleTokenBootstrapUserConfirmationKind } from "./deviceLifecycleTokenBootstrapPolicy.js";

export const DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_FIXTURE_KIND =
  "device-lifecycle-android-local-auth-signing-adapter-fixtures";

export type DeviceLifecycleAndroidLocalAuthPromptKind =
  | "BiometricPrompt"
  | "BiometricPromptWithDeviceCredential";

export type DeviceLifecycleAndroidLocalAuthOperationKind =
  | "token_bootstrap_signing"
  | "linked_device_token_decrypt";

export type DeviceLifecycleAndroidLocalAuthSecretKind =
  | "signing_private_key"
  | "device_private_key";

export interface DeviceLifecycleAndroidLocalAuthOperationDeclaration {
  operation: DeviceLifecycleAndroidLocalAuthOperationKind;
  uses_secret: DeviceLifecycleAndroidLocalAuthSecretKind | string;
  prompt: DeviceLifecycleAndroidLocalAuthPromptKind | string;
  user_presence_required: boolean;
  per_use_authentication: boolean;
  auth_validity_window_sec: number;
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

export interface DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_CONTRACT_VERSION;
  platform: "android" | string;
  secure_storage_adapter: DeviceLifecycleAndroidSecureStorageAdapterDeclaration;
  operations: Partial<Record<
    DeviceLifecycleAndroidLocalAuthOperationKind,
    DeviceLifecycleAndroidLocalAuthOperationDeclaration
  >>;
}

export type DeviceLifecycleAndroidLocalAuthSigningIssueStatus =
  | "unsupported_platform"
  | "secure_storage_not_ready"
  | "operation_missing"
  | "wrong_operation_key"
  | "local_auth_prompt_missing"
  | "user_presence_missing"
  | "per_use_auth_missing"
  | "auth_window_reused"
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

export interface DeviceLifecycleAndroidLocalAuthSigningIssue {
  status: DeviceLifecycleAndroidLocalAuthSigningIssueStatus;
  detail: string;
}

export type DeviceLifecycleAndroidLocalAuthSigningEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleAndroidLocalAuthSigningIssue[] };

export interface DeviceLifecycleAndroidLocalAuthSigningNegativeFixture {
  name: string;
  adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration;
  expected_issue_statuses: DeviceLifecycleAndroidLocalAuthSigningIssueStatus[];
}

export interface DeviceLifecycleAndroidLocalAuthSigningFixtureSet {
  v: typeof DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_FIXTURE_KIND;
  ready_adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration;
  negative_adapters: DeviceLifecycleAndroidLocalAuthSigningNegativeFixture[];
}

const REQUIRED_OPERATIONS: readonly DeviceLifecycleAndroidLocalAuthOperationKind[] = [
  "token_bootstrap_signing",
  "linked_device_token_decrypt",
];

const REQUIRED_SECRET_BY_OPERATION: Record<
  DeviceLifecycleAndroidLocalAuthOperationKind,
  DeviceLifecycleAndroidLocalAuthSecretKind
> = {
  token_bootstrap_signing: "signing_private_key",
  linked_device_token_decrypt: "device_private_key",
};

const ALLOWED_PROMPTS: readonly DeviceLifecycleAndroidLocalAuthPromptKind[] = [
  "BiometricPrompt",
  "BiometricPromptWithDeviceCredential",
];

function issue(
  status: DeviceLifecycleAndroidLocalAuthSigningIssueStatus,
  detail: string,
): DeviceLifecycleAndroidLocalAuthSigningIssue {
  return { status, detail };
}

function referenceOperation(
  operation: DeviceLifecycleAndroidLocalAuthOperationKind,
): DeviceLifecycleAndroidLocalAuthOperationDeclaration {
  const base = {
    operation,
    uses_secret: REQUIRED_SECRET_BY_OPERATION[operation],
    prompt: "BiometricPromptWithDeviceCredential",
    user_presence_required: true,
    per_use_authentication: true,
    auth_validity_window_sec: 0,
    requires_unlocked_device: true,
    background_use_allowed: false,
    remote_approval_allowed: false,
    reuses_previous_auth: false,
    binds_to_server_challenge: true,
    shows_action_account_requester_target: true,
    nonce_in_prompt_or_confirmation: true,
  } satisfies DeviceLifecycleAndroidLocalAuthOperationDeclaration;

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

export function createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter():
  DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration {
  return {
    v: DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_CONTRACT_VERSION,
    platform: "android",
    secure_storage_adapter: createDeviceLifecycleAndroidSecureStorageReferenceAdapter(),
    operations: {
      token_bootstrap_signing: referenceOperation("token_bootstrap_signing"),
      linked_device_token_decrypt: referenceOperation("linked_device_token_decrypt"),
    },
  };
}

function cloneAdapter(
  adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration,
): DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration {
  return JSON.parse(JSON.stringify(adapter)) as DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration;
}

function evaluateOperation(
  operationKind: DeviceLifecycleAndroidLocalAuthOperationKind,
  operation: DeviceLifecycleAndroidLocalAuthOperationDeclaration | undefined,
  issues: DeviceLifecycleAndroidLocalAuthSigningIssue[],
): void {
  if (!operation || operation.operation !== operationKind) {
    issues.push(issue("operation_missing", `Missing Android local-auth operation ${operationKind}`));
    return;
  }

  if (operation.uses_secret !== REQUIRED_SECRET_BY_OPERATION[operationKind]) {
    issues.push(issue(
      "wrong_operation_key",
      `${operationKind} must use ${REQUIRED_SECRET_BY_OPERATION[operationKind]}`,
    ));
  }
  if (!ALLOWED_PROMPTS.includes(operation.prompt as DeviceLifecycleAndroidLocalAuthPromptKind)) {
    issues.push(issue(
      "local_auth_prompt_missing",
      `${operationKind} must use Android BiometricPrompt with device credential fallback`,
    ));
  }
  if (!operation.user_presence_required) {
    issues.push(issue("user_presence_missing", `${operationKind} must require local user presence`));
  }
  if (!operation.per_use_authentication) {
    issues.push(issue("per_use_auth_missing", `${operationKind} must require per-use authentication`));
  }
  if (
    !Number.isSafeInteger(operation.auth_validity_window_sec)
    || operation.auth_validity_window_sec !== 0
  ) {
    issues.push(issue(
      "auth_window_reused",
      `${operationKind} must use a zero-second auth validity window`,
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
        "Token-bootstrap signing must happen only after successful local auth",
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
      "Linked-device token decrypt must happen only after successful local auth",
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
      "Linked-device plaintext token must be stored in secure storage immediately after decrypt",
    ));
  }
}

export function evaluateDeviceLifecycleAndroidLocalAuthSigningAdapter(
  adapter: DeviceLifecycleAndroidLocalAuthSigningAdapterDeclaration,
): DeviceLifecycleAndroidLocalAuthSigningEvaluation {
  const issues: DeviceLifecycleAndroidLocalAuthSigningIssue[] = [];

  if (adapter.platform !== "android") {
    issues.push(issue("unsupported_platform", "Android local-auth signing adapter must declare platform android"));
  }

  if (evaluateDeviceLifecycleAndroidSecureStorageAdapter(adapter.secure_storage_adapter).status !== "ready") {
    issues.push(issue(
      "secure_storage_not_ready",
      "Android local-auth signing adapter requires a ready Android secure-storage adapter",
    ));
  }

  for (const operation of REQUIRED_OPERATIONS) {
    evaluateOperation(operation, adapter.operations[operation], issues);
  }

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}

export function createDeviceLifecycleAndroidLocalAuthSigningFixtureSet():
  DeviceLifecycleAndroidLocalAuthSigningFixtureSet {
  const readyAdapter = createDeviceLifecycleAndroidLocalAuthSigningReferenceAdapter();

  const silentBootstrapSigning = cloneAdapter(readyAdapter);
  silentBootstrapSigning.operations.token_bootstrap_signing = {
    ...referenceOperation("token_bootstrap_signing"),
    user_presence_required: false,
    per_use_authentication: false,
    auth_validity_window_sec: 300,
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

  const weakSecureStorage = cloneAdapter(readyAdapter);
  weakSecureStorage.secure_storage_adapter.keystore.private_keys_non_exportable = false;
  weakSecureStorage.secure_storage_adapter.secrets.signing_private_key = {
    ...weakSecureStorage.secure_storage_adapter.secrets.signing_private_key!,
    exportable: true,
  };

  return {
    v: DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_ANDROID_LOCAL_AUTH_SIGNING_FIXTURE_KIND,
    ready_adapter: readyAdapter,
    negative_adapters: [
      {
        name: "android-silent-bootstrap-signing",
        adapter: silentBootstrapSigning,
        expected_issue_statuses: [
          "user_presence_missing",
          "per_use_auth_missing",
          "auth_window_reused",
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
        name: "android-linked-decrypt-without-context-validation",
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
        name: "android-local-auth-with-weak-storage",
        adapter: weakSecureStorage,
        expected_issue_statuses: [
          "secure_storage_not_ready",
        ],
      },
    ],
  };
}
