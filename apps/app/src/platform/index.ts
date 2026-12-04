import { createWebSpeech, type SpeechPort } from './speech.ts'
import { webStorage, type StoragePort } from './storage.ts'

/**
 * All platform-specific capabilities. Nothing outside src/platform may call a
 * platform API directly (PLAN.md section 5). Ports for files, camera,
 * haptics and printing are added with the features that need them.
 */
export interface Platform {
  storage: StoragePort
  speech: SpeechPort
}

export const platform: Platform = {
  storage: webStorage,
  speech: createWebSpeech(),
}

/** 6 random bytes as 12 hex characters, used as profile id. */
export function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}
