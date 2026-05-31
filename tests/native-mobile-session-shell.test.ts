import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeSessionSurface,
  describeSessionShellMode,
  initialSessionShellState,
  reduceSessionShellState,
} from "../apps/mobile/src/features/session-shell.js";

test("native mobile session shell prepares local create intent without network", () => {
  const createPending = reduceSessionShellState(initialSessionShellState, "prepare_create");
  assert.equal(createPending.mode, "create_pending");
  assert.equal(createPending.localIntentPrepared, true);
  assert.equal(createPending.networkEnabled, false);
  assert.equal(createPending.attachmentsReady, false);
  assert.equal(createPending.callsReady, false);

  const ready = reduceSessionShellState(createPending, "confirm_local_session");
  assert.equal(ready.mode, "local_session_ready");
  assert.equal(ready.activeSurface, "chat");
  assert.equal(ready.encryptedComposerReady, true);
  assert.equal(ready.networkEnabled, false);
});

test("native mobile session shell prepares local join intent without transport", () => {
  const joinPending = reduceSessionShellState(initialSessionShellState, "prepare_join");
  assert.equal(joinPending.mode, "join_pending");
  assert.equal(joinPending.localIntentPrepared, true);
  assert.equal(joinPending.networkEnabled, false);
});

test("native mobile session shell rejects out-of-order confirmation", () => {
  assert.equal(
    reduceSessionShellState(initialSessionShellState, "confirm_local_session"),
    initialSessionShellState,
  );
});

test("native mobile session shell descriptions keep blocked transport visible", () => {
  assert.match(describeSessionShellMode("empty"), /without touching the server/);
  assert.match(describeSessionShellMode("local_session_ready"), /transport still blocked/);
  assert.match(describeSessionSurface("chat"), /send transport is disabled/);
  assert.match(describeSessionSurface("call"), /media capture and SDP\/ICE are disabled/);
});

test("native mobile session shell stages chat drafts locally without message transport", () => {
  const pending = reduceSessionShellState(initialSessionShellState, "prepare_create");
  const ready = reduceSessionShellState(pending, "confirm_local_session");
  const drafted = reduceSessionShellState(ready, { type: "update_draft", value: "hello from local shell" });
  const staged = reduceSessionShellState(drafted, "stage_encrypted_draft");

  assert.equal(staged.stagedDraftCount, 1);
  assert.equal(staged.localDraft, "");
  assert.equal(staged.messageTransportReady, false);
  assert.equal(staged.networkEnabled, false);
  assert.ok(staged.localTimeline.includes("encrypted_draft_staged_locally"));
});

test("native mobile session shell prepares call preview without media capture", () => {
  const pending = reduceSessionShellState(initialSessionShellState, "prepare_join");
  const ready = reduceSessionShellState(pending, "confirm_local_session");
  const callPreview = reduceSessionShellState(ready, "prepare_call_preview");

  assert.equal(callPreview.activeSurface, "call");
  assert.equal(callPreview.callPreviewReady, true);
  assert.equal(callPreview.mediaCaptureReady, false);
  assert.equal(callPreview.callsReady, false);
  assert.equal(callPreview.networkEnabled, false);
});

test("native mobile session shell ignores surface switching before local session is ready", () => {
  const next = reduceSessionShellState(initialSessionShellState, { type: "switch_surface", surface: "call" });

  assert.equal(next, initialSessionShellState);
});
