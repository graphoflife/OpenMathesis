/**
 * "Neues Wort" (PLAN.md phase 18 C): the first time a word or card appears it is shown, not asked.
 * The card shows the instance's explanation (the word, its article or meaning, the picture) and
 * speaks the target-language words once; the session asks it a few items later (engine words.ts).
 * Nothing is scored.
 */
import { useEffect, useMemo } from 'react'
import { explainInstance, type Instance } from '@openmathesis/pack-sdk'
import { Button, Card } from '@openmathesis/ui'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { foreignWords, takeNewWords } from '../../learning/autoSpeak.ts'
import { GENERATORS, languageOf, toolkitFor } from '../../learning/packContent.ts'
import { platform } from '../../platform/index.ts'
import { StepList } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

export function WordIntro({ instance, onDone }: { instance: Instance; onDone: () => void }) {
  const t = useT()
  const locale = useLocale()
  const gen = GENERATORS.get(instance.generator)!
  const toolkit = useMemo(() => toolkitFor(gen.id, locale), [gen.id, locale])
  const steps = useMemo(() => explainInstance(gen, instance, toolkit), [gen, instance, toolkit])
  const autoSpeak = languageOf(gen.id)?.autoSpeak === true
  const words = useMemo(() => foreignWords(steps.map((s) => s.spoken).join(' ')), [steps])
  const toolkitLocale = toolkit.locale
  useEffect(() => {
    if (!autoSpeak || !words) return
    const fresh = takeNewWords(words)
    if (fresh) void platform.speech.speak(fresh, toolkitLocale)
  }, [autoSpeak, words, toolkitLocale])

  return (
    <Card padding="lg" className={styles.roundDone} data-word-intro>
      <h2 className={styles.lessonTitle}>{t('word.newTitle')}</h2>
      <StepList steps={steps} />
      <p>{t('word.newHint')}</p>
      <div className={styles.actions}>
        <Button onClick={onDone} autoFocus data-word-continue>
          {t('common.continue')}
        </Button>
      </div>
    </Card>
  )
}
