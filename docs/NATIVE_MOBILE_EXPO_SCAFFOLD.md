# Native Mobile Expo Scaffold

This document pins the first checked Android/iOS application scaffold.

Marker: `native-mobile-expo-scaffold-contract`

## Decision

The first shared mobile client scaffold uses `expo_react_native_expo_router`.
The iteration policy is `expo_go_first_before_dev_client`: start with Expo Go
for the shell and move to a dev client only after secure storage, media capture,
and native modules require it.
The current Expo Go compatibility target is SDK 54, so the mobile package pins
the Expo, Expo Constants, React, React DOM, React Native, Expo Router, Expo
Linking, SecureStore, and TypeScript versions that are checked by the scaffold
contract.

The scaffold lives in:

```text
apps/mobile
```

## Required Files

- `apps/mobile/package.json`
- `apps/mobile/package-lock.json`
- `apps/mobile/.easignore`
- `apps/mobile/eas.json`
- `apps/mobile/app.json`
- `apps/mobile/metro.config.js`
- `apps/mobile/tsconfig.json`
- `apps/mobile/app/_layout.tsx`
- `apps/mobile/app/index.tsx`
- `apps/mobile/app/diagnostics.tsx`
- `apps/mobile/app/contacts.tsx`
- `apps/mobile/app/contact-detail.tsx`
- `apps/mobile/app/identity.tsx`
- `apps/mobile/app/onboarding.tsx`
- `apps/mobile/app/session.tsx`
- `apps/mobile/app/security.tsx`
- `apps/mobile/app/smoke-checklist.tsx`
- `apps/mobile/src/contracts/native-security-boundary.ts`
- `apps/mobile/src/features/call-readiness.ts`
- `apps/mobile/src/features/contact-session-list.ts`
- `apps/mobile/src/features/contact-to-session-navigation.ts`
- `apps/mobile/src/features/contact-verification-detail.ts`
- `apps/mobile/src/features/dev-client-readiness.ts`
- `apps/mobile/src/features/device-identity-profile.ts`
- `apps/mobile/src/features/device-trust-readiness.ts`
- `apps/mobile/src/features/expo-go-smoke-checklist.ts`
- `apps/mobile/src/features/first-run-checklist.ts`
- `apps/mobile/src/features/identity-onboarding.ts`
- `apps/mobile/src/features/local-confirmation-readiness.ts`
- `apps/mobile/src/features/message-composer-readiness.ts`
- `apps/mobile/src/features/native-android-development-build-preflight.ts`
- `apps/mobile/src/features/native-android-eas-build-handoff.ts`
- `apps/mobile/src/features/native-android-build-evidence-template.ts`
- `apps/mobile/src/features/native-dev-client-build-evidence-review.ts`
- `apps/mobile/src/features/native-dev-client-build-gate.ts`
- `apps/mobile/src/features/native-dev-client-eas-build-plan.ts`
- `apps/mobile/src/features/native-dev-client-runtime-launch-readiness.ts`
- `apps/mobile/src/features/native-dev-client-runtime-smoke-readiness.ts`
- `apps/mobile/src/features/native-dev-client-runtime-smoke-evidence-review.ts`
- `apps/mobile/src/features/native-dev-client-runtime-smoke-enablement-gate.ts`
- `apps/mobile/src/features/native-media-permission-proof.ts`
- `apps/mobile/src/features/native-proof-checklist.ts`
- `apps/mobile/src/features/native-proof-platform-matrix.ts`
- `apps/mobile/src/features/native-proof-review-gate.ts`
- `apps/mobile/src/features/native-local-auth-proof.ts`
- `apps/mobile/src/features/native-protocol-vector-runner.ts`
- `apps/mobile/src/features/native-secure-storage-proof.ts`
- `apps/mobile/src/features/registration-intent-readiness.ts`
- `apps/mobile/src/features/security-center.ts`
- `apps/mobile/src/features/secure-storage-readiness.ts`
- `apps/mobile/src/features/session-intent-contract.ts`
- `apps/mobile/src/features/session-lifecycle-readiness.ts`
- `apps/mobile/src/features/session-shell.ts`
- `apps/mobile/src/platform/secure-storage-preview.ts`
- `apps/mobile/src/ui/shell.tsx`

## Security Boundary

The mobile scaffold is a shell only. It must preserve:

- `shared_protocol_vectors_required`
- `native_security_boundary_required`
- `forbidden_until_native_registration_enablement`
- no Telegram identity dependency
- no plaintext messages
- no plaintext attachments
- no token issuance
- no private-key export
- no production release
- mobile package lock and typecheck gates
- explicit Expo Go start scripts
- Expo Go SDK 54 compatibility pins
- React DOM pinned to the same React 19.1.0 line so clean npm installs do not drift to a newer peer version
- Expo SecureStore preview facade with non-secret probe data only
- structured `app.json`, `metro.config.js`, and `eas.json` checks for the Phantom app identifiers, Expo plugins, Expo Metro config extension, remote app version source, internal development profile, Android APK artifact, and iOS device build target
- local identity onboarding state machine without transport or production secret handling
- local session shell state machine without session, message, attachment, or call transport
- local session chat/call UX shell with overview, chat, and call surfaces only
- local contact/session list preview with trust blockers and no network sync
- local contact-to-session navigation preview with local refs only, visible blockers, and no server ids
- local contact verification detail preview with seen-only warning review and no trust mutation
- local dev-client readiness preview that plans Android/iOS development profiles and native probes without starting builds
- local dev-client smoke gate derived from Expo Go route evidence before dev-client planning can be considered ready
- local dev-client EAS profile plan with development profile declared, no build/start scripts, and `expo-dev-client` allowed only through the Android development build preflight
- local native dev-client build gate that combines development profile planning and native proof review while dependency install, EAS build, dev-client start script, native build start, native code execution, network, prompts, tokens, media capture, and production stay disabled
- local Android development build preflight that permits the reviewed `expo-dev-client` dependency boundary for Android development APK preparation only while EAS command execution, app-side package mutation, build scripts, install, launch, native runtime, network, tokens, media capture, and production stay disabled
- local Android EAS build handoff review that displays fresh local checks, EAS account check, optional project binding, mobile audit, and the reviewed Android development APK command while EAS command execution, command copy, source upload, project binding, app install, dev-client launch, native runtime, network, tokens, media capture, and production stay disabled in the app
- local Android build evidence template that accepts metadata refs only after an approved EAS build and rejects APK paths, download URLs, build logs, signing material, env data, tokens, secrets, production profiles, install, dev-client launch, native runtime, network, token issuance, media capture, and production
- local device identity profile preview with device label, local refs, public identity preview, verification preview, and no key generation
- local device trust readiness preview with explicit verification gates and trust writes blocked
- local first-run checklist preview with onboarding, contacts, verification, session, and security readiness
- local Expo Go smoke checklist preview with route-by-route manual checks and blocked runtime gates
- local Expo Go smoke evidence preview with volatile route evidence, blocked-gate confirmation, no persistence, no export, and no screenshot capture
- local confirmation readiness preview with user-presence planning, freshness planning, and background/remote rejection
- local call readiness preview with microphone/camera, DTLS-SRTP, SAS, TURN, SDP, ICE, media, and transport gates blocked
- local message composer readiness preview with encrypted draft, attachment placeholder, and send blockers
- local native proof checklist preview for the future dev-client smoke gate, EAS profile, secure-storage, local-auth, media, and protocol proof rows while builds remain inert
- local native proof platform matrix preview that splits future Android/iOS storage, local-auth, media-permission, and shared-protocol proof rows into detailed local evidence points while builds, prompts, evidence export, and persistence remain inert
- local native protocol vector runner preview that pins Android/iOS runner coverage to the canonical protocol-vector groups while harness execution, fixture reads, network, tokens, private material, plaintext sends, export, and production mutation remain inert
- local native secure-storage proof preview that pins Android Keystore and iOS Keychain/Secure Enclave evidence to checked Phase A contracts while native storage access, canary writes, secret writes, token storage, private-key generation, local-auth prompts, export, and persistence remain inert
- local native local-auth proof preview that pins Android BiometricPrompt and iOS LocalAuthentication evidence to checked Phase A contracts while native prompts, signing, linked-device decrypt, private-key access, result persistence, export, network, token bootstrap, token issuance, and production remain inert
- local native media permission proof preview that pins Android/iOS camera and microphone proof rows to Phase A call-verification surfaces while permission prompts, media capture, local media streams, WebRTC peer connections, TURN, SDP, ICE, call transport, export, network, auth refresh, tokens, plaintext sends, and production remain inert
- local native proof review gate derived from checklist, Android/iOS evidence, secure-storage proof, local-auth proof, media permission proof, and protocol-vector runner coverage that may allow planning evidence only while development-client build start remains disabled
- local registration intent readiness preview with public refs, local confirmation binding, and dispatch blocked
- local session intent contract preview with create, join, invite, leave, end, and cleanup payload shape while dispatch stays blocked
- local session lifecycle readiness preview with create, join, leave, end, invite, and cleanup planning while server mutation and transport stay blocked
- local security center with disabled token-bootstrap, redacted diagnostics preview, and production blockers
- local secure-storage readiness preview with container planning, required local presence, and secret writes blocked
- Mini App styled product home with active-session/empty-state layout, primary session/contact/identity flow, and diagnostics separated from the main user surface
- local diagnostics gate surface with raw runtime gates, first-run review, app-area links, and smoke checklist access
- mobile visual QA shell primitives with summary strips, section headers, status pills, flow steps, grouped action clusters, compact first-run actions, and explicit route-button touch affordances on the primary Expo Go routes

Runtime network registration remains disabled until the checked native
registration enablement gate and runtime route skeleton are explicitly advanced.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-mobile-expo-scaffold-contract.v1.json
```

The release gate is:

```text
npm run check:native-mobile-expo-scaffold-contract
```

The full project verification also runs:

```text
npm run check:native-mobile-expo-typecheck
npm run check:native-android-development-build-readiness
npm run check:native-android-eas-upload-hygiene
npm run check:native-android-eas-build-handoff
npm run check:native-android-build-evidence-template
```

This gate checks scaffold files, Expo Router route structure, the local security
boundary, package dependencies, docs/verify wiring, and forbidden source
markers such as Telegram auth artifacts, plaintext token return, private-key
material, runtime registration enablement, and route mounting.

Mobile dependency audit should be run directly from `apps/mobile`:

```text
npm audit --omit=dev
```

## Android Development Build Preflight

The first Android APK path is a development build, not a production release.
The checked preflight permits only the `expo-dev-client` dependency boundary
needed by the existing `development` EAS profile:

```text
npx expo install expo-dev-client --npm
```

The Android build command remains an operator-run command outside the app UI:

```text
eas build -p android --profile development
```

The scaffold contract parses `apps/mobile/app.json` and `apps/mobile/eas.json`
as JSON and requires `apps/mobile/metro.config.js` to extend `expo/metro-config`.
It rejects drift away from `space.aeternia.phantom`, the required Expo
Router/SecureStore plugins, `cli.appVersionSource: remote`, the internal
`development` channel, Android `buildType: apk`, or the iOS device-build target.

The native Android development build readiness gate is:

```text
npm run check:native-android-development-build-readiness
```

It is intentionally local-only. It checks the mobile package pins, lockfile,
Metro config, app identifiers, plugins, EAS development APK profile, and absence
of package scripts that would run EAS, prebuild, Gradle, or APK install. It may
warn when `extra.eas.projectId` is not bound locally, because binding the project
and starting `eas build -p android --profile development` uploads project
metadata/source to Expo and requires explicit operator approval.

The EAS upload hygiene gate is:

```text
npm run check:native-android-eas-upload-hygiene
```

It requires `apps/mobile/.easignore` to exclude local dependency folders, Expo
runtime state, temp folders, env files, private keys, signing files, Firebase
config, logs, build outputs, generated native folders, and packaged APK/AAB/IPA
artifacts. It also scans the mobile upload context, excluding ignored local
folders, and fails if sensitive files such as `.env`, keystores, provisioning
profiles, Firebase config, logs, APKs, AABs, or IPAs are present before an
approved external EAS upload/build.

The mobile app must not add package scripts that run `eas build` or
`expo start --dev-client`. The Security route may display the dependency and
build commands for review, but it must not copy/run commands, install an APK,
launch the dev client, enable native runtime, enable network transport, issue
tokens, access private-key material, start media capture, or target production.

## Android EAS Build Handoff

The local handoff command is:

```text
npm run prepare:native-android-eas-build-handoff
```

The matching gate is:

```text
npm run check:native-android-eas-build-handoff
```

The handoff is local-only. It composes the native Android development build
readiness gate and the EAS upload hygiene gate, prints the working directory,
fresh local checks, EAS account check, optional project binding step, and the
reviewed Android development APK command:

```text
npx eas-cli@latest build -p android --profile development --non-interactive --no-wait
```

It does not run EAS, does not bind the project, does not upload source, does
not create package scripts, does not start Metro, does not install an APK, and
does not launch the dev client. EAS project binding and cloud build are
external network/upload actions and require explicit operator approval after a
fresh `npm run verify`, mobile upload hygiene check, and mobile dependency
audit.

The Security route also mirrors this boundary as a local-only Android EAS Build
Handoff panel. It may display the readiness, upload hygiene, handoff, mobile
audit, account check, project binding, and build commands for review only. It
must not copy commands, execute commands, upload source, bind the EAS project,
install APKs, launch the dev client, enable native runtime, enable network,
issue tokens, start media capture, or mark production ready.

## Android Build Evidence Template

After an explicitly approved EAS Android development build exists, the local
evidence template defines what may be reviewed next:

```text
npm run prepare:native-android-build-evidence-template
```

The matching gate is:

```text
npm run check:native-android-build-evidence-template
```

The template is metadata-only. It accepts redacted refs for EAS build id,
project id, artifact metadata hash, signed artifact metadata, development
profile match, Android application id match, no-production-channel review, and
closed runtime gates. It rejects APK/AAB/IPA paths, download URLs, build logs,
keystores, signing keys, private keys, env data, credentials, Firebase config,
tokens, raw auth material, production profile/channel drift, install steps,
dev-client launch, native runtime, network, token issuance, media capture, and
production readiness.

The template does not import the APK, persist artifact paths, upload logs,
install the app, start Metro, launch the dev client, or issue native auth
tokens. It exists so a completed external build can be reviewed through safe
metadata without pulling build artifacts or secrets into the repository.

The Security route mirrors this as a local-only Android Build Evidence Template
panel. It may show required checks, required metadata refs, forbidden evidence
fields, and closed runtime gates, but it must not accept files, URLs, build
logs, installs, launches, network access, tokens, media capture, or production.

## Expo Go Preview

Run the local preview from `apps/mobile`:

```text
npm run start:expo-go
```

Use the current Expo Go app for SDK 54. If Expo Go reports that the project is
SDK 53 or otherwise incompatible, update the mobile dependency pins and scaffold
contract together instead of installing an older Expo Go client.

If the phone cannot reach the computer over LAN, use the tunnel script:

```text
npm run start:expo-go:tunnel
```

The Expo Go preview currently includes a product-first messenger home plus
local-only Contacts, Identity, Onboarding, Session, Security, Diagnostics, and
Smoke Checklist screens. The root screen must open as the user-facing Phantom
messenger surface first: brand/status top bar, primary secure-session and
contacts actions, Active Sessions, Quick Actions into Session, Contacts,
Identity, and Onboarding, plus a compact Security summary. Raw first-run gates
and developer-only blockers belong on `/diagnostics`, where the local first-run
path covers identity, onboarding, contacts, verification, session, and security
readiness.
Checklist review actions must not enable native registration, network access,
message/call transport, token issuance, or production readiness.

Primary routes must use compact visual QA primitives such as summary strips,
section headers, status pills, flow steps, grouped action clusters, and clear
route-button touch affordances so the app reads as a coherent product flow
instead of an unstructured debug table. Repeated first-run actions should use
compact action controls rather than tall debug-style cards. These primitives
are presentational only; they must not hide blockers or change any
native registration, trust, session, message, call, storage, or network gate.
Contact Detail, Identity, Onboarding, and Security must also open with a local
product card and compact primary actions before their detailed gate facts, so
phone testers see the verification, device profile, setup, and security-center
surfaces before raw contract data.
The Diagnostics route is the exception: it intentionally exposes the raw gate
surface, first-run review, App Areas links, and Smoke Checklist access so phone
testing remains possible without making the product home look like a debug
panel.
Mini App feature parity is tracked in
`docs/NATIVE_MOBILE_MINI_APP_PARITY_PLAN.md` and
`apps/mobile/src/features/mini-app-parity-map.ts`. The first native parity
slice is Home -> create/join intent -> local chat shell -> encrypted draft
staging with transport blockers still visible.
The manual route/layout pass is tracked in
`docs/NATIVE_MOBILE_EXPO_GO_SMOKE_CHECKLIST.md` and the
`native-mobile-expo-go-smoke-checklist` marker must stay documented while Expo
Go is the preview client. The app also exposes `/smoke-checklist` as a
local-only checklist route so phone testing can be run from inside Expo Go
without copying instructions into the app. The route also exposes volatile
Phone Smoke Evidence rows that can be loaded, opened, blocked-gate confirmed,
and visually passed in memory only. That evidence must not be persisted,
exported, screenshot-captured by the app, uploaded, or used to enable network,
native registration, token issuance, message/call transport, private-key
material access, or production readiness.

The Onboarding screen is a local state machine for secure
storage, local confirmation, public intent preparation, and blocked-until-gate
status. It must keep a compact Onboarding Flow above detailed local
confirmation and registration-intent readiness data so storage, user presence,
and public intent sequencing remain clear on phone screens. It must not perform
transport, issue tokens, create production secret material, or mutate server
state.

The Onboarding screen also hosts local confirmation readiness. It can prepare
user-presence prompt copy, fresh confirmation reference planning, background
attempt rejection, and remote-trigger rejection. It must not show a system
biometric prompt, sign requests, enable token-bootstrap, create registration
requests, enable network access, or mark the app production-ready until the
matching checked native local-auth and registration gates advance.

The Onboarding screen also hosts local registration intent readiness. It can
prepare account, device, public identity, and local-confirmation binding refs
for a future registration intent. It must not dispatch registration requests,
issue tokens, mutate server state, consume Telegram auth, export raw
identifiers, enable network access, or mark the app production-ready until the
checked native registration enablement gate advances.

The Security screen can run a SecureStore preview probe that writes and clears a
non-secret canary value only. It must not store lifecycle tokens, private keys,
registration credentials, message plaintext, attachment plaintext, or
diagnostics payloads until the matching checked native gates advance.

The Security screen also hosts the local security center. It can show local
device posture, disabled token-bootstrap state, metadata-only redacted
diagnostics preview, and production blockers. It must not issue lifecycle
tokens, enable runtime registration, expose private-key material, reveal raw
identifiers, export diagnostics, enable network access, or mark the native app
production-ready.

The Security screen also hosts local secure-storage readiness. It can prepare a
container plan for device state, lifecycle session state, identity key
references, and signing key references. It must keep a compact Security Flow
above detailed posture data, keep SecureStore probe and local presence blockers
visible, and must not write production secrets, store lifecycle secrets, store
key material, persist raw identifiers, or enable network access until the
matching checked native storage and registration gates advance.

The Security screen also hosts local dev-client readiness. It can plan Android
and iOS development profiles plus future secure-storage, local-auth, and media
native probes after Expo Go phone smoke, but it must not start EAS/local builds,
execute native code, enable native registration, issue tokens, expose private
key material, enable network access, start media capture, or mark production
release ready.

The mobile package now includes `apps/mobile/eas.json` with a declared
`development` profile for the future development client. The checked Android
preflight may prepare `expo-dev-client` as a package dependency for Android APK
builds, but the mobile package must not add `eas build` scripts or
`expo start --dev-client` scripts until the matching runtime gate is advanced.

The Security screen also hosts a local Native Proof Checklist. It can list and
mark future proof rows for Expo Go smoke gate review, EAS profile review,
secure-storage native probe planning, local-auth native probe planning, media
permission probe planning, and protocol boundary review. It must not start
dependency installation from the app UI, enable EAS build scripts, enable
`expo start --dev-client`, start native builds, execute native code, enable native registration, issue
tokens, expose private key material, enable network access, start media capture,
or mark production release ready.

The Security screen also hosts a local Native Proof Platform Matrix. It can list
Android and iOS proof rows for Android Keystore, iOS Keychain/Secure Enclave,
Android BiometricPrompt, iOS LocalAuthentication, camera/microphone permission
proofs, and the shared protocol boundary. Each row can expose detailed local
evidence points such as Android Keystore non-secret canary, non-exportable key
reference, Android BiometricPrompt background rejection, Android camera and
microphone prompt planning, Android shared protocol vector device-runner
planning, iOS Keychain non-secret canary, iOS Keychain access-control planning,
iOS LocalAuthentication background rejection, iOS camera and microphone prompt
planning, and iOS shared protocol vector device-runner planning. It can mark
rows and evidence as planned only. It must not start dependency installation
from the app UI, enable EAS build scripts, enable `expo start --dev-client`, start native builds,
execute native code, open native permission prompts, show local-auth prompts,
write storage secrets, persist evidence, export diagnostics, enable native
registration, issue tokens, expose private key material, enable network access,
start media capture, or mark production release ready.

The Security screen also hosts a local Native Protocol Vector Runner preview.
It can load Android and iOS runner rows for the canonical
`tests/fixtures/protocol-vectors.v1.json` groups: identity fingerprints,
identity safety number, identity QR verification, device lifecycle signed
event, message plaintext envelope, message ciphertext AAD, attachment
ciphertext AAD, and call SAS. It can mark platform runner coverage as planned
only. It must not invoke Kotlin/Swift harnesses, read fixture files from the
device, persist evidence, export diagnostics, refresh auth, issue tokens,
access private material, send plaintext messages or attachments, enable network
access, or perform production mutation.

The Security screen also hosts a local Native Secure Storage Proof preview. It
can load Android Keystore and iOS Keychain/Secure Enclave proof rows tied to
`docs/ANDROID_SECURE_STORAGE_CONTRACT.md`,
`docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md`,
`tests/fixtures/android-secure-storage-adapter.v1.json`,
`tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json`, and the Phase A
Kotlin/Swift boundary source refs. It can mark fixture refs, boundary source
refs, non-secret canary plans, non-exportable/access-control key plans, and
backup/sync exclusion plans as planned only. It must not invoke native storage
adapters, execute Kotlin/Swift source, access Android Keystore or iOS Keychain,
write non-secret canaries, write storage secrets, store lifecycle tokens,
generate private keys, expose private key material, show local-auth prompts,
persist evidence, export diagnostics, enable network access, allow plaintext at
rest, allow cloud backup, issue tokens, or mark production ready.

The Security screen also hosts a local Native Local Auth Proof preview. It can
load Android BiometricPrompt and iOS LocalAuthentication proof rows tied to
`docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md`,
`docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md`,
`tests/fixtures/android-local-auth-signing-adapter.v1.json`,
`tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json`, and the Phase A
Kotlin/Swift local-confirmation source refs. It can mark fixture refs, source
refs, user-presence prompt plans, background rejection plans, signing-after-
local-auth plans, and linked-device decrypt-after-local-auth plans as planned
only. It must not show native local-auth prompts, invoke native local-auth
runtime, execute Kotlin/Swift source, sign after local auth, decrypt linked-
device material, expose private key material, persist local-auth results,
persist evidence, export diagnostics, enable network access, enable token
bootstrap, issue tokens, allow background or remote triggers, or mark
production ready.

The Security screen also hosts a local Native Media Permission Proof preview. It
can load Android and iOS camera/microphone proof rows tied to
`native/shared/app-shell/nativeCallVerificationSurface.mjs`,
`native/android/app-shell/phantomAndroidCallVerificationSurface.mjs`,
`native/ios/app-shell/phantomIosCallVerificationSurface.mjs`,
`native/android/app-shell/PhantomCallVerificationSurface.kt`,
`native/ios/app-shell/PhantomCallVerificationSurface.swift`,
`src/shared/callVerificationProtocolCore.ts`, and
`tests/fixtures/protocol-vectors.v1.json`. It can mark call-verification
surface refs, camera and microphone permission prompt plans, media-capture
blocker plans, TURN/SDP/ICE disabled plans, and relay-only call mode plans as
planned only. It must not show native permission prompts, start camera or
microphone capture, create local media streams, create WebRTC peer connections,
enable call transport, fetch TURN credentials, exchange SDP or ICE, execute
native source, persist evidence, export diagnostics, enable network access,
refresh auth, issue tokens, expose private key material, send plaintext
messages or attachments, or mark production ready.

The Security screen also hosts a derived Native Proof Review Gate. It can report
whether the Native Proof Checklist, Android/iOS platform evidence, Native Secure
Storage Proof rows, Native Local Auth Proof rows, Native Media Permission Proof
rows, and protocol vector runner groups are fully planned. A fully planned
review gate may allow planning
evidence only. It must not start dependency installation from the app UI,
enable EAS build scripts, enable `expo start --dev-client`,
start native builds, execute native code, open native permission prompts, show
local-auth prompts, write storage secrets, persist evidence, export diagnostics,
enable native registration, issue tokens, expose private key material, enable
network access, start media capture, or mark production release ready.

The Security screen also hosts a local Native Dev Client Build Gate. It can
combine the dev-client readiness plan, Android/iOS development profile planning,
secure-storage proof, local-auth proof, media permission proof, and protocol
vector proof into build-planning readiness only. It must not start dependency
installation from the app UI, enable EAS build scripts, enable `expo start --dev-client`,
start native builds, execute native code, open native permission prompts, show
local-auth prompts, write storage secrets, persist evidence, export diagnostics,
enable native registration, issue tokens, expose private key material, enable
network access, start media capture, or mark production release ready.

The Security screen also hosts a local Native Dev Client EAS Build Plan. It can
show inert Android and iOS development build command rows for review after the
Native Dev Client Build Gate is planning-ready. It must not copy or execute
commands, mutate packages from the app UI, enable EAS build scripts,
enable `expo start --dev-client`, start local or cloud builds, submit builds,
install builds on devices, execute native runtime code, open native prompts,
write storage secrets, persist evidence, export diagnostics, enable native
registration, issue tokens, expose private key material, enable network access,
start media capture, or mark production release ready.

The Security screen also hosts a local Native Dev Client Build Evidence Review.
It can show display-only Android APK and iOS IPA metadata review rows after the
Native Dev Client EAS Build Plan is planning-ready. It must not import artifact
paths, read or upload build logs, persist evidence, install builds on devices,
launch a dev client, launch through QR codes, execute native runtime code, copy
or run EAS commands, mutate packages from the app UI, enable EAS or
dev-client scripts, open native prompts, write storage secrets, enable native
registration, issue tokens, expose private key material, enable network access,
start media capture, or mark production release ready.

The Security screen also hosts a local Native Dev Client Runtime Launch
Readiness review. It can show display-only Android/iOS launch prerequisite rows
for installed-build refs, Metro development-server URL refs, QR launch refs, and
manual URL launch refs after build evidence review is ready. It must not install
apps, start Metro, launch a dev client, launch QR or manual URLs, execute native
runtime code, enable network access, enable message or call transport, issue
tokens, expose private key material, start media capture, persist evidence,
export diagnostics, mutate packages, enable EAS or dev-client scripts, or mark
production release ready.

The Security screen also hosts a local Native Dev Client Runtime Smoke Readiness
review. It can show display-only Android/iOS route smoke refs, blocker refs, and
protocol-boundary refs after runtime launch readiness is ready. It must not run
runtime smoke, persist smoke evidence, capture screenshots, read device logs,
install apps, start Metro, launch a dev client, execute native runtime code,
enable network access, enable message or call transport, issue tokens, expose
private key material, start media capture, mutate packages, enable EAS or
dev-client scripts, or mark production release ready.

The Security screen also hosts a local Native Dev Client Runtime Smoke Evidence
Review. It can show display-only Android/iOS route-outcome refs, blocker-outcome
refs, protocol-boundary outcome refs, and redaction refs after runtime smoke
readiness is ready. It must not collect smoke evidence, persist evidence, capture
screenshots, read device logs or crash reports, import route/blocker/protocol
outcomes, install apps, start Metro, launch a dev client, execute native runtime
code, enable network access, enable message or call transport, issue tokens,
expose private key material, start media capture, mutate packages, export
diagnostics, enable EAS or dev-client scripts, or mark production release ready.

The Security screen also hosts a local Native Dev Client Runtime Smoke
Enablement Gate. It can show display-only Android/iOS manual enablement refs for
operator approval, fresh runtime-smoke evidence review, fresh `npm run verify`,
fresh `npm audit --omit=dev`, deploy-artifact checks, rollback review, and
no-production-target review after runtime smoke evidence review is ready. It must
not enable runtime smoke, execute smoke, collect or persist evidence, install
apps, start Metro, launch a dev client, execute native runtime code, enable
network access, enable message or call transport, issue tokens, expose private
key material, start media capture, mutate packages, export diagnostics, enable
EAS or dev-client scripts, or mark production release ready.

The Smoke Checklist screen also derives a local Dev Client Gate from Phone
Smoke Evidence. The gate can report readiness for development-client planning
only after every route evidence row is visually passed and blocked runtime gates
are confirmed. It still must not start development builds, execute native code,
enable native registration, issue tokens, expose private key material, enable
network access, start media capture, persist evidence, export diagnostics,
capture screenshots, or mark production release ready.

The preview must not perform native registration, token issuance, message
sending, attachment upload, or call setup until the matching checked native
gates advance.

The Contacts screen can load local-only contact/recent-session preview rows and
surface verified-required and unresolved-warning send blockers. It must not
sync contacts, expose server user ids, consume Telegram identity, mutate trust
state on the server, send messages, or clear warnings outside explicit local
preview actions. The Contacts screen should read like the Mini App contact list
first: empty state, local contact cards, avatar initials, unread count, compact
blocker status, and visible verification/session handoff actions. It also hosts
contact-to-session navigation planning. It must keep a compact Contacts Flow
and Safety Gates below the product list so local row loading, trust-state
selection, and handoff refs remain clear on phone screens. It can bind a
selected local contact ref to local detail and session refs while keeping
server ids hidden, trust mutation disabled, session intent dispatch disabled,
REST/WebSocket transport disabled, and network access disabled.

The Contact Detail screen can display a local safety-number preview, a
`phantom-idv1` QR placeholder, blocker reasons, and warning review state. Marking
a warning as seen or confirming local review must not resolve the warning, mark
trust verified, mutate server lifecycle state, expose raw identifiers, or enable
network access. It must keep a compact Verification Flow above detailed
readiness data so safety-number inspection, seen-only warning review, and local
session handoff remain clear on phone screens. The Contact Detail screen can
open the local Session shell only as a preview handoff with local refs and
blocker state; it must not dispatch session intents, mutate trust, expose server
ids, or enable REST/WebSocket transport.

The Contact Detail screen also hosts local device trust readiness. It can
prepare safety-number match, QR scan placeholder, explicit trust-write gate,
and warning-resolution gate state. It must not perform silent trust updates,
write trust records, resolve warnings, mutate server state, expose raw
identifiers, enable network access, or mark the app production-ready until the
checked native verification and warning-resolution gates advance.

The Identity screen hosts local device identity profile readiness. It can
prepare a device-label surface, local device refs, public identity preview, and
verification preview while keeping key generation, private-key material access,
token issuance, native registration, network access, and production readiness
disabled until the checked native secure-storage, local-confirmation, and
registration gates advance. The profile readiness surface must keep these
blockers as compact status chips, not a long raw-boolean debug list.

The Session screen can prepare local create/join pending intents and reveal an
encrypted-only composer shell. It opens with Mini App parity setup controls for
session type, TTL, participant count, and verified-required mode before local
confirmation. After local confirmation it can switch between Overview, Chat,
and Call preview surfaces. The Overview surface must keep a compact Session
Flow before detailed gates so the primary phone layout remains scannable
without hiding blockers. The Chat surface should visually resemble the Mini App
chat with a participant header, E2E status, local message bubbles, and a
composer box before the technical readiness fields. It can stage local drafts
only; it must not send, relay, persist production message content, or upload
attachments. The Chat surface also hosts the local message composer readiness
preview: it can prepare a local composer, stage encrypted draft previews, and
prepare file, image, or voice attachment placeholders while keeping send
blockers, message transport, attachment upload, network access, and plaintext
persistence disabled. It can show a Mini App style identity send-blocker
surface built from local composer blockers and verified-required mode; the
verification actions may prepare safety-number, QR, explicit trust-write, and
warning-resolution planning gates only while trust writes, warning resolution,
network access, and message transport stay disabled. Staged local drafts may build a shared-compatible message
plaintext envelope and message ciphertext AAD preview for visual/parity review
only. Staged drafts and attachment placeholders may add local chat timeline rows
with Mini App style decrypted row fields (`_decrypted`, `_attachment`,
`_decryptFailed`) and blocked ciphertext/nonce refs for display only.
The Chat surface may also show local-only peer typing and incoming peer message
rows to mirror the Mini App typing/message layout while WebSocket delivery,
presence sync, server persistence, network access, and transport remain
disabled.
The Chat surface may also show a Mini App style lifecycle security warning
panel with local `new_device_linked`, `device_revoked`, and
`account_reset_required` rows. Warning actions may mark rows seen and prepare
local review confirmation only. They must not write trust records, resolve
warnings, mutate server lifecycle state, expose raw identifiers, enable network
access, or enable message transport.
Attachment placeholders may build Mini App compatible attachment metadata,
message plaintext envelope, message ciphertext AAD, attachment ciphertext AAD,
and upload payload shape only. These previews must not access files, capture
microphone audio, encrypt with production keys, upload ciphertext, send, persist
plaintext, store server messages, or enable transport. The Overview surface also hosts local session lifecycle
readiness: it can prepare create, join, leave, end, invite reference, and
cleanup gate planning while keeping server session mutation, REST session
transport, WebSocket session transport, message transport, call transport, and
network access disabled. The Overview surface also hosts the local session intent
contract preview. It can build `native-session-intent-v1` create, join, invite
reference, leave, end, and cleanup payload previews with local refs only. The
create preview must mirror the Mini App API shape with `type`, `ttl_sec`,
`max_participants`, and `security_mode`, while the join preview must keep only a
local invite-code ref. Intent dispatch, invite transport, server mutation, REST
session transport, WebSocket session transport, and network access remain
disabled. The Call surface can prepare local controls and preview state only.
The local call readiness preview can mark microphone, camera, DTLS-SRTP, and
SAS placeholders while keeping media capture, TURN credential fetch, SDP
exchange, ICE exchange, network access, and call transport disabled until the
matching checked native media, verification, and transport gates advance.
