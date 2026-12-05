/**
 * Read-aloud (PLAN.md 5: SpeechPort). The web version uses the system voices
 * of the Web Speech API. Voices load asynchronously in some browsers, so the
 * port reports changes. No Romansh voice exists, so `canSpeak('rm')` is false
 * unless the system has one; the app then hides the read-aloud button. Only
 * voices on the device are used (`pickVoice`).
 */
import type { Locale } from '@openmathesis/core'

export interface SpeechPort {
  /** Whether a voice for this language is installed. */
  canSpeak: (locale: Locale) => boolean
  /** Speaks `text`; resolves when done or stopped. A new call stops the previous one. */
  speak: (text: string, locale: Locale) => Promise<void>
  stop: () => void
  /** Calls `listener` when the installed voices change; returns the unsubscribe function. */
  subscribe: (listener: () => void) => () => void
}

/** BCP 47 tags to try per locale, best first. */
const LANGUAGE_TAGS: Record<Locale, readonly string[]> = {
  'de-CH': ['de-CH', 'de-DE', 'de-AT', 'de'],
  'fr-CH': ['fr-CH', 'fr-FR', 'fr-BE', 'fr-CA', 'fr'],
  'it-CH': ['it-CH', 'it-IT', 'it'],
  en: ['en-GB', 'en-US', 'en'],
  rm: ['rm-CH', 'rm'],
}

/**
 * The best installed voice for a locale: exact tag first, then the language.
 * Only voices on the device: a network voice (such as Chrome's "Google
 * Deutsch") would send the text to a server, and the app sends nothing.
 */
export function pickVoice(
  voices: readonly Pick<SpeechSynthesisVoice, 'lang' | 'localService'>[],
  locale: Locale,
): number {
  const tags = LANGUAGE_TAGS[locale]
  let best = -1
  let bestScore = Infinity
  voices.forEach((voice, i) => {
    const lang = voice.lang.replace('_', '-').toLowerCase()
    const rank = tags.findIndex(
      (t) => lang === t.toLowerCase() || lang.startsWith(`${t.toLowerCase()}-`),
    )
    if (rank < 0 || !voice.localService) return
    if (rank < bestScore) {
      best = i
      bestScore = rank
    }
  })
  return best
}

/** Children listen better a little slower than the default rate. */
const RATE = 0.9

export function createWebSpeech(
  synth: SpeechSynthesis | undefined = globalThis.speechSynthesis,
): SpeechPort {
  const listeners = new Set<() => void>()
  let finish: (() => void) | undefined
  if (synth) {
    synth.addEventListener('voiceschanged', () => listeners.forEach((l) => l()))
  }
  const voiceFor = (locale: Locale) => {
    if (!synth) return undefined
    const voices = synth.getVoices()
    return voices[pickVoice(voices, locale)]
  }
  const stop = () => {
    if (synth && (synth.speaking || synth.pending)) synth.cancel()
    finish?.()
  }
  return {
    canSpeak: (locale) => voiceFor(locale) !== undefined,
    stop,
    speak: (text, locale) => {
      stop()
      const voice = voiceFor(locale)
      if (!synth || !voice) return Promise.resolve()
      return new Promise<void>((resolve) => {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.voice = voice
        utterance.lang = voice.lang
        utterance.rate = RATE
        finish = () => {
          finish = undefined
          resolve()
        }
        utterance.onend = () => finish?.()
        utterance.onerror = () => finish?.()
        synth.speak(utterance)
      })
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
