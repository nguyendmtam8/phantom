// ============================================================
// Voice Room UI — native mirror of mini-app voice-layouts/* + SasBanner +
// SpotlightOverlay + LayoutSwitcher.
//
// Three call layouts:
//   - Discord:  video tiles in a grid + an audio-only pill strip
//   - Zoom:     equal grid, avatar scales/rings when speaking
//   - Telegram: circular avatars, ring = speaking / muted / silent + legend
// ============================================================

import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { RTCView, type MediaStream } from "react-native-webrtc";

import { CheckIcon, MicOffIcon, ShieldCheckIcon } from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT } from "@/i18n";
import type { VoiceLayout } from "@/lib/callSettings";
import type { ConnectionQuality } from "@/lib/voiceRoom";

export interface Tile {
  key: string;
  userId: number | "local";
  name: string;
  muted: boolean;
  videoEnabled: boolean;
  speaking: boolean;
  stream: MediaStream | null;
  isLocal: boolean;
  quality?: ConnectionQuality;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function hasLiveVideo(t: Tile): boolean {
  return !!(t.videoEnabled && t.stream && t.stream.getVideoTracks().some((tk) => tk.readyState === "live"));
}

function ringColor(t: Tile): string {
  if (t.speaking) return colors.ringSpeaking;
  if (t.muted) return colors.ringMuted;
  return colors.ringSilent;
}

const QUALITY_COLOR: Record<ConnectionQuality, string> = {
  excellent: colors.green,
  good: colors.green,
  fair: colors.accent,
  poor: colors.danger,
  unknown: colors.textMuted,
};

// ── Avatar ─────────────────────────────────────────────────

function Avatar({ name, size = 56, speaking = false }: { name: string; size?: number; speaking?: boolean }) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: colors.bgCardHover,
        borderColor: speaking ? colors.ringSpeaking : "transparent",
        borderRadius: size / 2,
        borderWidth: 2,
        height: size,
        justifyContent: "center",
        width: size,
      }}
    >
      <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: size * 0.34, fontWeight: "700" }}>
        {initials(name)}
      </Text>
    </View>
  );
}

// ── Rectangular tile (Discord / Zoom) ──────────────────────

function RectTile({ tile, onPress, aspect = 4 / 3 }: { tile: Tile; onPress?: () => void; aspect?: number }) {
  const video = hasLiveVideo(tile);
  return (
    <Pressable
      onPress={onPress}
      style={{
        aspectRatio: aspect,
        backgroundColor: colors.bgCard,
        borderColor: tile.speaking ? colors.ringSpeaking : colors.border,
        borderRadius: radius.base,
        borderWidth: tile.speaking ? 2 : 1,
        flex: 1,
        overflow: "hidden",
      }}
    >
      {video && tile.stream ? (
        <RTCView
          streamURL={tile.stream.toURL()}
          objectFit="cover"
          mirror={tile.isLocal}
          style={{ flex: 1 }}
        />
      ) : (
        <View style={{ alignItems: "center", flex: 1, justifyContent: "center" }}>
          <Avatar name={tile.name} size={56} speaking={tile.speaking} />
        </View>
      )}
      {/* Footer: name + status */}
      <View
        style={{
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.55)",
          bottom: 0,
          flexDirection: "row",
          gap: 6,
          left: 0,
          paddingHorizontal: 8,
          paddingVertical: 4,
          position: "absolute",
          right: 0,
        }}
      >
        {tile.muted && <MicOffIcon size={12} color={colors.ringMuted} />}
        <Text numberOfLines={1} style={{ color: colors.text, flex: 1, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.5 }}>
          {tile.name.toUpperCase()}
        </Text>
        {tile.quality && tile.quality !== "unknown" && (
          <View style={{ backgroundColor: QUALITY_COLOR[tile.quality], borderRadius: 3, height: 6, width: 6 }} />
        )}
      </View>
    </Pressable>
  );
}

// ── Audio pill (Discord strip) ─────────────────────────────

function AudioPill({ tile, onPress }: { tile: Tile; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        alignItems: "center",
        backgroundColor: colors.bgCard,
        borderColor: tile.speaking ? colors.ringSpeaking : colors.border,
        borderRadius: radius.base,
        borderWidth: 1,
        flexDirection: "row",
        gap: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
      }}
    >
      <Avatar name={tile.name} size={32} speaking={tile.speaking} />
      <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 11, letterSpacing: 0.5 }}>{tile.name.toUpperCase()}</Text>
      {tile.muted && <MicOffIcon size={12} color={colors.ringMuted} />}
    </Pressable>
  );
}

// ── Telegram circle ────────────────────────────────────────

function TelegramCircle({ tile, onPress }: { tile: Tile; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ alignItems: "center", gap: 6, width: 88 }}>
      <View style={{ borderColor: ringColor(tile), borderRadius: 40, borderWidth: 2, padding: 3 }}>
        {hasLiveVideo(tile) && tile.stream ? (
          <RTCView streamURL={tile.stream.toURL()} objectFit="cover" mirror={tile.isLocal} style={{ borderRadius: 32, height: 64, width: 64 }} />
        ) : (
          <Avatar name={tile.name} size={64} />
        )}
      </View>
      <Text numberOfLines={1} style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, maxWidth: 84, textAlign: "center" }}>
        {tile.name.toUpperCase()}
      </Text>
    </Pressable>
  );
}

// ── The layouts ────────────────────────────────────────────

export function VoiceLayoutView({
  layout,
  tiles,
  onSpotlight,
}: {
  layout: VoiceLayout;
  tiles: Tile[];
  onSpotlight: (target: number | "local") => void;
}) {
  const t = useT();

  if (layout === "telegram") {
    return (
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          {tiles.map((tile) => (
            <TelegramCircle key={tile.key} tile={tile} onPress={() => onSpotlight(tile.userId)} />
          ))}
        </View>
        {/* Legend */}
        <View style={{ flexDirection: "row", gap: 16, justifyContent: "center", marginTop: 20 }}>
          <Legend color={colors.ringSpeaking} label={t("voice.label.speaking")} />
          <Legend color={colors.ringMuted} label={t("voice.label.muted")} />
          <Legend color={colors.ringSilent} label={t("voice.label.silent")} />
        </View>
      </ScrollView>
    );
  }

  if (layout === "discord") {
    const videoTiles = tiles.filter((tile) => hasLiveVideo(tile));
    const audioTiles = tiles.filter((tile) => !hasLiveVideo(tile));
    return (
      <ScrollView contentContainerStyle={{ gap: 12, padding: 12 }}>
        {videoTiles.length > 0 && (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {chunk(videoTiles, 2).map((row, i) => (
              <View key={i} style={{ flexDirection: "row", gap: 8, width: "100%" }}>
                {row.map((tile) => (
                  <RectTile key={tile.key} tile={tile} onPress={() => onSpotlight(tile.userId)} />
                ))}
                {row.length === 1 && <View style={{ flex: 1 }} />}
              </View>
            ))}
          </View>
        )}
        {audioTiles.length > 0 && (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {audioTiles.map((tile) => (
              <AudioPill key={tile.key} tile={tile} onPress={() => onSpotlight(tile.userId)} />
            ))}
          </View>
        )}
      </ScrollView>
    );
  }

  // Zoom — equal grid
  const cols = tiles.length <= 1 ? 1 : 2;
  return (
    <ScrollView contentContainerStyle={{ padding: 12 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {chunk(tiles, cols).map((row, i) => (
          <View key={i} style={{ flexDirection: "row", gap: 8, width: "100%" }}>
            {row.map((tile) => (
              <RectTile key={tile.key} tile={tile} aspect={1} onPress={() => onSpotlight(tile.userId)} />
            ))}
            {row.length < cols && <View style={{ flex: cols - row.length }} />}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={{ alignItems: "center", flexDirection: "row", gap: 5 }}>
      <View style={{ backgroundColor: color, borderRadius: 4, height: 8, width: 8 }} />
      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5 }}>{label}</Text>
    </View>
  );
}

// ── Layout switcher ────────────────────────────────────────

export function LayoutSwitcher({ value, onChange }: { value: VoiceLayout; onChange: (l: VoiceLayout) => void }) {
  const t = useT();
  const options: { id: VoiceLayout; label: string }[] = [
    { id: "discord", label: t("voice.layout.discord") },
    { id: "zoom", label: t("voice.layout.zoom") },
    { id: "telegram", label: t("voice.layout.telegram") },
  ];
  return (
    <View style={{ flexDirection: "row", gap: 4 }}>
      {options.map((o) => {
        const active = o.id === value;
        return (
          <Pressable
            key={o.id}
            accessibilityRole="button"
            onPress={() => onChange(o.id)}
            style={{
              backgroundColor: active ? colors.accentBg : "transparent",
              borderColor: active ? colors.accentBorder : colors.border,
              borderRadius: radius.base,
              borderWidth: 1,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text style={{ color: active ? colors.accent : colors.textMuted, fontFamily: fonts.mono, fontSize: 9, fontWeight: "700", letterSpacing: 0.5 }}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ── SAS banner ─────────────────────────────────────────────

export interface SasEntry {
  userId: number;
  displayName: string;
  sas: string;
  verified: boolean;
}

export function SasBanner({ peers, onMarkVerified }: { peers: SasEntry[]; onMarkVerified: (uid: number) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  if (peers.length === 0) return null;
  const unverified = peers.filter((p) => !p.verified).length;
  const allVerified = unverified === 0;

  return (
    <View
      style={{
        backgroundColor: allVerified ? colors.greenBg : colors.accentBg,
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
      }}
    >
      <Pressable onPress={() => setOpen((v) => !v)} style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
        <ShieldCheckIcon size={13} color={allVerified ? colors.green : colors.accent} />
        <Text style={{ color: allVerified ? colors.green : colors.accent, flex: 1, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1 }}>
          {allVerified
            ? t("sas.all_verified")
            : unverified === 1
              ? t("sas.verify_n_peers", { n: unverified })
              : t("sas.verify_n_peers_plural", { n: unverified })}
        </Text>
      </Pressable>
      {open && (
        <View style={{ gap: 10, marginTop: 10 }}>
          <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 11, lineHeight: 16 }}>{t("sas.help")}</Text>
          {peers.map((p) => (
            <View key={p.userId} style={{ alignItems: "center", flexDirection: "row", gap: 8, justifyContent: "space-between" }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5 }}>{p.displayName.toUpperCase()}</Text>
                <Text selectable style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 18, fontWeight: "700", letterSpacing: 2 }}>{p.sas}</Text>
              </View>
              {p.verified ? (
                <View style={{ alignItems: "center", flexDirection: "row", gap: 4 }}>
                  <CheckIcon size={14} color={colors.green} />
                  <Text style={{ color: colors.green, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700" }}>{t("sas.match")}</Text>
                </View>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onMarkVerified(p.userId)}
                  style={{ backgroundColor: colors.accent, borderRadius: radius.base, paddingHorizontal: 12, paddingVertical: 6 }}
                >
                  <Text style={{ color: "#000000", fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 0.5 }}>{t("sas.confirm")}</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

// ── Spotlight overlay ──────────────────────────────────────

export function SpotlightOverlay({
  focus,
  tiles,
  onClose,
  onSwap,
}: {
  focus: number | "local";
  tiles: Tile[];
  onClose: () => void;
  onSwap: (next: number | "local") => void;
}) {
  const t = useT();
  const main = tiles.find((x) => x.userId === focus) ?? tiles[0];
  const pip = tiles.find((x) => x.userId !== focus);
  if (!main) return null;

  return (
    <View style={{ backgroundColor: "#000000", bottom: 0, left: 0, position: "absolute", right: 0, top: 0, zIndex: 95 }}>
      <Pressable style={{ flex: 1 }} onPress={onClose}>
        {hasLiveVideo(main) && main.stream ? (
          <RTCView streamURL={main.stream.toURL()} objectFit="contain" mirror={main.isLocal} style={{ flex: 1 }} />
        ) : (
          <View style={{ alignItems: "center", flex: 1, justifyContent: "center" }}>
            <Avatar name={main.name} size={120} speaking={main.speaking} />
          </View>
        )}
      </Pressable>

      <View style={{ left: 0, position: "absolute", right: 0, top: 48, alignItems: "center" }}>
        <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1 }}>{main.name.toUpperCase()}</Text>
      </View>

      {pip && (
        <Pressable
          onPress={() => onSwap(pip.userId)}
          style={{ borderColor: colors.border, borderRadius: radius.base, borderWidth: 1, bottom: 96, height: 148, overflow: "hidden", position: "absolute", right: 16, width: 104 }}
        >
          {hasLiveVideo(pip) && pip.stream ? (
            <RTCView streamURL={pip.stream.toURL()} objectFit="cover" mirror={pip.isLocal} style={{ flex: 1 }} />
          ) : (
            <View style={{ alignItems: "center", backgroundColor: colors.bgCard, flex: 1, justifyContent: "center" }}>
              <Avatar name={pip.name} size={48} />
            </View>
          )}
        </Pressable>
      )}

      <View style={{ alignItems: "center", bottom: 32, left: 0, position: "absolute", right: 0 }}>
        <Pressable onPress={onClose} style={{ borderColor: colors.border, borderRadius: radius.base, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10 }}>
          <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", letterSpacing: 1 }}>{t("voice.spotlight_close")}</Text>
        </Pressable>
        {pip && <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, marginTop: 8 }}>{t("voice.pip_hint")}</Text>}
      </View>
    </View>
  );
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
