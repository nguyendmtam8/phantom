import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createNativeRegistrationRequestResponseContractDeclaration,
  createNativeRegistrationRequestResponseFixtureSet,
  evaluateNativeRegistrationRequestResponseContract,
} from "../src/services/nativeRegistrationRequestResponseContract.js";
import {
  loadNativeRegistrationRequestResponseContract,
  NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT,
} from "../native/shared/app-shell/nativeRegistrationRequestResponseContract.mjs";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

const fixture = JSON.parse(read("tests/fixtures/native-registration-request-response-contract.v1.json"));

test("native registration request/response fixture is canonical", () => {
  assert.deepEqual(fixture, createNativeRegistrationRequestResponseFixtureSet());
});

test("native registration request/response contract keeps runtime disabled", () => {
  const declaration = createNativeRegistrationRequestResponseContractDeclaration();

  assert.equal(declaration.kind, "phantom-native-registration-request-response-contract");
  assert.equal(declaration.currentRuntimeState, "unmounted_disabled");
  assert.equal(declaration.futureEndpoint, "POST /api/native/identity-devices/register");
  assert.equal(declaration.currentBridgeEndpoint, "POST /api/me/identity-devices");
  assert.equal(declaration.requestPolicy, "public_registration_intent_plus_hash_only_auth_context");
  assert.equal(declaration.responsePolicy, "success_without_tokens_and_typed_errors");
  assert.equal(declaration.retryPolicy, "retry_after_metadata_only");
  assert.equal(declaration.diagnosticsPolicy, "redacted_metadata_only");
  assert.equal(declaration.runtimeNetworkAccess, "forbidden");
  assert.equal(declaration.serverRegistrationMutation, "forbidden");
  assert.equal(declaration.telegramAuthDependency, "forbidden");
  assert.equal(declaration.tokenIssuance, "disabled");
  assert.equal(declaration.plaintextTokenReturn, "forbidden");
  assert.equal(declaration.plaintextTokenStorage, "forbidden");
  assert.equal(declaration.privateMaterialAccess, "forbidden");
  assert.equal(declaration.privateKeyExport, "forbidden");
  assert.equal(declaration.rawIdentifierDiagnostics, "forbidden");
  assert.equal(declaration.persistentRegistrationLogs, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
});

test("native registration request/response shared declaration stays aligned", () => {
  const declaration = createNativeRegistrationRequestResponseContractDeclaration();
  const shared = loadNativeRegistrationRequestResponseContract();

  assert.equal(shared, NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT);
  assert.equal(shared.kind, declaration.kind);
  assert.equal(shared.status, declaration.status);
  assert.equal(shared.fixtureRef, "tests/fixtures/native-registration-request-response-contract.v1.json");
  assert.equal(shared.requestPolicy, declaration.requestPolicy);
  assert.equal(shared.responsePolicy, declaration.responsePolicy);
  assert.equal(shared.tokenIssuance, "disabled");
  assert.equal(shared.plaintextTokenReturn, "forbidden");
});

test("native registration request/response fixture carries no plaintext tokens or private keys", () => {
  const serialized = JSON.stringify(fixture);

  for (const forbidden of [
    "identity_private_key",
    "device_private_key",
    "signing_private_key",
    "private_key",
    "telegram_init_data",
  ]) {
    assert.equal(serialized.includes(forbidden), true, `${forbidden} must remain listed as forbidden`);
  }

  assert.equal(fixture.successResponses.registered_without_tokens.token, null);
  assert.equal(fixture.successResponses.registered_without_tokens.plaintext_token, null);
  assert.equal(fixture.successResponses.already_registered_idempotent.token, null);
  assert.equal(fixture.successResponses.already_registered_idempotent.plaintext_token, null);
});

test("native registration request/response evaluator accepts ready disabled contract", () => {
  const evaluation = evaluateNativeRegistrationRequestResponseContract({
    declaration: createNativeRegistrationRequestResponseContractDeclaration(),
    fixture,
    sources: {
      currentPublicServerSource: "app.use('/api/me/identity-devices', identityDeviceRouter)",
    },
  });

  assert.equal(evaluation.status, "native_registration_request_response_contract_ready");
  assert.deepEqual(evaluation.issues, []);
});

test("native registration request/response evaluator rejects unsafe drift", () => {
  const declaration = createNativeRegistrationRequestResponseContractDeclaration();

  const tokenEvaluation = evaluateNativeRegistrationRequestResponseContract({
    declaration: { ...declaration, tokenIssuance: "enabled" },
    fixture,
  });
  assert.equal(tokenEvaluation.issues.some((issue) => issue.status === "token_issuance_enabled"), true);

  const missingConflictEvaluation = evaluateNativeRegistrationRequestResponseContract({
    declaration: {
      ...declaration,
      requiredResponseCases: declaration.requiredResponseCases.filter((name) => name !== "account_ownership_conflict"),
    },
    fixture,
  });
  assert.equal(missingConflictEvaluation.issues.some((issue) => issue.status === "missing_response_case"), true);

  const mountedRuntimeEvaluation = evaluateNativeRegistrationRequestResponseContract({
    declaration,
    fixture,
    sources: {
      currentPublicServerSource: "createNativeRegistrationRuntimeRouter({});",
    },
  });
  assert.equal(mountedRuntimeEvaluation.issues.some((issue) => issue.status === "unsafe_source_marker"), true);
});

test("native registration request/response check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-registration-request-response-contract"],
    "node scripts/check-native-registration-request-response-contract.js",
  );

  assert.match(read("scripts/verify.js"), /check:native-registration-request-response-contract/);
  assert.match(read("docs/NATIVE_REGISTRATION_REQUEST_RESPONSE_CONTRACT.md"), /native-registration-request-response-contract/);
  assert.match(read("docs/NATIVE_PHASE_A_READINESS.md"), /native registration request\/response contract/);

  const scriptPath = fileURLToPath(new URL("../scripts/check-native-registration-request-response-contract.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
