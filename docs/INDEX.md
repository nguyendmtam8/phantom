# Phantom Documentation Index

This directory contains the working documentation for Phantom. It is written for future development, security review, deployment, and the planned Android, iOS, and desktop clients.

Not every file is meant to be read linearly. `README.md` and `AGENTS.md` are short entry points; this index is the map; `NATIVE_TOKEN_BOOTSTRAP_*.md` files are often machine-checked contract artifacts. See `DOCUMENTATION_MAINTENANCE.md` before deleting, merging, or heavily rewriting documentation.

## Core Docs

- `DOCUMENTATION_MAINTENANCE.md` - documentation categories, machine-checked contract rules, and safe cleanup policy.
- `PROJECT_OVERVIEW.md` - what Phantom is, what it does, and the current product boundaries.
- `ARCHITECTURE.md` - how the bot, API, WebSocket server, Redis, PostgreSQL, Mini App, and WebRTC pieces fit together.
- `IMPLEMENTATION_STATUS.md` - what is already implemented, what was improved, and what remains planned.
- `SECURITY_MODEL.md` - security guarantees, assumptions, current protections, and known gaps.
- `PROTOCOL.md` - current REST, WebSocket, crypto, attachment, WebRTC, and future test-vector baseline.
- `CROSS_PLATFORM_PLAN.md` - Android, iOS, and desktop client direction.
- `NATIVE_PHASE_A_READINESS.md` - checked Android/iOS protocol-compatible app-shell milestone before real native client implementation.
- `NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md` - checked disabled native registration request/response contract fixture before runtime native registration enablement.
- `NATIVE_REGISTRATION_ENABLEMENT_GATE.md` - checked disabled gate before future native registration endpoint mounting can be considered.
- `NATIVE_REGISTRATION_APP_OWNED_AUTH_RUNTIME_CANDIDATE.md` - checked disabled app-owned auth runtime candidate before future native registration endpoint mounting.
- `NATIVE_REGISTRATION_LOCAL_CONFIRMATION_RUNTIME_CANDIDATE.md` - checked disabled local-confirmation runtime candidate before future native registration endpoint mounting.
- `NATIVE_REGISTRATION_RATE_LIMIT_OPERATIONS_PLAN.md` - checked disabled rate-limit and operations smoke plan before future native registration endpoint mounting.
- `NATIVE_REGISTRATION_RUNTIME_ROUTE_SKELETON.md` - checked disabled route/handler skeleton for the future native registration endpoint.
- `NATIVE_MOBILE_EXPO_SCAFFOLD.md` - checked Expo/React Native Android/iOS scaffold contract and security boundary.
- `NATIVE_MOBILE_EXPO_GO_SMOKE_CHECKLIST.md` - manual Expo Go route/layout smoke checklist while native runtime gates remain disabled.
- `NATIVE_MOBILE_MINI_APP_PARITY_PLAN.md` - Mini App to Android/iOS parity map and execution order for product feature migration.
- `SHARED_IDENTITY_PROTOCOL_CORE.md` - Phase 1 shared identity/device safety-number and QR verification protocol core guard.
- `SHARED_CONTACT_WARNING_PROTOCOL_CORE.md` - Phase 1 shared lifecycle `contact_warning` protocol core guard.
- `SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md` - Phase 1 shared device lifecycle payload/signature protocol core guard.
- `SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md` - Phase 1 shared message plaintext and message/attachment AAD protocol core guard.
- `SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md` - Phase 1 shared WebRTC call SAS and DTLS fingerprint protocol core guard.
- `SHARED_PROTOCOL_CONFORMANCE.md` - Phase 1 aggregate shared protocol vector conformance guard.
- `DEVICE_LIFECYCLE.md` - account/device linking, revocation, recovery, and native-client lifecycle invariants.
- `LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md` - app-owned auth, per-account rate-limit, and mounting checklist for the future lifecycle endpoint.
- `NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md` - native secure-storage, local-confirmation, and linked-device token delivery contract.
- `ANDROID_SECURE_STORAGE_CONTRACT.md` - Android Keystore-backed lifecycle token and private-key storage contract.
- `ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md` - Android per-use local-auth contract for bootstrap signing and linked-device token decrypt.
- `IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md` - iOS Keychain/Secure Enclave and LocalAuthentication contract.
- `DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md` - Windows/macOS/Linux secure storage and local-confirmation contract.
- `NATIVE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE.md` - combined shared/Android/iOS/desktop fixture gate before runtime token issuance exposure.
- `NATIVE_TOKEN_BOOTSTRAP_MOUNT_READINESS.md` - mount-readiness contract for disabled auth-preflight exposure and future token-bootstrap runtime states.
- `NATIVE_TOKEN_BOOTSTRAP_IMPLEMENTATION_EVIDENCE.md` - Android/iOS/desktop implementation-evidence registry required before future token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_ISSUANCE_STATE.md` - explicit issuance-state guard for future challenge/submit exposure and token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE.md` - reviewed disabled public challenge/submit plan before token issuance is enabled.
- `NATIVE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE.md` - planning gate for future runtime token issuance while production remains disabled.
- `NATIVE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE.md` - future production issuance smoke contract while runtime issuance remains disabled.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE.md` - native UX evidence contract for Android/iOS/desktop before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS.md` - checked Android/iOS/desktop native UX artifact files before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.md` - runnable Android/iOS/desktop native UX harness declarations before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE.md` - shared native token-bootstrap protocol package declaration before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS.md` - platform-local native token-bootstrap protocol adapters before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE.md` - platform-local native local-confirmation prototype screen/SDK harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE.md` - shared native local-confirmation state-machine harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER.md` - shared native local-confirmation reducer/scenario harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN.md` - Android local-confirmation screen prototype before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN.md` - iOS local-confirmation screen prototype before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN.md` - desktop local-confirmation screen prototype before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY.md` - shared native local-confirmation SDK boundary before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE.md` - Android native local-confirmation UI module stub before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE.md` - iOS native local-confirmation UI module stub before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE.md` - desktop native local-confirmation UI module stub before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE.md` - shared native local-confirmation runtime package boundary before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS.md` - Android/iOS/desktop native runtime bridge adapter contract before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS.md` - Android/iOS/desktop native bridge API stub files behind the checked bridge adapter contract before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS.md` - deterministic Android/iOS/desktop native bridge API scenario harness behind checked stubs before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md` - typed Android/iOS/desktop native bridge API callback payload fixtures behind the checked scenario harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE.md` - typed Android/iOS/desktop native bridge API adapter facade behind checked payload fixtures before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md` - typed Android/iOS/desktop native bridge API replay/idempotency harness behind the checked adapter facade before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md` - typed Android/iOS/desktop native bridge API failure/rollback harness behind the checked replay/idempotency harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md` - typed Android/iOS/desktop native bridge API telemetry/redaction evidence harness behind the checked failure/rollback harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md` - typed Android/iOS/desktop native bridge API diagnostic sink stubs behind the checked telemetry/redaction harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter harness behind the checked diagnostic sink stubs before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter scenario harness behind the checked platform adapter harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload fixtures behind the checked scenario harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload replay/idempotency harness behind the checked payload fixtures before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload failure/rollback harness behind the checked payload replay/idempotency harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload telemetry/redaction harness behind the checked payload failure/rollback harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention/backpressure harness behind the checked payload telemetry/redaction harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention replay/overflow harness behind the checked payload retention/backpressure harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness behind the checked payload retention replay/overflow harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness behind the checked TTL cleanup/expiry harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness behind the checked TTL cleanup failure/rollback harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness behind the checked TTL cleanup recovery/retry harness before enabled token issuance.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS.md` - typed Android/iOS/desktop native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness behind the checked TTL cleanup recovery/backoff harness before enabled token issuance.
- `OPERATIONS_RUNBOOK.md` - deploy, VPS, health checks, logs, secrets, and incident operations.
- `LIVE_SMOKE_TESTER_GUIDE.md` - two-user Mini App validation checklist for sessions, messages, attachments, calls, controls, and diagnostics.
- `SECRET_ROTATION.md` - production secret rotation procedures.
- `SECURITY_ROADMAP.md` - staged path toward stronger Signal-like properties.
- `WORK_LOG_2026-05-21.md` - detailed log of the 2026-05-21 hardening session.
- `WORK_LOG_2026-05-22.md` - detailed log of the 2026-05-22 autonomous hardening session.
- `WORK_LOG_2026-05-23.md` - detailed log of the 2026-05-23 native bootstrap gate deployment work.
- `WORK_LOG_2026-05-24.md` - detailed log of the app-owned account ownership ledger work.
- `WORK_LOG_2026-05-25.md` - detailed log of the 2026-05-25 contact-warning native TTL cleanup recovery/backoff/jitter and shared protocol core work.
- `WORK_LOG_2026-05-26.md` - detailed log of the canonical protocol-vector shared primitive routing work.
- `WORK_LOG_2026-05-27.md` - detailed log of WebRTC live-smoke diagnostics and relay-status deployment work.
- `WORK_LOG_2026-05-28.md` - detailed log of native registration request/response and enablement gate work.
- `WORK_LOG_2026-05-29.md` - detailed log of Android development build readiness and EAS external-approval boundary work.

## How To Use These Docs

For a new engineer or agent:

1. Read `README.md`.
2. Read `AGENTS.md`.
3. Read `DOCUMENTATION_MAINTENANCE.md` so the checked contract docs are not mistaken for disposable prose.
4. Read `PROJECT_OVERVIEW.md`.
5. Read `ARCHITECTURE.md`.
6. Read `SECURITY_MODEL.md`.
7. Before editing deploy, auth, crypto, WebRTC, or storage code, read the matching section in `PROTOCOL.md` and `OPERATIONS_RUNBOOK.md`.

For native client planning:

1. Start with `CROSS_PLATFORM_PLAN.md`, `DEVICE_LIFECYCLE.md`, `PROTOCOL.md`, and `SECURITY_MODEL.md`.
2. Read `NATIVE_PHASE_A_READINESS.md` before adding Android or iOS app-shell code.
3. For app-owned lifecycle HTTP work, read `LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md` before touching route wiring, auth, rate limiting, fanout, or mutation code.
4. For token-bootstrap issuance readiness, read the gate sequence from `NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md` through `NATIVE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE.md`.
5. For native UX/protocol readiness, read the `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_*`, `NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_*`, and `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_*` contract groups that match the platform work being changed.
6. For bridge API, diagnostic sink, payload retention, TTL cleanup, recovery, backoff, or jitter work, read only the matching `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_*` contract and its immediate predecessor in the checked chain.
7. For platform secret handling, read the matching Android, iOS, or desktop secure-storage/local-auth contract before writing native code.
8. Add or update protocol test vectors before adding platform-specific behavior.

For production work:

1. Read `OPERATIONS_RUNBOOK.md`.
2. Read `SECRET_ROTATION.md` if secrets, coturn, or `.env` are involved.
3. Run the verification commands in `README.md`.
4. Make sure `npm run check:deploy-artifacts` passes before deploying.
