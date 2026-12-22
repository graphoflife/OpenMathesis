import { Square, Volume2 } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { foreignParts } from '@openmathesis/pack-sdk'
import { Button, IconButton, type IconButtonProps } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'
import styles from './ReadAloud.module.css'

/**
 * Speaking a text (SpeechPort: recordings, else the system voice): whether any part of it
 * has a voice, whether it is being spoken, and a toggle. Stops when the text
 * changes or the component goes away.
 */
function useSpeaker(text: string, main: string) {
  const speech = platform.speech
  const available = useSyncExternalStore(speech.subscribe, () => speech.canSay(text, main))
  useEffect(() => {
    for (const p of foreignParts(text)) speech.prepare(p.lang)
  }, [speech, text])
  const [speaking, setSpeaking] = useState(false)
  useEffect(() => () => speech.stop(), [speech, text])
  const toggle = () => {
    if (speaking) {
      speech.stop()
      return
    }
    setSpeaking(true)
    void speech.speak(text, main).finally(() => setSpeaking(false))
  }
  return { available, speaking, toggle }
}

/**
 * Reads a text aloud (SpeechPort). Hidden when no part of the text can be
 * heard, e.g. Romansh. Pass the `spoken` form of a Said,
 * never its rich text: it has words for the math. Words marked in a target
 * language (`⟦nl-NL|…⟧`) are read with that language's voice; `lang` is the
 * language of the rest (default: the app's locale; a pack written in fewer
 * locales passes its own).
 */
export function ReadAloud({
  text,
  lang,
  variant = 'surface',
  label,
}: {
  text: string
  lang?: string
  variant?: IconButtonProps['variant']
  /** The button's name (default: "Vorlesen"). */
  label?: string
}) {
  const t = useT()
  const locale = useLocale()
  const { available, speaking, toggle } = useSpeaker(text, lang ?? locale)
  if (!available) return null
  return (
    <IconButton
      variant={variant}
      label={speaking ? t('readAloud.stop') : (label ?? t('readAloud.play'))}
      aria-pressed={speaking}
      icon={speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
      onClick={toggle}
    />
  )
}

/**
 * Words in a target language (`⟦nl-NL|het huis⟧`) shown as they are written,
 * with a speaker that reads only them in their own voice: "how does it
 * sound?" after an answer. Without a voice for the language the words are
 * shown as plain text, so an answer shown here is never lost.
 */
export function HearWords({ words }: { words: string }) {
  const t = useT()
  const locale = useLocale()
  const parts = foreignParts(words)
  const shown = parts.map((p) => p.text).join(' ')
  const lang = parts[0]?.lang
  const { available, speaking, toggle } = useSpeaker(words, locale)
  if (!available) {
    return (
      <p className={styles.words} lang={lang}>
        {shown}
      </p>
    )
  }
  return (
    <Button
      variant="secondary"
      className={styles.hear}
      icon={speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
      aria-pressed={speaking}
      aria-label={`${speaking ? t('readAloud.stop') : t('readAloud.hear')}: ${shown}`}
      data-hear-words=""
      onClick={toggle}
    >
      <span lang={lang}>{shown}</span>
    </Button>
  )
}

/** Target languages whose missing voice was pointed out since the app started. */
const voiceHinted = new Set<string>()

/**
 * Says once per app start that a language a pack teaches cannot be heard, and
 * what helps (docs/architecture/dutch.md 5): the app's recordings could not be
 * fetched yet, or there are none and the device has no voice.
 */
export function VoiceMissing({ lang }: { lang: string }) {
  const t = useT()
  const speech = platform.speech
  const missing = useSyncExternalStore(speech.subscribe, () => !speech.canSpeak(lang))
  const [first] = useState(() => !voiceHinted.has(lang))
  useEffect(() => {
    if (missing) voiceHinted.add(lang)
  }, [missing, lang])
  if (!missing || !first) return null
  return (
    <div className={styles.missing} role="note" data-voice-missing={lang}>
      {speech.recorded(lang) ? (
        <p>{t('practice.voiceOffline')}</p>
      ) : (
        <>
          <p className={styles.words}>{t('practice.voiceMissing')}</p>
          <p>{t('settings.voice.body')}</p>
        </>
      )}
    </div>
  )
}
