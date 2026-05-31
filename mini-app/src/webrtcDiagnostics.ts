export type WebRtcSmokeEventSource = "ws" | "voice";

export interface WebRtcSmokeEvent {
  ts: string;
  source: WebRtcSmokeEventSource;
  event: string;
  sessionId?: string;
  peerUserId?: number;
  detail?: Record<string, string | number | boolean | null>;
}

export interface WebRtcSmokeReport {
  version: 1;
  generatedAt: string;
  summary: {
    events: number;
    wsAuthed: boolean;
    joinedVoice: boolean;
    sawPeer: boolean;
    sentOffer: boolean;
    receivedOffer: boolean;
    sentAnswer: boolean;
    receivedAnswer: boolean;
    exchangedIce: boolean;
    connected: boolean;
    remoteAudio: boolean;
    remoteVideo: boolean;
    localAudio: boolean | null;
    localVideo: boolean | null;
    relayDelivered: boolean;
    relayDropped: boolean;
    latency: {
      latestRttMs: number | null;
      latestAudioJitterMs: number | null;
      latestAudioLossPct: number | null;
      latestVideoLossPct: number | null;
      latestVideoFps: number | null;
      connectionType: string | null;
      quality: string | null;
    };
    verdict: "ready" | "incomplete";
    missing: string[];
  };
  events: WebRtcSmokeEvent[];
}

const MAX_EVENTS = 300;
const events: WebRtcSmokeEvent[] = [];

function exposeSmokeBuffer(): void {
  if (typeof window === "undefined") return;
  const globalWindow = window as any;
  if (globalWindow.__PHANTOM_WEBRTC_SMOKE__) return;
  globalWindow.__PHANTOM_WEBRTC_SMOKE__ = {
    snapshot: () => events.slice(),
    clear: () => {
      events.splice(0);
    },
  };
}

export function getWebRtcSmokeSnapshot(): WebRtcSmokeEvent[] {
  exposeSmokeBuffer();
  return events.slice();
}

function hasEvent(snapshot: WebRtcSmokeEvent[], eventName: string): boolean {
  return snapshot.some((event) => event.event === eventName);
}

function hasVoicePeer(snapshot: WebRtcSmokeEvent[]): boolean {
  return snapshot.some((event) => {
    if (event.event === "voice_peer_joined") return true;
    return event.event === "voice_joined"
      && typeof event.detail?.peers === "number"
      && event.detail.peers > 0;
  });
}

function hasRemoteTrack(snapshot: WebRtcSmokeEvent[], kind: "audio" | "video"): boolean {
  return snapshot.some((event) => event.event === "remote_track" && event.detail?.kind === kind);
}

function hasConnectedState(snapshot: WebRtcSmokeEvent[]): boolean {
  return snapshot.some(
    (event) =>
      (event.event === "connection_state" || event.event === "ice_connection_state") &&
      (event.detail?.state === "connected" || event.detail?.state === "completed"),
  );
}

function latestLocalMediaState(snapshot: WebRtcSmokeEvent[]): { audio: boolean | null; video: boolean | null } {
  const mediaEvent = snapshot.filter((event) => event.event === "local_media_state").at(-1);
  return {
    audio: typeof mediaEvent?.detail?.audio === "boolean" ? mediaEvent.detail.audio : null,
    video: typeof mediaEvent?.detail?.video === "boolean" ? mediaEvent.detail.video : null,
  };
}

function hasRelayDelivered(snapshot: WebRtcSmokeEvent[]): boolean {
  return snapshot.some(
    (event) =>
      event.event === "rtc_relay_status" &&
      event.detail?.reason === "delivered" &&
      typeof event.detail.delivered === "number" &&
      event.detail.delivered > 0,
  );
}

function hasRelayDropped(snapshot: WebRtcSmokeEvent[]): boolean {
  return snapshot.some(
    (event) =>
      event.event === "rtc_relay_status" &&
      event.detail?.reason !== undefined &&
      event.detail.reason !== "delivered",
  );
}

function latestLatencyStats(snapshot: WebRtcSmokeEvent[]): WebRtcSmokeReport["summary"]["latency"] {
  const statsEvent = snapshot.filter((event) => event.event === "latency_stats").at(-1);
  const detail = statsEvent?.detail;
  return {
    latestRttMs: typeof detail?.rttMs === "number" ? detail.rttMs : null,
    latestAudioJitterMs: typeof detail?.audioJitterMs === "number" ? detail.audioJitterMs : null,
    latestAudioLossPct: typeof detail?.audioLossPct === "number" ? detail.audioLossPct : null,
    latestVideoLossPct: typeof detail?.videoLossPct === "number" ? detail.videoLossPct : null,
    latestVideoFps: typeof detail?.videoFps === "number" ? detail.videoFps : null,
    connectionType: typeof detail?.connectionType === "string" ? detail.connectionType : null,
    quality: typeof detail?.quality === "string" ? detail.quality : null,
  };
}

export function createWebRtcSmokeReport(): WebRtcSmokeReport {
  const snapshot = getWebRtcSmokeSnapshot();
  const localMedia = latestLocalMediaState(snapshot);
  const latency = latestLatencyStats(snapshot);
  const summary = {
    events: snapshot.length,
    wsAuthed: hasEvent(snapshot, "auth_ok"),
    joinedVoice: hasEvent(snapshot, "voice_joined"),
    sawPeer: hasVoicePeer(snapshot),
    sentOffer: hasEvent(snapshot, "send_offer"),
    receivedOffer: hasEvent(snapshot, "receive_offer"),
    sentAnswer: hasEvent(snapshot, "send_answer"),
    receivedAnswer: hasEvent(snapshot, "receive_answer"),
    exchangedIce: hasEvent(snapshot, "send_ice") || hasEvent(snapshot, "receive_ice"),
    connected: hasConnectedState(snapshot),
    remoteAudio: hasRemoteTrack(snapshot, "audio"),
    remoteVideo: hasRemoteTrack(snapshot, "video"),
    localAudio: localMedia.audio,
    localVideo: localMedia.video,
    relayDelivered: hasRelayDelivered(snapshot),
    relayDropped: hasRelayDropped(snapshot),
    latency,
    verdict: "incomplete" as WebRtcSmokeReport["summary"]["verdict"],
    missing: [] as string[],
  };

  const required: Array<[keyof typeof summary, string]> = [
    ["wsAuthed", "ws auth_ok"],
    ["joinedVoice", "voice_joined"],
    ["sawPeer", "voice_peer_joined"],
    ["exchangedIce", "rtc_ice"],
    ["connected", "connected state"],
    ["remoteAudio", "remote audio track"],
    ["remoteVideo", "remote video track"],
  ];

  for (const [key, label] of required) {
    if (!summary[key]) summary.missing.push(label);
  }
  if (!(summary.sentOffer || summary.receivedOffer)) summary.missing.push("rtc_offer");
  if (!(summary.sentAnswer || summary.receivedAnswer)) summary.missing.push("rtc_answer");
  if (summary.relayDropped) summary.missing.push("server relay delivery");
  summary.verdict = summary.missing.length === 0 ? "ready" : "incomplete";

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    summary,
    events: snapshot,
  };
}

export function clearWebRtcSmokeEvents(): void {
  events.splice(0);
}

export function recordWebRtcSmokeEvent(
  source: WebRtcSmokeEventSource,
  event: string,
  options: Omit<WebRtcSmokeEvent, "ts" | "source" | "event"> = {},
): void {
  exposeSmokeBuffer();
  events.push({
    ts: new Date().toISOString(),
    source,
    event,
    ...options,
  });
  if (events.length > MAX_EVENTS) {
    events.splice(0, events.length - MAX_EVENTS);
  }
}

exposeSmokeBuffer();
