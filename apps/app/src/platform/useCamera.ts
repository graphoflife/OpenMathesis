/**
 * The camera as a QR reader for a screen (scan station, the student's code
 * reader): starts when `video` is mounted and `active`, stops when the screen
 * goes away. `onCode` always sees the latest render's handler.
 */
import { useEffect, useRef, useState, type RefObject } from 'react'
import { CameraFailure, type CameraError } from './camera.ts'
import { platform } from './index.ts'

export type CameraState = 'starting' | 'on' | CameraError

export function useCamera(
  videoRef: RefObject<HTMLVideoElement | null>,
  onCode: (text: string) => void,
  active = true,
): CameraState {
  const [camera, setCamera] = useState<CameraState>('starting')
  const handler = useRef(onCode)
  useEffect(() => {
    handler.current = onCode
  })

  useEffect(() => {
    if (!active) return
    let stop: (() => void) | undefined
    let cancelled = false
    const video = videoRef.current
    if (!video) return
    void platform
      .camera()
      .then((port) => port.scan(video, (text) => handler.current(text)))
      .then((stopCamera) => {
        if (cancelled) stopCamera()
        else {
          stop = stopCamera
          setCamera('on')
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setCamera(error instanceof CameraFailure ? error.reason : 'unsupported')
        }
      })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [videoRef, active])

  return active ? camera : 'starting'
}
