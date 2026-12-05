/**
 * Reading QR codes with the camera (PLAN.md 5: CameraPort, 10.1). The web
 * version uses the browser's `BarcodeDetector` where it reads QR codes, and
 * otherwise the `barcode-detector` ponyfill (zxing-wasm). Its WebAssembly file
 * is part of the app and precached, never fetched from a CDN. Loaded only when
 * a scanner opens (teacher mode, the student's code scanner).
 */
import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url'

export type CameraError = 'unsupported' | 'denied' | 'none'

/** Why the camera could not start; `scan` rejects with it. */
export class CameraFailure extends Error {
  readonly reason: CameraError

  constructor(reason: CameraError) {
    super(`camera: ${reason}`)
    this.reason = reason
  }
}

export interface CameraPort {
  /**
   * Shows the camera in `video` and calls `onCode` with the text of every QR
   * code read (the same code again only after it left the picture). Resolves
   * to a function that stops the camera, or rejects with a CameraError.
   */
  scan: (video: HTMLVideoElement, onCode: (text: string) => void) => Promise<() => void>
}

interface Detector {
  detect: (source: HTMLVideoElement) => Promise<{ rawValue: string }[]>
}

/** Frames per second the detector reads; enough for a code held still for half a second. */
const SCANS_PER_SECOND = 8

async function createDetector(): Promise<Detector> {
  const native = (
    globalThis as { BarcodeDetector?: { getSupportedFormats?: () => Promise<string[]> } }
  ).BarcodeDetector
  if (native?.getSupportedFormats) {
    const formats: string[] = await native.getSupportedFormats().catch(() => [])
    if (formats.includes('qr_code')) {
      const Ctor = native as unknown as new (o: { formats: string[] }) => Detector
      return new Ctor({ formats: ['qr_code'] })
    }
  }
  const { BarcodeDetector, prepareZXingModule } = await import('barcode-detector/ponyfill')
  prepareZXingModule({
    overrides: {
      locateFile: (path: string, prefix: string) =>
        path.endsWith('.wasm') ? wasmUrl : prefix + path,
    },
  })
  return new BarcodeDetector({ formats: ['qr_code'] })
}

function cameraError(error: unknown): CameraError {
  const name = error instanceof Error ? error.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied'
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'none'
  return 'unsupported'
}

export const webCamera: CameraPort = {
  async scan(video, onCode) {
    if (!navigator.mediaDevices?.getUserMedia) throw new CameraFailure('unsupported')
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
    } catch (error) {
      throw new CameraFailure(cameraError(error))
    }
    const detector = await createDetector()
    video.srcObject = stream
    video.muted = true
    video.playsInline = true
    await video.play().catch(() => undefined)

    let stopped = false
    let last = ''
    let timer: ReturnType<typeof setTimeout> | undefined
    const tick = async () => {
      if (stopped) return
      if (video.readyState >= 2) {
        const found = await detector.detect(video).catch(() => [])
        const text = found[0]?.rawValue ?? ''
        if (text && text !== last) onCode(text)
        last = text
      }
      if (!stopped) timer = setTimeout(() => void tick(), 1000 / SCANS_PER_SECOND)
    }
    void tick()
    return () => {
      stopped = true
      clearTimeout(timer)
      for (const track of stream.getTracks()) track.stop()
      video.srcObject = null
    }
  },
}
