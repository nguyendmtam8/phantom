// ============================================================
// AttachmentBubble — renders an encrypted attachment inline.
// Lazy-downloads the ciphertext, decrypts with the appropriate sender key,
// then displays either an <audio> player, <img>, or a download link.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { api, type AttachmentMeta } from "../api";
import type { SessionCrypto } from "../crypto";
import { serializeAttachmentCiphertextAad } from "../messageEnvelope";
import { IconPlay, IconDownload, IconImage, IconFile, IconMic } from "./icons";
import { useT } from "../i18n";

interface Attachment {
  id: string;
  iv: string;
  meta: AttachmentMeta;
  aad_v?: 1;
  sender_key_epoch?: number;
}

interface Props {
  attachment: Attachment;
  sessionId: string;
  fromUserId: number;
  isMine: boolean;
  cryptoRef: React.MutableRefObject<SessionCrypto>;
}

type LoadState = "idle" | "loading" | "ready" | "error";

function formatDuration(ms?: number): string {
  if (!ms || ms < 0) return "0:00";
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function formatSize(bytes?: number): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function AttachmentBubble({
  attachment, sessionId, fromUserId, isMine, cryptoRef,
}: Props) {
  const [state, setState] = useState<LoadState>("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const urlRef = useRef<string | null>(null);
  const t = useT();

  // Free the object URL on unmount
  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const load = async () => {
    if (state === "loading" || state === "ready") return;
    setState("loading");
    setError(null);
    try {
      const res = await api.getAttachment(sessionId, attachment.id);
      const { ciphertext, iv } = res.attachment;
      const decryptAttachment = (aad?: string) => isMine
        ? cryptoRef.current.decryptBytesOwn(ciphertext, iv, aad, attachment.sender_key_epoch)
        : cryptoRef.current.decryptBytesFrom(ciphertext, iv, fromUserId, aad, attachment.sender_key_epoch);
      const attachmentAad = serializeAttachmentCiphertextAad({
        sessionId,
        attachmentId: attachment.id,
        senderUserId: fromUserId,
        senderKeyEpoch: attachment.sender_key_epoch,
      });
      let cleartext: ArrayBuffer;
      if (attachment.aad_v === 1) {
        cleartext = await decryptAttachment(attachmentAad);
      } else {
        try {
          cleartext = await decryptAttachment(attachmentAad);
        } catch {
          cleartext = await decryptAttachment();
        }
      }

      const blob = new Blob([cleartext], { type: attachment.meta.mime || "application/octet-stream" });
      const u = URL.createObjectURL(blob);
      urlRef.current = u;
      setUrl(u);
      setState("ready");
    } catch (err) {
      console.error("[Attachment] load failed:", err);
      setError((err as Error).message);
      setState("error");
    }
  };

  // Auto-load small attachments (voice + image) — but require a tap for files.
  useEffect(() => {
    const small = (attachment.meta.size ?? 0) < 1024 * 1024;
    if ((attachment.meta.kind === "voice" || attachment.meta.kind === "image") && small) {
      void load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attachment.id]);

  // ── Voice ──────────────────────────────────────────────
  if (attachment.meta.kind === "voice") {
    return (
      <div className="att-bubble att-voice">
        {state === "ready" && url ? (
          <audio
            controls
            src={url}
            preload="auto"
            style={{ height: 32, width: 200, maxWidth: "100%" }}
          />
        ) : (
          <button className="att-load-btn" onClick={load} disabled={state === "loading"}>
            {state === "loading" ? t("common.decrypting") : state === "error" ? t("common.retry") : (
              <><IconPlay size={11} /> {t("att.play")}</>
            )}
          </button>
        )}
        <span className="att-meta">
          <IconMic size={11} /> {formatDuration(attachment.meta.duration_ms)}
        </span>
        {error && <div className="att-error">{error}</div>}
      </div>
    );
  }

  // ── Image ──────────────────────────────────────────────
  if (attachment.meta.kind === "image") {
    return (
      <div className="att-bubble att-image">
        {state === "ready" && url ? (
          <a href={url} target="_blank" rel="noopener noreferrer">
            <img src={url} alt={attachment.meta.name || t("att.image_alt")} className="att-image-preview" />
          </a>
        ) : (
          <button className="att-load-btn" onClick={load} disabled={state === "loading"}>
            {state === "loading" ? t("common.decrypting") : (
              <><IconImage size={12} /> {t("att.load_image")}</>
            )}
          </button>
        )}
        <div className="att-meta-row">
          <span className="att-meta">{attachment.meta.name || t("att.image_alt")}</span>
          <span className="att-meta">{formatSize(attachment.meta.size)}</span>
        </div>
      </div>
    );
  }

  // ── Generic file ──────────────────────────────────────
  return (
    <div className="att-bubble att-file">
      {state === "ready" && url ? (
        <a
          href={url}
          download={attachment.meta.name || "file"}
          className="att-download-btn"
        >
          <IconDownload size={12} /> {attachment.meta.name || t("att.load_file")}
        </a>
      ) : (
        <button className="att-load-btn" onClick={load} disabled={state === "loading"}>
          {state === "loading" ? t("common.decrypting") : (
            <><IconFile size={12} /> {t("att.load_file")}</>
          )}
        </button>
      )}
      <div className="att-meta-row">
        <span className="att-meta">{attachment.meta.name || "file"}</span>
        <span className="att-meta">{formatSize(attachment.meta.size)}</span>
      </div>
      {error && <div className="att-error">{error}</div>}
    </div>
  );
}
