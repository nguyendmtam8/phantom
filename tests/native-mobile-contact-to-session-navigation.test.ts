import assert from "node:assert/strict";
import { test } from "node:test";

import {
  contactToSessionNavigationSummary,
  initialContactToSessionNavigationState,
  reduceContactToSessionNavigationState,
} from "../apps/mobile/src/features/contact-to-session-navigation.js";

test("native mobile contact-to-session navigation starts local-only and blocked", () => {
  assert.equal(initialContactToSessionNavigationState.navigationPrepared, false);
  assert.equal(initialContactToSessionNavigationState.localRefsOnly, true);
  assert.equal(initialContactToSessionNavigationState.serverIdsVisible, false);
  assert.equal(initialContactToSessionNavigationState.trustMutationEnabled, false);
  assert.equal(initialContactToSessionNavigationState.sessionIntentDispatchEnabled, false);
  assert.equal(initialContactToSessionNavigationState.restTransportEnabled, false);
  assert.equal(initialContactToSessionNavigationState.webSocketTransportEnabled, false);
  assert.equal(initialContactToSessionNavigationState.networkEnabled, false);
  assert.equal(initialContactToSessionNavigationState.productionReady, false);
  assert.ok(initialContactToSessionNavigationState.blockers.includes("local_contact_selection_required"));
});

test("native mobile contact-to-session navigation ignores contact binding before preparation", () => {
  const next = reduceContactToSessionNavigationState(initialContactToSessionNavigationState, {
    type: "bind_contact_ref",
    localContactRef: "local-contact-alpha",
    trustState: "verified",
  });

  assert.equal(next, initialContactToSessionNavigationState);
});

test("native mobile contact-to-session navigation binds verified contact refs without transport", () => {
  const prepared = reduceContactToSessionNavigationState(
    initialContactToSessionNavigationState,
    "prepare_navigation_flow",
  );
  const bound = reduceContactToSessionNavigationState(prepared, {
    type: "bind_contact_ref",
    localContactRef: "local-contact-alpha",
    trustState: "verified",
  });
  const detailReady = reduceContactToSessionNavigationState(bound, "open_detail_ref");
  const sessionReady = reduceContactToSessionNavigationState(detailReady, "open_session_ref");

  assert.equal(sessionReady.localContactRef, "local-contact-alpha");
  assert.equal(sessionReady.localDetailRef, "local-contact-alpha:detail-preview");
  assert.equal(sessionReady.localSessionRef, "local-contact-alpha:session-preview");
  assert.deepEqual(sessionReady.blockers, ["session_intent_dispatch_disabled"]);
  assert.equal(sessionReady.detailRouteReady, true);
  assert.equal(sessionReady.sessionRouteReady, true);
  assert.equal(sessionReady.serverIdsVisible, false);
  assert.equal(sessionReady.trustMutationEnabled, false);
  assert.equal(sessionReady.sessionIntentDispatchEnabled, false);
  assert.equal(sessionReady.restTransportEnabled, false);
  assert.equal(sessionReady.webSocketTransportEnabled, false);
  assert.equal(sessionReady.networkEnabled, false);
  assert.match(contactToSessionNavigationSummary(sessionReady), /Local refs bound/);
});

test("native mobile contact-to-session navigation preserves blocker reasons for unsafe contacts", () => {
  const prepared = reduceContactToSessionNavigationState(
    initialContactToSessionNavigationState,
    "prepare_navigation_flow",
  );
  const needsVerification = reduceContactToSessionNavigationState(prepared, {
    type: "bind_contact_ref",
    localContactRef: "local-contact-beta",
    trustState: "verification_required",
  });
  const warning = reduceContactToSessionNavigationState(prepared, {
    type: "bind_contact_ref",
    localContactRef: "local-contact-gamma",
    trustState: "warning_unresolved",
  });

  assert.deepEqual(needsVerification.blockers, [
    "verified_contact_required",
    "session_intent_dispatch_disabled",
  ]);
  assert.deepEqual(warning.blockers, [
    "contact_warning_clearance_required",
    "session_intent_dispatch_disabled",
  ]);
  assert.equal(needsVerification.sessionIntentDispatchEnabled, false);
  assert.equal(warning.sessionIntentDispatchEnabled, false);
  assert.equal(needsVerification.networkEnabled, false);
  assert.equal(warning.networkEnabled, false);
});
