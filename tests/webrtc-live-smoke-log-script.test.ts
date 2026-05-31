import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

import { validateWebRtcLiveSmokeSnapshots } from "../scripts/check-webrtc-live-smoke-log.js";

const now = "2026-05-27T00:00:00.000Z";

function event(name: string, detail: Record<string, string> = {}) {
  return {
    ts: now,
    source: "voice",
    event: name,
    sessionId: "smoke-session",
    peerUserId: 202,
    detail,
  };
}

test("WebRTC live smoke log checker accepts a complete two-client snapshot", () => {
  const clientA = [
    event("voice_joined"),
    event("voice_peer_joined"),
    event("send_offer"),
    event("receive_answer"),
    event("send_ice"),
    event("remote_track", { kind: "audio", readyState: "live" }),
    event("connection_state", { state: "connected" }),
  ];
  const clientB = [
    event("voice_joined"),
    event("receive_offer"),
    event("send_answer"),
    event("receive_ice"),
    event("remote_track", { kind: "video", readyState: "live" }),
    event("ice_connection_state", { state: "completed" }),
  ];

  const result = validateWebRtcLiveSmokeSnapshots(clientA, clientB);
  assert.equal(result.clients, 2);
  assert.equal(result.audioTracks, 1);
  assert.equal(result.videoTracks, 1);
});

test("WebRTC live smoke log checker rejects incomplete or sensitive snapshots", () => {
  assert.throws(
    () => validateWebRtcLiveSmokeSnapshots([event("voice_joined")], [event("voice_joined")]),
    /missing voice_peer_joined/,
  );

  assert.throws(
    () =>
      validateWebRtcLiveSmokeSnapshots(
        [event("voice_joined", { candidate: "candidate:1 1 UDP 1 192.168.0.2 123 typ host" })],
        [event("voice_joined")],
      ),
    /sensitive diagnostic key/,
  );
});

test("WebRTC live smoke log checker is wired as a package script", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:webrtc-live-smoke-log"],
    "node scripts/check-webrtc-live-smoke-log.js",
  );

  const scriptPath = fileURLToPath(new URL("../scripts/check-webrtc-live-smoke-log.js", import.meta.url));
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});

test("WebRTC live smoke log checker CLI validates two snapshot files", () => {
  const dir = mkdtempSync(join(tmpdir(), "phantom-webrtc-smoke-"));
  try {
    const clientAPath = join(dir, "client-a.json");
    const clientBPath = join(dir, "client-b.json");
    writeFileSync(
      clientAPath,
      JSON.stringify([
        event("voice_joined"),
        event("voice_peer_joined"),
        event("send_offer"),
        event("receive_answer"),
        event("send_ice"),
        event("remote_track", { kind: "audio", readyState: "live" }),
        event("connection_state", { state: "connected" }),
      ]),
    );
    writeFileSync(
      clientBPath,
      JSON.stringify([
        event("voice_joined"),
        event("receive_offer"),
        event("send_answer"),
        event("receive_ice"),
        event("remote_track", { kind: "video", readyState: "live" }),
      ]),
    );

    const scriptPath = fileURLToPath(new URL("../scripts/check-webrtc-live-smoke-log.js", import.meta.url));
    const result = spawnSync(process.execPath, [scriptPath, clientAPath, clientBPath], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /ok webrtc live smoke logs passed/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
