import assert from "node:assert/strict";
import { test } from "node:test";

import {
  activeNativeContactWarningItem,
  initialNativeContactWarningPreviewState,
  nativeContactWarningHighestSeverity,
  nativeContactWarningNeedsLocalConfirmation,
  nativeContactWarningPreviewSummary,
  reduceNativeContactWarningPreviewState,
} from "../apps/mobile/src/features/contact-warning-preview.js";

test("native mobile contact warning preview starts with Mini App style blockers visible", () => {
  assert.equal(initialNativeContactWarningPreviewState.version, "native-contact-warning-preview-v1");
  assert.equal(initialNativeContactWarningPreviewState.items.length, 3);
  assert.equal(initialNativeContactWarningPreviewState.localOnly, true);
  assert.equal(initialNativeContactWarningPreviewState.trustWriteEnabled, false);
  assert.equal(initialNativeContactWarningPreviewState.warningResolutionEnabled, false);
  assert.equal(initialNativeContactWarningPreviewState.serverLifecycleMutationEnabled, false);
  assert.equal(initialNativeContactWarningPreviewState.networkEnabled, false);
  assert.equal(initialNativeContactWarningPreviewState.rawIdentifierVisible, false);
  assert.equal(nativeContactWarningHighestSeverity(initialNativeContactWarningPreviewState), "critical");
  assert.equal(
    nativeContactWarningPreviewSummary(initialNativeContactWarningPreviewState),
    "3 ACTIVE / 3 NEW / CRITICAL",
  );
  assert.ok(initialNativeContactWarningPreviewState.items.every((item) => item.maySilentlyUpdateTrust === false));
});

test("native mobile contact warning verification action is seen-only and unresolved", () => {
  const opened = reduceNativeContactWarningPreviewState(initialNativeContactWarningPreviewState, {
    type: "open_action",
    itemId: "local-warning-new-device",
  });
  const active = activeNativeContactWarningItem(opened);

  assert.equal(active?.action, "verify_new_device");
  assert.equal(active?.seen, true);
  assert.equal(active?.resolved, false);
  assert.equal(active?.blocksNewDevice, true);
  assert.equal(opened.trustWriteEnabled, false);
  assert.equal(opened.warningResolutionEnabled, false);
  assert.equal(opened.networkEnabled, false);
  assert.equal(nativeContactWarningPreviewSummary(opened), "3 ACTIVE / 2 NEW / CRITICAL");
});

test("native mobile contact warning local review cannot resolve revoked-device warning", () => {
  const opened = reduceNativeContactWarningPreviewState(initialNativeContactWarningPreviewState, {
    type: "open_action",
    itemId: "local-warning-revoked-device",
  });
  const reviewed = reduceNativeContactWarningPreviewState(opened, {
    type: "confirm_local_review",
    itemId: "local-warning-revoked-device",
  });
  const active = activeNativeContactWarningItem(reviewed);

  assert.equal(active?.action, "stop_using_revoked_device");
  assert.equal(nativeContactWarningNeedsLocalConfirmation(active!), true);
  assert.equal(active?.seen, true);
  assert.equal(active?.localReviewConfirmed, true);
  assert.equal(active?.resolved, false);
  assert.equal(reviewed.trustWriteEnabled, false);
  assert.equal(reviewed.serverLifecycleMutationEnabled, false);
});

test("native mobile contact warning rejects confirmation before seen action", () => {
  const unchanged = reduceNativeContactWarningPreviewState(initialNativeContactWarningPreviewState, {
    type: "confirm_local_review",
    itemId: "local-warning-revoked-device",
  });

  assert.equal(unchanged, initialNativeContactWarningPreviewState);
});
