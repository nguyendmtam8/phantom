import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeContactTrustState,
  initialContactSessionListState,
  reduceContactSessionListState,
  selectedContact,
} from "../apps/mobile/src/features/contact-session-list.js";

test("native mobile contact list loads local preview without network or Telegram identity", () => {
  const preview = reduceContactSessionListState(initialContactSessionListState, "load_local_preview");

  assert.equal(preview.mode, "preview_ready");
  assert.equal(preview.contacts.length, 3);
  assert.equal(preview.localOnly, true);
  assert.equal(preview.networkEnabled, false);
  assert.equal(preview.telegramIdentityDependency, false);
  assert.ok(preview.contacts.every((contact) => contact.localRef.startsWith("local-contact-")));
});

test("native mobile contact list keeps verified-required blockers visible", () => {
  const preview = reduceContactSessionListState(initialContactSessionListState, "load_local_preview");
  const blocked = preview.contacts.find((contact) => contact.trustState === "verification_required");

  assert.equal(blocked?.sendBlockedReason, "verified_required");
  assert.match(describeContactTrustState("verification_required"), /blocked until explicit verification/);
});

test("native mobile contact list can select local contacts only", () => {
  const preview = reduceContactSessionListState(initialContactSessionListState, "load_local_preview");
  const invalid = reduceContactSessionListState(preview, { type: "select_contact", localRef: "server-user-123" });
  const selected = reduceContactSessionListState(preview, { type: "select_contact", localRef: "local-contact-alpha" });

  assert.equal(invalid, preview);
  assert.equal(selected.mode, "contact_selected");
  assert.equal(selectedContact(selected)?.displayName, "Verified Contact");
});

test("native mobile contact list local verification clears only local preview blockers", () => {
  const preview = reduceContactSessionListState(initialContactSessionListState, "load_local_preview");
  const verified = reduceContactSessionListState(preview, { type: "mark_verified_locally", localRef: "local-contact-beta" });
  const contact = verified.contacts.find((item) => item.localRef === "local-contact-beta");

  assert.equal(contact?.trustState, "verified");
  assert.equal(contact?.sendBlockedReason, null);
  assert.equal(verified.networkEnabled, false);
});

test("native mobile contact list local warning restores send blocker", () => {
  const preview = reduceContactSessionListState(initialContactSessionListState, "load_local_preview");
  const warned = reduceContactSessionListState(preview, { type: "raise_warning_locally", localRef: "local-contact-alpha" });
  const contact = warned.contacts.find((item) => item.localRef === "local-contact-alpha");

  assert.equal(contact?.trustState, "warning_unresolved");
  assert.equal(contact?.sendBlockedReason, "contact_warning_unresolved");
  assert.match(describeContactTrustState("warning_unresolved"), /blocked until the warning action/);
});
