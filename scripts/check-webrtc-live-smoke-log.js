#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const REQUIRED_PER_CLIENT_EVENTS = ["voice_joined"];
const REQUIRED_COMBINED_EVENTS = [
  "voice_peer_joined",
  "send_offer",
  "receive_offer",
  "send_answer",
  "receive_answer",
];

const SENSITIVE_KEY_PATTERN = /(sdp|candidate|init.?data|authorization|token|secret|private|key|cookie)/i;
const SENSITIVE_VALUE_PATTERN =
  /(candidate:|typ\s+(host|srflx|relay)|a=fingerprint|BEGIN\s+(PRIVATE|OPENSSH)|auth_date=|query_id=|user=%7B|\b(?:\d{1,3}\.){3}\d{1,3}\b)/i;

function fail(message) {
  console.error(`webrtc live smoke log check failed: ${message}`);
  process.exitCode = 1;
}

function readSnapshot(path) {
  const parsed = JSON.parse(readFileSync(path, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new Error(`${path} must contain a JSON array from window.__PHANTOM_WEBRTC_SMOKE__.snapshot()`);
  }
  return parsed;
}

function assertEventShape(event, label, index) {
  if (!event || typeof event !== "object" || Array.isArray(event)) {
    throw new Error(`${label}[${index}] must be an object`);
  }
  if (event.source !== "ws" && event.source !== "voice") {
    throw new Error(`${label}[${index}] has invalid source`);
  }
  if (typeof event.event !== "string" || event.event.length === 0) {
    throw new Error(`${label}[${index}] has invalid event`);
  }
  if (typeof event.ts !== "string" || Number.isNaN(Date.parse(event.ts))) {
    throw new Error(`${label}[${index}] has invalid timestamp`);
  }
  if ("detail" in event && (typeof event.detail !== "object" || event.detail === null || Array.isArray(event.detail))) {
    throw new Error(`${label}[${index}] detail must be an object when present`);
  }
}

function assertNoSensitivePayload(value, path = "event") {
  if (value === null || value === undefined) return;
  if (typeof value === "string") {
    if (SENSITIVE_VALUE_PATTERN.test(value)) {
      throw new Error(`${path} contains sensitive signaling, auth, key, or network material`);
    }
    return;
  }
  if (typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoSensitivePayload(item, `${path}[${index}]`));
    return;
  }
  for (const [key, nested] of Object.entries(value)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      throw new Error(`${path}.${key} uses a sensitive diagnostic key`);
    }
    assertNoSensitivePayload(nested, `${path}.${key}`);
  }
}

function hasEvent(events, name) {
  return events.some((event) => event.event === name);
}

function hasRemoteTrack(events, kind) {
  return events.some((event) => event.event === "remote_track" && event.detail?.kind === kind);
}

function hasConnectedState(events) {
  return events.some(
    (event) =>
      (event.event === "connection_state" || event.event === "ice_connection_state") &&
      (event.detail?.state === "connected" || event.detail?.state === "completed"),
  );
}

function validateClient(events, label) {
  events.forEach((event, index) => {
    assertEventShape(event, label, index);
    assertNoSensitivePayload(event, `${label}[${index}]`);
  });

  for (const name of REQUIRED_PER_CLIENT_EVENTS) {
    if (!hasEvent(events, name)) {
      throw new Error(`${label} is missing ${name}`);
    }
  }
}

export function validateWebRtcLiveSmokeSnapshots(clientA, clientB) {
  validateClient(clientA, "clientA");
  validateClient(clientB, "clientB");

  const combined = [...clientA, ...clientB];
  for (const name of REQUIRED_COMBINED_EVENTS) {
    if (!hasEvent(combined, name)) {
      throw new Error(`combined logs are missing ${name}`);
    }
  }

  if (!combined.some((event) => event.event === "send_ice" || event.event === "receive_ice")) {
    throw new Error("combined logs are missing ICE exchange");
  }
  if (!hasRemoteTrack(combined, "audio")) {
    throw new Error("combined logs are missing remote audio track");
  }
  if (!hasRemoteTrack(combined, "video")) {
    throw new Error("combined logs are missing remote video track");
  }
  if (!hasConnectedState(combined)) {
    throw new Error("combined logs are missing connected WebRTC state");
  }

  return {
    clients: 2,
    events: combined.length,
    audioTracks: combined.filter((event) => event.event === "remote_track" && event.detail?.kind === "audio").length,
    videoTracks: combined.filter((event) => event.event === "remote_track" && event.detail?.kind === "video").length,
  };
}

function main() {
  const [clientAPath, clientBPath] = process.argv.slice(2);
  if (!clientAPath || !clientBPath) {
    fail("usage: node scripts/check-webrtc-live-smoke-log.js <client-a.json> <client-b.json>");
    return;
  }

  try {
    const result = validateWebRtcLiveSmokeSnapshots(readSnapshot(clientAPath), readSnapshot(clientBPath));
    console.log(
      `ok webrtc live smoke logs passed: clients=${result.clients} events=${result.events} audioTracks=${result.audioTracks} videoTracks=${result.videoTracks}`,
    );
  } catch (error) {
    fail(error.message);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
