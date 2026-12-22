/**
 * Read-aloud (PLAN.md 5: SpeechPort). The web version plays the recordings of a
 * language pack where there are any (recordings.ts), else it uses the system
 * voices of the Web Speech API. Voices load asynchronously in some browsers, so the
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
import type { Recordings } from './recordings.ts'
import { audio } from './sound.ts'

/** An app locale or any BCP 47 language tag (`nl-NL`); a plain string for the type checker. */
export type Lang = string

export interface SpeechPort {
  /**
   * Whether this language (an app locale or a BCP 47 tag such as `nl-NL`) can be heard: the app
   * has recordings of it or a voice is installed.
   */
  canSpeak: (lang: Lang) => boolean
  /** Whether any part of `text` can be heard: a phrase that is not recorded needs a voice. */
  canSay: (text: string, lang: Lang) => boolean
  /** Whether the app has recordings of this language, on the device or still to be fetched. */
  recorded: (lang: Lang) => boolean
  /** Fetches the recordings of a language and keeps them for offline use; nothing without any. */
  prepare: (lang: Lang) => void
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
  recordings?: Recordings,
): SpeechPort {
  const listeners = new Set<() => void>()
  let finish: (() => void) | undefined
  let current: AbortController | undefined
  if (synth) {
    synth.addEventListener('voiceschanged', () => listeners.forEach((l) => l()))
  }
  recordings?.subscribe(() => listeners.forEach((l) => l()))
  const voiceFor = (lang: Lang) => {
    if (!synth) return undefined
    const voices = synth.getVoices()
    return voices[pickVoice(voices, lang)]
  }
  const stop = () => {
    current?.abort()
    current = undefined
    if (synth && (synth.speaking || synth.pending)) synth.cancel()
    finish?.()
  }
  /** Speaks one part with the device's voice; at once when there is none. */
  const utter = (text: string, lang: Lang): Promise<void> => {
    const voice = voiceFor(lang)
    if (!synth || !voice) return Promise.resolve()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.voice = voice
    utterance.lang = voice.lang
    utterance.rate = RATE
    return new Promise<void>((resolve) => {
      finish = () => {
        finish = undefined
        resolve()
      }
      utterance.onend = () => finish?.()
      utterance.onerror = () => finish?.()
      synth.speak(utterance)
    })
  }
  return {
    canSpeak: (lang) => recordings?.usable(lang) === true || voiceFor(lang) !== undefined,
    canSay: (text, lang) =>
      spokenParts(text).some((part) => {
        const own = part.lang ?? lang
        return recordings?.find(part.text, own) !== undefined || voiceFor(own) !== undefined
      }),
    recorded: (lang) => recordings?.exist(lang) === true,
    prepare: (lang) => void recordings?.prepare(lang),
    stop,
    speak: async (text, lang) => {
      stop()
      const run = new AbortController()
      current = run
      const parts = spokenParts(text).map((part) => ({ text: part.text, lang: part.lang ?? lang }))
      const recorded = [...new Set(parts.map((p) => p.lang))].filter((l) => recordings?.exist(l))
      if (recordings && recorded.length > 0) {
        // Within the tap, before anything is awaited: iOS only then lets sound start.
        audio()
        await Promise.all(recorded.map((l) => recordings.prepare(l)))
      }
      // One part after the other; a part without recording and voice is left out.
      for (const part of parts) {
        if (run.signal.aborted) return
        const clips = recordings?.find(part.text, part.lang)
        if (clips && (await recordings!.play(clips, part.lang, run.signal))) continue
        if (!run.signal.aborted) await utter(part.text, part.lang)
      }
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
