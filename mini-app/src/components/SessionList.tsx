import { useState, useEffect, useCallback } from "react";
import { api, type Session } from "../api";
import {
  IconClock, IconLock, IconPhantom, IconPlus, IconChat, IconPhone, IconUsers,
  type Props as IconProps,
} from "./icons";
import { useT, type TKey } from "../i18n";
import type { ComponentType } from "react";

interface Props {
  onOpenSession: (sessionId: string) => void;
  onCreateSession: () => void;
}

export function SessionList({ onOpenSession, onCreateSession }: Props) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const t = useT();

  const loadSessions = useCallback(async () => {
    try {
      const res = await api.listSessions();
      setSessions(res.sessions);
    } catch (err) {
      console.error("Failed to load sessions:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSessions();
    const interval = setInterval(loadSessions, 15000);
    return () => clearInterval(interval);
  }, [loadSessions]);

  const formatTimer = (expiresAt: number): string => {
    const diff = expiresAt - Math.floor(Date.now() / 1000);
    if (diff <= 0) return "00:00:00";
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const getTypeConfig = (
    type: string,
  ): { dot: string; labelKey: TKey; Icon: ComponentType<IconProps> } => {
    switch (type) {
      case "call": return { dot: "call", labelKey: "home.session_type.call", Icon: IconPhone };
      case "group": return { dot: "group", labelKey: "home.session_type.group", Icon: IconUsers };
      default: return { dot: "chat", labelKey: "home.session_type.chat", Icon: IconChat };
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <div className="icon"><IconClock size={28} /></div>
        <div className="title">{t("common.loading")}</div>
      </div>
    );
  }

  return (
    <div style={{ animation: "fadeIn 300ms ease" }}>
      {/* Sessions */}
      <div className="section-label">
        {t("home.active_sessions")} {sessions.length > 0 && `(${sessions.length})`}
      </div>

      {sessions.length === 0 ? (
        <div className="empty-state">
          <div className="icon"><IconPhantom size={32} /></div>
          <div className="title">{t("home.no_sessions_title")}</div>
          <div className="description">{t("home.no_sessions_desc")}</div>
        </div>
      ) : (
        sessions.map((session, i) => {
          const typeConfig = getTypeConfig(session.type);
          return (
            <div
              key={session.id}
              className="card session-card"
              onClick={() => onOpenSession(session.id)}
              style={{ animation: `fadeIn ${200 + i * 80}ms ease` }}
            >
              <div className="session-type">
                <span className={`session-type-dot ${typeConfig.dot}`} />
                <span className="session-type-label">
                  <typeConfig.Icon size={12} />
                  {t(typeConfig.labelKey)}
                </span>
              </div>

              <div className="session-meta">
                <span className="session-meta-item">
                  {t("home.participants", { n: session.participants.length, max: session.max_participants })}
                </span>
                <span className="e2e-badge">
                  <IconLock size={11} /> E2E
                </span>
              </div>

              <div className="flex items-center justify-between mt-8">
                <div className="session-timer">
                  <span className="pulse-dot" />
                  {formatTimer(session.expires_at)}
                </div>
              </div>
            </div>
          );
        })
      )}

      {/* Create Button */}
      <div className="mt-24">
        <button className="btn btn-primary btn-full" onClick={onCreateSession}>
          <IconPlus size={14} /> {t("home.create_session")}
        </button>
      </div>
    </div>
  );
}
