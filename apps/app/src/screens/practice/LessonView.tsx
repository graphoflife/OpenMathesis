/** A topic's lesson, card by card (PLAN.md 7.6). */
import { useMemo, useState } from 'react'
import { localize, type Locale } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import {
  explainInstance,
  generateInstance,
  packToolkit,
  type ExampleRef,
  type Instance,
  type LessonDef,
} from '@openmathesis/pack-sdk'
import { Button, Card } from '@openmathesis/ui'
import { RichText, SceneView } from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { GENERATORS } from '../../learning/engine.ts'
import { StepList } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

export function LessonView({ lesson, onDone }: { lesson: LessonDef; onDone: () => void }) {
  const t = useT()
  const locale = useLocale()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const cards = useMemo(() => lesson.cards(toolkit), [lesson, toolkit])
  const [index, setIndex] = useState(0)
  const card = cards[index]
  if (!card) return null
  const last = index === cards.length - 1

  return (
    <Card padding="lg" className={styles.lesson}>
      <h2 className={styles.lessonTitle}>{localize(lesson.names, locale)}</h2>
      <LessonCardView card={card} locale={locale} />
      <div className={styles.actions}>
        {index > 0 ? (
          <Button variant="ghost" onClick={() => setIndex(index - 1)}>
            {t('common.back')}
          </Button>
        ) : null}
        <Button onClick={() => (last ? onDone() : setIndex(index + 1))} autoFocus>
          {t('practice.next')}
        </Button>
      </div>
    </Card>
  )
}

export function LessonCardView({
  card,
  locale,
}: {
  card: ReturnType<LessonDef['cards']>[number]
  locale: Locale
}) {
  switch (card.kind) {
    case 'explain':
      return (
        <div className={styles.lessonCard}>
          <div className={styles.prompt}>
            <RichText text={card.said.text} as="p" className={styles.lessonText} />
            <ReadAloud text={card.said.spoken} />
          </div>
          {card.scene ? (
            <SceneView scene={card.scene} locale={locale} className={styles.scene} />
          ) : null}
        </div>
      )
    case 'example':
      return <WorkedExample example={card} locale={locale} />
    case 'practice':
      return (
        <div className={styles.lessonCard}>
          <div className={styles.prompt}>
            <RichText text={card.said.text} as="p" className={styles.lessonText} />
            <ReadAloud text={card.said.spoken} />
          </div>
        </div>
      )
  }
}

/** A worked example: the problem and its steps (lesson cards and summaries). */
export function WorkedExample({ example, locale }: { example: ExampleRef; locale: Locale }) {
  const t = useT()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const gen = GENERATORS.get(example.generator)
  if (!gen) return null
  const instance: Instance =
    example.data !== undefined
      ? { generator: gen.id, level: example.level, seed: example.seed, data: example.data }
      : generateInstance(gen, example.level, example.seed)
  const prompt = gen.render(instance.data, toolkit)
  return (
    <div className={styles.lessonCard} data-example={gen.id}>
      <p className={styles.eyebrow}>{t('practice.example')}</p>
      {example.intro ? <RichText text={example.intro.text} as="p" /> : null}
      <RichText text={prompt.text} as="p" className={styles.lessonText} />
      <StepList steps={explainInstance(gen, instance, toolkit)} />
    </div>
  )
}
