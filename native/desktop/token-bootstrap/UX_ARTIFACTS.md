# Desktop Token Bootstrap UX Artifacts

Marker: native_token_bootstrap_ux_artifact_set

Current server state: challenge_submit_public/disabled. This artifact set is protocol-first UX evidence only: no public token issuance is enabled by these files.

Platform baseline: desktop OS credential vault, Windows Hello, macOS LocalAuthentication, Linux explicit local confirmation.

## local_confirmation_ux

The desktop approval view must show account id, requester device id, target device id, challenge id, challenge nonce fingerprint, action, and expiry before any signing key can be used. Approval requires local user presence through Windows Hello, macOS LocalAuthentication, or Linux explicit local confirmation, with no silent signing and no background approval.

The user can cancel before signing. A replay warning is visible when a challenge has already been used, is expired, or does not match the current device context.

## linked_device_decrypt_ux

The target desktop device may decrypt linked-device delivery only after local user presence. The requester never sees token plaintext: no requester plaintext exposure is allowed. Delivery AAD must match account id, requester device id, target device id, target public key, challenge id, and challenge nonce before storage.

## recovery_rollback_ux

Expired challenge, revoked device, lost device, and decrypt failure states must guide the user back to retry, revoke, or support flows without storing partial tokens. Rollback target is rollback to challenge_submit_public/disabled.

## release_artifacts

Release evidence must include signed artifact metadata, green CI, negative tests, telemetry redaction, crash-report redaction, and no debug token export.
