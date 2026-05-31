# Android Local Auth Signing Contract

This document defines the Android local-auth adapter requirements for lifecycle token bootstrap signing and linked-device token delivery decryption.

Current status: implemented as a test-backed contract and fixture set in `src/services/deviceLifecycleAndroidLocalAuthSigningContract.ts`. It does not mount a public endpoint, does not create an Android app, and does not issue tokens.

## Scope

This contract sits above `docs/ANDROID_SECURE_STORAGE_CONTRACT.md`.

The secure-storage contract proves where lifecycle secrets live. This local-auth signing contract proves when Android may use those secrets:

- `signing_private_key` may sign a token-bootstrap envelope only after fresh local user presence;
- `device_private_key` may decrypt linked-device token delivery only after fresh local user presence;
- both operations must bind the server challenge and visible action/account/requester/target context.

## Required Android Baseline

The adapter must declare:

- platform: `android`;
- a ready Android secure-storage adapter;
- local-auth operations backed by Android `BiometricPrompt` or `BiometricPrompt` with device-credential fallback;
- per-use authentication with a zero-second auth validity window;
- unlocked-device requirement;
- no background, unattended, remote, or reused-auth key use.

## Token-Bootstrap Signing

The `token_bootstrap_signing` operation must:

- use `signing_private_key`;
- require local user presence before private-key use;
- require per-use local authentication;
- bind the server challenge;
- show action, account, requester device, and target device context before approval;
- include a confirmation nonce in the prompt or confirmation context;
- sign only after local auth succeeds;
- produce `native-local-auth` confirmation metadata.

This blocks silent token mint/rotation requests from background jobs, malware-controlled app flows, remote approvals, or reused prior unlock grants.

## Linked-Device Token Decrypt

The `linked_device_token_decrypt` operation must:

- use `device_private_key`;
- require local user presence before private-key use;
- require per-use local authentication;
- bind the server challenge;
- show action, account, requester device, and target device context before decrypt;
- decrypt only after local auth succeeds;
- validate delivery context before storing the token;
- store the recovered lifecycle token only in secure storage.

The requester device must still never see a linked-device plaintext lifecycle token.

## Fixtures

Versioned Android fixtures live in:

```text
tests/fixtures/android-local-auth-signing-adapter.v1.json
```

The fixture file contains:

- one ready Android local-auth signing declaration;
- a silent token-bootstrap signing rejection case;
- a linked-device decrypt-without-context-validation rejection case;
- a weak secure-storage rejection case;
- expected typed issue statuses for each negative case.

The fixture file must stay byte-for-byte canonical with:

```text
createDeviceLifecycleAndroidLocalAuthSigningFixtureSet()
```

Tests live in:

```text
tests/device-lifecycle-android-local-auth-signing-contract.test.ts
```

## Public Mount Gate

Token-bootstrap token issuance must remain disabled until the Android client:

- passes `tests/fixtures/native-token-bootstrap-client-contract.v1.json`;
- passes `tests/fixtures/android-secure-storage-adapter.v1.json`;
- passes `tests/fixtures/android-local-auth-signing-adapter.v1.json`;
- passes `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`;
- has implementation tests proving the storage adapter actually uses Android Keystore with the declared behavior;
- has implementation tests proving lifecycle signing and linked-device decrypt require fresh local user presence at key-use time;
- has backup, logging, crash-report, clipboard, and debug-export checks for secret material.
