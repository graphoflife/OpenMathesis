import { Square, Volume2 } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { IconButton, type IconButtonProps } from '@openmathesis/ui'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { platform } from '../platform/index.ts'

/**
 * Reads a text aloud with the system voice (SpeechPort). Hidden when the
 * language has no voice, e.g. Romansh. Pass the `spoken` form of a Said,
 * never its rich text: it has words for the math.
 */
export function ReadAloud({
  text,
  variant = 'surface',
}: {
  text: string
  variant?: IconButtonProps['variant']
}) {
  const t = useT()
  const locale = useLocale()
  const speech = platform.speech
  const available = useSyncExternalStore(speech.subscribe, () => speech.canSpeak(locale))
  const [speaking, setSpeaking] = useState(false)

  // Stop when the text changes or the button goes away.
  useEffect(() => () => speech.stop(), [speech, text])

  if (!available) return null
  return (
    <IconButton
      variant={variant}
      label={speaking ? t('readAloud.stop') : t('readAloud.play')}
      aria-pressed={speaking}
      icon={speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
      onClick={() => {
        if (speaking) {
          speech.stop()
          return
        }
        setSpeaking(true)
        void speech.speak(text, locale).finally(() => setSpeaking(false))
      }}
    />
  )
}
