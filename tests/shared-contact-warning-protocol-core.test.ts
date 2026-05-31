import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  deviceLifecycleContactWarningUiModel,
  evaluateDeviceLifecycleApiContactWarningConsumption,
  normalizeDeviceLifecycleContactWarning,
} from "../mini-app/src/deviceLifecycleContactWarning.ts";
import {
  evaluateDeviceLifecycleContactWarning,
} from "../src/services/deviceLifecycleContactWarningPolicy.js";
import {
  evaluateSharedDeviceLifecycleApiContactWarningConsumption,
  normalizeSharedDeviceLifecycleContactWarning,
  sharedDeviceLifecycleContactWarningUiModel,
  SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION,
  type SharedDeviceLifecycleContactWarning,
} from "../src/shared/contactWarningProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const contactWarningVectors = vectors.deviceLifecycleContactWarning;

function linkedWarning(
  overrides: Partial<SharedDeviceLifecycleContactWarning> = {},
): SharedDeviceLifecycleContactWarning {
  return {
    status: "visible_warning",
    warning: "new_device_linked",
    severity: "notice",
    account_id: "acct_alice",
    device_id: "dev_new",
    trust_action: "require_new_device_verification",
    send_action: "block_new_device_until_verified",
    requires_contact_notice: true,
    requires_contact_reverification: false,
    requires_key_rotation_fanout: true,
    accepted_lifecycle_mutation: true,
    may_silently_update_trust: false,
    ...overrides,
  };
}

test("shared contact-warning protocol core has an explicit version", () => {
  assert.equal(SHARED_CONTACT_WARNING_PROTOCOL_CORE_VERSION, 1);
});

test("shared contact-warning core matches canonical activation and revocation vectors", () => {
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.activationSuccessResponse,
    ),
    evaluateDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.activationSuccessResponse,
    ),
  );
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.revocationSuccessResponse,
    ),
    evaluateDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.revocationSuccessResponse,
    ),
  );
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.replaySuccessResponse,
    ),
    { status: "no_warning_required", api_status: "replay" },
  );
});

test("shared contact-warning core matches Mini App UI model derivation", () => {
  for (const [warningKey, uiKey] of [
    ["activationWarning", "activationUiModel"],
    ["revocationWarning", "revocationUiModel"],
    ["lostDeviceWarning", "lostDeviceUiModel"],
    ["accountResetRequiredWarning", "accountResetRequiredUiModel"],
  ] as const) {
    const warning = normalizeSharedDeviceLifecycleContactWarning(contactWarningVectors[warningKey]);
    assert.notEqual(warning, null);
    assert.deepEqual(
      warning ? sharedDeviceLifecycleContactWarningUiModel(warning) : null,
      contactWarningVectors[uiKey],
    );
    assert.deepEqual(
      warning ? sharedDeviceLifecycleContactWarningUiModel(warning) : null,
      deviceLifecycleContactWarningUiModel(contactWarningVectors[warningKey]),
    );
  }
});

test("shared contact-warning parser rejects malformed, overbroad, or silent-trust warnings", () => {
  const invalidCases = [
    null,
    { ...linkedWarning(), extra: true },
    { ...linkedWarning(), may_silently_update_trust: true },
    { ...linkedWarning(), requires_contact_notice: false },
    { ...linkedWarning(), account_id: "../acct" },
    { ...linkedWarning(), severity: "critical" },
    { ...linkedWarning(), send_action: "allow_existing_verified_devices" },
  ];

  for (const input of invalidCases) {
    assert.equal(normalizeSharedDeviceLifecycleContactWarning(input), null);
    assert.equal(normalizeDeviceLifecycleContactWarning(input), null);
  }
});

test("shared contact-warning core blocks missing, unexpected, and mismatched response metadata", () => {
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.activationMissingWarningResponse,
    ),
    { status: "blocked", reason: "missing_contact_warning" },
  );
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(
      contactWarningVectors.activationMismatchedWarningResponse,
    ),
    { status: "blocked", reason: "contact_warning_status_mismatch" },
  );
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption({
      ...contactWarningVectors.replaySuccessResponse,
      contact_warning: contactWarningVectors.activationWarning,
    }),
    { status: "blocked", reason: "unexpected_contact_warning" },
  );
});

test("shared contact-warning core remains aligned with backend policy output", () => {
  const linked = evaluateDeviceLifecycleContactWarning({
    kind: "device_linked",
    account_id: contactWarningVectors.activationWarning.account_id,
    device_id: contactWarningVectors.activationWarning.device_id,
  });
  assert.deepEqual(linked, contactWarningVectors.activationWarning);
  assert.deepEqual(
    normalizeSharedDeviceLifecycleContactWarning(linked),
    contactWarningVectors.activationWarning,
  );

  const lost = evaluateDeviceLifecycleContactWarning({
    kind: "device_revoked",
    account_id: contactWarningVectors.lostDeviceWarning.account_id,
    device_id: contactWarningVectors.lostDeviceWarning.device_id,
    revoke_reason: "lost",
  });
  assert.deepEqual(
    normalizeSharedDeviceLifecycleContactWarning(lost),
    contactWarningVectors.lostDeviceWarning,
  );
});

test("shared contact-warning protocol core remains public metadata only", () => {
  const source = readFileSync("src/shared/contactWarningProtocolCore.ts", "utf8");

  assert.doesNotMatch(source, /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(source, /fetch|XMLHttpRequest|WebSocket|persistent write|device_lifecycle_auth_tokens/i);
  assert.doesNotMatch(source, /issueLifecycleDeviceToken|rotateLifecycleDeviceToken|createDeviceLifecycleTokenBootstrapRuntimeRouter/i);
});

test("shared contact-warning protocol core gate is wired into release checks", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts?.["check:shared-contact-warning-protocol-core"],
    "node scripts/check-shared-contact-warning-protocol-core.js",
  );

  assert.match(readFileSync("scripts/verify.js", "utf8"), /check:shared-contact-warning-protocol-core/);
  assert.match(readFileSync(".github/workflows/verify.yml", "utf8"), /npm run check:shared-contact-warning-protocol-core/);
  assert.match(readFileSync("scripts/deploy.sh", "utf8"), /CHECK_SHARED_CONTACT_WARNING_PROTOCOL_CORE/);
  assert.match(
    readFileSync("docs/SHARED_CONTACT_WARNING_PROTOCOL_CORE.md", "utf8"),
    /shared_contact_warning_protocol_core_phase_1_gate/,
  );
});
