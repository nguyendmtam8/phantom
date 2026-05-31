import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { auth, connect, type SharedAuthSession } from "@/state/phantom";

type Phase = "checking" | "ready" | "connecting" | "connected" | "error";

// First real native screen wired to the verified shared core: generates an
// app-owned identity, registers/logs in for a device token, and opens the
// authenticated WebSocket. NEEDS DEVICE VALIDATION — requires a reachable
// backend (EXPO_PUBLIC_API_BASE) on an EAS dev build.
export default function ConnectScreen() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [session, setSession] = useState<SharedAuthSession | null>(null);
  const [hasIdentity, setHasIdentity] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const restored = await auth.init();
        const identity = await auth.loadIdentity();
        if (!active) return;
        setHasIdentity(!!identity);
        if (displayName === "" && identity?.display_name) setDisplayName(identity.display_name);
        if (restored && (await auth.hasValidSession())) {
          setSession(restored);
          setPhase("connected");
        } else {
          setPhase("ready");
        }
      } catch (e) {
        if (active) { setError(messageOf(e)); setPhase("error"); }
      }
    })();
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onConnect = useCallback(async () => {
    setError(null);
    setPhase("connecting");
    try {
      const s = await connect(displayName.trim() ? { displayName: displayName.trim() } : {});
      setSession(s);
      setHasIdentity(true);
      setPhase("connected");
    } catch (e) {
      setError(messageOf(e));
      setPhase("error");
    }
  }, [displayName]);

  const busy = phase === "connecting" || phase === "checking";

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#000000" }} contentContainerStyle={{ padding: 20, gap: 18 }}>
      <View style={{ gap: 8, paddingTop: 8 }}>
        <Text style={{ color: "#ff6b00", fontSize: 11, fontWeight: "800", textTransform: "uppercase" }}>
          App-owned identity
        </Text>
        <Text style={{ color: "#ffffff", fontSize: 30, fontWeight: "900", lineHeight: 34 }}>
          Connect to Phantom
        </Text>
        <Text style={{ color: "#9ca3af", fontSize: 14, lineHeight: 21 }}>
          Phantom creates a device keypair on this device and registers it for a
          token — no phone number, no Telegram. Keys never leave secure storage.
        </Text>
      </View>

      <StatusRow phase={phase} />

      {session && (
        <View style={{ gap: 10, backgroundColor: "rgba(255,255,255,0.035)", borderColor: "rgba(255,255,255,0.1)", borderWidth: 1, borderRadius: 2, padding: 16 }}>
          <Field label="Account" value={truncate(session.account_id)} />
          <Field label="Device" value={truncate(session.device_id)} />
          <Field label="Display name" value={session.display_name ?? "—"} />
          <Field label="Token expires" value={formatExpiry(session.expires_at_ms)} />
        </View>
      )}

      {phase !== "connected" && (
        <View style={{ gap: 10 }}>
          <Text style={{ color: "#9ca3af", fontSize: 12, fontWeight: "700" }}>Display name (optional)</Text>
          <TextInput
            value={displayName}
            onChangeText={setDisplayName}
            placeholder="e.g. Alice"
            placeholderTextColor="#4b5563"
            editable={!busy}
            style={{ color: "#ffffff", backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.12)", borderWidth: 1, borderRadius: 2, paddingHorizontal: 12, minHeight: 48 }}
          />
        </View>
      )}

      {error && (
        <Text style={{ color: "#ef4444", fontSize: 13 }}>Error: {error}</Text>
      )}

      {phase !== "connected" && (
        <Pressable
          onPress={onConnect}
          disabled={busy}
          accessibilityRole="button"
          style={({ pressed }) => ({
            alignItems: "center", justifyContent: "center", minHeight: 54,
            backgroundColor: busy ? "#3f3f46" : pressed ? "#e5e5e5" : "#ffffff",
            borderRadius: 2,
          })}
        >
          {busy ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={{ color: "#000000", fontSize: 15, fontWeight: "900" }}>
              {hasIdentity ? "Re-connect this device" : "Create identity & connect"}
            </Text>
          )}
        </Pressable>
      )}

      {phase === "connected" && (
        <Text style={{ color: "#22c55e", fontSize: 14, fontWeight: "800" }}>
          Connected. Realtime channel authenticated.
        </Text>
      )}
    </ScrollView>
  );
}

function StatusRow({ phase }: { phase: Phase }) {
  const map: Record<Phase, { label: string; color: string }> = {
    checking: { label: "Checking stored session…", color: "#9ca3af" },
    ready: { label: "Ready to connect", color: "#9ca3af" },
    connecting: { label: "Generating keys & registering…", color: "#ff6b00" },
    connected: { label: "Online", color: "#22c55e" },
    error: { label: "Failed", color: "#ef4444" },
  };
  const s = map[phase];
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: s.color }} />
      <Text style={{ color: s.color, fontSize: 13, fontWeight: "700" }}>{s.label}</Text>
    </View>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
      <Text style={{ color: "#6b7280", fontSize: 12, fontWeight: "700" }}>{label}</Text>
      <Text style={{ color: "#ffffff", fontSize: 12, fontWeight: "700", flexShrink: 1, textAlign: "right" }}>{value}</Text>
    </View>
  );
}

function truncate(v: string): string {
  return v.length > 14 ? `${v.slice(0, 8)}…${v.slice(-4)}` : v;
}

function formatExpiry(ms: number): string {
  const mins = Math.max(0, Math.round((ms - Date.now()) / 60000));
  return mins > 60 ? `${Math.round(mins / 60)}h` : `${mins}m`;
}

function messageOf(e: unknown): string {
  if (e && typeof e === "object" && "code" in e && typeof (e as { code: unknown }).code === "string") {
    return (e as { code: string }).code;
  }
  return e instanceof Error ? e.message : String(e);
}
