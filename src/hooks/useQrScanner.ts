import { useCallback, useEffect, useRef, useState } from 'react';

export type ScannerStatus =
  | 'starting'
  | 'scanning'
  | 'denied'
  | 'unsupported'
  | 'no-camera'
  | 'error';

/** Minimal shape of the native Barcode Detection API (not in lib.dom yet). */
interface BarcodeDetectorLike {
  detect: (source: CanvasImageSource) => Promise<{ rawValue: string }[]>;
}
type BarcodeDetectorCtor = new (opts?: { formats?: string[] }) => BarcodeDetectorLike;

/** How often we decode a frame. 10/sec is instant to a human and cheap on battery. */
const SCAN_INTERVAL_MS = 100;
/** Frames are downscaled before software decoding — plenty for a QR at arm's length. */
const MAX_DECODE_WIDTH = 640;

/**
 * Opens the rear camera and reports the first QR code it sees.
 *
 * Uses the native `BarcodeDetector` where available (Chrome/Android — no
 * download, hardware-accelerated) and falls back to jsQR, which is imported
 * lazily so browsers with the native API never pay for it.
 */
export function useQrScanner(onResult: (value: string) => void, active = true) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<ScannerStatus>('starting');
  const [attempt, setAttempt] = useState(0);

  // Keep the latest callback without restarting the camera on every render.
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const retry = useCallback(() => {
    setStatus('starting');
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!active) return;

    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let cancelled = false;
    let canvas: HTMLCanvasElement | null = null;

    // Camera access needs HTTPS (localhost excepted) — fail loudly rather than
    // leaving the guest staring at a black rectangle.
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setStatus('unsupported');
      return;
    }

    const handle = (value: string) => {
      if (cancelled) return;
      cancelled = true;
      onResultRef.current(value);
    };

    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
      } catch (err) {
        if (cancelled) return;
        const name = (err as DOMException)?.name;
        if (name === 'NotAllowedError' || name === 'SecurityError') setStatus('denied');
        else if (name === 'NotFoundError' || name === 'OverconstrainedError') setStatus('no-camera');
        else setStatus('error');
        return;
      }

      const video = videoRef.current;
      if (cancelled || !video) {
        stream?.getTracks().forEach((t) => t.stop());
        return;
      }

      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        // Autoplay rejection — the poster/permission UI still lets the user retry.
      }
      if (cancelled) return;
      setStatus('scanning');

      const Detector = (window as unknown as { BarcodeDetector?: BarcodeDetectorCtor })
        .BarcodeDetector;
      const native = Detector ? new Detector({ formats: ['qr_code'] }) : null;
      let decodeFallback: typeof import('jsqr').default | null = null;

      const tick = async () => {
        if (cancelled) return;
        if (video.readyState === video.HAVE_ENOUGH_DATA && video.videoWidth) {
          try {
            if (native) {
              const [hit] = await native.detect(video);
              if (hit?.rawValue) return handle(hit.rawValue);
            } else {
              if (!decodeFallback) decodeFallback = (await import('jsqr')).default;
              canvas ??= document.createElement('canvas');
              const scale = Math.min(1, MAX_DECODE_WIDTH / video.videoWidth);
              canvas.width = Math.round(video.videoWidth * scale);
              canvas.height = Math.round(video.videoHeight * scale);
              const ctx = canvas.getContext('2d', { willReadFrequently: true });
              if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const hit = decodeFallback(frame.data, frame.width, frame.height, {
                  inversionAttempts: 'dontInvert',
                });
                if (hit?.data) return handle(hit.data);
              }
            }
          } catch {
            // A single bad frame isn't fatal — keep scanning.
          }
        }
        if (!cancelled) timer = window.setTimeout(tick, SCAN_INTERVAL_MS);
      };

      tick();
    };

    start();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
      const video = videoRef.current;
      if (video) video.srcObject = null;
    };
  }, [active, attempt]);

  return { videoRef, status, retry };
}
