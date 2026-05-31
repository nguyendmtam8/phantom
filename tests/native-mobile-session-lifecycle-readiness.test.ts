import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialSessionLifecycleReadinessState,
  reduceSessionLifecycleReadinessState,
  sessionLifecycleReadinessSummary,
} from "../apps/mobile/src/features/session-lifecycle-readiness.js";

test("native mobile session lifecycle readiness starts local-only and blocked", () => {
  assert.equal(initialSessionLifecycleReadinessState.lifecyclePlanReady, false);
  assert.equal(initialSessionLifecycleReadinessState.serverSessionMutationEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.restSessionTransportEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.webSocketSessionTransportEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.messageTransportEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.callTransportEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.networkEnabled, false);
  assert.equal(initialSessionLifecycleReadinessState.productionReady, false);
  assert.ok(initialSessionLifecycleReadinessState.blockers.includes("session_transport_enablement_required"));
});

test("native mobile session lifecycle readiness ignores marks before plan", () => {
  const next = reduceSessionLifecycleReadinessState(
    initialSessionLifecycleReadinessState,
    "mark_create_flow",
  );

  assert.equal(next, initialSessionLifecycleReadinessState);
});

test("native mobile session lifecycle readiness prepares plan without enabling transport", () => {
  const planned = reduceSessionLifecycleReadinessState(
    initialSessionLifecycleReadinessState,
    "prepare_lifecycle_plan",
  );

  assert.equal(planned.lifecyclePlanReady, true);
  assert.equal(planned.serverSessionMutationEnabled, false);
  assert.equal(planned.restSessionTransportEnabled, false);
  assert.equal(planned.webSocketSessionTransportEnabled, false);
  assert.equal(planned.messageTransportEnabled, false);
  assert.equal(planned.callTransportEnabled, false);
  assert.equal(planned.networkEnabled, false);
});

test("native mobile session lifecycle readiness marks lifecycle pieces only", () => {
  const planned = reduceSessionLifecycleReadinessState(
    initialSessionLifecycleReadinessState,
    "prepare_lifecycle_plan",
  );
  const createReady = reduceSessionLifecycleReadinessState(planned, "mark_create_flow");
  const joinReady = reduceSessionLifecycleReadinessState(createReady, "mark_join_flow");
  const leaveReady = reduceSessionLifecycleReadinessState(joinReady, "mark_leave_flow");
  const endReady = reduceSessionLifecycleReadinessState(leaveReady, "mark_end_flow");
  const inviteReady = reduceSessionLifecycleReadinessState(endReady, "mark_invite_ref");
  const cleanupReady = reduceSessionLifecycleReadinessState(inviteReady, "mark_cleanup_gate");

  assert.equal(cleanupReady.createFlowReady, true);
  assert.equal(cleanupReady.joinFlowReady, true);
  assert.equal(cleanupReady.leaveFlowReady, true);
  assert.equal(cleanupReady.endFlowReady, true);
  assert.equal(cleanupReady.inviteRefReady, true);
  assert.equal(cleanupReady.cleanupGateReady, true);
  assert.equal(cleanupReady.serverSessionMutationEnabled, false);
  assert.equal(cleanupReady.restSessionTransportEnabled, false);
  assert.equal(cleanupReady.webSocketSessionTransportEnabled, false);
  assert.equal(cleanupReady.messageTransportEnabled, false);
  assert.equal(cleanupReady.callTransportEnabled, false);
  assert.equal(cleanupReady.networkEnabled, false);
  assert.match(sessionLifecycleReadinessSummary(cleanupReady), /6\/6 lifecycle pieces ready/);
});
