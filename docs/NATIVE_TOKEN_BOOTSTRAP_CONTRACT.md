# Native Token Bootstrap Contract

This document defines the client-side contract that Android, iOS, and desktop clients must satisfy before Phantom enables runtime token-bootstrap issuance. Public challenge/submit paths may exist only in disabled auth-preflight mode until this contract is satisfied.

Current status: implemented as a test-backed shared contract and evaluator in `src/services/deviceLifecycleTokenBootstrapNativeClientContract.ts`. It does not mount a public endpoint and does not issue tokens by itself.

## Scope

The contract covers only lifecycle auth token bootstrap for native clients:

- where lifecycle auth tokens and private keys are stored;
- how local user confirmation is represented in the signed bootstrap payload;
- how linked-device token delivery is surfaced without exposing plaintext tokens to the requester.

It does not replace the signed bootstrap policy, challenge store, encrypted delivery envelope, transaction service, API contract, route factory, executor, runtime wiring, or mount-state smoke check. Those pieces remain separate server-side boundaries.

## Supported Platforms

The supported native bootstrap platforms are:

- Android;
- iOS;
- desktop.

The Telegram Mini App is not considered a native bootstrap platform. It may remain a bridge client, but it must not mint or rotate app-owned lifecycle auth tokens through the native bootstrap flow.

## Secure Storage Requirements

Every native client must declare secure storage for:

- `lifecycle_auth_token`;
- `signing_private_key`;
- `device_private_key`.

Platform storage requirements:

- Android: Android Keystore-backed storage.
- iOS: Keychain-backed storage, Secure Enclave where practical.
- Desktop: OS credential vault or platform keychain, such as Windows Credential Manager or DPAPI, macOS Keychain, or Linux Secret Service/libsecret.

Required properties for all three secret classes:

- no plaintext at rest;
- non-exportable from app storage;
- no cloud sync;
- excluded from system backup;
- bound to local device unlock.

The lifecycle auth token is opaque bearer auth material. The server stores only its SHA-256 hash, but the client must still treat the plaintext token as a secret equivalent to an active native device session.

## Local Confirmation

The signed bootstrap payload already includes:

```json
"user_confirmation": {
  "kind": "native-local-auth",
  "confirmed_at": "2026-05-22T00:01:30.000Z",
  "nonce": "confirm_nonce_001"
}
```

The native-client contract requires the confirmation to be:

- performed after the server challenge is issued;
- fresh within the server policy window;
- tied to local user presence;
- backed by platform local auth where available;
- rejected when attempted remotely, in the background, or without user presence;
- signed only after local confirmation succeeds.

The following signed payload fields are mandatory for local confirmation binding:

- `payload.action`;
- `payload.account_id`;
- `payload.requester_device_id`;
- `payload.target_device_id`;
- `payload.challenge.id`;
- `payload.challenge.nonce`;
- `payload.delivery`;
- `payload.user_confirmation.kind`;
- `payload.user_confirmation.confirmed_at`;
- `payload.user_confirmation.nonce`.

Android and iOS must support `native-local-auth`. Desktop may support `native-local-auth` and `explicit-confirm`, but explicit confirmation still requires a visible local user action and cannot be remote or unattended.

## Linked-Device Delivery

For `linked-device-token-issue`, the requester device must never receive plaintext lifecycle token material.

The requester UI may only show an encrypted-delivery state. The target device must:

- receive the encrypted delivery envelope;
- validate the envelope context;
- decrypt locally with its own `device_private_key`;
- verify account/device/challenge context after decrypt;
- store the recovered lifecycle token only in secure storage;
- surface success as target-device token readiness, not as requester-visible plaintext.

The delivery context fields that must remain bound are:

- `action`;
- `account_id`;
- `requester_device_id`;
- `target_device_id`;
- `target_device_public_key`;
- `challenge.id`;
- `challenge.nonce`.

The required delivery encryption is:

```text
ECDH-P256-AES-GCM-SHA256
```

## Readiness Evaluator

The shared evaluator:

```text
evaluateDeviceLifecycleTokenBootstrapNativeClientContract(...)
```

returns `ready` only when the declared client satisfies the secure-storage, local-confirmation, and linked-device delivery requirements. Weak storage, Telegram bridge platforms, stale or unsigned confirmation fields, remote confirmation, and plaintext linked-device delivery are rejected with typed issue statuses.

Reference declarations are produced by:

```text
createDeviceLifecycleTokenBootstrapNativeClientReferenceContract(platform)
```

Tests live in:

```text
tests/device-lifecycle-token-bootstrap-native-client-contract.test.ts
```

Versioned compatibility fixtures live in:

```text
tests/fixtures/native-token-bootstrap-client-contract.v1.json
```

The fixture file contains:

- ready Android, iOS, and desktop declarations;
- negative examples for Telegram bridge bootstrap, weak storage, unbound local confirmation, and plaintext linked-device delivery;
- expected typed issue statuses for every negative example.

The fixture file must stay byte-for-byte canonical with:

```text
createDeviceLifecycleTokenBootstrapNativeClientContractFixtureSet()
```

Future native CI should load this JSON file directly and assert the same readiness and rejection outcomes before a client is allowed to use runtime token-bootstrap issuance.

Android has an additional platform-specific storage contract:

```text
docs/ANDROID_SECURE_STORAGE_CONTRACT.md
tests/fixtures/android-secure-storage-adapter.v1.json
```

That fixture must pass before an Android client can use runtime token-bootstrap issuance.

Android also has a platform-specific local-auth signing/decrypt contract:

```text
docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md
tests/fixtures/android-local-auth-signing-adapter.v1.json
```

That fixture proves the Android client will not sign token-bootstrap envelopes or decrypt linked-device token delivery without fresh per-use local user presence.

iOS has a platform-specific secure-storage and local-auth contract:

```text
docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md
tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json
```

That fixture proves the iOS client keeps lifecycle secrets in Keychain/Secure Enclave-backed storage, blocks iCloud sync/backup/migration for secret material, and requires fresh per-use LocalAuthentication before token-bootstrap signing or linked-device token decrypt.

Desktop has a platform-specific secure-storage and local-auth contract:

```text
docs/DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md
tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json
```

That fixture proves the desktop client maps lifecycle secrets to Windows Credential Manager/DPAPI-CNG, macOS Keychain/Secure Enclave where available, and Linux Secret Service/libsecret; forbids plaintext filesystem fallback; and requires fresh local confirmation before token-bootstrap signing or linked-device token decrypt.

The shared and platform fixtures are also covered by a combined pre-mount gate:

```text
docs/NATIVE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE.md
tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json
```

That gate proves the shared native client fixture and Android, iOS, and desktop platform fixtures all pass together, rejects platform/native fixture drift, and detects runtime token-bootstrap issuance references before reviewed exposure.

The public mount transition is covered by:

```text
docs/NATIVE_TOKEN_BOOTSTRAP_MOUNT_READINESS.md
tests/fixtures/native-token-bootstrap-mount-readiness.v1.json
```

That contract proves the current public route state is mounted-disabled only and blocks movement toward token issuance until route/runtime/smoke/CI/deploy/API evidence and explicit review evidence are present.

## Public Mount Gate

Token-bootstrap token issuance must remain disabled until:

- the target native client passes this contract evaluator;
- the target native client passes the versioned fixture file for its platform and negative cases;
- Android clients pass the Android secure-storage adapter fixture file;
- Android clients pass the Android local-auth signing/decrypt fixture file;
- iOS clients pass the iOS secure-storage/local-auth fixture file;
- desktop clients pass the desktop secure-storage/local-auth fixture file;
- the combined cross-platform native gate fixture passes;
- the mount-readiness fixture and check pass;
- explicit review evidence exists for native release evidence, platform secure-storage tests, platform local-auth tests, linked-device encrypted-delivery UX, token transaction review, mounted smoke plan, logging redaction, and rollback;
- platform secure storage and local confirmation have real implementation tests;
- linked-device encrypted delivery has target-device UX and storage tests;
- production smoke expectations are switched from unmounted mode to mounted auth-preflight mode;
- logs are confirmed to exclude plaintext tokens, private keys, envelope bodies, and local-confirmation nonces.
