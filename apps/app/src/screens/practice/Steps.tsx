/**
 * A worked solution: steps with text, displayed math and pictures. A step with
 * a `sub` can open into the sub-skill's own explanation (PLAN.md 7.3): on the
 * first level it opens by itself while that skill is not known yet (secure or
 * mastered in the learner model); the student can always open or close it.
 * Opening the sub-step of a known skill tells the engine (a review signal).
 */
import { ChevronDown, ChevronRight } from 'lucide-react'
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import {
  expandStep,
  packToolkit,
  type AnyGenerator,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { MathBlock, RichText, SceneView } from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { GENERATORS } from '../../learning/packContent.ts'
import { useProgress } from '../../learning/useProgress.ts'
import styles from './PracticeScreen.module.css'

export interface ExplainContextValue {
  t: Toolkit
  locale: Locale
  generators: ReadonlyMap<string, AnyGenerator>
  /** The student knows this skill (secure or mastered): its sub-step stays closed. */
  known: (skill: string) => boolean
  /** The student opened the sub-step of a skill they know. */
  onExpandKnown: (skill: string) => void
}

export const ExplainContext = createContext<ExplainContextValue | null>(null)

/**
 * Worked solutions read outside a session (lessons on the topic page, the
 * summary): sub-steps open by the learner's levels; opening one is not a
 * review signal there.
 */
export function ReadingExplain({ children }: { children: ReactNode }) {
  const locale = useLocale()
  const { summary } = useProgress()
  const value = useMemo<ExplainContextValue>(
    () => ({
      t: packToolkit(mathPack, locale),
      locale,
      generators: GENERATORS,
      known: (skill) => {
        const level = summary.skills[skill]?.level
        return level === 'secure' || level === 'mastered'
      },
      onExpandKnown: () => undefined,
    }),
    [locale, summary],
  )
  return <ExplainContext.Provider value={value}>{children}</ExplainContext.Provider>
}

function useExplain(): ExplainContextValue {
  const value = useContext(ExplainContext)
  if (!value) throw new Error('ExplainContext is missing')
  return value
}

/** Sub-steps nest at most this deep (a sub-step of a sub-step of a step). */
const MAX_DEPTH = 3

export function StepList({ steps, depth = 0 }: { steps: readonly Step[]; depth?: number }) {
  return (
    <ol className={depth === 0 ? styles.steps : styles.subSteps}>
      {steps.map((step, i) => (
        <StepItem key={i} step={step} depth={depth} />
      ))}
    </ol>
  )
}

function StepItem({ step, depth }: { step: Step; depth: number }) {
  const ui = useT()
  const { t, locale, generators, known, onExpandKnown } = useExplain()
  const sub = depth < MAX_DEPTH ? step.sub : undefined
  const isKnown = sub ? known(sub.skill) : false
  // Only the first level opens by itself, or a new student would get every step at once.
  const [open, setOpen] = useState(() => (sub ? depth === 0 && !isKnown : false))
  const subSteps = sub && open ? expandStep(generators, step, t) : undefined

  return (
    <li className={styles.step}>
      <div className={styles.stepBody}>
        <div className={styles.stepText}>
          <RichText text={step.text} />
          <ReadAloud text={step.spoken} variant="plain" />
        </div>
        {step.math ? <MathBlock latex={step.math} className={styles.stepMath} /> : null}
        {step.scene ? (
          <SceneView scene={step.scene} locale={locale} className={styles.scene} />
        ) : null}
        {sub ? (
          <button
            type="button"
            className={styles.expand}
            aria-expanded={open}
            data-sub-skill={sub.skill}
            onClick={() => {
              if (!open && isKnown) onExpandKnown(sub.skill)
              setOpen(!open)
            }}
          >
            {open ? <ChevronDown aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
            {open ? ui('practice.collapse') : ui('practice.expand')}
          </button>
        ) : null}
      </div>
      {subSteps ? <StepList steps={subSteps} depth={depth + 1} /> : null}
    </li>
  )
}
