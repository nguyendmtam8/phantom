import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildNativeSessionCreateRequest,
  buildNativeSessionJoinRequest,
  initialSessionIntentContractState,
  reduceSessionIntentContractState,
  sessionIntentContractSummary,
} from "../apps/mobile/src/features/session-intent-contract.js";

test("native mobile session intent contract starts absent and blocked", () => {
  assert.equal(initialSessionIntentContractState.contractPrepared, false);
  assert.equal(initialSessionIntentContractState.lastIntent, null);
  assert.equal(initialSessionIntentContractState.inviteTransportEnabled, false);
  assert.equal(initialSessionIntentContractState.intentDispatchEnabled, false);
  assert.equal(initialSessionIntentContractState.serverSessionMutationEnabled, false);
  assert.equal(initialSessionIntentContractState.restSessionTransportEnabled, false);
  assert.equal(initialSessionIntentContractState.webSocketSessionTransportEnabled, false);
  assert.equal(initialSessionIntentContractState.networkEnabled, false);
  assert.equal(initialSessionIntentContractState.productionReady, false);
  assert.ok(initialSessionIntentContractState.blockers.includes("session_intent_dispatch_disabled"));
});

test("native mobile session intent contract ignores intent builds before preparation", () => {
  const next = reduceSessionIntentContractState(
    initialSessionIntentContractState,
    "build_create_intent",
  );

  assert.equal(next, initialSessionIntentContractState);
});

test("native mobile session intent contract prepares without enabling dispatch", () => {
  const prepared = reduceSessionIntentContractState(
    initialSessionIntentContractState,
    "prepare_contract",
  );

  assert.equal(prepared.contractPrepared, true);
  assert.equal(prepared.inviteTransportEnabled, false);
  assert.equal(prepared.intentDispatchEnabled, false);
  assert.equal(prepared.serverSessionMutationEnabled, false);
  assert.equal(prepared.restSessionTransportEnabled, false);
  assert.equal(prepared.webSocketSessionTransportEnabled, false);
  assert.equal(prepared.networkEnabled, false);
});

test("native mobile session intent contract builds local previews only", () => {
  const prepared = reduceSessionIntentContractState(
    initialSessionIntentContractState,
    "prepare_contract",
  );
  const createIntent = reduceSessionIntentContractState(prepared, "build_create_intent");
  const joinIntent = reduceSessionIntentContractState(createIntent, "build_join_intent");
  const leaveIntent = reduceSessionIntentContractState(joinIntent, "build_leave_intent");
  const endIntent = reduceSessionIntentContractState(leaveIntent, "build_end_intent");
  const inviteIntent = reduceSessionIntentContractState(endIntent, "build_invite_ref");
  const cleanupIntent = reduceSessionIntentContractState(inviteIntent, "build_cleanup_intent");

  assert.deepEqual(cleanupIntent.preparedIntents, [
    "create_session",
    "join_session",
    "leave_session",
    "end_session",
    "create_invite_ref",
    "cleanup_session",
  ]);
  assert.equal(cleanupIntent.lastIntent?.kind, "cleanup_session");
  assert.equal(cleanupIntent.lastIntent?.version, "native-session-intent-v1");
  assert.equal(cleanupIntent.lastIntent?.localSessionRef, "local_session_ref_pending");
  assert.equal(cleanupIntent.lastIntent?.localAccountRef, "local_account_ref_pending");
  assert.equal(cleanupIntent.lastIntent?.localDeviceRef, "local_device_ref_pending");
  assert.equal(cleanupIntent.lastIntent?.requiresLocalConfirmation, true);
  assert.equal(cleanupIntent.lastIntent?.localOnlyDispatchBlockedReason, "session_intent_dispatch_disabled");
  assert.equal(cleanupIntent.lastIntent?.dispatchEnabled, false);
  assert.equal(cleanupIntent.lastIntent?.serverMutationEnabled, false);
  assert.equal(cleanupIntent.lastIntent?.restTransportEnabled, false);
  assert.equal(cleanupIntent.lastIntent?.webSocketTransportEnabled, false);
  assert.equal(cleanupIntent.lastIntent?.networkEnabled, false);
  assert.equal(cleanupIntent.inviteTransportEnabled, false);
  assert.equal(cleanupIntent.intentDispatchEnabled, false);
  assert.equal(cleanupIntent.networkEnabled, false);
  assert.match(sessionIntentContractSummary(cleanupIntent), /6\/6 local intent previews built/);
});

test("native mobile session intent contract adds invite refs only where required", () => {
  const prepared = reduceSessionIntentContractState(
    initialSessionIntentContractState,
    "prepare_contract",
  );
  const createIntent = reduceSessionIntentContractState(prepared, "build_create_intent");
  const joinIntent = reduceSessionIntentContractState(prepared, "build_join_intent");

  assert.equal(createIntent.lastIntent?.localInviteRef, undefined);
  assert.equal(joinIntent.lastIntent?.localInviteRef, "local_invite_ref_pending");
  assert.equal(joinIntent.lastIntent?.requiresVerifiedContact, true);
  assert.equal(joinIntent.lastIntent?.dispatchEnabled, false);
});

test("native mobile session intent contract builds Mini App create and join payload shapes without dispatch", () => {
  const prepared = reduceSessionIntentContractState(
    initialSessionIntentContractState,
    "prepare_contract",
  );
  const createIntent = reduceSessionIntentContractState(prepared, {
    type: "build_create_intent",
    draft: {
      type: "group",
      durationMinutes: 120,
      maxParticipants: 6,
      highSecurity: true,
    },
  });
  const joinIntent = reduceSessionIntentContractState(createIntent, { type: "build_join_intent" });

  assert.deepEqual(createIntent.lastIntent?.createRequest, {
    type: "group",
    ttl_sec: 7200,
    max_participants: 6,
    security_mode: "verified_required",
  });
  assert.equal(createIntent.lastIntent?.dispatchEnabled, false);
  assert.equal(createIntent.lastIntent?.restTransportEnabled, false);
  assert.equal(createIntent.lastIntent?.networkEnabled, false);
  assert.deepEqual(joinIntent.lastIntent?.joinRequest, {
    invite_code_ref: "local_invite_ref_pending",
  });
  assert.equal(joinIntent.lastIntent?.localInviteRef, "local_invite_ref_pending");
  assert.equal(joinIntent.lastIntent?.dispatchEnabled, false);
});

test("native mobile Mini App create payload preview clamps local-only values", () => {
  assert.deepEqual(
    buildNativeSessionCreateRequest({
      type: "chat",
      durationMinutes: 999,
      maxParticipants: 1,
      highSecurity: false,
    }),
    {
      type: "chat",
      ttl_sec: 14400,
      max_participants: 2,
      security_mode: "standard",
    },
  );
  assert.deepEqual(buildNativeSessionJoinRequest(), {
    invite_code_ref: "local_invite_ref_pending",
  });
});
