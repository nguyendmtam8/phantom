import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeOnboardingStep,
  initialOnboardingState,
  reduceOnboardingState,
} from "../apps/mobile/src/features/identity-onboarding.js";

test("native mobile identity onboarding advances only through local checked steps", () => {
  const secureStorage = reduceOnboardingState(initialOnboardingState, "confirm_secure_storage");
  assert.equal(secureStorage.step, "local_confirmation");
  assert.equal(secureStorage.secureStorageChecked, true);
  assert.equal(secureStorage.networkEnabled, false);
  assert.equal(secureStorage.productionReady, false);

  const localPresence = reduceOnboardingState(secureStorage, "confirm_local_presence");
  assert.equal(localPresence.step, "public_intent");
  assert.equal(localPresence.localPresenceChecked, true);
  assert.equal(localPresence.networkEnabled, false);

  const publicIntent = reduceOnboardingState(localPresence, "prepare_public_intent");
  assert.equal(publicIntent.step, "blocked_until_enablement");
  assert.equal(publicIntent.publicIntentPrepared, true);
  assert.equal(publicIntent.networkEnabled, false);
  assert.equal(publicIntent.productionReady, false);
});

test("native mobile identity onboarding rejects out-of-order local actions", () => {
  assert.equal(
    reduceOnboardingState(initialOnboardingState, "prepare_public_intent"),
    initialOnboardingState,
  );
  assert.equal(
    reduceOnboardingState(initialOnboardingState, "confirm_local_presence"),
    initialOnboardingState,
  );
});

test("native mobile identity onboarding descriptions stay user-visible", () => {
  assert.match(describeOnboardingStep("secure_storage"), /secure storage/);
  assert.match(describeOnboardingStep("blocked_until_enablement"), /blocked/);
});

