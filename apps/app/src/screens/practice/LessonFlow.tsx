/**
 * The lesson before a skill's first item (PLAN.md phase 18 B), problem first as in Brilliant:
 *
 * - `full`: the learner tries an easy item first (not scored, "Weiss ich nicht" is fine), then
 *   sees that very item worked out step by step, then the lesson's pages; the session's next item
 *   is the guided one (its first step shown).
 * - `short`: the learner is already close to the skill: the lesson's first explanation and its
 *   hand-over to practice, to look at or skip.
 *
 * Nothing here is scored; the session goes on with `onDone`, which says whether the lesson was
 * read to the end (only then is the next item guided).
 */
import { useMemo, useState } from 'react'
import { LOCALES } from '@openmathesis/core'
import type { Instance, LessonCard, LessonDef } from '@openmathesis/pack-sdk'
import { Card } from '@openmathesis/ui'
import { useT } from '../../i18n/I18nProvider.tsx'
import { GENERATORS } from '../../learning/packContent.ts'
import { ProblemView } from './ProblemView.tsx'
import { TheoryDeck } from './TheoryDeck.tsx'
import styles from './PracticeScreen.module.css'

export interface Attempt {
  readonly generator: string
  readonly level: number
  readonly instance: Instance
}

export function LessonFlow({
  lesson,
  title,
  mode,
  attempt,
  onDone,
}: {
  lesson: LessonDef
  /** The skill's name. */
  title: string
  mode: 'full' | 'short'
  /** The easy item to try first (`full`). */
  attempt?: Attempt
  onDone: (read: boolean) => void
}) {
  const t = useT()
  const [phase, setPhase] = useState<'try' | 'theory'>(
    mode === 'full' && attempt ? 'try' : 'theory',
  )
  const lessons = useMemo(() => {
    if (mode === 'short') return [shortLesson(lesson)]
    if (!attempt) return [lesson]
    // The item just tried, worked out: the explanation builds on the learner's own attempt.
    const yours: LessonDef = {
      id: `${lesson.id}.try`,
      skill: lesson.skill,
      names: Object.fromEntries(LOCALES.map((l) => [l, t('lesson.yourProblem')])) as never,
      cards: () => [
        {
          kind: 'example',
          generator: attempt.generator,
          level: attempt.level,
          seed: attempt.instance.seed,
        },
      ],
    }
    return [yours, lesson]
  }, [mode, attempt, lesson, t])

  if (phase === 'try' && attempt) {
    return (
      <div data-lesson-try>
        <Card padding="lg" className={styles.tryIntro}>
          <h2>{t('lesson.tryTitle')}</h2>
          <p>{t('lesson.tryHint')}</p>
        </Card>
        <ProblemView
          gen={GENERATORS.get(attempt.generator)!}
          instance={attempt.instance}
          onSettled={() => undefined}
          onNext={() => setPhase('theory')}
          skip={{ afterMs: 0, onSkip: () => setPhase('theory') }}
        />
      </div>
    )
  }
  return (
    <TheoryDeck
      overlay
      marker="new"
      lessons={lessons}
      title={title}
      onDone={() => onDone(true)}
      onSkip={() => onDone(false)}
      skipLabel={t('lesson.knowIt')}
    />
  )
}

/** The gist of a lesson: its first explanation and its hand-over to practice. */
function shortLesson(lesson: LessonDef): LessonDef {
  return {
    ...lesson,
    cards: (toolkit) => {
      const cards = lesson.cards(toolkit)
      const gist: LessonCard[] = []
      const first = cards.find((c) => c.kind === 'explain') ?? cards[0]
      if (first) gist.push(first)
      const practice = cards.find((c) => c.kind === 'practice')
      if (practice && practice !== first) gist.push(practice)
      return gist
    },
  }
}
