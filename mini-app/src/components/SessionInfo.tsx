import { useState } from "react";
import { api, type Session } from "../api";
import {
  IconArrowLeft, IconLock, IconKey, IconCopy, IconShare, IconCheck,
  IconUser, IconFlame,
} from "./icons";
import { useT } from "../i18n";

interface Props {
  session: Session;
  onBack: () => void;
  onDestroy: () => void;
  /** My E2E fingerprint (32 hex chars, grouped) */
  myFingerprint?: string;
  /** userId → fingerprint */
  peerFingerprints?: Record<number, string>;
  /** userId of the current user (to highlight self) */
  myUserId?: number;
}

export function SessionInfo({
  session, onBack, onDestroy,
  myFingerprint, peerFingerprints, myUserId,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [fpRevealed, setFpRevealed] = useState(false);
  const t = useT();

  const formatTimer = (expiresAt: number): string => {
    const diff = expiresAt - Math.floor(Date.now() / 1000);
    if (diff <= 0) return "00:00:00";
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const inviteLink = `https://t.me/tgphantommsg_bot?start=session_${session.invite_code}`;

  // Replace inner hex with dots so screenshots of the room don't accidentally
  // leak verification material until the user explicitly reveals.
  function maskFp(fp: string): string {
    // "A1B2 C3D4 …" → keep first/last groups visible
    const groups = fp.split(" ");
    if (groups.length <= 2) return fp;
    return [
      groups[0],
      ...groups.slice(1, -1).map(g => "•".repeat(g.length)),
      groups[groups.length - 1],
    ].join(" ");
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = () => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg?.switchInlineQuery) {
      tg.switchInlineQuery(inviteLink, ["users"]);
    } else {
      handleCopy();
    }
  };

  const handleDestroy = () => {
    if (!confirm(t("info.destroy_confirm"))) return;
    api.destroySession(session.id).then(onDestroy).catch(console.error);
  };

  return (
    <div style={{ animation: "fadeIn 300ms ease" }}>
      {/* Header */}
      <div className="flex items-center gap-8 mb-16">
        <button className="chat-back-btn" aria-label={t("common.back")} onClick={onBack}>
          <IconArrowLeft size={18} />
        </button>
        <span className="card-title">{t("info.title")}</span>
      </div>

      {/* Status Grid */}
      <div className="info-grid">
        <div className="info-cell">
          <div className="info-cell-label">{t("info.status")}</div>
          <div className="info-cell-value">
            <span className="online-dot" /> {t("info.active")}
          </div>
        </div>
        <div className="info-cell">
          <div className="info-cell-label">{t("info.type")}</div>
          <div className="info-cell-value">
            <span className={`session-type-dot ${session.type}`} />
            {session.type.toUpperCase()}
          </div>
        </div>
        <div className="info-cell">
          <div className="info-cell-label">{t("info.time_remaining")}</div>
          <div className="info-cell-value text-orange">{formatTimer(session.expires_at)}</div>
        </div>
        <div className="info-cell">
          <div className="info-cell-label">{t("info.encryption")}</div>
          <div className="info-cell-value text-purple">
            <IconLock size={12} /> {session.security_mode === "verified_required"
              ? t("info.verified_required")
              : t("info.e2e_active")}
          </div>
        </div>
      </div>

      {/* Participants */}
      <div className="mb-16">
        <div className="section-label">
          {t("info.participants", { n: session.participants.length, max: session.max_participants })}
        </div>
        {/* Defense-in-depth: render unique participants only */}
        {Array.from(
          new Map(session.participants.map(p => [p.user_id, p])).values(),
        ).map((p) => {
          const isMe = myUserId !== undefined && p.user_id === myUserId;
          const fp = isMe ? myFingerprint : peerFingerprints?.[p.user_id];
          return (
            <div key={p.user_id} className="participant-row">
              <span className="online-dot" />
              <span className="participant-name">
                {p.display_name}{isMe ? t("common.you_paren") : ""}
              </span>
              {p.user_id === session.creator_id && (
                <span className="participant-badge">{t("info.creator")}</span>
              )}
              {fp && (
                <span
                  className="participant-fp"
                  title="E2E key fingerprint — compare with peer out-of-band to verify"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--purple)",
                    marginLeft: "auto",
                    letterSpacing: "0.05em",
                  }}
                >
                  {fpRevealed ? fp : maskFp(fp)}
                </span>
              )}
            </div>
          );
        })}
        <button className="btn btn-outline btn-full btn-sm mt-8">
          <IconUser size={14} /> {t("info.invite")}
        </button>
      </div>

      {/* Fingerprint verification */}
      {myFingerprint && (
        <div className="mb-16">
          <div className="section-label">
            <IconKey size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
            {t("info.key_fingerprints")}
          </div>
          <div
            style={{
              padding: "10px 12px",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}
          >
            <div style={{ color: "var(--text-dim)", fontSize: 9, letterSpacing: "0.1em", marginBottom: 4 }}>
              {t("info.your_fingerprint_label")}
            </div>
            <div style={{ color: "var(--purple)", letterSpacing: "0.05em" }}>{myFingerprint}</div>
            <div style={{ marginTop: 10, color: "var(--text-dim)", fontSize: 9, lineHeight: 1.4 }}>
              {t("info.fingerprint_hint")}
            </div>
          </div>
          <button
            className="btn btn-outline btn-full btn-sm mt-8"
            onClick={() => setFpRevealed(v => !v)}
          >
            {fpRevealed ? t("info.hide_fp") : t("info.reveal_fp")}
          </button>
        </div>
      )}

      {/* Invite Link */}
      <div className="mb-16">
        <div className="section-label">{t("info.invite_link")}</div>
        <div className="invite-link-box">
          <span className="invite-link-text">
            {inviteLink.length > 40 ? inviteLink.slice(0, 40) + "..." : inviteLink}
          </span>
          <button className="invite-copy-btn" aria-label={t("common.copy")} onClick={handleCopy}>
            {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </button>
        </div>
        <div className="flex gap-8 mt-8">
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleCopy}>
            {copied ? t("common.copied") : t("common.copy_link")}
          </button>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleShare}>
            <IconShare size={14} /> {t("common.share")}
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="danger-zone">
        <div className="danger-zone-label">{t("info.danger_zone")}</div>
        <button className="btn btn-danger btn-full" onClick={handleDestroy}>
          <IconFlame size={14} /> {t("info.destroy")}
        </button>
        <div className="danger-zone-note">{t("info.destroy_note")}</div>
      </div>
    </div>
  );
}
