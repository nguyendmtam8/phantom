// ============================================================
// SasBanner — surfaces the per-peer Short Authentication String
// so users can verify there is no MITM on the realtime call.
//
// User flow: "Read aloud the code to your peer. If both sides see
// the same 7-digit number, the call is not MITM-ed."
// ============================================================

import { useState } from "react";
import { IconLock, IconKey, IconCheck, IconCaret } from "./icons";
import { useT } from "../i18n";

interface PeerSas {
  userId: number;
  displayName: string;
  sas: string;
  verified: boolean;
}

interface Props {
  peers: PeerSas[];
  onMarkVerified: (userId: number) => void;
}

export function SasBanner({ peers, onMarkVerified }: Props) {
  const [expanded, setExpanded] = useState(false);
  const t = useT();
  if (peers.length === 0) return null;

  const allVerified = peers.every(p => p.verified);
  const summary = allVerified
    ? t("sas.all_verified")
    : t(peers.length === 1 ? "sas.verify_n_peers" : "sas.verify_n_peers_plural", { n: peers.length });

  return (
    <div className={`sas-banner${allVerified ? " verified" : ""}`}>
      <button
        type="button"
        className="sas-banner-toggle"
        onClick={() => setExpanded(v => !v)}
        aria-expanded={expanded}
      >
        <span className="sas-banner-title">
          {allVerified ? <IconLock size={12} /> : <IconKey size={12} />}
          <span style={{ marginLeft: 6 }}>{summary}</span>
        </span>
        <span
          className="sas-banner-caret"
          style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)", display: "inline-flex" }}
        >
          <IconCaret size={12} />
        </span>
      </button>

      {expanded && (
        <div className="sas-banner-body">
          <div className="sas-help">{t("sas.help")}</div>
          {peers.map(p => (
            <div key={p.userId} className="sas-row">
              <div className="sas-peer-name">{p.displayName}</div>
              <div className="sas-code">{p.sas}</div>
              {p.verified ? (
                <span className="sas-verified-badge">
                  <IconCheck size={12} /> {t("sas.match")}
                </span>
              ) : (
                <button
                  className="sas-confirm-btn"
                  onClick={() => onMarkVerified(p.userId)}
                  title={t("sas.confirm")}
                >
                  {t("sas.confirm")}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
