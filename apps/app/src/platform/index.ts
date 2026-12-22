import type { CameraPort } from './camera.ts'
import { webFiles, type FilePort } from './files.ts'
import { createRecordings } from './recordings.ts'
import { webSound, type SoundPort } from './sound.ts'
import { createWebSpeech, type SpeechPort } from './speech.ts'
import { webStorage, type StoragePort } from './storage.ts'

/**
 * All platform-specific capabilities. Nothing outside src/platform may call a
 * platform API directly (PLAN.md section 5). Ports for haptics and
 * printing are added with the features that need them. The camera loads
 * lazily: its QR reader is large and only scanners need it.
 */
export interface Platform {
  storage: StoragePort
  speech: SpeechPort
  files: FilePort
  sound: SoundPort
  camera: () => Promise<CameraPort>
}

export const platform: Platform = {
  storage: webStorage,
  speech: createWebSpeech(undefined, createRecordings()),
  files: webFiles,
  sound: webSound,
  camera: () => import('./camera.ts').then((m) => m.webCamera),
}

/** 6 random bytes as 12 hex characters, used as profile id. */
export function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}
