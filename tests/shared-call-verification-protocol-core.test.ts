import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  computeSas,
  extractDtlsFingerprint,
} from "../mini-app/src/webrtc.ts";
import {
  buildSharedCallSasMaterial,
  buildSharedCallSasResult,
  computeSharedCallSas,
  extractSharedDtlsFingerprint,
  formatSharedDtlsFingerprint,
  normalizeSharedCallSas,
  normalizeSharedDtlsFingerprint,
  serializeSharedCallSasMaterial,
  SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION,
  SHARED_CALL_SAS_VERSION,
} from "../src/shared/callVerificationProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const callSas = vectors.callSas;

test("shared call verification protocol core has an explicit version", () => {
  assert.equal(SHARED_CALL_VERIFICATION_PROTOCOL_CORE_VERSION, 1);
  assert.equal(SHARED_CALL_SAS_VERSION, "phantom-sas-v1");
});

test("shared call verification core extracts DTLS fingerprints like the Mini App", () => {
  assert.equal(extractSharedDtlsFingerprint(callSas.sdp), callSas.fingerprintA);
  assert.equal(extractSharedDtlsFingerprint(callSas.sdp), extractDtlsFingerprint(callSas.sdp));
  assert.equal(
    normalizeSharedDtlsFingerprint("00:11:22:33:44:55:66:77:88:99:aa:bb:cc:dd:ee:ff:00:11:22:33:44:55:66:77:88:99:aa:bb:cc:dd:ee:ff"),
    callSas.fingerprintA,
  );
  assert.equal(
    formatSharedDtlsFingerprint(callSas.fingerprintA),
    "00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF",
  );
});

test("shared call SAS matches Mini App and canonical vectors", async () => {
  const input = {
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: callSas.fingerprintB,
    sessionId: callSas.sessionId,
  };

  assert.equal(
    serializeSharedCallSasMaterial(input),
    `${SHARED_CALL_SAS_VERSION}|${callSas.fingerprintA}|${callSas.fingerprintB}|${callSas.sessionId}`,
  );
  assert.deepEqual(buildSharedCallSasMaterial(input), {
    v: 1,
    kind: "call-sas-material",
    sas_version: SHARED_CALL_SAS_VERSION,
    fingerprint_a: callSas.fingerprintA,
    fingerprint_b: callSas.fingerprintB,
    session_id: callSas.sessionId,
    material: `${SHARED_CALL_SAS_VERSION}|${callSas.fingerprintA}|${callSas.fingerprintB}|${callSas.sessionId}`,
  });
  assert.equal(await computeSharedCallSas(input), callSas.sas);
  assert.equal(
    await computeSharedCallSas({
      local_fingerprint: callSas.fingerprintB,
      remote_fingerprint: callSas.fingerprintA,
      session_id: callSas.sessionId,
    }),
    callSas.sas,
  );
  assert.equal(
    await computeSharedCallSas(input),
    await computeSas(callSas.fingerprintB, callSas.fingerprintA, callSas.sessionId),
  );
  assert.deepEqual(await buildSharedCallSasResult(input), {
    v: 1,
    kind: "call-sas-material",
    sas_version: SHARED_CALL_SAS_VERSION,
    fingerprint_a: callSas.fingerprintA,
    fingerprint_b: callSas.fingerprintB,
    session_id: callSas.sessionId,
    material: `${SHARED_CALL_SAS_VERSION}|${callSas.fingerprintA}|${callSas.fingerprintB}|${callSas.sessionId}`,
    sas: callSas.sas,
  });
});

test("shared call verification parser rejects malformed fingerprints, sessions, and SAS codes", async () => {
  assert.equal(extractSharedDtlsFingerprint("v=0\r\n"), null);
  assert.equal(extractSharedDtlsFingerprint("a=fingerprint:sha-1 AA:BB\r\n"), null);
  assert.equal(normalizeSharedDtlsFingerprint("0011"), null);
  assert.equal(normalizeSharedCallSas(callSas.sas), callSas.sas);
  assert.equal(normalizeSharedCallSas("39-54515"), null);

  await assert.rejects(() => computeSharedCallSas({
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: "not-a-fingerprint",
    sessionId: callSas.sessionId,
  }));
  await assert.rejects(() => computeSharedCallSas({
    localFingerprint: callSas.fingerprintA,
    remoteFingerprint: callSas.fingerprintB,
    sessionId: "../session",
  }));
});

test("shared call verification protocol core remains public call metadata only", () => {
  const source = readFileSync("src/shared/callVerificationProtocolCore.ts", "utf8");

  assert.doesNotMatch(source, /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(source, /RTCPeerConnection|MediaStream|getUserMedia|navigator|fetch|XMLHttpRequest|WebSocket|localStorage|indexedDB/i);
  assert.doesNotMatch(source, /device_lifecycle_auth_tokens|issueLifecycleDeviceToken|createDeviceLifecycleTokenBootstrapRuntimeRouter/i);
});

test("shared call verification protocol core gate is wired into release checks", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts?.["check:shared-call-verification-protocol-core"],
    "node scripts/check-shared-call-verification-protocol-core.js",
  );

  assert.match(readFileSync("scripts/verify.js", "utf8"), /check:shared-call-verification-protocol-core/);
  assert.match(readFileSync(".github/workflows/verify.yml", "utf8"), /npm run check:shared-call-verification-protocol-core/);
  assert.match(readFileSync("scripts/deploy.sh", "utf8"), /CHECK_SHARED_CALL_VERIFICATION_PROTOCOL_CORE/);
  assert.match(
    readFileSync("docs/SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md", "utf8"),
    /shared_call_verification_protocol_core_phase_1_gate/,
  );
});
