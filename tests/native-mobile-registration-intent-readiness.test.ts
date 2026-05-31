import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialRegistrationIntentReadinessState,
  reduceRegistrationIntentReadinessState,
  registrationIntentReadinessSummary,
} from "../apps/mobile/src/features/registration-intent-readiness.js";

test("native mobile registration intent readiness starts blocked and local-only", () => {
  assert.equal(initialRegistrationIntentReadinessState.intentPlanReady, false);
  assert.equal(initialRegistrationIntentReadinessState.requestDispatchEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.tokenIssuanceEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.serverMutationEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.telegramAuthEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.rawIdentifierExportEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.networkEnabled, false);
  assert.equal(initialRegistrationIntentReadinessState.productionReady, false);
  assert.deepEqual(
    initialRegistrationIntentReadinessState.blockers,
    [
      "secure_storage_readiness_required",
      "local_confirmation_readiness_required",
      "native_registration_enablement_required",
    ],
  );
});

test("native mobile registration intent readiness prepares local plan only", () => {
  const prepared = reduceRegistrationIntentReadinessState(
    initialRegistrationIntentReadinessState,
    "prepare_intent_plan",
  );

  assert.equal(prepared.intentPlanReady, true);
  assert.equal(prepared.requestDispatchEnabled, false);
  assert.equal(prepared.serverMutationEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(registrationIntentReadinessSummary(prepared), /remain blocked/);
});

test("native mobile registration intent readiness ignores refs before plan", () => {
  const account = reduceRegistrationIntentReadinessState(
    initialRegistrationIntentReadinessState,
    "mark_account_ref",
  );
  const device = reduceRegistrationIntentReadinessState(
    initialRegistrationIntentReadinessState,
    "mark_device_ref",
  );

  assert.equal(account, initialRegistrationIntentReadinessState);
  assert.equal(device, initialRegistrationIntentReadinessState);
});

test("native mobile registration intent readiness marks refs without enabling dispatch", () => {
  const prepared = reduceRegistrationIntentReadinessState(
    initialRegistrationIntentReadinessState,
    "prepare_intent_plan",
  );
  const account = reduceRegistrationIntentReadinessState(prepared, "mark_account_ref");
  const device = reduceRegistrationIntentReadinessState(account, "mark_device_ref");
  const publicRef = reduceRegistrationIntentReadinessState(device, "mark_public_identity_ref");
  const bound = reduceRegistrationIntentReadinessState(publicRef, "mark_local_confirmation_binding");

  assert.equal(bound.accountRefReady, true);
  assert.equal(bound.deviceRefReady, true);
  assert.equal(bound.publicIdentityRefReady, true);
  assert.equal(bound.localConfirmationBindingReady, true);
  assert.equal(bound.requestDispatchEnabled, false);
  assert.equal(bound.tokenIssuanceEnabled, false);
  assert.equal(bound.serverMutationEnabled, false);
  assert.equal(bound.telegramAuthEnabled, false);
  assert.equal(bound.rawIdentifierExportEnabled, false);
  assert.equal(bound.networkEnabled, false);
});
