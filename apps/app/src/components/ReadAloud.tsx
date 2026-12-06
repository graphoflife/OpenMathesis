import { Square, Volume2 } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { foreignParts } from '@openmathesis/pack-sdk'
import { IconButton, type IconButtonProps } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'

/**
 * Reads a text aloud with the system voice (SpeechPort). Hidden when no part
 * of the text has a voice, e.g. Romansh. Pass the `spoken` form of a Said,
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
  const speech = platform.speech
  const main = lang ?? locale
  const available = useSyncExternalStore(
    speech.subscribe,
    () => speech.canSpeak(main) || foreignParts(text).some((p) => speech.canSpeak(p.lang)),
  )
  const [speaking, setSpeaking] = useState(false)

  // Stop when the text changes or the button goes away.
  useEffect(() => () => speech.stop(), [speech, text])

  if (!available) return null
  return (
    <IconButton
      variant={variant}
      label={speaking ? t('readAloud.stop') : (label ?? t('readAloud.play'))}
      aria-pressed={speaking}
      icon={speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
      onClick={() => {
        if (speaking) {
          speech.stop()
          return
        }
        setSpeaking(true)
        void speech.speak(text, main).finally(() => setSpeaking(false))
      }}
    />
  )
}
