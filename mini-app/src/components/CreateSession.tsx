import { useState } from "react";
import { api } from "../api";
import {
  IconArrowLeft, IconChat, IconPhone, IconVideo, IconLock, IconFlame, IconPlus,
  IconShieldCheck,
  type Props as IconProps,
} from "./icons";
import { useT, type TKey } from "../i18n";
import type { ComponentType } from "react";

interface Props {
  onCreated: (sessionId: string) => void;
  onBack: () => void;
}

interface SessionType {
  value: "chat" | "call" | "group";
  Icon: ComponentType<IconProps>;
  labelKey: TKey;
}

const TYPES: SessionType[] = [
  { value: "chat", Icon: IconChat, labelKey: "create.type.chat" },
  { value: "call", Icon: IconPhone, labelKey: "create.type.call" },
  { value: "group", Icon: IconVideo, labelKey: "create.type.video" },
];

const DURATIONS = [
  { value: 15, label: "15M" },
  { value: 30, label: "30M" },
  { value: 60, label: "1H" },
  { value: 120, label: "2H" },
  { value: 240, label: "4H" },
];

export function CreateSession({ onCreated, onBack }: Props) {
  const [type, setType] = useState<"chat" | "call" | "group">("chat");
  const [duration, setDuration] = useState(60);
  const [maxParticipants, setMaxParticipants] = useState(4);
  const [e2e, setE2e] = useState(true);
  const [autoDestroy, setAutoDestroy] = useState(true);
  const [highSecurity, setHighSecurity] = useState(false);
  const [creating, setCreating] = useState(false);
  const t = useT();

  const handleCreate = async () => {
    if (creating) return;
    setCreating(true);
    try {
      const res = await api.createSession({
        type,
        ttl_sec: duration * 60,
        max_participants: maxParticipants,
        security_mode: highSecurity ? "verified_required" : "standard",
      });
      onCreated(res.session.id);
    } catch (err) {
      console.error("Failed to create:", err);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="create-session" style={{ animation: "fadeIn 300ms ease" }}>
      {/* Header */}
      <div className="flex items-center gap-8 mb-16">
        <button className="chat-back-btn" aria-label="Back" onClick={onBack}>
          <IconArrowLeft size={18} />
        </button>
        <span className="card-title">{t("create.title")}</span>
      </div>

      {/* Session Type */}
      <div className="mb-16">
        <div className="section-label">{t("create.session_type")}</div>
        <div className="type-selector">
          {TYPES.map((opt) => (
            <button
              key={opt.value}
              className={`type-card ${type === opt.value ? "selected" : ""}`}
              onClick={() => setType(opt.value)}
            >
              <span className="type-icon"><opt.Icon size={22} /></span>
              {t(opt.labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div className="mb-16">
        <div className="section-label">{t("create.duration")}</div>
        <div className="duration-pills">
          {DURATIONS.map((d) => (
            <button
              key={d.value}
              className={`duration-pill ${duration === d.value ? "selected" : ""}`}
              onClick={() => setDuration(d.value)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Participants */}
      <div className="mb-16">
        <div className="section-label">{t("create.max_participants")}</div>
        <div className="stepper">
          <button
            className="stepper-btn"
            onClick={() => setMaxParticipants(Math.max(2, maxParticipants - 1))}
          >
            −
          </button>
          <div className="stepper-value">{maxParticipants}</div>
          <button
            className="stepper-btn"
            onClick={() => setMaxParticipants(Math.min(16, maxParticipants + 1))}
          >
            +
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="mb-16">
        <div className="section-label">{t("create.security")}</div>
        <div className="toggle-row">
          <div className="toggle-label">
            <IconLock size={14} /> {t("create.e2e")}
          </div>
          <button
            className={`toggle-switch ${e2e ? "on" : ""}`}
            onClick={() => setE2e(!e2e)}
          >
            <div className="toggle-knob" />
          </button>
        </div>
        <div className="toggle-row">
          <div className="toggle-label">
            <IconFlame size={14} /> {t("create.auto_destroy")}
          </div>
          <button
            className={`toggle-switch ${autoDestroy ? "on" : ""}`}
            onClick={() => setAutoDestroy(!autoDestroy)}
          >
            <div className="toggle-knob" />
          </button>
        </div>
        <div className="toggle-row">
          <div className="toggle-label">
            <IconShieldCheck size={14} /> {t("create.verified_required")}
          </div>
          <button
            className={`toggle-switch ${highSecurity ? "on" : ""}`}
            onClick={() => setHighSecurity(!highSecurity)}
            title={t("create.verified_required_hint")}
          >
            <div className="toggle-knob" />
          </button>
        </div>
      </div>

      {/* Create Button */}
      <button
        className="btn btn-primary btn-full"
        onClick={handleCreate}
        disabled={creating}
      >
        {creating ? t("create.creating") : (
          <><IconPlus size={14} /> {t("create.create_btn")}</>
        )}
      </button>

      <div className="text-center mt-8" style={{
        fontFamily: "var(--font-mono)",
        fontSize: "10px",
        textTransform: "uppercase" as const,
        letterSpacing: "0.1em",
        color: "var(--text-dim)",
      }}>
        {t("create.expires_hint", {
          dur: duration < 60 ? `${duration}m` : `${duration / 60}h`,
        })}
      </div>
    </div>
  );
}
