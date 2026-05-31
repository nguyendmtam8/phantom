# iOS Secure Storage And Local Auth Contract

This document defines the iOS storage and local-auth adapter requirements for lifecycle token bootstrap.

Current status: implemented as a test-backed contract and fixture set in `src/services/deviceLifecycleIosSecureStorageLocalAuthContract.ts`. It does not mount a public endpoint, does not create an iOS app, and does not issue tokens.

## Scope

This contract is the iOS-specific layer under `docs/NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md`.

It defines how an iOS client must store and use:

- `lifecycle_auth_token`;
- `signing_private_key`;
- `device_private_key`.

It also defines when iOS may use those private keys:

- `signing_private_key` may sign a token-bootstrap envelope only after fresh local user presence;
- `device_private_key` may decrypt linked-device token delivery only after fresh local user presence;
- both operations must bind the server challenge and visible action/account/requester/target context.

## Required iOS Baseline

The adapter must declare:

- platform: `ios`;
- iOS major version `15` or newer;
- provider: `AppleKeychain`;
- Keychain access group scoped to the Phantom app;
- Secure Enclave for private keys when available;
- private keys generated on the device;
- private keys and fallback Keychain keys non-exportable.

Secure Enclave is required as a "when available" preference, not as a universal simulator/device availability claim.

## Secret Storage

The lifecycle auth token must use:

```text
keychain-generic-password
```

The signing and device private keys must use:

```text
secure-enclave-private-key-when-available
```

All three secret classes must:

- use scoped Phantom Keychain labels;
- use `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`;
- never be synchronizable through iCloud Keychain;
- be `ThisDeviceOnly`;
- never be plaintext at rest;
- never be exportable;
- be excluded from backup and device migration;
- never be logged in plaintext;
- require local device unlock;
- require LocalAuthentication before use.

Private keys must additionally bind key use to the current biometric set or device passcode with:

```text
biometryCurrentSetOrDevicePasscode
```

The lifecycle auth token uses:

```text
userPresence
```

## Backup, Sync, And Telemetry

The iOS adapter must ensure:

- iCloud Keychain sync is not allowed for lifecycle secrets;
- iCloud backup is not allowed for lifecycle secrets;
- device migration is not allowed for lifecycle secrets;
- logs never include lifecycle tokens, private keys, challenge nonces, signed envelopes, or decrypted token payloads;
- crash reports do not contain secret material;
- clipboard export of lifecycle auth tokens and private keys is forbidden;
- debug export of lifecycle auth tokens and private keys is forbidden.

## Token-Bootstrap Signing

The `token_bootstrap_signing` operation must:

- use `signing_private_key`;
- use LocalAuthentication through `LAContext`;
- require local user presence before private-key use;
- require per-use authentication;
- set allowable auth reuse duration to `0` seconds;
- bind the server challenge;
- show action, account, requester device, and target device context before approval;
- include a confirmation nonce in the prompt or confirmation context;
- sign only after local auth succeeds;
- produce `native-local-auth` confirmation metadata.

## Linked-Device Token Decrypt

The `linked_device_token_decrypt` operation must:

- use `device_private_key`;
- use LocalAuthentication through `LAContext`;
- require local user presence before private-key use;
- require per-use authentication;
- set allowable auth reuse duration to `0` seconds;
- bind the server challenge;
- show action, account, requester device, and target device context before decrypt;
- decrypt only after local auth succeeds;
- validate delivery context before storing the token;
- store the recovered lifecycle token only in Keychain-backed secure storage.

The requester device must still never see a linked-device plaintext lifecycle token.

## Fixtures

Versioned iOS fixtures live in:

```text
tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json
```

The fixture file contains:

- one ready iOS secure-storage/local-auth declaration;
- an iCloud-synced token storage rejection case;
- an exportable private-key rejection case;
- a silent token-bootstrap signing rejection case;
- a linked-device decrypt-without-context-validation rejection case;
- expected typed issue statuses for each negative case.

The fixture file must stay byte-for-byte canonical with:

```text
createDeviceLifecycleIosSecureStorageLocalAuthFixtureSet()
```

Tests live in:

```text
tests/device-lifecycle-ios-secure-storage-local-auth-contract.test.ts
```

## Public Mount Gate

Token-bootstrap token issuance must remain disabled until the iOS client:

- passes `tests/fixtures/native-token-bootstrap-client-contract.v1.json`;
- passes `tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json`;
- passes `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`;
- has implementation tests proving Keychain/Secure Enclave behavior with the declared access-control policy;
- has implementation tests proving lifecycle signing and linked-device decrypt require fresh local user presence at key-use time;
- has backup, sync, logging, crash-report, clipboard, and debug-export checks for secret material.
