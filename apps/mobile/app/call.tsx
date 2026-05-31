import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useKeepAwake } from "expo-keep-awake";
import InCallManager from "react-native-incall-manager";

import { connect, ws } from "@/state/phantom";
import { haptic } from "@/lib/haptics";
import { VoiceRoomManager, type ConnectionQuality, type VoiceState } from "@/lib/voiceRoom";
import {
  getPushToTalkCached,
  getVoiceLayoutCached,
  setVoiceLayout,
  warmCallSettings,
  type VoiceLayout,
} from "@/lib/callSettings";
import {
  LayoutSwitcher,
  SasBanner,
  SpotlightOverlay,
  VoiceLayoutView,
  type SasEntry,
  type Tile,
} from "@/features/voiceRoomUi";
import {
  CameraIcon,
  CameraOffIcon,
  ChatIcon,
  FlipCameraIcon,
  MicIcon,
  MicOffIcon,
  PhoneOffIcon,
  VolumeIcon,
  VolumeOffIcon,
  WarningIcon,
} from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT } from "@/i18n";
import type { MediaStream } from "react-native-webrtc";

interface PeerDisplay {
  userId: number;
  displayName: string;
  muted: boolean;
  videoEnabled: boolean;
  speaking: boolean;
  stream: MediaStream | null;
  quality?: ConnectionQuality;
  rtt?: number;
}

export default function CallScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionId = String(id ?? "");
  const t = useT();
  useKeepAwake(); // don't let the screen sleep mid-call (suspends timers/stats)

  const managerRef = useRef<VoiceRoomManager | null>(null);

  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [localSpeaking, setLocalSpeaking] = useState(false);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [peers, setPeers] = useState<Map<number, PeerDisplay>>(new Map());
  const [peerSas, setPeerSas] = useState<Map<number, string>>(new Map());
  const [verifiedSas, setVerifiedSas] = useState<Set<number>>(new Set());
  const [layout, setLayout] = useState<VoiceLayout>(getVoiceLayoutCached());
  const [spotlight, setSpotlight] = useState<number | "local" | null>(null);
  const [ptt, setPtt] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rtt, setRtt] = useState<number | null>(null);
  const [speaker, setSpeaker] = useState(false);
  // Per-peer WebRTC connection/ICE state — surfaced on screen so call failures
  // are diagnosable on a standalone build (no Metro/console access).
  const [connDiag, setConnDiag] = useState<Map<number, { conn: string; ice: string }>>(new Map());

  useEffect(() => {
    if (!sessionId) {
      setError("missing_session_id");
      setVoiceState("failed");
      return;
    }
    let active = true;
    (async () => {
      try {
        await connect();
        await warmCallSettings();
        if (!active) return;
        const myId = ws.user?.id ?? 0;
        if (!myId) {
          setError("not_authenticated");
          setVoiceState("failed");
          return;
        }
        setPtt(getPushToTalkCached());
        setMicOn(!getPushToTalkCached());
        setLayout(getVoiceLayoutCached());

        const manager = new VoiceRoomManager(sessionId, myId, {
          onStateChange: (s) => setVoiceState(s),
          onLocalStream: (stream) => setLocalStream(stream),
          onLocalSpeaking: (s) => setLocalSpeaking(s),
          onError: (e) => setError(e),
          onPeerJoined: (p) =>
            setPeers((prev) => {
              const next = new Map(prev);
              next.set(p.userId, {
                userId: p.userId,
                displayName: p.displayName,
                muted: p.muted,
                videoEnabled: p.videoEnabled,
                speaking: false,
                stream: null,
              });
              return next;
            }),
          onPeerLeft: (uid) =>
            setPeers((prev) => {
              const next = new Map(prev);
              next.delete(uid);
              return next;
            }),
          onPeerStream: (uid, stream) =>
            setPeers((prev) => {
              const next = new Map(prev);
              const p = next.get(uid);
              if (p) next.set(uid, { ...p, stream });
              return next;
            }),
          onPeerSpeaking: (uid, speaking) =>
            setPeers((prev) => {
              const next = new Map(prev);
              const p = next.get(uid);
              if (p) next.set(uid, { ...p, speaking });
              return next;
            }),
          onPeerMediaState: (uid, audio, video) =>
            setPeers((prev) => {
              const next = new Map(prev);
              const p = next.get(uid);
              if (p) next.set(uid, { ...p, muted: !audio, videoEnabled: video });
              return next;
            }),
          onPeerStats: (uid, s) => {
            setRtt(s.roundTripTime);
            setPeers((prev) => {
              const next = new Map(prev);
              const p = next.get(uid);
              if (p) next.set(uid, { ...p, quality: s.quality, rtt: s.roundTripTime });
              return next;
            });
          },
          onPeerSas: (uid, sas) =>
            setPeerSas((prev) => {
              const next = new Map(prev);
              next.set(uid, sas);
              return next;
            }),
          onPeerConnectionState: (uid, conn, ice) =>
            setConnDiag((prev) => {
              const next = new Map(prev);
              next.set(uid, { conn, ice });
              return next;
            }),
        });
        managerRef.current = manager;
        try {
          InCallManager.start({ media: "audio" });
        } catch {
          /* audio session is best-effort */
        }
        void manager.joinRoom();
      } catch (e) {
        if (active) {
          setError(e instanceof Error ? e.message : String(e));
          setVoiceState("failed");
        }
      }
    })();

    return () => {
      active = false;
      managerRef.current?.leaveRoom();
      managerRef.current = null;
      try {
        InCallManager.stop();
      } catch {
        /* ignore */
      }
    };
  }, [sessionId]);

  // ── Controls ──────────────────────────────────────────────
  const handleMicToggle = useCallback(() => {
    const enabled = managerRef.current?.toggleMic();
    if (enabled !== undefined) setMicOn(enabled);
  }, []);
  const pttDown = useCallback(() => {
    if (!micOn) handleMicToggle();
  }, [micOn, handleMicToggle]);
  const pttUp = useCallback(() => {
    if (micOn) handleMicToggle();
  }, [micOn, handleMicToggle]);

  const handleCam = useCallback(async () => {
    try {
      setError(null);
      const enabled = await managerRef.current?.toggleCamera();
      if (enabled !== undefined) {
        setCamOn(enabled);
        // Video calls default to the loudspeaker.
        if (enabled && !speaker) {
          setSpeaker(true);
          try {
            InCallManager.setForceSpeakerphoneOn(true);
          } catch {
            /* ignore */
          }
        }
      }
    } catch {
      setCamOn(false);
      setError(t("voice.camera_permission_error"));
    }
  }, [t, speaker]);

  const handleFlip = useCallback(() => managerRef.current?.flipCamera(), []);
  const handleLeave = useCallback(() => {
    haptic.medium();
    managerRef.current?.leaveRoom();
    router.back();
  }, []);
  const toggleSpeaker = useCallback(() => {
    setSpeaker((prev) => {
      const next = !prev;
      try {
        InCallManager.setForceSpeakerphoneOn(next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);
  const handleLayout = useCallback((l: VoiceLayout) => {
    setLayout(l);
    void setVoiceLayout(l);
  }, []);
  // ── Derived ───────────────────────────────────────────────
  const peerArray = useMemo(() => [...peers.values()], [peers]);
  const totalParticipants = peerArray.length + 1;

  const tiles: Tile[] = useMemo(() => {
    const localTile: Tile = {
      key: "local",
      userId: "local",
      name: t("common.you"),
      muted: !micOn,
      videoEnabled: camOn,
      speaking: localSpeaking,
      stream: localStream,
      isLocal: true,
    };
    const peerTiles: Tile[] = peerArray.map((p) => ({
      key: String(p.userId),
      userId: p.userId,
      name: p.displayName,
      muted: p.muted,
      videoEnabled: p.videoEnabled,
      speaking: p.speaking,
      stream: p.stream,
      isLocal: false,
      quality: p.quality,
    }));
    return [localTile, ...peerTiles];
  }, [peerArray, micOn, camOn, localSpeaking, localStream, t]);

  const sasEntries: SasEntry[] = useMemo(
    () =>
      peerArray
        .filter((p) => peerSas.has(p.userId))
        .map((p) => ({
          userId: p.userId,
          displayName: p.displayName,
          sas: peerSas.get(p.userId)!,
          verified: verifiedSas.has(p.userId),
        })),
    [peerArray, peerSas, verifiedSas],
  );

  const connectedPeerCount = peerArray.filter(
    (p) =>
      typeof p.rtt === "number" ||
      p.stream?.getAudioTracks().some((tk) => tk.readyState === "live") ||
      p.stream?.getVideoTracks().some((tk) => tk.readyState === "live"),
  ).length;

  const notice = useMemo<{ tone: "danger" | "warning" | "muted" | "ok"; text: string }>(() => {
    if (voiceState === "failed") return { tone: "danger", text: error || t("voice.notice.failed") };
    if (error) return { tone: "danger", text: error };
    if (voiceState === "reconnecting") return { tone: "warning", text: t("voice.notice.reconnecting") };
    if (voiceState === "joining") return { tone: "muted", text: t("voice.notice.joining") };
    if (peerArray.length === 0) return { tone: "muted", text: t("voice.notice.waiting_peer") };
    if (connectedPeerCount === 0) return { tone: "warning", text: t("voice.notice.establishing_media") };
    const waitingVideo = peerArray.some(
      (p) => p.videoEnabled && !p.stream?.getVideoTracks().some((tk) => tk.readyState === "live"),
    );
    if (waitingVideo) return { tone: "warning", text: t("voice.notice.waiting_video") };
    if (rtt !== null && rtt >= 300) return { tone: "warning", text: t("voice.notice.poor_network", { rtt }) };
    return { tone: "ok", text: t("voice.notice.ready") };
  }, [voiceState, error, peerArray, connectedPeerCount, rtt, t]);

  const stateDot =
    voiceState === "connected" ? colors.green : voiceState === "failed" ? colors.danger : colors.accent;
  const statusText =
    voiceState === "connected"
      ? t("voice.connected", { n: totalParticipants })
      : voiceState === "joining"
        ? t("voice.connecting")
        : voiceState === "failed"
          ? t("voice.failed")
          : t("voice.idle");

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Status bar */}
      <View
        style={{
          alignItems: "center",
          borderBottomColor: colors.border,
          borderBottomWidth: 1,
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}
      >
        <View style={{ backgroundColor: stateDot, borderRadius: 4, height: 8, width: 8 }} />
        <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", letterSpacing: 0.5 }}>
          {statusText}
        </Text>
        {rtt !== null && voiceState === "connected" && (
          <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10 }}>{rtt}MS</Text>
        )}
        <View style={{ flex: 1 }} />
        <LayoutSwitcher value={layout} onChange={handleLayout} />
      </View>

      {/* Call notice */}
      {notice.tone !== "ok" && (
        <View
          style={{
            alignItems: "center",
            backgroundColor: notice.tone === "danger" ? colors.dangerBg : notice.tone === "warning" ? colors.accentBg : "transparent",
            flexDirection: "row",
            gap: 6,
            justifyContent: "center",
            paddingVertical: 6,
          }}
        >
          {notice.tone !== "muted" && (
            <WarningIcon size={12} color={notice.tone === "danger" ? colors.danger : colors.accent} />
          )}
          <Text
            style={{
              color: notice.tone === "danger" ? colors.danger : notice.tone === "warning" ? colors.accent : colors.textMuted,
              fontFamily: fonts.mono,
              fontSize: 10,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            {notice.text}
          </Text>
        </View>
      )}

      {/* SAS */}
      <SasBanner
        peers={sasEntries}
        onMarkVerified={(uid) => {
          haptic.success();
          setVerifiedSas((prev) => new Set(prev).add(uid));
        }}
      />

      {/* Connection diagnostics (per peer) — shows where a call fails. */}
      {connDiag.size > 0 && (
        <View style={{ paddingHorizontal: 12, paddingVertical: 4 }}>
          {[...connDiag.entries()].map(([uid, s]) => (
            <Text key={uid} style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5 }}>
              PEER {uid} · CONN {s.conn.toUpperCase()} · ICE {s.ice.toUpperCase()}
            </Text>
          ))}
        </View>
      )}

      {/* Layout */}
      <View style={{ flex: 1 }}>
        <VoiceLayoutView layout={layout} tiles={tiles} onSpotlight={(target) => setSpotlight(target)} />
      </View>

      {/* Controls */}
      <View
        style={{
          alignItems: "center",
          borderTopColor: colors.border,
          borderTopWidth: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingVertical: 12,
        }}
      >
        <View style={{ alignItems: "center", flexDirection: "row", gap: 10 }}>
          <CtrlBtn
            off={!micOn}
            icon={micOn ? <MicIcon size={22} color={colors.text} /> : <MicOffIcon size={22} color={colors.text} />}
            onPress={ptt ? undefined : handleMicToggle}
            onPressIn={ptt ? pttDown : undefined}
            onPressOut={ptt ? pttUp : undefined}
          />
          <CtrlBtn
            off={!camOn}
            icon={camOn ? <CameraIcon size={22} color={colors.text} /> : <CameraOffIcon size={22} color={colors.text} />}
            onPress={handleCam}
          />
          {camOn && <CtrlBtn icon={<FlipCameraIcon size={22} color={colors.text} />} onPress={handleFlip} />}
          {/* Single audio-output control: loudspeaker on/off (earpiece). */}
          <CtrlBtn
            off={!speaker}
            icon={speaker ? <VolumeIcon size={22} color={colors.accent} /> : <VolumeOffIcon size={22} color={colors.text} />}
            onPress={toggleSpeaker}
          />
          <CtrlBtn icon={<ChatIcon size={22} color={colors.text} />} onPress={() => router.replace(`/chat?id=${sessionId}`)} />
        </View>
        <CtrlBtn danger icon={<PhoneOffIcon size={22} color="#ffffff" />} onPress={handleLeave} />
      </View>

      {spotlight !== null && (
        <SpotlightOverlay focus={spotlight} tiles={tiles} onClose={() => setSpotlight(null)} onSwap={(next) => setSpotlight(next)} />
      )}
    </SafeAreaView>
  );
}

function CtrlBtn({
  icon,
  onPress,
  onPressIn,
  onPressOut,
  off = false,
  danger = false,
}: {
  icon: ReactNode;
  onPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  off?: boolean;
  danger?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={{
        alignItems: "center",
        backgroundColor: danger ? colors.danger : off ? colors.bgCardHover : colors.bgCard,
        borderColor: danger ? colors.danger : colors.border,
        borderRadius: 999,
        borderWidth: 1,
        height: 52,
        justifyContent: "center",
        width: 52,
      }}
    >
      {icon}
    </Pressable>
  );
}
