// ============================================================
// LayoutSwitcher — pick Discord/Zoom/Telegram view, persists in localStorage
// ============================================================

import { useEffect, useRef, useState } from "react";
import {
  LAYOUT_OPTIONS,
  LAYOUT_STORAGE_KEY,
  type LayoutId,
} from "./types";
import { IconCaret } from "../icons";

export function getStoredLayout(): LayoutId {
  try {
    const v = localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (v === "discord" || v === "zoom" || v === "telegram") return v;
  } catch {}
  return "discord";
}

interface Props {
  value: LayoutId;
  onChange: (id: LayoutId) => void;
}

export function LayoutSwitcher({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Click-outside to close
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const select = (id: LayoutId) => {
    onChange(id);
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, id);
    } catch {}
    setOpen(false);
  };

  const currentLabel = LAYOUT_OPTIONS.find(o => o.id === value)?.label ?? value;

  return (
    <div className="voice-layout-switcher" ref={wrapRef}>
      <button
        type="button"
        className="voice-layout-switcher-btn"
        onClick={() => setOpen(o => !o)}
        title="Switch layout"
      >
        {currentLabel}
        <span
          className="voice-layout-switcher-caret"
          style={{ display: "inline-flex", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <IconCaret size={10} />
        </span>
      </button>
      {open && (
        <div className="voice-layout-switcher-menu">
          {LAYOUT_OPTIONS.map(opt => (
            <button
              key={opt.id}
              type="button"
              className={`voice-layout-switcher-item${opt.id === value ? " active" : ""}`}
              onClick={() => select(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
