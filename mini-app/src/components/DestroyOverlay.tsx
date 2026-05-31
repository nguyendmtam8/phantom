import { useState, useEffect } from "react";
import { IconFlame, IconCheck } from "./icons";
import { useT, type TKey } from "../i18n";

interface Props {
  onComplete: () => void;
}

interface LogItem {
  labelKey: TKey;
  statusKey: TKey;
  delay: number;
}

const LOG_ITEMS: LogItem[] = [
  { labelKey: "destroy.messages", statusKey: "destroy.wiped", delay: 800 },
  { labelKey: "destroy.keys", statusKey: "destroy.destroyed", delay: 1600 },
  { labelKey: "destroy.metadata", statusKey: "destroy.purged", delay: 2400 },
];

export function DestroyOverlay({ onComplete }: Props) {
  const [visibleItems, setVisibleItems] = useState(0);
  const [completed, setCompleted] = useState(false);
  const t = useT();

  useEffect(() => {
    const timers: number[] = [];

    LOG_ITEMS.forEach((item, i) => {
      timers.push(window.setTimeout(() => {
        setVisibleItems(i + 1);
      }, item.delay));
    });

    timers.push(window.setTimeout(() => {
      setCompleted(true);
    }, 3200));

    return () => timers.forEach(clearTimeout);
  }, []);

  if (completed) {
    return (
      <div className="destroy-overlay" style={{ animation: "fadeIn 500ms ease" }}>
        <div style={{ color: "var(--green)", marginBottom: 24 }}>
          <IconCheck size={48} strokeWidth={1.4} />
        </div>
        <div className="destroy-complete-title">{t("destroy.terminated_title")}</div>
        <div className="destroy-complete-sub">{t("destroy.terminated_subtitle")}</div>
        <div className="destroy-complete-badge">{t("destroy.no_traces")}</div>
        <button className="btn btn-primary btn-full" onClick={onComplete}>
          {t("destroy.return_home")}
        </button>
      </div>
    );
  }

  return (
    <div className="destroy-overlay">
      <div className="destroy-ring">
        <div className="destroy-icon"><IconFlame size={36} strokeWidth={1.4} /></div>
      </div>

      <div className="destroy-status">{t("destroy.destroying")}</div>

      <div className="destroy-log">
        {LOG_ITEMS.slice(0, visibleItems).map((item, i) => (
          <div
            key={i}
            className="destroy-log-item"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <span>{t(item.labelKey)}</span>
            <span className="check">
              <IconCheck size={11} /> {t(item.statusKey)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
