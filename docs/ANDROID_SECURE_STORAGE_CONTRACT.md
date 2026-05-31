# Android Secure Storage Contract

This document defines the Android storage adapter requirements for lifecycle token bootstrap.

Current status: implemented as a test-backed contract and fixture set in `src/services/deviceLifecycleAndroidSecureStorageContract.ts`. It does not mount a public endpoint, does not create an Android app, and does not issue tokens.

## Scope

This contract is the Android-specific layer under `docs/NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md`.

It defines how an Android client must store and use:

- `lifecycle_auth_token`;
- `signing_private_key`;
- `device_private_key`.

Fresh per-use local authentication for bootstrap signing and linked-device token decrypt is defined separately in `docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md`.

## Required Android Baseline

The Android adapter must declare:

- platform: `android`;
- Android API level `23` or newer;
- provider: `AndroidKeyStore`;
- hardware-backed keys when available;
- StrongBox when available;
- private keys generated inside Android Keystore;
- private keys non-exportable.

StrongBox and hardware backing are required as "when available" preferences, not as universal device availability claims.

## Secret Storage

The lifecycle auth token must use:

```text
keystore-encrypted-secret
```

The signing and device private keys must use:

```text
keystore-generated-private-key
```

All three secret classes must:

- use scoped Phantom Android Keystore aliases;
- never be plaintext at rest;
- never be exportable;
- be excluded from cloud backup;
- be excluded from adb backup;
- never be logged in plaintext;
- require local device unlock;
- require local user authentication before use;
- use an auth validity window no longer than `300` seconds;
- be invalidated by biometric enrollment changes.

## Backup And Telemetry

The app-level Android backup policy must keep:

- `android:allowBackup` disabled for secret-bearing storage, or equivalent backup exclusion rules in place;
- cloud backup excluded;
- adb backup excluded.

Telemetry policy must ensure:

- logs never include lifecycle tokens, private keys, challenge nonces, signed envelopes, or decrypted token payloads;
- crash reports do not contain secret material;
- clipboard export of lifecycle auth tokens and private keys is forbidden;
- debug export of lifecycle auth tokens and private keys is forbidden.

## Fixtures

Versioned Android fixtures live in:

```text
tests/fixtures/android-secure-storage-adapter.v1.json
```

The fixture file contains:

- one ready Android adapter declaration;
- a weak-token-storage rejection case;
- an exportable-private-keys rejection case;
- a backup-and-telemetry-leak rejection case;
- expected typed issue statuses for each negative case.

The fixture file must stay byte-for-byte canonical with:

```text
createDeviceLifecycleAndroidSecureStorageFixtureSet()
```

Tests live in:

```text
tests/device-lifecycle-android-secure-storage-contract.test.ts
```

## Public Mount Gate

Token-bootstrap token issuance must remain disabled until the Android client:

- passes `tests/fixtures/native-token-bootstrap-client-contract.v1.json`;
- passes `tests/fixtures/android-secure-storage-adapter.v1.json`;
- passes `tests/fixtures/android-local-auth-signing-adapter.v1.json`;
- passes `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`;
- has implementation tests proving the storage adapter actually uses Android Keystore with the declared behavior;
- has local-auth tests proving lifecycle signing and linked-device decrypt require local user presence;
- has backup, logging, crash-report, clipboard, and debug-export checks for secret material.
