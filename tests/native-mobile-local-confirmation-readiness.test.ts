import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialLocalConfirmationReadinessState,
  localConfirmationReadinessSummary,
  reduceLocalConfirmationReadinessState,
} from "../apps/mobile/src/features/local-confirmation-readiness.js";

test("native mobile local confirmation readiness starts blocked and local-only", () => {
  assert.equal(initialLocalConfirmationReadinessState.confirmationPlanReady, false);
  assert.equal(initialLocalConfirmationReadinessState.systemBiometricPromptEnabled, false);
  assert.equal(initialLocalConfirmationReadinessState.signingEnabled, false);
  assert.equal(initialLocalConfirmationReadinessState.tokenBootstrapEnabled, false);
  assert.equal(initialLocalConfirmationReadinessState.registrationRequestEnabled, false);
  assert.equal(initialLocalConfirmationReadinessState.networkEnabled, false);
  assert.equal(initialLocalConfirmationReadinessState.productionReady, false);
  assert.deepEqual(
    initialLocalConfirmationReadinessState.blockers,
    ["secure_storage_readiness_required", "native_local_auth_adapter_required", "registration_enablement_required"],
  );
});

test("native mobile local confirmation readiness prepares local plan only", () => {
  const prepared = reduceLocalConfirmationReadinessState(
    initialLocalConfirmationReadinessState,
    "prepare_confirmation_plan",
  );

  assert.equal(prepared.confirmationPlanReady, true);
  assert.equal(prepared.systemBiometricPromptEnabled, false);
  assert.equal(prepared.signingEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(localConfirmationReadinessSummary(prepared), /remain blocked/);
});

test("native mobile local confirmation readiness ignores checks before plan", () => {
  const prompt = reduceLocalConfirmationReadinessState(
    initialLocalConfirmationReadinessState,
    "mark_user_presence_prompt",
  );
  const freshness = reduceLocalConfirmationReadinessState(
    initialLocalConfirmationReadinessState,
    "mark_fresh_confirmation_ref",
  );

  assert.equal(prompt, initialLocalConfirmationReadinessState);
  assert.equal(freshness, initialLocalConfirmationReadinessState);
});

test("native mobile local confirmation readiness marks checks without enabling auth or transport", () => {
  const prepared = reduceLocalConfirmationReadinessState(
    initialLocalConfirmationReadinessState,
    "prepare_confirmation_plan",
  );
  const prompt = reduceLocalConfirmationReadinessState(prepared, "mark_user_presence_prompt");
  const freshness = reduceLocalConfirmationReadinessState(prompt, "mark_fresh_confirmation_ref");
  const background = reduceLocalConfirmationReadinessState(freshness, "mark_background_rejection");
  const remote = reduceLocalConfirmationReadinessState(background, "mark_remote_rejection");

  assert.equal(remote.userPresencePromptReady, true);
  assert.equal(remote.freshConfirmationRefReady, true);
  assert.equal(remote.backgroundAttemptRejected, true);
  assert.equal(remote.remoteAttemptRejected, true);
  assert.equal(remote.systemBiometricPromptEnabled, false);
  assert.equal(remote.signingEnabled, false);
  assert.equal(remote.tokenBootstrapEnabled, false);
  assert.equal(remote.registrationRequestEnabled, false);
  assert.equal(remote.networkEnabled, false);
});
