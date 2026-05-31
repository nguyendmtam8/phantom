# Native Phase A Readiness

Native Phase A is the first implementation milestone for Android and iOS clients.
It is not a public release milestone and does not enable token-bootstrap issuance.

The goal is to create protocol-compatible native app shells that can safely grow
into full clients without weakening the existing Mini App security baseline.

## Scope

Native Phase A covers:

- Android app shell;
- iOS app shell;
- shared protocol fixture consumption;
- platform secure-storage boundary;
- local device identity boundary;
- identity onboarding surface;
- registration intent surface;
- disabled app-owned registration auth context surface;
- disabled registration transport adapter;
- native registration request/response contract fixture;
- native registration enablement gate;
- native registration app-owned auth runtime candidate;
- native registration local-confirmation runtime candidate;
- native registration rate-limit and operations smoke plan;
- native registration runtime route skeleton;
- safety-number or QR verification surface;
- session list and session join/create shell;
- session detail and encrypted timeline shell;
- contact-warning entry surface;
- message composer/read-only encrypted message shell;
- encrypted attachment picker/preview shell;
- call verification surface with SAS display;
- relay-only call mode wiring plan.
- Expo/React Native mobile scaffold as the Phase B app root candidate.

The first app-shell slice includes checked Android/iOS manifests plus minimal
Kotlin and Swift boundary models for platform secure storage and local device
identity. These models reference the existing Android Keystore and iOS
Keychain/Secure Enclave contracts; they do not add public auth, token issuance,
message networking, or production release behavior.

The protocol-vector runner slice adds Android/iOS local deterministic harness
boundaries for the canonical `tests/fixtures/protocol-vectors.v1.json` groups:
identity fingerprints, safety numbers, QR verification, device lifecycle signed
events, message envelopes, message/attachment AAD, and call SAS. The runner is
metadata-only and forbids network access, auth refresh, token issuance, private
material export, plaintext sends, and production mutation.

The safety verification slice adds Android/iOS local safety-number and QR
verification surfaces bound to `src/shared/identityProtocolCore.ts` and the
canonical protocol vectors. These surfaces may display public identity metadata,
parse peer QR payloads, compare safety numbers, and mark a device verified only
after explicit user action. They forbid silent trust updates, server trust
mutation, Telegram auth dependency, private-key access, plaintext message or
attachment sends, and production mutation.

The identity onboarding slice adds Android/iOS local onboarding surfaces bound to
the shared local device identity boundary, platform secure-storage manifests,
`src/shared/identityProtocolCore.ts`, `src/shared/deviceLifecycleProtocolCore.ts`,
and the canonical protocol vectors. These surfaces may render the native
identity gate, local device identity creation step, linked-device entry step,
local-auth requirement, public registration-material export, and safety-number
or QR entry point. They must not perform network access, server identity
mutation, Telegram auth dependency, token issuance, server-generated private key
creation, private-key export, plaintext private-key storage, silent identity key
rotation, cloud backup of private keys, or production mutation.

The registration intent slice adds Android/iOS local public registration-package
surfaces bound to the identity onboarding surface, platform secure-storage
manifests, `src/shared/identityProtocolCore.ts`,
`src/shared/deviceLifecycleProtocolCore.ts`, and the canonical protocol vectors.
These surfaces may prepare and validate public account/device registration
metadata: `account_id`, `device_id`, account identity public key, device identity
public key, device signing public key, safety-number material, QR verification
material, and client protocol version. They must not perform network access,
server registration mutation, Telegram auth dependency, token issuance,
server-generated private key creation, private-key export, plaintext private-key
storage, silent account/device identity rotation, cloud backup of private keys,
or production mutation.

The registration auth-context slice adds Android/iOS disabled app-owned auth
context surfaces for future native registration enablement. The context is a
placeholder contract only: it may describe redacted account/device references,
active identity-device ownership, active app-account ownership, hash-only token
references, a binding hash for the public registration intent package, and a
local confirmation reference. It must reject Telegram auth artifacts and must
not perform runtime network access, server auth mutation, server registration
mutation, token issuance, plaintext token return or storage, private-key
access/export, raw identifier diagnostics, persistent auth logs, or production
mutation.

The native registration request/response contract adds the checked
`native-registration-request-response-contract` fixture for the future native
registration envelope. It pins `public_registration_intent_plus_hash_only_auth_context`,
`success_without_tokens_and_typed_errors`, `retry_after_metadata_only`, and
`redacted_metadata_only` behavior without mounting a runtime endpoint. The
contract rejects Telegram auth artifacts, plaintext token return/storage, token
issuance, private-key material, raw identifier diagnostics, server registration
mutation, runtime network access, and production mutation.

The native registration enablement gate adds the checked
`native-registration-enablement-gate` fixture for the future decision point
where a runtime native registration endpoint may be considered. It keeps
`forbidden_until_gate_ready`, dependency-status, evidence, and
`runtime_mount_absent` requirements visible while returning
`native_registration_enablement_gate_ready_but_runtime_disabled`. It still does
not mount the native endpoint or enable app-owned auth runtime mutation, token
issuance, plaintext token return/storage, Telegram auth dependency, private-key
access, raw identifier diagnostics, persistent logs, or production mutation.

The native registration app-owned auth runtime candidate adds the checked
`native-registration-app-owned-auth-runtime-candidate` fixture for future auth
wiring. It pins `Authorization: Phantom-App-Device-V1`, hash-only token
resolution, active identity-device ownership, active app-account ownership,
registration-intent binding, local-confirmation reference, Telegram artifact
rejection before resolver work, and fail-closed behavior before registration
mutation. It does not mount the native registration endpoint.

The native registration local-confirmation runtime candidate adds the checked
`native-registration-local-confirmation-runtime-candidate` fixture for future
local user approval. It pins local user presence, single-use confirmation refs,
freshness windows, binding to the registration intent and auth context,
background/remote confirmation rejection, and fail-closed behavior before
registration mutation. It does not mount the native registration endpoint.

The native registration rate-limit operations plan adds the checked
`native-registration-rate-limit-operations-plan` fixture for future endpoint
operations. It declares Redis-backed fail-closed scopes, retry-after metadata,
and smoke checks for missing/bad auth, Telegram auth rejection, malformed
requests, `rate_limit_returns_429_retry_after`,
`success_without_plaintext_tokens`, typed conflicts, disabled-gate no-mutation,
and redacted diagnostics. It does not mount the native registration endpoint.

The native registration runtime route skeleton adds the checked
`native-registration-runtime-route-skeleton` fixture for the future disabled
route/handler shape. It pins `factory_shape_only_no_mount`,
`fail_closed_before_registration_mutation`,
`disabled_503_without_token_or_mutation`, enablement-gate checks before
mutation, no registration writer, no token issuer, and no mounted route.

The registration transport slice adds Android/iOS disabled guarded transport
adapters for the future app-owned registration request. The adapter may accept
only the already prepared public registration intent package, validate it before
transport, require the disabled app-owned auth context surface, bind that context
to the registration intent hash, map success without returning tokens, map
conflict/retryable errors, redact diagnostics, and drop the request while
runtime enablement is absent. It must not perform runtime network access, server
registration mutation, Telegram auth, token issuance, plaintext token return,
private-key access/export, raw identifier diagnostics, persistent transport
logs, unbounded retry, or production mutation.

The call verification slice adds Android/iOS local call SAS and relay-only
surfaces bound to `src/shared/callVerificationProtocolCore.ts` and the canonical
protocol vectors. These surfaces may display local/peer call SAS, show SAS
mismatch warnings, make relay-only mode user-visible, and clear call trust after
rekey. They do not capture media, relay SDP or ICE, fetch TURN credentials,
refresh auth, issue tokens, access private keys, silently mark call trust, send
plaintext content, or mutate production state.

The session shell slice adds Android/iOS local session list, create, and join
surfaces bound to `docs/PROTOCOL.md` and the canonical protocol vectors. These
surfaces may render session-list and empty states, render create/join forms,
validate invite-code and TTL shapes, show the security-mode choice, and prepare
local create/join intents. They must not mutate sessions over the network, send
messages or attachments, depend on Telegram `init_data` for native auth, issue
tokens, access private keys, store plaintext content, or mutate production
state.

The session detail slice adds Android/iOS local session header, peer security
state, expiry state, encrypted timeline, warning blocker, composer, attachment,
contact-warning, and call-entry composition surfaces. It composes the checked
session, contact-warning, message composer, attachment, and call verification
surfaces instead of duplicating their logic. It must not perform network access,
session mutation, server message/attachment mutation, plaintext message or
attachment send/storage, Telegram auth, token issuance, private-key access,
sender-key export, or production mutation.

The contact-warning entry slice adds Android/iOS local warning badge, list,
detail, and action-routing surfaces bound to `src/shared/contactWarningProtocolCore.ts`,
the native screen UX harness, and its fixture. These surfaces may route users to
verification, account reverification, revoked-device review, lost-device review,
and warning send blockers, but resolution remains controlled by the shared
contact-warning harness. They must not perform network access, server lifecycle
mutation, silent trust updates, Telegram auth, token issuance, private-key
access, raw identifier export, plaintext sends, or production mutation.

The message composer slice adds Android/iOS local encrypted-message list and
composer shells bound to `src/shared/messageEnvelopeProtocolCore.ts`, the
contact-warning core, and canonical protocol vectors. These surfaces may render
ciphertext placeholders, show encryption-pending state, enforce identity and
contact-warning send gates, require sender-key epoch metadata, and prepare a
local encrypted-message intent. They must not perform network access, server
message mutation, plaintext message send/storage, attachment send, Telegram
auth, token issuance, private-key access, sender-key export, or production
mutation.

The attachment slice adds Android/iOS local attachment picker and preview shells
bound to `src/shared/messageEnvelopeProtocolCore.ts`, `docs/PROTOCOL.md`, and
canonical protocol vectors. These surfaces may show redacted attachment metadata,
validate size and MIME metadata locally, require attachment AAD metadata,
enforce identity/contact-warning send gates, show encryption-pending state, and
prepare a local encrypted-attachment intent. They must not perform network
access, server attachment mutation, plaintext attachment send/storage, plaintext
preview export, message sending, Telegram auth, token issuance, private-key
access, sender-key export, or production mutation.

Native Phase A does not cover:

- public token-bootstrap issuance;
- production lifecycle token issuance;
- account recovery/reset enablement;
- plaintext message sending;
- plaintext attachment sending;
- Telegram `init_data` as native app-owned authentication;
- production native store release.

## Phase B Mobile Scaffold

The checked Phase B app-root candidate is documented in
`docs/NATIVE_MOBILE_EXPO_SCAFFOLD.md`. It uses
`expo_react_native_expo_router` with `expo_go_first_before_dev_client` as the
iteration policy and keeps runtime registration network access
`forbidden_until_native_registration_enablement`.

## Required Gate Markers

The checked Native Phase A contract must preserve these markers:

- `native_phase_a_protocol_compatible_app_shells`
- `android_ios_required`
- `shared_protocol_vectors_required`
- `platform_secure_storage_required`
- `local_device_identity_required`
- `safety_number_or_qr_required`
- `call_sas_required`
- `relay_only_call_mode_required`
- `plaintext_messages_forbidden`
- `plaintext_attachments_forbidden`
- `telegram_auth_for_native_identity_forbidden`
- `public_token_issuance_forbidden`
- `production_release_forbidden`

## Android App Shell Contract

The Android shell must start as a client of the shared Phantom protocol, not as a
Telegram wrapper. Before message sending is enabled, Android must prove:

- it can load the shared native app-shell declaration;
- it has a platform secure-storage adapter boundary;
- it has a local device identity boundary;
- it can render identity onboarding as a local intent only, backed by platform
  secure storage and explicit local user auth;
- it can prepare a local public registration intent package without network or
  token issuance;
- it has a disabled app-owned registration auth context surface that exposes
  hash-only token references and redacted account/device refs only;
- it has a checked native registration request/response contract fixture for
  future typed success, conflict, retry, and redacted diagnostic mapping;
- it has a checked native registration enablement gate proving dependencies,
  local confirmation, rate-limit, operations smoke, docs, verify wiring, and
  absent runtime mount markers before endpoint enablement can be considered;
- it has a checked native registration app-owned auth runtime candidate proving
  hash-only auth, active ownership, Telegram rejection, intent binding, and
  no plaintext token exposure before runtime registration can be considered;
- it has a checked native registration local-confirmation runtime candidate
  proving local user presence, freshness, single-use refs, intent/auth binding,
  and background/remote confirmation rejection;
- it has a checked native registration rate-limit operations plan for
  fail-closed Redis scopes and production smoke expectations;
- it has a checked native registration runtime route skeleton proving disabled
  handler order, enablement-gate checks before mutation, and no route mount;
- it has a disabled guarded registration transport adapter that drops requests
  until native registration enablement is explicitly approved;
- it can display a safety number or QR verification surface;
- the safety verification surface is local-only and can mark trust only after
  explicit user action;
- it can render session list, create, and join shells as local pending intents;
- it can render contact-warning entry points and route actions into the shared
  local warning harness;
- it can render a session detail shell with peer security, expiry, warning
  blockers, encrypted timeline placeholders, composer, attachments, and call
  entry by composing checked local surfaces;
- it can render encrypted-message list/composer shells and prepare local
  encrypted-message intents without sending plaintext;
- it can render attachment picker/preview shells and prepare local
  encrypted-attachment intents without storing or sending plaintext attachments;
- it can run shared protocol vectors in CI or a checked local harness;
- it can show call SAS before call trust is presented as verified;
- it can force relay-only mode when the privacy setting requires it.
- the call verification surface is local public call metadata only and does not
  capture media or perform signaling.

## iOS App Shell Contract

The iOS shell must follow the same contract as Android. Before message sending is
enabled, iOS must prove:

- it can load the shared native app-shell declaration;
- it has a Keychain/Secure Enclave storage boundary where practical;
- it has a local device identity boundary;
- it can render identity onboarding as a local intent only, backed by platform
  secure storage and explicit local user auth;
- it can prepare a local public registration intent package without network or
  token issuance;
- it has a disabled app-owned registration auth context surface that exposes
  hash-only token references and redacted account/device refs only;
- it has a checked native registration request/response contract fixture for
  future typed success, conflict, retry, and redacted diagnostic mapping;
- it has a checked native registration enablement gate proving dependencies,
  local confirmation, rate-limit, operations smoke, docs, verify wiring, and
  absent runtime mount markers before endpoint enablement can be considered;
- it has a checked native registration app-owned auth runtime candidate proving
  hash-only auth, active ownership, Telegram rejection, intent binding, and
  no plaintext token exposure before runtime registration can be considered;
- it has a checked native registration local-confirmation runtime candidate
  proving local user presence, freshness, single-use refs, intent/auth binding,
  and background/remote confirmation rejection;
- it has a checked native registration rate-limit operations plan for
  fail-closed Redis scopes and production smoke expectations;
- it has a checked native registration runtime route skeleton proving disabled
  handler order, enablement-gate checks before mutation, and no route mount;
- it has a disabled guarded registration transport adapter that drops requests
  until native registration enablement is explicitly approved;
- it can display a safety number or QR verification surface;
- the safety verification surface is local-only and can mark trust only after
  explicit user action;
- it can render session list, create, and join shells as local pending intents;
- it can render contact-warning entry points and route actions into the shared
  local warning harness;
- it can render a session detail shell with peer security, expiry, warning
  blockers, encrypted timeline placeholders, composer, attachments, and call
  entry by composing checked local surfaces;
- it can render encrypted-message list/composer shells and prepare local
  encrypted-message intents without sending plaintext;
- it can render attachment picker/preview shells and prepare local
  encrypted-attachment intents without storing or sending plaintext attachments;
- it can run shared protocol vectors in CI or a checked local harness;
- it can show call SAS before call trust is presented as verified;
- it can force relay-only mode when the privacy setting requires it.
- the call verification surface is local public call metadata only and does not
  capture media or perform signaling.

## Release Boundary

Native Phase A is complete only when Android and iOS app shells exist and pass
the checked readiness gate. It still must not claim Signal equivalence, enable
production token issuance, or ship to public stores.

The next phase after Phase A is native app-owned identity and lifecycle token
bootstrap enablement behind the existing checked contracts.
