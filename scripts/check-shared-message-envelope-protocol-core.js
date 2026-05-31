#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distModule = "dist/shared/messageEnvelopeProtocolCore.js";
const sourceModule = "src/shared/messageEnvelopeProtocolCore.ts";
const miniAppModule = "mini-app/src/messageEnvelope.ts";
const protocolVectorsFile = "tests/fixtures/protocol-vectors.v1.json";
const contractDoc = "docs/SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md";
const packageFile = "package.json";
const verifyScript = "scripts/verify.js";
const ciWorkflow = ".github/workflows/verify.yml";
const deployScript = "scripts/deploy.sh";
const commandName = "check:shared-message-envelope-protocol-core";
const commandLine = "npm run check:shared-message-envelope-protocol-core";
const contractMarker = "shared_message_envelope_protocol_core_phase_1_gate";

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readTextIfExists(relativePath) {
  const fullPath = projectPath(relativePath);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
}

function readJson(relativePath) {
  return JSON.parse(readText(relativePath));
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function stable(value) {
  return JSON.stringify(value, Object.keys(value ?? {}).sort());
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    fail(message, [
      `Expected: ${expected}`,
      `Actual: ${actual}`,
    ]);
  }
}

function assertDeepEqual(actual, expected, message) {
  const actualJson = JSON.stringify(actual);
  const expectedJson = JSON.stringify(expected);
  if (actualJson !== expectedJson) {
    fail(message, [
      `Expected: ${expectedJson}`,
      `Actual: ${actualJson}`,
    ]);
  }
}

function assertIncludes(source, needle, label) {
  if (!source.includes(needle)) {
    fail(`${label} is missing required marker.`, [needle]);
  }
}

function assertNotMatches(source, pattern, label) {
  const match = source.match(pattern);
  if (match) {
    fail(`${label} contains a forbidden marker.`, [match[0]]);
  }
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Shared message envelope protocol core check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:shared-message-envelope-protocol-core.",
  ]);
}

const sharedCore = await import(pathToFileURL(distModulePath).href);
const requiredExports = [
  "SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION",
  "serializeSharedMessagePlaintext",
  "parseSharedMessagePlaintext",
  "serializeSharedMessageCiphertextAad",
  "parseSharedMessageCiphertextAad",
  "serializeSharedAttachmentCiphertextAad",
  "parseSharedAttachmentCiphertextAad",
];

for (const exportName of requiredExports) {
  if (!(exportName in sharedCore)) {
    fail("Shared message envelope protocol core is missing a required export.", [exportName]);
  }
}

assertEqual(
  sharedCore.SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION,
  1,
  "Shared message envelope protocol core version changed unexpectedly.",
);

const vectors = readJson(protocolVectorsFile);
const plaintext = vectors.messagePlaintextV1;
const messageAad = vectors.messageCiphertextAadV1;
const messageAadWithEpoch = vectors.messageCiphertextAadWithEpochV1;
const attachmentAad = vectors.attachmentCiphertextAadV1;
const attachmentAadWithEpoch = vectors.attachmentCiphertextAadWithEpochV1;

assertEqual(
  sharedCore.serializeSharedMessagePlaintext({ body: plaintext.text.body }),
  plaintext.text.serialized,
  "Shared message plaintext text serialization drifted.",
);

const attachmentPayload = {
  body: plaintext.attachment.body,
  attachment: {
    id: plaintext.attachment.id,
    iv: plaintext.attachment.iv,
    meta: plaintext.attachment.meta,
  },
};
assertEqual(
  sharedCore.serializeSharedMessagePlaintext(attachmentPayload),
  plaintext.attachment.serialized,
  "Shared message plaintext attachment serialization drifted.",
);

assertDeepEqual(
  sharedCore.parseSharedMessagePlaintext(plaintext.attachment.serialized),
  { body: plaintext.attachment.body, attachment: attachmentPayload.attachment, version: 1 },
  "Shared message plaintext parser drifted for canonical attachment envelope.",
);

assertDeepEqual(
  sharedCore.parseSharedMessagePlaintext(plaintext.legacyJsonSerialized),
  { body: plaintext.attachment.body, attachment: attachmentPayload.attachment, version: "legacy-json" },
  "Shared message plaintext parser drifted for legacy JSON envelope.",
);

assertDeepEqual(
  sharedCore.parseSharedMessagePlaintext(plaintext.legacyRawSerialized),
  { body: plaintext.legacyRawSerialized, version: "legacy-raw" },
  "Shared message plaintext parser drifted for legacy raw envelope.",
);

assertEqual(
  sharedCore.serializeSharedMessageCiphertextAad({
    sessionId: messageAad.sessionId,
    messageId: messageAad.messageId,
    senderUserId: messageAad.senderUserId,
  }),
  messageAad.aad,
  "Shared message ciphertext AAD serialization drifted.",
);

assertDeepEqual(
  sharedCore.parseSharedMessageCiphertextAad(messageAad.aad),
  JSON.parse(messageAad.aad),
  "Shared message ciphertext AAD parser rejected the canonical vector.",
);

assertEqual(
  sharedCore.serializeSharedMessageCiphertextAad({
    session_id: messageAadWithEpoch.sessionId,
    message_id: messageAadWithEpoch.messageId,
    sender_user_id: messageAadWithEpoch.senderUserId,
    sender_key_epoch: messageAadWithEpoch.senderKeyEpoch,
  }),
  messageAadWithEpoch.aad,
  "Shared message ciphertext AAD with epoch serialization drifted.",
);

assertEqual(
  sharedCore.serializeSharedAttachmentCiphertextAad({
    sessionId: attachmentAad.sessionId,
    attachmentId: attachmentAad.attachmentId,
    senderUserId: attachmentAad.senderUserId,
  }),
  attachmentAad.aad,
  "Shared attachment ciphertext AAD serialization drifted.",
);

assertDeepEqual(
  sharedCore.parseSharedAttachmentCiphertextAad(attachmentAad.aad),
  JSON.parse(attachmentAad.aad),
  "Shared attachment ciphertext AAD parser rejected the canonical vector.",
);

assertEqual(
  sharedCore.serializeSharedAttachmentCiphertextAad({
    session_id: attachmentAadWithEpoch.sessionId,
    attachment_id: attachmentAadWithEpoch.attachmentId,
    sender_user_id: attachmentAadWithEpoch.senderUserId,
    sender_key_epoch: attachmentAadWithEpoch.senderKeyEpoch,
  }),
  attachmentAadWithEpoch.aad,
  "Shared attachment ciphertext AAD with epoch serialization drifted.",
);

const invalidAadCases = [
  JSON.stringify({ ...JSON.parse(messageAad.aad), extra: true }),
  JSON.stringify({ ...JSON.parse(messageAad.aad), plaintext_v: 2 }),
  JSON.stringify({ ...JSON.parse(messageAad.aad), sender_key_epoch: -1 }),
  JSON.stringify({ ...JSON.parse(attachmentAad.aad), extra: true }),
  JSON.stringify({ ...JSON.parse(attachmentAad.aad), attachment_v: 2 }),
  JSON.stringify({ kind: "message-aad", v: 1, session_id: messageAad.sessionId }),
];

for (const invalid of invalidAadCases) {
  if (
    sharedCore.parseSharedMessageCiphertextAad(invalid)
    || sharedCore.parseSharedAttachmentCiphertextAad(invalid)
  ) {
    fail("Shared message envelope AAD parser accepted malformed metadata.", [stable(JSON.parse(invalid))]);
  }
}

const sharedSource = `${readText(sourceModule)}\n${readTextIfExists(distModule)}`;
assertNotMatches(
  sharedSource,
  /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram|fetch|XMLHttpRequest|WebSocket|crypto\.subtle|localStorage|indexedDB|device_lifecycle_auth_tokens/i,
  "Shared message envelope protocol core source",
);

assertNotMatches(
  sharedSource,
  /createDeviceLifecycleTokenBootstrapRuntimeRouter|issueLifecycleDeviceToken|rotateLifecycleDeviceToken/i,
  "Shared message envelope protocol core source",
);

const miniAppSource = readText(miniAppModule);
for (const miniAppMarker of [
  "serializeMessagePlaintext",
  "parseMessagePlaintext",
  "serializeMessageCiphertextAad",
  "serializeAttachmentCiphertextAad",
]) {
  assertIncludes(miniAppSource, miniAppMarker, miniAppModule);
}

const packageJson = readJson(packageFile);
if (packageJson.scripts?.[commandName] !== "node scripts/check-shared-message-envelope-protocol-core.js") {
  fail("package.json does not expose the shared message envelope protocol core check.", [commandName]);
}

assertIncludes(readText(verifyScript), commandName, "scripts/verify.js");
assertIncludes(readText(ciWorkflow), commandLine, ".github/workflows/verify.yml");
assertIncludes(readText(deployScript), commandLine, "scripts/deploy.sh");
assertIncludes(readText(deployScript), "CHECK_SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE", "scripts/deploy.sh");
assertIncludes(readText(contractDoc), contractMarker, contractDoc);
assertIncludes(readText("docs/INDEX.md"), "SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md", "docs/INDEX.md");
assertIncludes(readText("docs/DOCUMENTATION_MAINTENANCE.md"), "SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md", "docs/DOCUMENTATION_MAINTENANCE.md");
assertIncludes(readText("docs/SECURITY_ROADMAP.md"), sourceModule, "docs/SECURITY_ROADMAP.md");
assertIncludes(readText("docs/CROSS_PLATFORM_PLAN.md"), sourceModule, "docs/CROSS_PLATFORM_PLAN.md");
assertIncludes(readText("docs/PROTOCOL.md"), sourceModule, "docs/PROTOCOL.md");
assertIncludes(readText("docs/ARCHITECTURE.md"), sourceModule, "docs/ARCHITECTURE.md");
assertIncludes(readText("docs/SECURITY_MODEL.md"), sourceModule, "docs/SECURITY_MODEL.md");
assertIncludes(readText("docs/IMPLEMENTATION_STATUS.md"), sourceModule, "docs/IMPLEMENTATION_STATUS.md");
assertIncludes(readText("README.md"), commandName, "README.md");
assertIncludes(readText("AGENTS.md"), sourceModule, "AGENTS.md");

console.log("Shared message envelope protocol core check passed.");
