import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialSecureStorageReadinessState,
  reduceSecureStorageReadinessState,
  secureStorageReadinessSummary,
} from "../apps/mobile/src/features/secure-storage-readiness.js";

test("native mobile secure storage readiness starts blocked and local-only", () => {
  assert.equal(initialSecureStorageReadinessState.storagePlanReady, false);
  assert.equal(initialSecureStorageReadinessState.secureStoreProbeRequired, true);
  assert.equal(initialSecureStorageReadinessState.localPresenceRequired, true);
  assert.equal(initialSecureStorageReadinessState.productionSecretWritesEnabled, false);
  assert.equal(initialSecureStorageReadinessState.lifecycleSecretStorageEnabled, false);
  assert.equal(initialSecureStorageReadinessState.keyMaterialStorageEnabled, false);
  assert.equal(initialSecureStorageReadinessState.rawIdentifierStorageEnabled, false);
  assert.equal(initialSecureStorageReadinessState.networkEnabled, false);
  assert.deepEqual(
    initialSecureStorageReadinessState.blockers,
    ["secure_store_probe_required", "local_presence_required", "native_registration_enablement_required"],
  );
});

test("native mobile secure storage readiness prepares local plan only", () => {
  const prepared = reduceSecureStorageReadinessState(
    initialSecureStorageReadinessState,
    "prepare_storage_plan",
  );

  assert.equal(prepared.storagePlanReady, true);
  assert.equal(prepared.productionSecretWritesEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(secureStorageReadinessSummary(prepared), /production secret writes remain disabled/);
});

test("native mobile secure storage readiness ignores container actions before plan", () => {
  const device = reduceSecureStorageReadinessState(
    initialSecureStorageReadinessState,
    "mark_device_container",
  );
  const lifecycle = reduceSecureStorageReadinessState(
    initialSecureStorageReadinessState,
    "mark_lifecycle_container",
  );

  assert.equal(device, initialSecureStorageReadinessState);
  assert.equal(lifecycle, initialSecureStorageReadinessState);
});

test("native mobile secure storage readiness marks containers without enabling secret writes", () => {
  const prepared = reduceSecureStorageReadinessState(
    initialSecureStorageReadinessState,
    "prepare_storage_plan",
  );
  const device = reduceSecureStorageReadinessState(prepared, "mark_device_container");
  const lifecycle = reduceSecureStorageReadinessState(device, "mark_lifecycle_container");
  const identity = reduceSecureStorageReadinessState(lifecycle, "mark_identity_key_ref");
  const signing = reduceSecureStorageReadinessState(identity, "mark_signing_key_ref");

  assert.equal(signing.deviceStateContainerReady, true);
  assert.equal(signing.lifecycleSessionContainerReady, true);
  assert.equal(signing.identityKeyRefContainerReady, true);
  assert.equal(signing.signingKeyRefContainerReady, true);
  assert.equal(signing.lifecycleSecretStorageEnabled, false);
  assert.equal(signing.keyMaterialStorageEnabled, false);
  assert.equal(signing.rawIdentifierStorageEnabled, false);
  assert.equal(signing.networkEnabled, false);
});
