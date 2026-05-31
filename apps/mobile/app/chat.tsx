import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Share,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";

import { api, connect, ws } from "@/state/phantom";
import { SessionCrypto } from "@shared/sessionCrypto";
import {
  parseSharedMessagePlaintext,
  serializeSharedMessageCiphertextAad,
  serializeSharedMessagePlaintext,
  type SharedMessageAttachment,
} from "@shared/messageEnvelopeProtocolCore";
import { bytesToBase64url, randomBytes } from "@shared/phantomCrypto";
import type { Session } from "@shared/apiClient";
import {
  bytesToDataUri,
  loadEncryptedAttachment,
  pickFile,
  pickImage,
  readBytesFromUri,
  uploadEncryptedAttachment,
  writeBytesToCacheFile,
  type PickedMedia,
} from "@/lib/attachments";
import {
  AudioModule,
  createAudioPlayer,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
} from "expo-audio";
import {
  ArrowLeftIcon,
  ChatIcon,
  CheckDoubleIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FileIcon,
  KeyIcon,
  LockIcon,
  MicIcon,
  PaperclipIcon,
  PhoneIcon,
  PlayIcon,
  SendIcon,
  ShareIcon,
  StopIcon,
  UsersIcon,
  WarningIcon,
} from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { Btn, PulseDot } from "@/ui/components";
import { haptic } from "@/lib/haptics";
import { useT, type TKey } from "@/i18n";
import { SessionInfoOverlay } from "@/features/sessionInfoOverlay";
import { DestroyOverlay } from "@/features/destroyOverlay";

// Encrypted chat — Mini-App parity UI over the byte-identical shared core
// (SessionCrypto group sender keys + the message envelope) and authenticated
// WebSocket. Attachment bytes are encrypted + uploaded ciphertext-only; meta
// rides inside the E2E envelope. Session Info + Destroy render as overlays.

type E2EStatus = "initializing" | "key_exchange" | "active" | "failed";

type ChatItem = {
  id: string;
  fromUserId: number;
  fromName: string;
  mine: boolean;
  ciphertext: string;
  nonce: string;
  epoch?: number;
  ts: number;
  body: string | null;
  attachment?: SharedMessageAttachment;
};

function newMsgId(): string {
  return bytesToBase64url(randomBytes(16));
}

function groupCode(fp: string): string {
  return (fp.match(/.{1,5}/g) ?? [fp]).join(" ");
}

function humanSize(n?: number): string {
  if (!n) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatTime(ts: number): string {
  const d = new Date(ts);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function formatTimer(expiresAtSec: number, nowSec: number): string {
  const diff = expiresAtSec - nowSec;
  if (diff <= 0) return "00:00:00";
  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
}

function messageOf(e: unknown): string {
  if (e && typeof e === "object" && "code" in e && typeof (e as { code: unknown }).code === "string") {
    return (e as { code: string }).code;
  }
  return e instanceof Error ? e.message : String(e);
}

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionId = String(id ?? "");
  const t = useT();

  const cryptoRef = useRef<SessionCrypto | null>(null);
  const myUserIdRef = useRef<number>(0);
  const itemsRef = useRef<ChatItem[]>([]);
  const peerKeysRef = useRef<Map<number, string>>(new Map());
  const peerNamesRef = useRef<Map<number, string>>(new Map());
  // Mirror of peerFingerprints for reads inside the connection effect, so the
  // effect does NOT depend on the fingerprint state (which it itself updates —
  // depending on it would tear down + re-run the whole WS/crypto setup on every
  // key exchange and thrash E2E so it never reaches "active").
  const peerFingerprintsRef = useRef<Record<number, string>>({});
  const imageCacheRef = useRef<Map<string, string>>(new Map());
  const voiceBytesRef = useRef<Map<string, Uint8Array>>(new Map());
  const recordStartRef = useRef(0);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<FlatList<ChatItem>>(null);
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const [items, setItems] = useState<ChatItem[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<"connecting" | "ready" | "error">("connecting");
  const [e2eStatus, setE2eStatus] = useState<E2EStatus>("initializing");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [attaching, setAttaching] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordSecs, setRecordSecs] = useState(0);
  const [typing, setTyping] = useState<string | null>(null);
  const [keyChange, setKeyChange] = useState<{ name: string; oldFp?: string; newFp?: string } | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [peerEverJoined, setPeerEverJoined] = useState(false);
  const [ownFingerprint, setOwnFingerprint] = useState("");
  const [peerFingerprints, setPeerFingerprints] = useState<Record<number, string>>({});
  const [showInfo, setShowInfo] = useState(false);
  const [destroying, setDestroying] = useState(false);
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));

  const commit = useCallback((next: ChatItem[]) => {
    itemsRef.current = next;
    setItems(next);
  }, []);

  // 1s ticker for the countdown.
  useEffect(() => {
    const tickId = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(tickId);
  }, []);

  // Recording elapsed seconds.
  useEffect(() => {
    if (!recording) return;
    const recId = setInterval(() => setRecordSecs(Math.floor((Date.now() - recordStartRef.current) / 1000)), 250);
    return () => clearInterval(recId);
  }, [recording]);

  const decryptEnvelope = useCallback(
    (it: ChatItem): { body: string; attachment?: SharedMessageAttachment } | null => {
      const crypto = cryptoRef.current;
      if (!crypto) return null;
      try {
        const aad = serializeSharedMessageCiphertextAad({
          sessionId,
          messageId: it.id,
          senderUserId: it.fromUserId,
          senderKeyEpoch: it.epoch,
        });
        const plaintext = it.mine
          ? crypto.decryptOwn(it.ciphertext, it.nonce, aad, it.epoch)
          : crypto.decryptFrom(it.ciphertext, it.nonce, it.fromUserId, aad, it.epoch);
        const parsed = parseSharedMessagePlaintext(plaintext);
        return { body: parsed.body, attachment: parsed.attachment };
      } catch {
        return null;
      }
    },
    [sessionId],
  );

  const applyDecrypt = useCallback(
    (it: ChatItem): ChatItem => {
      if (it.body !== null) return it;
      const env = decryptEnvelope(it);
      return env ? { ...it, body: env.body, attachment: env.attachment } : it;
    },
    [decryptEnvelope],
  );

  const redecrypt = useCallback(() => {
    let changed = false;
    const next = itemsRef.current.map((it) => {
      const updated = applyDecrypt(it);
      if (updated !== it) changed = true;
      return updated;
    });
    if (changed) commit(next);
  }, [applyDecrypt, commit]);

  const fromWire = useCallback((m: Record<string, unknown>): ChatItem => {
    const fromUserId = Number(m.from_user_id);
    return {
      id: String(m.id),
      fromUserId,
      fromName: String(m.from_display_name ?? "?"),
      mine: fromUserId === myUserIdRef.current,
      ciphertext: String(m.ciphertext),
      nonce: String(m.nonce),
      epoch: typeof m.sender_key_epoch === "number" ? m.sender_key_epoch : undefined,
      ts: typeof m.timestamp === "number" ? m.timestamp : Date.now(),
      body: null,
    };
  }, []);

  const resolveImage = useCallback(
    async (it: ChatItem): Promise<string | null> => {
      if (!it.attachment || it.attachment.meta.kind !== "image") return null;
      const cached = imageCacheRef.current.get(it.id);
      if (cached) return cached;
      const crypto = cryptoRef.current;
      if (!crypto) return null;
      try {
        const bytes = await loadEncryptedAttachment(crypto, sessionId, it.fromUserId, it.attachment);
        const uri = bytesToDataUri(bytes, it.attachment.meta.mime ?? "image/jpeg");
        imageCacheRef.current.set(it.id, uri);
        return uri;
      } catch {
        return null;
      }
    },
    [sessionId],
  );

  const refreshFingerprints = useCallback(() => {
    const crypto = cryptoRef.current;
    if (!crypto) return;
    setOwnFingerprint(groupCode(crypto.fingerprint));
    const peers: Record<number, string> = {};
    for (const uid of peerNamesRef.current.keys()) {
      const fp = crypto.getPeerFingerprint(uid);
      if (fp) peers[uid] = groupCode(fp);
    }
    peerFingerprintsRef.current = peers;
    setPeerFingerprints(peers);
  }, []);

  useEffect(() => {
    if (!sessionId) {
      setError("missing_session_id");
      setStatus("error");
      setE2eStatus("failed");
      return;
    }
    let active = true;
    const offs: Array<() => void> = [];

    (async () => {
      try {
        await connect();
        if (!active) return;
        myUserIdRef.current = ws.user?.id ?? 0;

        const crypto = new SessionCrypto();
        const myPublicKey = crypto.init();
        cryptoRef.current = crypto;
        setE2eStatus("key_exchange");
        refreshFingerprints();

        const sess = await api.getSession(sessionId);
        if (!active) return;
        setSession(sess.session);
        setPeerEverJoined(sess.session.participants.some((p) => p.user_id !== myUserIdRef.current));

        const history = await api.getMessages(sessionId);
        if (!active) return;
        commit((history.messages as Record<string, unknown>[]).map(fromWire).map(applyDecrypt));

        offs.push(
          ws.on("message", (msg: any) => {
            if (msg?.session_id !== sessionId || !msg.message) return;
            const it = applyDecrypt(fromWire(msg.message));
            if (itemsRef.current.some((x) => x.id === it.id)) return;
            commit([...itemsRef.current, it]);
          }),
        );
        offs.push(
          ws.on("typing", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            const uid = Number(msg.user_id);
            if (uid === myUserIdRef.current) return;
            setTyping(String(msg.display_name ?? ""));
            if (typingTimeout.current) clearTimeout(typingTimeout.current);
            typingTimeout.current = setTimeout(() => setTyping(null), 3000);
          }),
        );
        offs.push(
          ws.on("key_exchanged", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            const uid = Number(msg.user_id);
            if (!uid || uid === myUserIdRef.current) return;
            const pubKey = String(msg.public_key);
            peerNamesRef.current.set(uid, String(msg.display_name ?? `User ${uid}`));
            const prev = peerKeysRef.current.get(uid);
            if (prev && prev !== pubKey) {
              const name = peerNamesRef.current.get(uid) ?? `User ${uid}`;
              setKeyChange({
                name,
                oldFp: peerFingerprintsRef.current[uid],
              });
              setBlocked(true);
              haptic.warning();
              refreshFingerprints();
              return;
            }
            peerKeysRef.current.set(uid, pubKey);
            try {
              if (!crypto.hasPeerKey(uid)) crypto.addPeer(uid, pubKey);
              ws.sendSenderKey(sessionId, uid, crypto.wrapSenderKeyFor(uid));
              setE2eStatus("active");
            } catch {
              /* not ready */
            }
            setPeerEverJoined(true);
            refreshFingerprints();
          }),
        );
        offs.push(
          ws.on("sender_key", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            const uid = Number(msg.from_user_id);
            if (!uid) return;
            try {
              crypto.unwrapSenderKeyFrom(
                uid,
                String(msg.wrapped_key),
                String(msg.iv),
                typeof msg.sender_key_epoch === "number" ? msg.sender_key_epoch : undefined,
              );
              if (crypto.isReady) setE2eStatus("active");
              redecrypt();
              refreshFingerprints();
            } catch {
              /* missing wrap key */
            }
          }),
        );
        offs.push(
          ws.on("participant_joined", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            if (msg.participant?.user_id !== myUserIdRef.current) setPeerEverJoined(true);
            setSession((prev) => {
              if (!prev) return prev;
              if (prev.participants.some((p) => p.user_id === msg.participant?.user_id)) return prev;
              return { ...prev, participants: [...prev.participants, msg.participant] };
            });
            ws.sendKeyExchange(sessionId, myPublicKey);
          }),
        );
        offs.push(
          ws.on("participant_left", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            setSession((prev) =>
              prev ? { ...prev, participants: prev.participants.filter((p) => p.user_id !== msg.user_id) } : prev,
            );
          }),
        );
        offs.push(
          ws.on("session_destroyed", (msg: any) => {
            if (msg?.session_id !== sessionId) return;
            cryptoRef.current?.destroy();
            setDestroying(true);
          }),
        );

        ws.joinSession(sessionId);
        if (active) setStatus("ready");
        setTimeout(() => {
          if (active) ws.sendKeyExchange(sessionId, myPublicKey);
        }, 400);
      } catch (e) {
        if (active) {
          setError(messageOf(e));
          setStatus("error");
          setE2eStatus("failed");
        }
      }
    })();

    return () => {
      active = false;
      offs.forEach((off) => off());
      if (typingTimeout.current) clearTimeout(typingTimeout.current);
      if (sessionId) ws.leaveSession(sessionId);
      cryptoRef.current?.destroy();
      cryptoRef.current = null;
    };
  }, [sessionId, commit, applyDecrypt, redecrypt, fromWire, refreshFingerprints]);

  const guardSend = useCallback((): SessionCrypto | null => {
    const crypto = cryptoRef.current;
    if (!crypto) return null;
    if (blocked) {
      setError(t("session.key_changed_review"));
      return null;
    }
    if (!crypto.isReady) {
      setError(t("session.notice.waiting_peer"));
      return null;
    }
    return crypto;
  }, [blocked, t]);

  const sendEnvelope = useCallback(
    (crypto: SessionCrypto, body: string, attachment?: SharedMessageAttachment): string | null => {
      const msgId = newMsgId();
      const epoch = crypto.currentSenderKeyEpoch;
      const aad = serializeSharedMessageCiphertextAad({
        sessionId,
        messageId: msgId,
        senderUserId: myUserIdRef.current,
        senderKeyEpoch: epoch,
      });
      const enc = crypto.encryptBroadcast(serializeSharedMessagePlaintext({ body, attachment }), aad);
      if (!enc) {
        setError(t("session.send_error_encryption"));
        return null;
      }
      ws.sendMessage(sessionId, {
        id: msgId,
        ciphertext: enc.ciphertext,
        nonce: enc.iv,
        sender_key_epoch: enc.sender_key_epoch,
      });
      commit([
        ...itemsRef.current,
        {
          id: msgId,
          fromUserId: myUserIdRef.current,
          fromName: t("common.you"),
          mine: true,
          ciphertext: enc.ciphertext,
          nonce: enc.iv,
          epoch,
          ts: Date.now(),
          body,
          attachment,
        },
      ]);
      return msgId;
    },
    [sessionId, commit, t],
  );

  const onSend = useCallback(() => {
    const text = draft.trim();
    if (!text) return;
    const crypto = guardSend();
    if (!crypto) return;
    setError(null);
    sendEnvelope(crypto, text);
    setDraft("");
    haptic.light();
  }, [draft, guardSend, sendEnvelope]);

  const onAttach = useCallback(
    async (kind: "image" | "file") => {
      const crypto = guardSend();
      if (!crypto) return;
      setError(null);
      setAttaching(true);
      try {
        const picked: PickedMedia | null = kind === "image" ? await pickImage() : await pickFile();
        if (!picked) return;
        const att = await uploadEncryptedAttachment(crypto, sessionId, myUserIdRef.current, picked);
        const msgId = sendEnvelope(crypto, "", att);
        if (msgId && picked.meta.kind === "image") {
          imageCacheRef.current.set(msgId, bytesToDataUri(picked.bytes, picked.meta.mime ?? "image/jpeg"));
        }
      } catch (e) {
        setError(messageOf(e));
      } finally {
        setAttaching(false);
      }
    },
    [guardSend, sendEnvelope, sessionId],
  );

  const onAttachPress = useCallback(() => {
    Alert.alert(t("session.attach_title"), undefined, [
      { text: t("att.pick_photo"), onPress: () => void onAttach("image") },
      { text: t("att.pick_file"), onPress: () => void onAttach("file") },
      { text: t("common.cancel"), style: "cancel" },
    ]);
  }, [onAttach, t]);

  const startRecording = useCallback(async () => {
    const crypto = guardSend();
    if (!crypto) return;
    try {
      const perm = await AudioModule.requestRecordingPermissionsAsync();
      if (!perm.granted) {
        setError(t("session.send_error_mic"));
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      recordStartRef.current = Date.now();
      setRecordSecs(0);
      setError(null);
      setRecording(true);
    } catch (e) {
      setError(messageOf(e));
    }
  }, [guardSend, recorder, t]);

  const stopVoiceAndSend = useCallback(async () => {
    setRecording(false);
    const crypto = cryptoRef.current;
    try {
      await recorder.stop();
      const uri = recorder.uri;
      const durationMs = Date.now() - recordStartRef.current;
      if (!uri || durationMs < 400 || !crypto) return;
      setAttaching(true);
      const bytes = await readBytesFromUri(uri);
      const picked: PickedMedia = {
        bytes,
        meta: { kind: "voice", mime: "audio/mp4", size: bytes.byteLength, duration_ms: durationMs, name: "voice.m4a" },
      };
      const att = await uploadEncryptedAttachment(crypto, sessionId, myUserIdRef.current, picked);
      const msgId = sendEnvelope(crypto, "", att);
      if (msgId) voiceBytesRef.current.set(msgId, bytes);
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setAttaching(false);
    }
  }, [recorder, sendEnvelope, sessionId]);

  const cancelRecording = useCallback(async () => {
    setRecording(false);
    setRecordSecs(0);
    try {
      await recorder.stop();
    } catch {
      /* ignore */
    }
  }, [recorder]);

  const playVoice = useCallback(
    async (it: ChatItem) => {
      if (!it.attachment) return;
      try {
        let bytes = voiceBytesRef.current.get(it.id);
        if (!bytes) {
          const crypto = cryptoRef.current;
          if (!crypto) return;
          bytes = await loadEncryptedAttachment(crypto, sessionId, it.fromUserId, it.attachment);
        }
        const uri = await writeBytesToCacheFile(bytes, `${it.id}.m4a`);
        createAudioPlayer(uri).play();
      } catch (e) {
        setError(messageOf(e));
      }
    },
    [sessionId],
  );

  useEffect(() => {
    if (items.length) listRef.current?.scrollToEnd({ animated: true });
  }, [items.length]);

  // ── Derived view state ────────────────────────────────────
  const others = (session?.participants ?? []).filter((p) => p.user_id !== myUserIdRef.current);
  const participantName = others[0]?.display_name || t("session.waiting_for_peer");
  const online = others.length > 0;
  const secondsRemaining = session ? session.expires_at - nowSec : Infinity;
  const isExpired = secondsRemaining <= 0;
  const canUseComposer = e2eStatus === "active" && !isExpired && !blocked;

  const e2eMeta: { text: string; color: string; icon: ReactNode } = (() => {
    switch (e2eStatus) {
      case "active":
        return { text: t("e2e.active"), color: colors.purple, icon: <LockIcon size={12} color={colors.purple} /> };
      case "key_exchange":
        return { text: t("e2e.key_exchange"), color: colors.accent, icon: <KeyIcon size={12} color={colors.accent} /> };
      case "failed":
        return { text: t("e2e.failed"), color: colors.danger, icon: <ClockIcon size={12} color={colors.danger} /> };
      default:
        return { text: t("e2e.initializing"), color: colors.textMuted, icon: <ClockIcon size={12} color={colors.textMuted} /> };
    }
  })();

  const notice: { tone: "danger" | "warning" | "muted" | "ok"; text: string } = (() => {
    if (isExpired && session) return { tone: "danger", text: t("session.notice.expired") };
    if (secondsRemaining <= 120 && session) return { tone: "warning", text: t("session.notice.expiring", { time: formatTimer(session.expires_at, nowSec) }) };
    if (others.length === 0) {
      return peerEverJoined
        ? { tone: "warning", text: t("session.notice.peer_left") }
        : { tone: "muted", text: t("session.notice.waiting_peer") };
    }
    if (e2eStatus !== "active") return { tone: "muted", text: t("session.notice.e2e_pending") };
    return { tone: "ok", text: t("session.notice.ready") };
  })();

  if (destroying) {
    return <DestroyOverlay onComplete={() => router.replace("/")} />;
  }

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top bar */}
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
        <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={8}>
          <ArrowLeftIcon size={18} color={colors.text} />
        </Pressable>
        <Pressable style={{ flex: 1 }} onPress={() => setShowInfo(true)}>
          <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 14, fontWeight: "700", letterSpacing: 1 }} numberOfLines={1}>
            {participantName.toUpperCase()}
          </Text>
          <View style={{ alignItems: "center", flexDirection: "row", gap: 5, marginTop: 2 }}>
            {online && <View style={{ backgroundColor: colors.green, borderRadius: 3, height: 6, width: 6 }} />}
            <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" }}>
              {online ? t("session.online") : t("session.waiting_for_peer")}
            </Text>
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/call?id=${sessionId}`)}
          style={({ pressed }) => ({
            alignItems: "center",
            backgroundColor: pressed ? colors.bgCardHover : "transparent",
            borderColor: colors.border,
            borderRadius: radius.base,
            borderWidth: 1,
            flexDirection: "row",
            gap: 5,
            paddingHorizontal: 8,
            paddingVertical: 6,
          })}
        >
          <PhoneIcon size={12} color={colors.text} />
          <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1 }}>
            {t("session.join_voice")}
          </Text>
        </Pressable>

        {session && (
          <View
            style={{
              alignItems: "center",
              backgroundColor: colors.accentBg,
              borderColor: colors.accentBorder,
              borderRadius: radius.base,
              borderWidth: 1,
              flexDirection: "row",
              gap: 5,
              paddingHorizontal: 7,
              paddingVertical: 5,
            }}
          >
            <PulseDot color={colors.accent} size={4} />
            <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", letterSpacing: 0.5 }}>
              {formatTimer(session.expires_at, nowSec)}
            </Text>
          </View>
        )}
      </View>

      {/* E2E banner */}
      <View style={{ alignItems: "center", flexDirection: "row", gap: 6, justifyContent: "center", paddingVertical: 6 }}>
        {e2eMeta.icon}
        <Text style={{ color: e2eMeta.color, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase" }}>
          {e2eMeta.text}
        </Text>
      </View>

      {/* Session-state banner */}
      <SessionStateBanner tone={notice.tone} text={notice.text} />

      {/* Key-change warning */}
      {keyChange && (
        <View
          style={{
            backgroundColor: colors.dangerBg,
            borderColor: colors.dangerBorder,
            borderRadius: radius.base,
            borderWidth: 1,
            gap: 8,
            margin: 12,
            padding: 12,
          }}
        >
          <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
            <KeyIcon size={14} color={colors.danger} />
            <Text style={{ color: colors.danger, fontFamily: fonts.bodySemiBold, fontSize: 13 }}>
              {t("session.key_changed_warning", { name: keyChange.name })}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setKeyChange(null);
              setBlocked(false);
              setError(null);
            }}
            style={({ pressed }) => ({
              alignSelf: "flex-start",
              backgroundColor: pressed ? "#e5e5e5" : "#ffffff",
              borderRadius: radius.base,
              paddingHorizontal: 14,
              paddingVertical: 8,
            })}
          >
            <Text style={{ color: "#000000", fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase" }}>
              {t("session.key_changed_review")}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={items}
        keyExtractor={(it) => it.id}
        contentContainerStyle={{ gap: 8, padding: 12 }}
        ListHeaderComponent={
          status === "ready" && session ? (
            <View style={{ gap: 8, marginBottom: 8 }}>
              <SystemMessage text={t("session.session_created", { min: Math.max(0, Math.floor((session.expires_at - session.created_at) / 60)) })} />
              {e2eStatus === "active" && ownFingerprint ? (
                <SystemMessage text={t("session.your_fingerprint", { fp: ownFingerprint })} color={colors.purple} />
              ) : null}
              {items.length === 0 ? <SystemMessage text={t("session.messages_destroyed_notice")} /> : null}
            </View>
          ) : null
        }
        renderItem={({ item }) => <Bubble item={item} resolveImage={resolveImage} playVoice={playVoice} t={t} />}
        ListEmptyComponent={
          status === "connecting" ? (
            <View style={{ alignItems: "center", marginTop: 40 }}>
              <ActivityIndicator color={colors.accent} />
            </View>
          ) : null
        }
      />

      {/* Typing */}
      {typing ? (
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8, paddingBottom: 4, paddingHorizontal: 16 }}>
          <TypingDots />
          <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" }}>
            {t("session.is_typing", { name: typing.toUpperCase() })}
          </Text>
        </View>
      ) : null}

      {error ? (
        <Text style={{ color: colors.danger, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, paddingBottom: 6, paddingHorizontal: 12, textTransform: "uppercase" }}>
          {error}
        </Text>
      ) : null}

      {recording ? (
        <View style={{ alignItems: "center", borderTopColor: colors.border, borderTopWidth: 1, flexDirection: "row", gap: 10, paddingHorizontal: 12, paddingVertical: 8 }}>
          <View style={{ backgroundColor: colors.danger, borderRadius: 4, height: 8, width: 8 }} />
          <Text style={{ color: colors.text, flex: 1, fontFamily: fonts.mono, fontSize: 12 }}>
            {t("session.recording_banner", { time: `${Math.floor(recordSecs / 60)}:${pad2(recordSecs % 60)}` })}
          </Text>
          <Pressable onPress={() => void cancelRecording()} hitSlop={8}>
            <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", textTransform: "uppercase" }}>
              {t("session.recording_cancel")}
            </Text>
          </Pressable>
          <Pressable onPress={() => void stopVoiceAndSend()} hitSlop={8}>
            <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 11, fontWeight: "700", textTransform: "uppercase" }}>
              {t("session.recording_send")}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {/* Composer — or, when you're alone, a share-invite CTA so the screen
          never looks "dead" with a greyed-out input and no explanation. */}
      {session && others.length === 0 && !isExpired ? (
        <InviteCta code={session.invite_code} t={t} />
      ) : (
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={{ alignItems: "flex-end", borderTopColor: colors.border, borderTopWidth: 1, flexDirection: "row", gap: 6, padding: 12 }}>
          <ComposerIconButton icon={<PaperclipIcon size={18} color={colors.text} />} onPress={onAttachPress} disabled={!canUseComposer || attaching} />
          <TextInput
            value={draft}
            onChangeText={(v) => {
              setDraft(v);
              ws.sendTyping(sessionId);
            }}
            placeholder={
              recording
                ? t("session.recording_placeholder")
                : canUseComposer
                  ? t("session.message_placeholder")
                  : isExpired
                    ? t("session.expired_placeholder")
                    : t("session.waiting_e2e_placeholder")
            }
            placeholderTextColor={colors.textMuted}
            editable={canUseComposer && !attaching && !recording}
            multiline
            style={{
              backgroundColor: colors.bgCard,
              borderColor: colors.border,
              borderRadius: radius.base,
              borderWidth: 1,
              color: colors.text,
              flex: 1,
              fontFamily: fonts.body,
              maxHeight: 120,
              minHeight: 44,
              opacity: canUseComposer ? 1 : 0.5,
              paddingHorizontal: 12,
              paddingTop: 12,
            }}
          />
          {draft.trim() ? (
            <ComposerIconButton
              icon={<SendIcon size={18} color="#000000" />}
              onPress={onSend}
              disabled={!canUseComposer}
              variant="primary"
            />
          ) : (
            <ComposerIconButton
              icon={recording ? <StopIcon size={18} color="#ffffff" /> : <MicIcon size={18} color={colors.text} />}
              onPress={() => (recording ? void stopVoiceAndSend() : void startRecording())}
              disabled={!canUseComposer && !recording}
              variant={recording ? "danger" : "default"}
            />
          )}
        </View>
      </KeyboardAvoidingView>
      )}

      {showInfo && session && (
        <SessionInfoOverlay
          session={session}
          onBack={() => setShowInfo(false)}
          onDestroy={() => {
            setShowInfo(false);
            setDestroying(true);
          }}
          myFingerprint={ownFingerprint}
          peerFingerprints={peerFingerprints}
          myUserId={myUserIdRef.current}
        />
      )}
    </SafeAreaView>
  );
}

function InviteCta({ code, t }: { code: string; t: ReturnType<typeof useT> }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const share = async () => {
    try {
      await Share.share({ message: code });
    } catch {
      void copy();
    }
  };
  return (
    <View style={{ borderTopColor: colors.border, borderTopWidth: 1, gap: 12, padding: 16 }}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
        <UsersIcon size={16} color={colors.accent} />
        <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 14, fontWeight: "700", letterSpacing: 0.5 }}>
          {t("session.invite_cta_title")}
        </Text>
      </View>
      <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 13, lineHeight: 19 }}>
        {t("session.invite_cta_body")}
      </Text>
      <Pressable
        onPress={copy}
        style={{
          alignItems: "center",
          borderColor: colors.border,
          borderRadius: radius.base,
          borderWidth: 1,
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: 12,
          paddingVertical: 12,
        }}
      >
        <Text selectable style={{ color: colors.text, flex: 1, fontFamily: fonts.mono, fontSize: 16, letterSpacing: 1 }}>
          {code}
        </Text>
        {copied ? <CheckIcon size={16} color={colors.green} /> : <CopyIcon size={16} color={colors.textSecondary} />}
      </Pressable>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Btn label={copied ? t("common.copied") : t("common.copy_link")} onPress={copy} />
        </View>
        <View style={{ flex: 1 }}>
          <Btn label={t("common.share")} variant="outline" onPress={share} icon={<ShareIcon size={14} color={colors.text} />} />
        </View>
      </View>
    </View>
  );
}

function SessionStateBanner({ tone, text }: { tone: "danger" | "warning" | "muted" | "ok"; text: string }) {
  const cfg = {
    danger: { color: colors.danger, bg: colors.dangerBg, icon: <WarningIcon size={12} color={colors.danger} /> },
    warning: { color: colors.accent, bg: colors.accentBg, icon: <WarningIcon size={12} color={colors.accent} /> },
    ok: { color: colors.green, bg: colors.greenBg, icon: <LockIcon size={12} color={colors.green} /> },
    muted: { color: colors.textMuted, bg: "transparent", icon: <ClockIcon size={12} color={colors.textMuted} /> },
  }[tone];
  return (
    <View style={{ alignItems: "center", backgroundColor: cfg.bg, flexDirection: "row", gap: 6, justifyContent: "center", paddingVertical: 6 }}>
      {cfg.icon}
      <Text style={{ color: cfg.color, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" }}>{text}</Text>
    </View>
  );
}

function SystemMessage({ text, color = colors.textMuted }: { text: string; color?: string }) {
  return (
    <Text style={{ color, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.5, lineHeight: 16, textAlign: "center" }}>
      {text}
    </Text>
  );
}

function TypingDots() {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(a, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(a, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [a]);
  return (
    <View style={{ flexDirection: "row", gap: 3 }}>
      {[0, 1, 2].map((i) => (
        <Animated.View
          key={i}
          style={{
            backgroundColor: colors.textMuted,
            borderRadius: 2,
            height: 4,
            opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.25, i === 1 ? 1 : 0.6] }),
            width: 4,
          }}
        />
      ))}
    </View>
  );
}

function ComposerIconButton({
  icon,
  onPress,
  disabled,
  variant = "default",
}: {
  icon: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}) {
  const bg = variant === "primary" ? "#ffffff" : variant === "danger" ? colors.danger : colors.bgCard;
  const border = variant === "default" ? colors.border : "transparent";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={{
        alignItems: "center",
        backgroundColor: bg,
        borderColor: border,
        borderRadius: radius.base,
        borderWidth: 1,
        height: 44,
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
        width: 44,
      }}
    >
      {icon}
    </Pressable>
  );
}

function Bubble({
  item,
  resolveImage,
  playVoice,
  t,
}: {
  item: ChatItem;
  resolveImage: (it: ChatItem) => Promise<string | null>;
  playVoice: (it: ChatItem) => void;
  t: ReturnType<typeof useT>;
}) {
  const mine = item.mine;
  return (
    <View
      style={{
        alignSelf: mine ? "flex-end" : "flex-start",
        backgroundColor: mine ? colors.accent : colors.bgCardHover,
        borderColor: mine ? "transparent" : colors.border,
        borderCurve: "continuous",
        borderRadius: radius.base,
        borderWidth: mine ? 0 : 1,
        gap: 6,
        maxWidth: "82%",
        paddingHorizontal: 12,
        paddingVertical: 8,
      }}
    >
      {!mine && (
        <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 10, fontWeight: "700", letterSpacing: 0.5 }}>
          {item.fromName}
        </Text>
      )}
      {item.attachment && <AttachmentView item={item} resolveImage={resolveImage} playVoice={playVoice} mine={mine} t={t} />}
      {item.body !== null ? (
        item.body.length > 0 ? (
          <Text style={{ color: mine ? "#000000" : colors.text, fontFamily: fonts.body, fontSize: 15, lineHeight: 20 }}>{item.body}</Text>
        ) : null
      ) : (
        <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
          <LockIcon size={13} color={mine ? "#000000" : colors.textSecondary} />
          <Text style={{ color: mine ? "#000000" : colors.textSecondary, fontFamily: fonts.body, fontSize: 14, fontStyle: "italic" }}>
            {t("common.decrypting")}
          </Text>
        </View>
      )}
      <View style={{ alignItems: "center", alignSelf: "flex-end", flexDirection: "row", gap: 4 }}>
        <Text style={{ color: mine ? "rgba(0,0,0,0.55)" : colors.textMuted, fontFamily: fonts.mono, fontSize: 9 }}>{formatTime(item.ts)}</Text>
        {mine && <CheckDoubleIcon size={11} color="rgba(0,0,0,0.55)" />}
      </View>
    </View>
  );
}

function AttachmentView({
  item,
  resolveImage,
  playVoice,
  mine,
  t,
}: {
  item: ChatItem;
  resolveImage: (it: ChatItem) => Promise<string | null>;
  playVoice: (it: ChatItem) => void;
  mine: boolean;
  t: ReturnType<typeof useT>;
}) {
  const att = item.attachment!;
  const [uri, setUri] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (att.meta.kind !== "image") return;
    let alive = true;
    resolveImage(item)
      .then((u) => alive && (u ? setUri(u) : setFailed(true)))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [item, att.meta.kind, resolveImage]);

  if (att.meta.kind === "image") {
    if (uri) {
      return <Image source={{ uri }} style={{ borderRadius: radius.base, height: 200, width: 200 }} resizeMode="cover" />;
    }
    return (
      <View style={{ alignItems: "center", backgroundColor: "rgba(0,0,0,0.2)", borderRadius: radius.base, height: 120, justifyContent: "center", width: 200 }}>
        {failed ? (
          <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
            <LockIcon size={13} color={mine ? "#000000" : colors.textMuted} />
            <Text style={{ color: mine ? "#000000" : colors.textMuted, fontFamily: fonts.body, fontSize: 12 }}>{t("att.image_alt")}</Text>
          </View>
        ) : (
          <ActivityIndicator color={mine ? "#000" : colors.accent} />
        )}
      </View>
    );
  }

  if (att.meta.kind === "voice") {
    const secs = att.meta.duration_ms ? Math.max(1, Math.round(att.meta.duration_ms / 1000)) : 0;
    return (
      <Pressable accessibilityRole="button" onPress={() => playVoice(item)} style={{ alignItems: "center", flexDirection: "row", gap: 8, paddingVertical: 2 }}>
        <PlayIcon size={18} color={mine ? "#000000" : colors.text} />
        <Text style={{ color: mine ? "#000000" : colors.text, fontFamily: fonts.bodyMedium, fontSize: 14 }}>
          {t("att.play")}
          {secs ? ` · ${secs}s` : ""}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={{ alignItems: "center", flexDirection: "row", gap: 8, paddingVertical: 2 }}>
      <FileIcon size={18} color={mine ? "#000000" : colors.text} />
      <View style={{ flexShrink: 1 }}>
        <Text style={{ color: mine ? "#000000" : colors.text, fontFamily: fonts.bodyMedium, fontSize: 14 }} numberOfLines={1}>
          {att.meta.name ?? att.meta.kind}
        </Text>
        <Text style={{ color: mine ? "rgba(0,0,0,0.6)" : colors.textMuted, fontFamily: fonts.mono, fontSize: 10 }}>
          {humanSize(att.meta.size)}
        </Text>
      </View>
    </View>
  );
}
