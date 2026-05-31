import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, router } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import QRCode from "react-native-qrcode-svg";

import { Btn, Card, EmptyState, SectionLabel } from "@/ui/components";
import { ArrowLeftIcon, CameraIcon, CheckIcon, ShieldCheckIcon, UsersIcon } from "@/ui/icons";
import { colors, fonts, radius } from "@/ui/theme";
import { useT } from "@/i18n";
import { auth } from "@/state/phantom";
import { secureStore } from "@/platform/secureStore";
import {
  computeSafetyNumber,
  encodeIdentityQr,
  identityFingerprint,
  parseIdentityQr,
  partyFromQr,
  type IdentityParty,
  type IdvQrPayload,
} from "@/lib/identityVerify";

// Phase 5: persistent identity verification. Show this device's identity QR +
// fingerprint; scan a contact's QR to compute the mutual safety number and mark
// them verified (trust persisted in secure storage). No emoji, custom SVG QR.

const VERIFIED_KEY = "phantom.verified.v1";

type VerifiedMap = Record<string, { fingerprint: string; safety: string; at: number; name?: string }>;

function messageOf(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export default function VerifyScreen() {
  const t = useT();
  const [myParty, setMyParty] = useState<IdentityParty | null>(null);
  const [myQr, setMyQr] = useState<string | null>(null);
  const [myFingerprint, setMyFingerprint] = useState<string>("");
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState<IdvQrPayload | null>(null);
  const [safety, setSafety] = useState<string>("");
  const [verified, setVerified] = useState<VerifiedMap>({});
  const [error, setError] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const loadVerified = useCallback(async () => {
    const raw = await secureStore.getItem(VERIFIED_KEY);
    setVerified(raw ? (JSON.parse(raw) as VerifiedMap) : {});
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const id = await auth.loadIdentity();
        if (!id) {
          setError(t("verify.error_no_identity"));
          return;
        }
        const party: IdentityParty = {
          accountId: id.account_id,
          deviceId: id.device_id,
          identityPublicKey: id.identity_public_key,
          devicePublicKey: id.device_public_key,
        };
        setMyParty(party);
        setMyQr(encodeIdentityQr(party));
        setMyFingerprint(identityFingerprint(party.identityPublicKey));
        await loadVerified();
      } catch (e) {
        setError(messageOf(e));
      }
    })();
  }, [loadVerified, t]);

  const startScan = useCallback(async () => {
    setError(null);
    setScanned(null);
    setSafety("");
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) {
        setError(t("verify.error_camera_denied"));
        return;
      }
    }
    setScanning(true);
  }, [permission, requestPermission, t]);

  const onScanned = useCallback(
    ({ data }: { data: string }) => {
      if (!scanning) return;
      const payload = parseIdentityQr(data);
      if (!payload || !myParty) {
        return; // ignore non-Phantom / malformed codes; keep scanning
      }
      setScanning(false);
      setScanned(payload);
      try {
        setSafety(computeSafetyNumber(myParty, partyFromQr(payload)));
      } catch (e) {
        setError(messageOf(e));
      }
    },
    [scanning, myParty],
  );

  const markVerified = useCallback(async () => {
    if (!scanned) return;
    const key = `${scanned.account_id}:${scanned.device_id}`;
    const next: VerifiedMap = {
      ...verified,
      [key]: { fingerprint: scanned.identity_fingerprint, safety, at: Date.now() },
    };
    await secureStore.setItem(VERIFIED_KEY, JSON.stringify(next));
    setVerified(next);
    setScanned(null);
    setSafety("");
  }, [scanned, safety, verified]);

  if (scanning) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Stack.Screen options={{ headerShown: false }} />
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={onScanned}
        />
        <View style={{ position: "absolute", bottom: 48, left: 0, right: 0, alignItems: "center", gap: 16, paddingHorizontal: 24 }}>
          <Text
            style={{
              color: colors.text,
              fontFamily: fonts.mono,
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 1.5,
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            {t("verify.scan_camera_hint")}
          </Text>
          <Btn label={t("common.cancel")} variant="primary" full={false} onPress={() => setScanning(false)} />
        </View>
      </View>
    );
  }

  const verifiedList = Object.entries(verified);

  return (
    <SafeAreaView edges={["top"]} style={{ backgroundColor: colors.bg, flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 48 }}>
        {/* Header */}
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8, marginBottom: 16 }}>
          <Pressable
            accessibilityLabel={t("common.back")}
            accessibilityRole="button"
            onPress={() => router.back()}
            style={({ pressed }) => ({
              alignItems: "center",
              borderColor: pressed ? colors.borderHover : colors.border,
              borderRadius: radius.base,
              borderWidth: 1,
              height: 36,
              justifyContent: "center",
              width: 36,
            })}
          >
            <ArrowLeftIcon size={18} color={colors.text} />
          </Pressable>
          <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 16, fontWeight: "700", letterSpacing: 1 }}>
            {t("verify.title")}
          </Text>
        </View>

        {/* Hero */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ color: colors.accent, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>
            {t("verify.eyebrow")}
          </Text>
          <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 22, fontWeight: "700", lineHeight: 28, marginBottom: 8 }}>
            {t("verify.hero_title")}
          </Text>
          <Text style={{ color: colors.textSecondary, fontFamily: fonts.body, fontSize: 13, lineHeight: 19 }}>
            {t("verify.hero_body")}
          </Text>
        </View>

        {error && (
          <View
            style={{
              backgroundColor: colors.dangerBg,
              borderColor: colors.dangerBorder,
              borderRadius: radius.base,
              borderWidth: 1,
              marginBottom: 16,
              padding: 12,
            }}
          >
            <Text style={{ color: colors.danger, fontFamily: fonts.body, fontSize: 13, lineHeight: 18 }}>{error}</Text>
          </View>
        )}

        {/* Your identity code */}
        <SectionLabel label={t("verify.your_code")} />
        <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 17, marginBottom: 12 }}>
          {t("verify.your_code_detail")}
        </Text>
        <Card style={{ marginBottom: 24 }}>
          {myQr ? (
            <>
              <View style={{ alignItems: "center", paddingVertical: 6 }}>
                <View style={{ backgroundColor: "#ffffff", padding: 12, borderRadius: radius.base }}>
                  <QRCode value={myQr} size={196} backgroundColor="#ffffff" color="#000000" />
                </View>
              </View>
              <Field label={t("info.your_fingerprint_label")} value={myFingerprint} />
            </>
          ) : (
            <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 12 }}>{t("common.loading")}</Text>
          )}
        </Card>

        {/* Verify a contact */}
        <SectionLabel label={t("verify.verify_contact")} />
        <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 17, marginBottom: 12 }}>
          {t("verify.verify_contact_detail")}
        </Text>
        <Btn
          label={t("identity.scan_qr")}
          variant="outline"
          onPress={startScan}
          icon={<CameraIcon size={16} color={colors.text} />}
        />
        <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, lineHeight: 14, marginTop: 8, marginBottom: 24 }}>
          {t("verify.scan_detail")}
        </Text>

        {scanned && (
          <Card style={{ gap: 12, marginBottom: 24 }}>
            <Pill label={t("verify.scanned_pill")} tone="good" icon={<CheckIcon size={12} color={colors.green} />} />
            <Field label={t("verify.their_fingerprint")} value={scanned.identity_fingerprint} />
            <Field label={t("verify.shared_safety_number")} value={safety} />
            <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 16 }}>
              {t("verify.match_hint")}
            </Text>
            <Btn
              label={t("identity.mark_verified")}
              variant="accent"
              onPress={markVerified}
              icon={<ShieldCheckIcon size={16} color="#000000" />}
            />
            <Text style={{ color: colors.textDim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0.5, lineHeight: 14 }}>
              {t("verify.mark_verified_detail")}
            </Text>
          </Card>
        )}

        {/* Verified contacts */}
        <SectionLabel label={t("verify.verified_contacts")} />
        <Text style={{ color: colors.textMuted, fontFamily: fonts.body, fontSize: 12, lineHeight: 17, marginBottom: 12 }}>
          {t("verify.verified_count", { n: verifiedList.length })}
        </Text>
        {verifiedList.length === 0 ? (
          <EmptyState
            icon={<UsersIcon size={48} color={colors.textMuted} />}
            title={t("verify.no_verified")}
          />
        ) : (
          <View style={{ gap: 8 }}>
            {verifiedList.map(([key, v]) => (
              <Card key={key} style={{ gap: 12 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Pill label={t("identity.verified")} tone="good" icon={<ShieldCheckIcon size={12} color={colors.green} />} />
                  <Text style={{ color: colors.textSecondary, fontFamily: fonts.mono, fontSize: 11, flexShrink: 1 }}>{key}</Text>
                </View>
                <Field label={t("verify.fingerprint_label")} value={v.fingerprint} />
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ color: colors.textMuted, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase" }}>
        {label}
      </Text>
      <Text style={{ color: colors.text, fontFamily: fonts.mono, fontSize: 12, lineHeight: 18 }} selectable>
        {value}
      </Text>
    </View>
  );
}

function Pill({ label, tone, icon }: { label: string; tone: "good" | "warn" | "danger" | "neutral"; icon?: React.ReactNode }) {
  const map = {
    good: { fg: colors.green, bg: colors.greenBg, border: colors.green },
    warn: { fg: colors.accent, bg: colors.accentBg, border: colors.accentBorder },
    danger: { fg: colors.danger, bg: colors.dangerBg, border: colors.dangerBorder },
    neutral: { fg: colors.textSecondary, bg: colors.bgCard, border: colors.border },
  }[tone];
  return (
    <View
      style={{
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: map.bg,
        borderColor: map.border,
        borderRadius: radius.base,
        borderWidth: 1,
        flexDirection: "row",
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
      }}
    >
      {icon}
      <Text style={{ color: map.fg, fontFamily: fonts.mono, fontSize: 9, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase" }}>
        {label}
      </Text>
    </View>
  );
}
