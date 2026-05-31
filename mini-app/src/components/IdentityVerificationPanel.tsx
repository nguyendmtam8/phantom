import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, type IdentityDevicePublicRecord } from "../api";
import { useT } from "../i18n";
import { encodeIdentityVerificationQrPayload } from "../identityQr";
import {
  canUseIdentityQrCameraScanner,
  createIdentityQrBarcodeDetector,
  extractIdentityQrScanPayload,
} from "../identityQrScanner";
import {
  assessIdentityVerificationQr,
  identityPartyFromPublicRecord,
  rememberVerifiedIdentityQrPeer,
  type IdentityVerificationAssessment,
} from "../identityVerificationModel";
import { IconCamera, IconCheck, IconClose, IconCopy, IconKey, IconShieldCheck, IconWarning } from "./icons";

type LoadState = "loading" | "ready" | "error";
type ScannerState = "idle" | "starting" | "scanning" | "unsupported" | "error";

interface Props {
  onTrustChanged?: () => void;
}

function deviceKey(device: IdentityDevicePublicRecord): string {
  return `${device.account_id}:${device.device_id}`;
}

function formatSafetyNumber(display: string): string[] {
  return display.split(" ");
}

function assessmentTone(status: IdentityVerificationAssessment["status"]): string {
  switch (status) {
    case "changed":
    case "invalid_qr":
    case "self_qr":
      return "danger";
    case "unchanged":
      return "ok";
    case "untrusted":
      return "warn";
    default:
      return "muted";
  }
}

export function IdentityVerificationPanel({ onTrustChanged }: Props) {
  const t = useT();
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [devices, setDevices] = useState<IdentityDevicePublicRecord[]>([]);
  const [selectedKey, setSelectedKey] = useState("");
  const [ownQr, setOwnQr] = useState("");
  const [peerQr, setPeerQr] = useState("");
  const [assessment, setAssessment] = useState<IdentityVerificationAssessment>({ status: "empty" });
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [revokeError, setRevokeError] = useState(false);
  const [scannerState, setScannerState] = useState<ScannerState>("idle");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const scanFrameRef = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    api.listIdentityDevices()
      .then((res) => {
        if (!alive) return;
        setDevices(res.devices);
        setSelectedKey((current) => current || (res.devices[0] ? deviceKey(res.devices[0]) : ""));
        setLoadState("ready");
      })
      .catch(() => {
        if (!alive) return;
        setLoadState("error");
      });

    return () => { alive = false; };
  }, []);

  const selectedDevice = useMemo(
    () => devices.find((device) => deviceKey(device) === selectedKey) ?? null,
    [devices, selectedKey],
  );

  useEffect(() => {
    let alive = true;
    if (!selectedDevice) {
      setOwnQr("");
      return () => { alive = false; };
    }

    encodeIdentityVerificationQrPayload(identityPartyFromPublicRecord(selectedDevice))
      .then((payload) => {
        if (alive) setOwnQr(payload);
      })
      .catch(() => {
        if (alive) setOwnQr("");
      });

    return () => { alive = false; };
  }, [selectedDevice]);

  useEffect(() => {
    let alive = true;
    if (!selectedDevice) {
      setAssessment({ status: peerQr.trim() ? "invalid_qr" : "empty" });
      return () => { alive = false; };
    }

    assessIdentityVerificationQr(localStorage, selectedDevice, peerQr)
      .then((next) => {
        if (alive) setAssessment(next);
      })
      .catch(() => {
        if (alive) setAssessment({ status: "invalid_qr" });
      });

    return () => { alive = false; };
  }, [peerQr, selectedDevice]);

  const copyOwnQr = useCallback(() => {
    if (!ownQr) return;
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(ownQr)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => setCopied(false));
  }, [ownQr]);

  const stopScannerTracks = useCallback(() => {
    if (scanFrameRef.current !== null) {
      window.cancelAnimationFrame(scanFrameRef.current);
      scanFrameRef.current = null;
    }
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const stopScanner = useCallback(() => {
    stopScannerTracks();
    setScannerState("idle");
  }, [stopScannerTracks]);

  useEffect(() => () => stopScannerTracks(), [stopScannerTracks]);

  const startScanner = useCallback(async () => {
    if (scannerState === "starting" || scannerState === "scanning") return;
    if (!canUseIdentityQrCameraScanner(window, navigator)) {
      setScannerState("unsupported");
      return;
    }

    setScannerState("starting");
    stopScannerTracks();

    try {
      const detector = await createIdentityQrBarcodeDetector(window);
      if (!detector) {
        setScannerState("unsupported");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      cameraStreamRef.current = stream;

      const video = videoRef.current;
      if (!video) {
        stopScannerTracks();
        setScannerState("error");
        return;
      }

      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();
      setScannerState("scanning");

      const scan = async () => {
        const activeStream = cameraStreamRef.current;
        const activeVideo = videoRef.current;
        if (!activeStream || !activeVideo) return;

        try {
          const payload = extractIdentityQrScanPayload(await detector.detect(activeVideo));
          if (payload) {
            setPeerQr(payload);
            stopScannerTracks();
            setScannerState("idle");
            return;
          }
        } catch (err) {
          console.error("[Identity] QR scan failed:", err);
          stopScannerTracks();
          setScannerState("error");
          return;
        }

        scanFrameRef.current = window.requestAnimationFrame(scan);
      };

      scanFrameRef.current = window.requestAnimationFrame(scan);
    } catch (err) {
      console.error("[Identity] Camera start failed:", err);
      stopScannerTracks();
      setScannerState("error");
    }
  }, [scannerState, stopScannerTracks]);

  const markVerified = useCallback(async () => {
    if (!selectedDevice || saving) return;
    setSaving(true);
    try {
      const next = await rememberVerifiedIdentityQrPeer(localStorage, selectedDevice, peerQr, Date.now());
      setAssessment(next);
      if (next.status === "unchanged" && next.record.verified_at) {
        onTrustChanged?.();
      }
    } finally {
      setSaving(false);
    }
  }, [onTrustChanged, peerQr, saving, selectedDevice]);

  const revokeSelectedDevice = useCallback(async () => {
    if (!selectedDevice || revoking) return;
    const confirmed = window.confirm(t("identity.remove_confirm", { device: selectedDevice.device_id }));
    if (!confirmed) return;

    setRevoking(true);
    setRevokeError(false);
    try {
      await api.revokeIdentityDevice(selectedDevice.device_id);
      setDevices((current) => {
        const next = current.filter((device) => deviceKey(device) !== deviceKey(selectedDevice));
        setSelectedKey(next[0] ? deviceKey(next[0]) : "");
        return next;
      });
      setPeerQr("");
      setAssessment({ status: "empty" });
    } catch {
      setRevokeError(true);
    } finally {
      setRevoking(false);
    }
  }, [revoking, selectedDevice, t]);

  const renderAssessment = () => {
    const tone = assessmentTone(assessment.status);
    const isVerified = assessment.status === "unchanged" && !!assessment.record.verified_at;
    const title = (() => {
      switch (assessment.status) {
        case "invalid_qr": return t("identity.invalid_qr");
        case "self_qr": return t("identity.self_qr");
        case "untrusted": return t("identity.untrusted");
        case "unchanged": return isVerified ? t("identity.verified") : t("identity.known");
        case "changed": return t("identity.changed");
        default: return t("identity.paste_peer_qr");
      }
    })();

    return (
      <div className={`identity-assessment identity-assessment-${tone}`}>
        <div className="identity-assessment-head">
          {tone === "ok" ? <IconShieldCheck size={14} /> : tone === "muted" ? <IconKey size={14} /> : <IconWarning size={14} />}
          <span>{title}</span>
        </div>

        {"peer" in assessment && (
          <div className="identity-peer-line">
            {assessment.peer.accountId} / {assessment.peer.deviceId}
          </div>
        )}

        {"safetyNumber" in assessment && (
          <div className="identity-safety-number" aria-label={t("identity.safety_number")}>
            {formatSafetyNumber(assessment.safetyNumber.display).map((group, index) => (
              <span key={`${group}-${index}`}>{group}</span>
            ))}
          </div>
        )}

        {assessment.status === "changed" && (
          <div className="identity-change-line">{assessment.changes.join(", ")}</div>
        )}

        {(assessment.status === "untrusted" || (assessment.status === "unchanged" && !isVerified)) && (
          <button
            className="btn btn-primary btn-full btn-sm mt-8"
            onClick={markVerified}
            disabled={saving}
          >
            <IconCheck size={14} /> {saving ? t("identity.saving") : t("identity.mark_verified")}
          </button>
        )}
      </div>
    );
  };

  const scannerStatusText = (() => {
    switch (scannerState) {
      case "starting": return t("identity.scan_starting");
      case "scanning": return t("identity.scan_scanning");
      case "unsupported": return t("identity.scan_unsupported");
      case "error": return t("identity.scan_error");
      default: return "";
    }
  })();

  return (
    <div className="identity-verify-panel">
      {loadState === "loading" && (
        <div className="identity-muted">{t("common.loading")}</div>
      )}

      {loadState === "error" && (
        <div className="identity-assessment identity-assessment-danger">
          <div className="identity-assessment-head">
            <IconWarning size={14} />
            <span>{t("identity.load_error")}</span>
          </div>
        </div>
      )}

      {loadState === "ready" && devices.length === 0 && (
        <div className="identity-muted">{t("identity.no_devices")}</div>
      )}

      {loadState === "ready" && devices.length > 0 && (
        <>
          <label className="identity-field-label" htmlFor="identity-local-device">
            {t("identity.local_device")}
          </label>
          <select
            id="identity-local-device"
            className="identity-select"
            value={selectedKey}
            onChange={(event) => {
              setSelectedKey(event.target.value);
              setRevokeError(false);
            }}
          >
            {devices.map((device) => (
              <option key={deviceKey(device)} value={deviceKey(device)}>
                {device.account_id} / {device.device_id}
              </option>
            ))}
          </select>
          {selectedDevice && (
            <div className="identity-device-actions">
              <button
                className="identity-danger-btn"
                type="button"
                onClick={revokeSelectedDevice}
                disabled={revoking}
              >
                <IconWarning size={13} />
                {revoking ? t("identity.removing_device") : t("identity.remove_device")}
              </button>
              {revokeError && (
                <span className="identity-action-error">{t("identity.remove_error")}</span>
              )}
            </div>
          )}

          <label className="identity-field-label" htmlFor="identity-own-qr">
            {t("identity.my_qr")}
          </label>
          <div className="identity-copy-row">
            <textarea
              id="identity-own-qr"
              className="identity-textarea identity-textarea-compact"
              value={ownQr}
              readOnly
            />
            <button
              className="identity-icon-btn"
              type="button"
              onClick={copyOwnQr}
              aria-label={t("identity.copy_qr")}
              title={t("identity.copy_qr")}
            >
              {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
            </button>
          </div>

          <label className="identity-field-label" htmlFor="identity-peer-qr">
            {t("identity.peer_qr")}
          </label>
          <div className="identity-scan-row">
            <button
              className="identity-scan-btn"
              type="button"
              onClick={scannerState === "starting" || scannerState === "scanning" ? stopScanner : startScanner}
              disabled={scannerState === "starting"}
            >
              {scannerState === "starting" || scannerState === "scanning"
                ? <IconClose size={14} />
                : <IconCamera size={14} />}
              {scannerState === "starting" || scannerState === "scanning"
                ? t("identity.stop_scan")
                : t("identity.scan_qr")}
            </button>
            {scannerStatusText && (
              <span className={`identity-scan-status identity-scan-status-${scannerState}`}>
                {scannerStatusText}
              </span>
            )}
          </div>
          <div
            className={`identity-camera-preview${
              scannerState === "starting" || scannerState === "scanning" ? "" : " hidden"
            }`}
          >
            <video
              ref={videoRef}
              className="identity-camera-video"
              muted
              playsInline
            />
            <div className="identity-camera-frame" />
          </div>
          <textarea
            id="identity-peer-qr"
            className="identity-textarea"
            value={peerQr}
            onChange={(event) => setPeerQr(event.target.value)}
            placeholder={t("identity.peer_qr_placeholder")}
          />

          {renderAssessment()}
        </>
      )}
    </div>
  );
}
