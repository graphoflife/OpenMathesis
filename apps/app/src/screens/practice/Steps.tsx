/**
 * A worked solution: steps with text, displayed math and pictures. A step with
 * a `sub` can open into the sub-skill's own explanation (PLAN.md 7.3): on the
 * first level it opens by itself while that skill is not known yet; the
 * student can always open or close it.
 */
import { ChevronDown, ChevronRight } from 'lucide-react'
import { createContext, useContext, useState, useSyncExternalStore } from 'react'
import type { Locale } from '@openmathesis/core'
import { expandStep, type AnyGenerator, type Step, type Toolkit } from '@openmathesis/pack-sdk'
import { MathBlock, RichText, SceneView } from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { useT } from '../../i18n/I18nProvider.tsx'
import { isKnown, opensByItself, skillRecords } from '../../practice/session.ts'
import styles from './PracticeScreen.module.css'

export interface ExplainContextValue {
  t: Toolkit
  locale: Locale
  generators: ReadonlyMap<string, AnyGenerator>
  /** Whose skill records decide which sub-steps open. */
  profile: string
}

export const ExplainContext = createContext<ExplainContextValue | null>(null)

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
  const { t, locale, generators, profile } = useExplain()
  const sub = depth < MAX_DEPTH ? step.sub : undefined
  useSyncExternalStore(skillRecords.subscribe, skillRecords.version)
  const record = sub ? skillRecords.get(profile, sub.skill) : undefined
  const [open, setOpen] = useState(() => (sub ? opensByItself(record, depth) : false))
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
              if (!open && isKnown(record)) skillRecords.expanded(profile, sub.skill)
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
