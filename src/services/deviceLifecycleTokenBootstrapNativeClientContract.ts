import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS,
  type DeviceLifecycleTokenBootstrapUserConfirmationKind,
} from "./deviceLifecycleTokenBootstrapPolicy.js";
import { DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION } from "./deviceLifecycleTokenDeliveryEnvelope.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-client-contract-fixtures";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS = [
  "android",
  "ios",
  "desktop",
] as const;

export type DeviceLifecycleTokenBootstrapNativePlatform =
  typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS[number];

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_SECRET_KINDS = [
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
] as const;

export type DeviceLifecycleTokenBootstrapNativeSecretKind =
  typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_SECRET_KINDS[number];

export type DeviceLifecycleTokenBootstrapNativeStorageBackend =
  | "android-keystore"
  | "ios-keychain"
  | "desktop-os-credential-vault";

export interface DeviceLifecycleTokenBootstrapNativeSecretStorage {
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind;
  backend: DeviceLifecycleTokenBootstrapNativeStorageBackend;
  plaintext_at_rest: boolean;
  exportable: boolean;
  cloud_sync: boolean;
  system_backup: boolean;
  scoped_to_device_unlock: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationContract {
  supported_kinds: readonly DeviceLifecycleTokenBootstrapUserConfirmationKind[];
  max_confirmation_age_ms: number;
  challenge_bound: boolean;
  confirmation_nonce_signed: boolean;
  confirmed_at_signed: boolean;
  signs_after_confirmation: boolean;
  requires_local_user_presence: boolean;
  uses_platform_local_auth_when_available: boolean;
  rejects_remote_or_background_confirmation: boolean;
  signed_payload_fields: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLinkedDeviceDeliveryContract {
  encryption: typeof DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION;
  requester_plaintext_token: "forbidden" | "allowed";
  target_plaintext_token: "after_local_decrypt_only" | "before_decrypt";
  validates_delivery_context_fields: readonly string[];
  target_decrypts_before_token_storage: boolean;
  target_stores_token_in_secure_storage: boolean;
  requester_ui_state: "encrypted_delivery_created";
  target_ui_state: "token_ready_after_decrypt";
}

export interface DeviceLifecycleTokenBootstrapNativeClientContractDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_VERSION;
  platform: string;
  secure_storage: Partial<Record<
    DeviceLifecycleTokenBootstrapNativeSecretKind,
    DeviceLifecycleTokenBootstrapNativeSecretStorage
  >>;
  local_confirmation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationContract;
  linked_device_delivery: DeviceLifecycleTokenBootstrapNativeLinkedDeviceDeliveryContract;
}

export type DeviceLifecycleTokenBootstrapNativeClientIssueStatus =
  | "unsupported_platform"
  | "storage_missing"
  | "storage_backend_mismatch"
  | "secret_plaintext_at_rest"
  | "secret_exportable"
  | "secret_cloud_sync_enabled"
  | "secret_system_backup_enabled"
  | "storage_not_device_unlock_bound"
  | "local_confirmation_missing"
  | "local_confirmation_unsupported_kind"
  | "local_confirmation_too_old"
  | "local_confirmation_not_challenge_bound"
  | "local_confirmation_unsigned_fields"
  | "local_confirmation_not_local_user_present"
  | "local_confirmation_signing_order_invalid"
  | "remote_confirmation_allowed"
  | "linked_delivery_missing"
  | "linked_delivery_encryption_mismatch"
  | "linked_delivery_plaintext_allowed"
  | "linked_delivery_context_unbound"
  | "linked_delivery_target_decrypt_order_invalid"
  | "linked_delivery_target_storage_missing";

export interface DeviceLifecycleTokenBootstrapNativeClientIssue {
  status: DeviceLifecycleTokenBootstrapNativeClientIssueStatus;
  detail: string;
}

export type DeviceLifecycleTokenBootstrapNativeClientEvaluation =
  | { status: "ready"; issues: [] }
  | { status: "not_ready"; issues: DeviceLifecycleTokenBootstrapNativeClientIssue[] };

export interface DeviceLifecycleTokenBootstrapNativeClientNegativeFixture {
  name: string;
  contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
  expected_issue_statuses: DeviceLifecycleTokenBootstrapNativeClientIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_FIXTURE_KIND;
  ready_contracts: Record<
    DeviceLifecycleTokenBootstrapNativePlatform,
    DeviceLifecycleTokenBootstrapNativeClientContractDeclaration
  >;
  negative_contracts: DeviceLifecycleTokenBootstrapNativeClientNegativeFixture[];
}

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_LOCAL_CONFIRMATION_SIGNED_FIELDS = [
  "payload.action",
  "payload.account_id",
  "payload.requester_device_id",
  "payload.target_device_id",
  "payload.challenge.id",
  "payload.challenge.nonce",
  "payload.delivery",
  "payload.user_confirmation.kind",
  "payload.user_confirmation.confirmed_at",
  "payload.user_confirmation.nonce",
] as const;

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_DELIVERY_CONTEXT_FIELDS = [
  "action",
  "account_id",
  "requester_device_id",
  "target_device_id",
  "target_device_public_key",
  "challenge.id",
  "challenge.nonce",
] as const;

const STORAGE_BACKEND_BY_PLATFORM: Record<
  DeviceLifecycleTokenBootstrapNativePlatform,
  DeviceLifecycleTokenBootstrapNativeStorageBackend
> = {
  android: "android-keystore",
  ios: "ios-keychain",
  desktop: "desktop-os-credential-vault",
};

const CONFIRMATION_KINDS_BY_PLATFORM: Record<
  DeviceLifecycleTokenBootstrapNativePlatform,
  readonly DeviceLifecycleTokenBootstrapUserConfirmationKind[]
> = {
  android: ["native-local-auth"],
  ios: ["native-local-auth"],
  desktop: ["native-local-auth", "explicit-confirm"],
};

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(
    value as DeviceLifecycleTokenBootstrapNativePlatform,
  );
}

function missingFields(required: readonly string[], actual: readonly string[] | undefined): string[] {
  if (!actual) return [...required];
  return required.filter((field) => !actual.includes(field));
}

function issue(
  status: DeviceLifecycleTokenBootstrapNativeClientIssueStatus,
  detail: string,
): DeviceLifecycleTokenBootstrapNativeClientIssue {
  return { status, detail };
}

function referenceStorage(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
  secret: DeviceLifecycleTokenBootstrapNativeSecretKind,
): DeviceLifecycleTokenBootstrapNativeSecretStorage {
  return {
    secret,
    backend: STORAGE_BACKEND_BY_PLATFORM[platform],
    plaintext_at_rest: false,
    exportable: false,
    cloud_sync: false,
    system_backup: false,
    scoped_to_device_unlock: true,
  };
}

export function createDeviceLifecycleTokenBootstrapNativeClientReferenceContract(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeClientContractDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_VERSION,
    platform,
    secure_storage: {
      lifecycle_auth_token: referenceStorage(platform, "lifecycle_auth_token"),
      signing_private_key: referenceStorage(platform, "signing_private_key"),
      device_private_key: referenceStorage(platform, "device_private_key"),
    },
    local_confirmation: {
      supported_kinds: CONFIRMATION_KINDS_BY_PLATFORM[platform],
      max_confirmation_age_ms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS,
      challenge_bound: true,
      confirmation_nonce_signed: true,
      confirmed_at_signed: true,
      signs_after_confirmation: true,
      requires_local_user_presence: true,
      uses_platform_local_auth_when_available: true,
      rejects_remote_or_background_confirmation: true,
      signed_payload_fields: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_LOCAL_CONFIRMATION_SIGNED_FIELDS,
    },
    linked_device_delivery: {
      encryption: DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION,
      requester_plaintext_token: "forbidden",
      target_plaintext_token: "after_local_decrypt_only",
      validates_delivery_context_fields: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_DELIVERY_CONTEXT_FIELDS,
      target_decrypts_before_token_storage: true,
      target_stores_token_in_secure_storage: true,
      requester_ui_state: "encrypted_delivery_created",
      target_ui_state: "token_ready_after_decrypt",
    },
  };
}

function cloneContract(
  contract: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
): DeviceLifecycleTokenBootstrapNativeClientContractDeclaration {
  return JSON.parse(JSON.stringify(contract)) as DeviceLifecycleTokenBootstrapNativeClientContractDeclaration;
}

export function createDeviceLifecycleTokenBootstrapNativeClientContractFixtureSet():
  DeviceLifecycleTokenBootstrapNativeClientContractFixtureSet {
  const android = createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("android");
  const ios = createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("ios");
  const desktop = createDeviceLifecycleTokenBootstrapNativeClientReferenceContract("desktop");

  const bridgeWeakStorage = cloneContract(android);
  bridgeWeakStorage.platform = "telegram-mini-app";
  delete bridgeWeakStorage.secure_storage.lifecycle_auth_token;
  bridgeWeakStorage.secure_storage.signing_private_key = {
    secret: "signing_private_key",
    backend: "desktop-os-credential-vault",
    plaintext_at_rest: true,
    exportable: true,
    cloud_sync: true,
    system_backup: true,
    scoped_to_device_unlock: false,
  };

  const unboundLocalConfirmation = cloneContract(ios);
  unboundLocalConfirmation.local_confirmation = {
    ...unboundLocalConfirmation.local_confirmation,
    supported_kinds: ["explicit-confirm"],
    max_confirmation_age_ms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS + 1,
    challenge_bound: false,
    confirmation_nonce_signed: false,
    confirmed_at_signed: false,
    signs_after_confirmation: false,
    requires_local_user_presence: false,
    uses_platform_local_auth_when_available: false,
    rejects_remote_or_background_confirmation: false,
    signed_payload_fields: [
      "payload.action",
      "payload.account_id",
    ],
  };

  const plaintextLinkedDelivery = cloneContract(desktop);
  plaintextLinkedDelivery.linked_device_delivery = {
    ...plaintextLinkedDelivery.linked_device_delivery,
    requester_plaintext_token: "allowed",
    target_plaintext_token: "before_decrypt",
    validates_delivery_context_fields: [
      "action",
      "account_id",
    ],
    target_decrypts_before_token_storage: false,
    target_stores_token_in_secure_storage: false,
  };

  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_CLIENT_CONTRACT_FIXTURE_KIND,
    ready_contracts: {
      android,
      ios,
      desktop,
    },
    negative_contracts: [
      {
        name: "telegram-mini-app-weak-storage",
        contract: bridgeWeakStorage,
        expected_issue_statuses: [
          "unsupported_platform",
          "storage_missing",
          "secret_plaintext_at_rest",
          "secret_exportable",
          "secret_cloud_sync_enabled",
          "secret_system_backup_enabled",
          "storage_not_device_unlock_bound",
          "local_confirmation_unsupported_kind",
        ],
      },
      {
        name: "ios-unbound-local-confirmation",
        contract: unboundLocalConfirmation,
        expected_issue_statuses: [
          "local_confirmation_unsupported_kind",
          "local_confirmation_too_old",
          "local_confirmation_not_challenge_bound",
          "local_confirmation_unsigned_fields",
          "local_confirmation_not_local_user_present",
          "local_confirmation_signing_order_invalid",
          "remote_confirmation_allowed",
        ],
      },
      {
        name: "desktop-plaintext-linked-device-delivery",
        contract: plaintextLinkedDelivery,
        expected_issue_statuses: [
          "linked_delivery_plaintext_allowed",
          "linked_delivery_context_unbound",
          "linked_delivery_target_decrypt_order_invalid",
          "linked_delivery_target_storage_missing",
        ],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeClientContract(
  declaration: DeviceLifecycleTokenBootstrapNativeClientContractDeclaration,
): DeviceLifecycleTokenBootstrapNativeClientEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeClientIssue[] = [];
  const platform = declaration.platform;

  if (!isNativePlatform(platform)) {
    issues.push(issue("unsupported_platform", `Unsupported native platform: ${platform}`));
  }

  for (const secret of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_SECRET_KINDS) {
    const storage = declaration.secure_storage?.[secret];
    if (!storage || storage.secret !== secret) {
      issues.push(issue("storage_missing", `Missing secure storage declaration for ${secret}`));
      continue;
    }

    if (isNativePlatform(platform) && storage.backend !== STORAGE_BACKEND_BY_PLATFORM[platform]) {
      issues.push(issue(
        "storage_backend_mismatch",
        `${secret} must use ${STORAGE_BACKEND_BY_PLATFORM[platform]} on ${platform}`,
      ));
    }
    if (storage.plaintext_at_rest) {
      issues.push(issue("secret_plaintext_at_rest", `${secret} must never be plaintext at rest`));
    }
    if (storage.exportable) {
      issues.push(issue("secret_exportable", `${secret} must be non-exportable from app storage`));
    }
    if (storage.cloud_sync) {
      issues.push(issue("secret_cloud_sync_enabled", `${secret} must not sync through cloud storage`));
    }
    if (storage.system_backup) {
      issues.push(issue("secret_system_backup_enabled", `${secret} must be excluded from system backups`));
    }
    if (!storage.scoped_to_device_unlock) {
      issues.push(issue("storage_not_device_unlock_bound", `${secret} must be bound to local device unlock`));
    }
  }

  const confirmation = declaration.local_confirmation;
  if (!confirmation) {
    issues.push(issue("local_confirmation_missing", "Missing local confirmation contract"));
  } else {
    const allowedKinds = isNativePlatform(platform)
      ? CONFIRMATION_KINDS_BY_PLATFORM[platform]
      : ([] as readonly DeviceLifecycleTokenBootstrapUserConfirmationKind[]);
    const hasSupportedKind = confirmation.supported_kinds.some((kind) => allowedKinds.includes(kind));
    if (!hasSupportedKind) {
      issues.push(issue(
        "local_confirmation_unsupported_kind",
        `Local confirmation must support one of: ${allowedKinds.join(", ")}`,
      ));
    }
    if (
      !Number.isSafeInteger(confirmation.max_confirmation_age_ms)
      || confirmation.max_confirmation_age_ms <= 0
      || confirmation.max_confirmation_age_ms > DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS
    ) {
      issues.push(issue(
        "local_confirmation_too_old",
        `Local confirmation must expire within ${DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_MAX_CONFIRMATION_AGE_MS} ms`,
      ));
    }
    if (!confirmation.challenge_bound || !confirmation.confirmation_nonce_signed || !confirmation.confirmed_at_signed) {
      issues.push(issue(
        "local_confirmation_not_challenge_bound",
        "Local confirmation must bind challenge, confirmed_at, and confirmation nonce into the signed payload",
      ));
    }
    const missingConfirmationFields = missingFields(
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_LOCAL_CONFIRMATION_SIGNED_FIELDS,
      confirmation.signed_payload_fields,
    );
    if (missingConfirmationFields.length > 0) {
      issues.push(issue(
        "local_confirmation_unsigned_fields",
        `Missing signed local confirmation fields: ${missingConfirmationFields.join(", ")}`,
      ));
    }
    if (!confirmation.requires_local_user_presence || !confirmation.uses_platform_local_auth_when_available) {
      issues.push(issue(
        "local_confirmation_not_local_user_present",
        "Local confirmation must require local user presence and platform local auth where available",
      ));
    }
    if (!confirmation.signs_after_confirmation) {
      issues.push(issue(
        "local_confirmation_signing_order_invalid",
        "The bootstrap envelope must be signed only after local confirmation succeeds",
      ));
    }
    if (!confirmation.rejects_remote_or_background_confirmation) {
      issues.push(issue(
        "remote_confirmation_allowed",
        "Remote, background, or unattended confirmation must be rejected",
      ));
    }
  }

  const delivery = declaration.linked_device_delivery;
  if (!delivery) {
    issues.push(issue("linked_delivery_missing", "Missing linked-device delivery contract"));
  } else {
    if (delivery.encryption !== DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION) {
      issues.push(issue(
        "linked_delivery_encryption_mismatch",
        `Linked-device delivery must use ${DEVICE_LIFECYCLE_TOKEN_DELIVERY_ENCRYPTION}`,
      ));
    }
    if (
      delivery.requester_plaintext_token !== "forbidden"
      || delivery.target_plaintext_token !== "after_local_decrypt_only"
    ) {
      issues.push(issue(
        "linked_delivery_plaintext_allowed",
        "Requester must never see linked-device plaintext tokens",
      ));
    }
    const missingDeliveryFields = missingFields(
      DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_REQUIRED_DELIVERY_CONTEXT_FIELDS,
      delivery.validates_delivery_context_fields,
    );
    if (missingDeliveryFields.length > 0) {
      issues.push(issue(
        "linked_delivery_context_unbound",
        `Missing linked-device delivery context fields: ${missingDeliveryFields.join(", ")}`,
      ));
    }
    if (!delivery.target_decrypts_before_token_storage) {
      issues.push(issue(
        "linked_delivery_target_decrypt_order_invalid",
        "Target device must decrypt and validate before storing the lifecycle token",
      ));
    }
    if (!delivery.target_stores_token_in_secure_storage) {
      issues.push(issue(
        "linked_delivery_target_storage_missing",
        "Target device must store decrypted lifecycle tokens only in secure storage",
      ));
    }
  }

  return issues.length === 0 ? { status: "ready", issues: [] } : { status: "not_ready", issues };
}
