import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeContactVerificationMode,
  initialContactVerificationDetailState,
  reduceContactVerificationDetailState,
} from "../apps/mobile/src/features/contact-verification-detail.js";

test("native mobile contact verification detail starts local-only with blockers visible", () => {
  assert.equal(initialContactVerificationDetailState.mode, "overview");
  assert.equal(initialContactVerificationDetailState.networkEnabled, false);
  assert.equal(initialContactVerificationDetailState.serverMutationEnabled, false);
  assert.equal(initialContactVerificationDetailState.rawIdentifierVisible, false);
  assert.deepEqual(
    initialContactVerificationDetailState.blockerReasons,
    ["verified_required", "contact_warning_review_required"],
  );
});

test("native mobile contact verification detail safety number is display-only", () => {
  const opened = reduceContactVerificationDetailState(initialContactVerificationDetailState, "open_safety_number");

  assert.equal(opened.mode, "safety_number_open");
  assert.equal(opened.warningResolved, false);
  assert.equal(opened.serverMutationEnabled, false);
  assert.match(describeContactVerificationMode("safety_number_open"), /does not mark the contact verified/);
});

test("native mobile contact verification detail QR placeholder does not scan or verify", () => {
  const opened = reduceContactVerificationDetailState(initialContactVerificationDetailState, "open_qr_placeholder");

  assert.equal(opened.mode, "qr_placeholder_open");
  assert.equal(opened.qrPlaceholder, "phantom-idv1 local preview placeholder");
  assert.equal(opened.networkEnabled, false);
  assert.match(describeContactVerificationMode("qr_placeholder_open"), /display-only/);
});

test("native mobile contact verification detail requires seen before warning review", () => {
  const blocked = reduceContactVerificationDetailState(initialContactVerificationDetailState, "open_warning_review");
  const seen = reduceContactVerificationDetailState(initialContactVerificationDetailState, "mark_warning_seen");
  const review = reduceContactVerificationDetailState(seen, "open_warning_review");

  assert.equal(blocked, initialContactVerificationDetailState);
  assert.equal(seen.warningSeen, true);
  assert.equal(review.mode, "warning_review_open");
});

test("native mobile contact verification detail local review cannot resolve warning", () => {
  const seen = reduceContactVerificationDetailState(initialContactVerificationDetailState, "mark_warning_seen");
  const review = reduceContactVerificationDetailState(seen, "open_warning_review");
  const confirmed = reduceContactVerificationDetailState(review, "confirm_local_review");

  assert.equal(confirmed.localReviewConfirmed, true);
  assert.equal(confirmed.warningResolved, false);
  assert.equal(confirmed.serverMutationEnabled, false);
  assert.match(describeContactVerificationMode("warning_review_open"), /cannot resolve trust or mutate the server/);
});
