/**
 * Read-aloud (PLAN.md 5: SpeechPort). The web version uses the system voices
 * of the Web Speech API. Voices load asynchronously in some browsers, so the
 * port reports changes. No Romansh voice exists, so `canSpeak('rm')` is false
 * unless the system has one; the app then hides the read-aloud button. Only
 * voices on the device are used (`pickVoice`).
 *
 * Languages are the app's locales or any BCP 47 tag of a language a pack
 * teaches (`nl-NL`). A text may mark words in another language
 * (`⟦nl-NL|het huis⟧`, pack-sdk rich.ts): each part is spoken with the voice
 * of its language, one after the other; a part whose language has no voice is
 * left out, without an error (docs/architecture/dutch.md 5).
 */
import { isLocale, type Locale } from '@openmathesis/core'
import { spokenParts } from '@openmathesis/pack-sdk'

/** An app locale or any BCP 47 language tag (`nl-NL`); a plain string for the type checker. */
export type Lang = string

export interface SpeechPort {
  /** Whether a voice for this language (an app locale or a BCP 47 tag such as `nl-NL`) is installed. */
  canSpeak: (lang: Lang) => boolean
  /**
   * Speaks `text` in `lang`, marked words in their own language; resolves when
   * done or stopped. A new call stops the previous one.
   */
  speak: (text: string, lang: Lang) => Promise<void>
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

/** Tags to try for a language: an app locale's list, else the tag itself, then its language (`nl-NL`, `nl`). */
export function languageTags(lang: Lang): readonly string[] {
  if (isLocale(lang)) return LANGUAGE_TAGS[lang]
  const primary = lang.split('-')[0]!
  return primary === lang ? [lang] : [lang, primary]
}

/**
 * The best installed voice for a language: exact tag first, then the language.
 * Only voices on the device: a network voice (such as Chrome's "Google
 * Deutsch") would send the text to a server, and the app sends nothing.
 */
export function pickVoice(
  voices: readonly Pick<SpeechSynthesisVoice, 'lang' | 'localService'>[],
  lang: Lang,
): number {
  const tags = languageTags(lang)
  let best = -1
  let bestScore = Infinity
  voices.forEach((voice, i) => {
    const tag = voice.lang.replace('_', '-').toLowerCase()
    const rank = tags.findIndex(
      (t) => tag === t.toLowerCase() || tag.startsWith(`${t.toLowerCase()}-`),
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
  const voiceFor = (lang: Lang) => {
    if (!synth) return undefined
    const voices = synth.getVoices()
    return voices[pickVoice(voices, lang)]
  }
  const stop = () => {
    if (synth && (synth.speaking || synth.pending)) synth.cancel()
    finish?.()
  }
  return {
    canSpeak: (lang) => voiceFor(lang) !== undefined,
    stop,
    speak: (text, lang) => {
      stop()
      if (!synth) return Promise.resolve()
      // One utterance per language part; parts without a voice are left out.
      const utterances = spokenParts(text).flatMap((part) => {
        const voice = voiceFor(part.lang ?? lang)
        if (!voice) return []
        const utterance = new SpeechSynthesisUtterance(part.text)
        utterance.voice = voice
        utterance.lang = voice.lang
        utterance.rate = RATE
        return [utterance]
      })
      if (utterances.length === 0) return Promise.resolve()
      return new Promise<void>((resolve) => {
        finish = () => {
          finish = undefined
          resolve()
        }
        const last = utterances.at(-1)!
        last.onend = () => finish?.()
        for (const u of utterances) u.onerror = () => finish?.()
        for (const u of utterances) synth.speak(u)
      })
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
