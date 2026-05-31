import assert from "node:assert/strict";
import { test } from "node:test";

import {
  firstRunChecklistSummary,
  initialFirstRunChecklistState,
  reduceFirstRunChecklistState,
} from "../apps/mobile/src/features/first-run-checklist.js";

test("native mobile first-run checklist starts local and disabled", () => {
  assert.equal(initialFirstRunChecklistState.loaded, false);
  assert.equal(initialFirstRunChecklistState.localOnly, true);
  assert.equal(initialFirstRunChecklistState.networkEnabled, false);
  assert.equal(initialFirstRunChecklistState.productionReady, false);
  assert.equal(initialFirstRunChecklistState.nativeRegistrationEnabled, false);
  assert.match(firstRunChecklistSummary(initialFirstRunChecklistState), /not loaded/);
});

test("native mobile first-run checklist loads preview steps without network", () => {
  const loaded = reduceFirstRunChecklistState(initialFirstRunChecklistState, "load_preview");

  assert.equal(loaded.loaded, true);
  assert.equal(loaded.steps.length, 6);
  assert.equal(loaded.networkEnabled, false);
  assert.equal(loaded.productionReady, false);
  assert.deepEqual(
    loaded.steps.map((step) => step.id),
    ["identity", "onboarding", "contacts", "verification", "session", "security"],
  );
  assert.match(firstRunChecklistSummary(loaded), /runtime network and production release remain disabled/);
});

test("native mobile first-run checklist keeps blocked session blocked after review action", () => {
  const loaded = reduceFirstRunChecklistState(initialFirstRunChecklistState, "load_preview");
  const reviewed = reduceFirstRunChecklistState(loaded, { type: "mark_reviewed", step: "session" });
  const session = reviewed.steps.find((step) => step.id === "session");

  assert.equal(session?.status, "blocked");
  assert.equal(session?.blocker, "message_and_call_transport_disabled");
  assert.equal(reviewed.networkEnabled, false);
});

test("native mobile first-run checklist review action clears only review-required blockers", () => {
  const loaded = reduceFirstRunChecklistState(initialFirstRunChecklistState, "load_preview");
  const reviewed = reduceFirstRunChecklistState(loaded, { type: "mark_reviewed", step: "verification" });
  const verification = reviewed.steps.find((step) => step.id === "verification");

  assert.equal(verification?.status, "ready_preview");
  assert.equal(verification?.blocker, null);
  assert.equal(reviewed.nativeRegistrationEnabled, false);
});

test("native mobile first-run checklist reset returns to unloaded preview", () => {
  const loaded = reduceFirstRunChecklistState(initialFirstRunChecklistState, "load_preview");
  const reset = reduceFirstRunChecklistState(loaded, "reset");

  assert.equal(reset, initialFirstRunChecklistState);
});
