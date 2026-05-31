import { test } from "node:test";
import assert from "node:assert/strict";

import {
  MAX_ICE_CANDIDATE_CHARS,
  getIceCandidateAddress,
  isPrivateNetworkAddress,
  isValidRtcMediaFlag,
  isValidRtcTargetUserId,
  sanitizeCandidate,
  sanitizeSdp,
  shouldDropIceCandidateLine,
} from "../src/api/signalingSanitizer.js";

test("signaling sanitizer identifies private and local network addresses", () => {
  for (const address of [
    "0.0.0.0",
    "10.1.2.3",
    "100.64.1.1",
    "127.0.0.1",
    "169.254.10.20",
    "172.16.0.1",
    "172.31.255.255",
    "192.168.1.1",
    "::",
    "::1",
    "::ffff:192.168.1.2",
    "fc00::1",
    "fd12:3456::1",
    "fe80::1",
  ]) {
    assert.equal(isPrivateNetworkAddress(address), true, address);
  }

  for (const address of ["8.8.8.8", "198.51.100.10", "2001:db8::1"]) {
    assert.equal(isPrivateNetworkAddress(address), false, address);
  }
});

test("signaling sanitizer extracts ICE candidate addresses", () => {
  assert.equal(
    getIceCandidateAddress("candidate:1 1 udp 2122260223 203.0.113.10 54400 typ host"),
    "203.0.113.10",
  );
  assert.equal(
    getIceCandidateAddress("a=candidate:2 1 udp 2122260223 fe80::1 54401 typ host"),
    "fe80::1",
  );
  assert.equal(getIceCandidateAddress("not-a-candidate"), null);
});

test("signaling sanitizer strips private host candidates from SDP but keeps srflx and relay", () => {
  const sdp = [
    "v=0",
    "a=candidate:1 1 udp 2122260223 192.168.1.50 54400 typ host",
    "a=candidate:2 1 udp 2122260222 fe80::1 54401 typ host",
    "a=candidate:3 1 udp 1686052607 198.51.100.20 54402 typ srflx raddr 10.0.0.5 rport 5000",
    "a=candidate:4 1 udp 41885439 203.0.113.30 3478 typ relay raddr 192.168.1.50 rport 54400",
    "a=candidate:5 1 udp 2122260221 2001:db8::10 54403 typ host",
  ].join("\n");

  const sanitized = sanitizeSdp(sdp);

  assert.equal(sanitized.includes("192.168.1.50 54400 typ host"), false);
  assert.equal(sanitized.includes("fe80::1 54401 typ host"), false);
  assert.equal(sanitized.includes("typ srflx raddr 10.0.0.5"), true);
  assert.equal(sanitized.includes("typ relay raddr 192.168.1.50"), true);
  assert.equal(sanitized.includes("2001:db8::10 54403 typ host"), true);
});

test("signaling sanitizer drops only private host ICE candidates", () => {
  assert.equal(
    shouldDropIceCandidateLine("candidate:1 1 udp 2122260223 10.0.0.2 54400 typ host"),
    true,
  );
  assert.equal(
    shouldDropIceCandidateLine("candidate:2 1 udp 1686052607 198.51.100.20 54402 typ srflx raddr 10.0.0.5 rport 5000"),
    false,
  );
  assert.equal(
    shouldDropIceCandidateLine("candidate:3 1 udp 41885439 203.0.113.30 3478 typ relay raddr 192.168.1.50 rport 54400"),
    false,
  );
});

test("signaling sanitizer accepts relay ICE candidate and strips unknown metadata", () => {
  const sanitized = sanitizeCandidate({
    candidate: "candidate:4 1 udp 41885439 203.0.113.30 3478 typ relay raddr 192.168.1.50 rport 54400",
    sdpMid: "0",
    sdpMLineIndex: 0,
    usernameFragment: "ufrag",
    ignored: "metadata",
  });

  assert.deepEqual(sanitized, {
    candidate: "candidate:4 1 udp 41885439 203.0.113.30 3478 typ relay raddr 192.168.1.50 rport 54400",
    sdpMid: "0",
    sdpMLineIndex: 0,
    usernameFragment: "ufrag",
  });
});

test("signaling sanitizer rejects malformed ICE candidates", () => {
  assert.equal(sanitizeCandidate(null), null);
  assert.equal(sanitizeCandidate({ candidate: "not-a-candidate" }), null);
  assert.equal(sanitizeCandidate({ candidate: "candidate:1 1 udp 1 10.0.0.2 1 typ host" }), null);
  assert.equal(sanitizeCandidate({ candidate: "candidate:1 1 udp 1 203.0.113.1 1 typ host\nx" }), null);
  assert.equal(sanitizeCandidate({ candidate: "x".repeat(MAX_ICE_CANDIDATE_CHARS + 1) }), null);
});

test("signaling runtime validators reject malformed media and target fields", () => {
  assert.equal(isValidRtcTargetUserId(1), true);
  assert.equal(isValidRtcTargetUserId(0), false);
  assert.equal(isValidRtcTargetUserId(1.5), false);
  assert.equal(isValidRtcTargetUserId("1"), false);

  assert.equal(isValidRtcMediaFlag(true), true);
  assert.equal(isValidRtcMediaFlag(false), true);
  assert.equal(isValidRtcMediaFlag(1), false);
  assert.equal(isValidRtcMediaFlag("true"), false);
});
