// ============================================================
// Settings overlay — accessible via the gear icon in the top bar
// ============================================================

import { useEffect, useState } from "react";
import { api } from "../api";
import {
  getAlwaysRelay, setAlwaysRelay,
  getPushToTalk, setPushToTalk,
  getVadThreshold, setVadThreshold,
} from "../settings";
import { IconArrowLeft, IconShield, IconShieldCheck, IconWarning } from "./icons";
import { useI18n } from "../i18n";
import { IdentityVerificationPanel } from "./IdentityVerificationPanel";

const VERSION = "0.3.0";

interface Props {
  onClose: () => void;
  onIdentityTrustChanged?: () => void;
}

type HealthState =
  | { ok: boolean; db: boolean; redis: boolean; canary?: WarrantCanary }
  | "loading"
  | "error";

interface WarrantCanary {
  statement: string;
  asOf: string;            // ISO date (YYYY-MM-DD)
  expectedNextUpdate: string;
}

const CANARY_OVERDUE_DAYS = 14;

function canaryStatus(c: WarrantCanary | undefined): {
  state: "ok" | "stale" | "missing";
  daysAgo?: number;
} {
  if (!c || !c.statement || !c.asOf) return { state: "missing" };
  const asOf = Date.parse(c.asOf);
  if (Number.isNaN(asOf)) return { state: "missing" };
  const nextExpected = c.expectedNextUpdate ? Date.parse(c.expectedNextUpdate) : NaN;
  const daysAgo = Math.floor((Date.now() - asOf) / (24 * 3600 * 1000));
  const stale = (!Number.isNaN(nextExpected) && Date.now() > nextExpected)
    || daysAgo > CANARY_OVERDUE_DAYS * 30;
  return { state: stale ? "stale" : "ok", daysAgo };
}

export function Settings({ onClose, onIdentityTrustChanged }: Props) {
  const [health, setHealth] = useState<HealthState>("loading");
  const [reonboard, setReonboard] = useState(false);
  const [alwaysRelay, setRelayState] = useState<boolean>(() => getAlwaysRelay());
  const [ptt, setPttState] = useState<boolean>(() => getPushToTalk());
  const [vad, setVadState] = useState<number>(() => getVadThreshold());
  const { t, lang, setLang } = useI18n();

  const toggleRelay = () => {
    const next = !alwaysRelay;
    setAlwaysRelay(next);
    setRelayState(next);
  };
  const togglePtt = () => {
    const next = !ptt;
    setPushToTalk(next);
    setPttState(next);
  };
  const onVadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = Number.parseFloat(e.target.value);
    setVadThreshold(n);
    setVadState(n);
  };

  useEffect(() => {
    let alive = true;
    api.health()
      .then((res: any) => {
        if (!alive) return;
        setHealth({
          ok: !!res.ok,
          db: !!res.checks?.db,
          redis: !!res.checks?.redis,
          canary: res.canary,
        });
      })
      .catch(() => alive && setHealth("error"));
    return () => { alive = false; };
  }, []);

  const handleResetOnboarding = () => {
    try {
      localStorage.removeItem("phantom_onboarded");
      setReonboard(true);
      setTimeout(() => window.location.reload(), 600);
    } catch {}
  };

  const handleClearVoiceLayout = () => {
    try {
      localStorage.removeItem("phantom-voice-layout");
    } catch {}
  };

  return (
    <div
      className="settings-overlay"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--bg)",
        zIndex: 90,
        overflowY: "auto",
        animation: "fadeIn 200ms ease",
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ padding: 16, maxWidth: 480, margin: "0 auto" }}>
        {/* Header */}
        <div className="flex items-center gap-8 mb-16">
          <button className="chat-back-btn" aria-label={t("common.back")} onClick={onClose}>
            <IconArrowLeft size={18} />
          </button>
          <span className="card-title">{t("settings.title")}</span>
        </div>

        {/* Language toggle */}
        <div className="mb-16">
          <div className="section-label">{t("settings.language")}</div>
          <div className="lang-toggle" role="tablist" aria-label="Language">
            <button
              type="button"
              role="tab"
              aria-selected={lang === "en"}
              className={`lang-toggle-btn${lang === "en" ? " active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={lang === "ru"}
              className={`lang-toggle-btn${lang === "ru" ? " active" : ""}`}
              onClick={() => setLang("ru")}
            >
              RU
            </button>
          </div>
        </div>

        {/* About */}
        <div className="mb-16">
          <div className="section-label">{t("settings.about")}</div>
          <div className="info-grid">
            <div className="info-cell">
              <div className="info-cell-label">{t("settings.version")}</div>
              <div className="info-cell-value">{VERSION}</div>
            </div>
            <div className="info-cell">
              <div className="info-cell-label">{t("settings.server")}</div>
              <div className="info-cell-value">
                {health === "loading" && <span style={{ color: "var(--text-dim)" }}>…</span>}
                {health === "error" && <span style={{ color: "var(--danger)" }}>{t("settings.server.offline")}</span>}
                {typeof health === "object" && (
                  <span style={{ color: health.ok ? "var(--green)" : "var(--danger)" }}>
                    {health.ok ? t("settings.server.online") : t("settings.server.degraded")}
                  </span>
                )}
              </div>
            </div>
          </div>
          {typeof health === "object" && (
            <div
              style={{
                marginTop: 8,
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--text-dim)",
                letterSpacing: "0.08em",
              }}
            >
              DB {health.db ? "OK" : "DOWN"} · REDIS {health.redis ? "OK" : "DOWN"}
            </div>
          )}
        </div>

        {/* Security info */}
        <div className="mb-16">
          <div className="section-label">{t("settings.security")}</div>
          <div
            style={{
              padding: "10px 12px",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              letterSpacing: "0.03em",
            }}
          >
            <div>· ECDH P-256 + HKDF-SHA-256 key exchange</div>
            <div>· AES-256-GCM (96-bit IV, 128-bit tag)</div>
            <div>· Sender Keys group E2E with forward-secrecy rotation</div>
            <div>· DTLS-SRTP media with SAS MITM verification</div>
            <div>· Padmé padding on attachments (size obfuscation)</div>
            <div>· EXIF strip on images via canvas re-encode</div>
            <div>· SDP private-IP sanitizer</div>
            <div>· HMAC-SHA1 dynamic TURN credentials + TURNS/TLS</div>
            <div>· Subresource Integrity on every script + style</div>
            <div>· Strict CSP / no third-party scripts</div>
          </div>
        </div>

        {/* Account/device verification */}
        <div className="mb-16">
          <div className="section-label">{t("settings.identity_verification")}</div>
          <IdentityVerificationPanel onTrustChanged={onIdentityTrustChanged} />
        </div>

        {/* Warrant canary */}
        <div className="mb-16">
          <div className="section-label">
            <IconWarning size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
            {t("settings.canary")}
          </div>
          {(() => {
            if (typeof health !== "object") {
              return (
                <div style={{
                  padding: "10px 12px",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--text-dim)",
                }}>
                  Loading…
                </div>
              );
            }
            const c = health.canary;
            const cs = canaryStatus(c);
            const color = cs.state === "ok"
              ? "var(--green)"
              : cs.state === "stale"
              ? "var(--accent)"
              : "var(--danger)";
            return (
              <div style={{
                padding: "10px 12px",
                border: `1px solid ${color}`,
                background: cs.state === "ok" ? "var(--green-bg)" : "rgba(255, 107, 0, 0.05)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}>
                {cs.state === "missing" && (
                  <div style={{ color: "var(--danger)" }}>
                    {t("settings.canary.missing")}
                  </div>
                )}
                {cs.state === "stale" && (
                  <div style={{ color: "var(--accent)" }}>
                    {t("settings.canary.overdue", { days: cs.daysAgo ?? 0 })}
                  </div>
                )}
                {cs.state === "ok" && c && (
                  <>
                    <div style={{
                      color: "var(--green)",
                      marginBottom: 6,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}>
                      <IconShieldCheck size={12} /> {t("settings.canary.active", { date: c.asOf })}
                    </div>
                    <div style={{ textTransform: "none", letterSpacing: "0.02em" }}>
                      {c.statement}
                    </div>
                    <div style={{ marginTop: 6, color: "var(--text-dim)", fontSize: 9 }}>
                      {t("settings.canary.next", { date: c.expectedNextUpdate })}
                    </div>
                  </>
                )}
              </div>
            );
          })()}
        </div>

        {/* Calls / WebRTC */}
        <div className="mb-16">
          <div className="section-label">{t("settings.calls")}</div>
          <div className="toggle-row">
            <div className="toggle-label">
              <IconShield size={14} /> {t("settings.always_relay")}
            </div>
            <button
              className={`toggle-switch ${alwaysRelay ? "on" : ""}`}
              onClick={toggleRelay}
            >
              <div className="toggle-knob" />
            </button>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              color: "var(--text-dim)",
              letterSpacing: "0.04em",
              padding: "6px 2px",
              lineHeight: 1.5,
            }}
          >
            {t("settings.always_relay_hint")}
          </div>

          <div className="toggle-row" style={{ marginTop: 14 }}>
            <div className="toggle-label">{t("settings.push_to_talk")}</div>
            <button
              className={`toggle-switch ${ptt ? "on" : ""}`}
              onClick={togglePtt}
              aria-pressed={ptt}
            >
              <div className="toggle-knob" />
            </button>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              color: "var(--text-dim)",
              letterSpacing: "0.04em",
              padding: "6px 2px",
              lineHeight: 1.5,
            }}
          >
            {t("settings.push_to_talk_hint")}
          </div>

          <div
            style={{
              marginTop: 14,
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--text-secondary)",
              letterSpacing: "0.08em",
            }}
          >
            {t("settings.vad")} · {vad.toFixed(3)}
          </div>
          <input
            type="range"
            min={0.005}
            max={0.15}
            step={0.005}
            value={vad}
            onChange={onVadChange}
            style={{ width: "100%", marginTop: 8 }}
            aria-label={t("settings.vad")}
          />
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              color: "var(--text-dim)",
              letterSpacing: "0.04em",
              padding: "6px 2px",
              lineHeight: 1.5,
            }}
          >
            {t("settings.vad_hint")}
          </div>
        </div>

        {/* Storage */}
        <div className="mb-16">
          <div className="section-label">{t("settings.storage")}</div>
          <button
            className="btn btn-outline btn-full btn-sm mt-8"
            onClick={handleClearVoiceLayout}
          >
            {t("settings.clear_voice_layout")}
          </button>
          <button
            className="btn btn-outline btn-full btn-sm mt-8"
            onClick={handleResetOnboarding}
            disabled={reonboard}
          >
            {reonboard ? t("settings.restarting") : t("settings.reset_onboarding")}
          </button>
        </div>

        {/* Footer */}
        <div
          className="text-center mt-16"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "var(--text-dim)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {t("app.tagline")}
        </div>
      </div>
    </div>
  );
}
