// ============================================================
// Voice Recorder — MediaRecorder wrapper for voice messages
// Records Opus/WebM audio, returns raw bytes ready for E2E encryption.
// ============================================================

const MIME_CANDIDATES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/ogg;codecs=opus",
  "audio/mp4",
];

function pickMime(): string {
  if (typeof MediaRecorder === "undefined") return "audio/webm";
  for (const m of MIME_CANDIDATES) {
    try {
      if (MediaRecorder.isTypeSupported(m)) return m;
    } catch {}
  }
  return "";
}

export interface RecordResult {
  bytes: ArrayBuffer;
  mime: string;
  duration_ms: number;
}

export class VoiceRecorder {
  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: BlobPart[] = [];
  private startedAt = 0;
  private mime = "";
  private settle: ((r: RecordResult) => void) | null = null;
  private reject: ((e: Error) => void) | null = null;

  /** Begin recording. Resolves when stop() is called. */
  async start(): Promise<void> {
    if (this.recorder) throw new Error("already recording");

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        sampleRate: 48000,
        channelCount: 1,
      },
      video: false,
    });

    this.mime = pickMime();
    this.chunks = [];
    this.startedAt = Date.now();

    try {
      this.recorder = this.mime
        ? new MediaRecorder(this.stream, { mimeType: this.mime, audioBitsPerSecond: 32000 })
        : new MediaRecorder(this.stream);
    } catch (err) {
      this.cleanupStream();
      throw err;
    }

    this.recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.recorder.onstop = async () => {
      const blob = new Blob(this.chunks, { type: this.mime || "audio/webm" });
      const bytes = await blob.arrayBuffer();
      const duration_ms = Date.now() - this.startedAt;
      this.cleanupStream();
      this.recorder = null;
      if (this.settle) this.settle({ bytes, mime: blob.type, duration_ms });
      this.settle = null;
      this.reject = null;
    };
    this.recorder.onerror = (e: Event) => {
      this.cleanupStream();
      this.recorder = null;
      if (this.reject) this.reject(new Error("recorder error: " + (e as any)?.error?.name));
      this.settle = null;
      this.reject = null;
    };

    this.recorder.start(250);
  }

  /** Stop the active recording and resolve with bytes. */
  stop(): Promise<RecordResult> {
    return new Promise<RecordResult>((resolve, reject) => {
      if (!this.recorder) {
        reject(new Error("not recording"));
        return;
      }
      this.settle = resolve;
      this.reject = reject;
      try {
        this.recorder.stop();
      } catch (err) {
        this.cleanupStream();
        this.recorder = null;
        reject(err as Error);
      }
    });
  }

  /** Cancel without producing a result (mic is released). */
  cancel(): void {
    if (this.recorder) {
      try { this.recorder.stop(); } catch {}
      this.recorder = null;
    }
    this.cleanupStream();
    this.chunks = [];
    this.settle = null;
    this.reject = null;
  }

  get recording(): boolean {
    return !!this.recorder && this.recorder.state === "recording";
  }

  get elapsedMs(): number {
    return this.recording ? Date.now() - this.startedAt : 0;
  }

  private cleanupStream() {
    if (this.stream) {
      for (const t of this.stream.getTracks()) t.stop();
      this.stream = null;
    }
  }
}
