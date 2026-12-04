/**
 * The ways into practice (PLAN.md 8.4): the subject's "Start practising"
 * (timed, rounds or endless; calibration first while an area is not
 * calibrated), and from the topic page a round of 10 inside the topic or
 * inside one skill. All run the engine-driven session screen.
 */
import { useState } from 'react'
import { localize } from '@openmathesis/core'
import { areasToCalibrate, type SessionMode, type SessionPlan } from '@openmathesis/engine'
import { subjectById } from '@openmathesis/subjects'
import { Redirect } from '../../components/Redirect.tsx'
import { useLocale } from '../../i18n/I18nProvider.tsx'
import { getCurriculum, skillDef, subjectAreas, topicDef } from '../../learning/engine.ts'
import { useLearner } from '../../learning/useLearner.ts'
import { CalibrationFlow } from './CalibrationFlow.tsx'
import { SessionScreen } from './SessionScreen.tsx'

/** Default length of a timed session (PLAN.md 8.4). */
export const SESSION_MINUTES = 15
/** Problems in a round. */
export const ROUND_ITEMS = 10

export function planOf(mode: SessionMode): SessionPlan {
  if (mode === 'timed') return { mode, minutes: SESSION_MINUTES }
  if (mode === 'rounds') return { mode, items: ROUND_ITEMS }
  return { mode }
}

export function LearnScreen({ subject, mode }: { subject: string; mode: SessionMode }) {
  const locale = useLocale()
  const handle = useLearner()
  const def = subjectById(subject)
  const [calibrating, setCalibrating] = useState(() => {
    const areas = new Set(subjectAreas(subject))
    return areasToCalibrate(getCurriculum(), handle.learner).find((a) => areas.has(a))
  })
  if (!def) return <Redirect route={{ name: 'home' }} />
  if (calibrating) {
    return (
      <CalibrationFlow
        area={calibrating}
        handle={handle}
        onDone={() => setCalibrating(undefined)}
      />
    )
  }
  return <SessionScreen plan={planOf(mode)} title={localize(def.names, locale)} handle={handle} />
}

export function PracticeScreen({ skill }: { skill: string }) {
  const locale = useLocale()
  const handle = useLearner()
  const def = skillDef(skill)
  if (!def || !getCurriculum().skills.get(skill)?.generators.length) {
    return <Redirect route={{ name: 'home' }} />
  }
  return (
    <SessionScreen
      plan={{ mode: 'rounds', items: ROUND_ITEMS, skills: [skill] }}
      title={localize(def.names, locale)}
      handle={handle}
    />
  )
}

export function TopicPracticeScreen({ topic }: { topic: string }) {
  const locale = useLocale()
  const handle = useLearner()
  const def = topicDef(topic)
  const curriculum = getCurriculum()
  if (!def || !def.skills.some((id) => curriculum.skills.get(id)?.generators.length)) {
    return <Redirect route={{ name: 'home' }} />
  }
  return (
    <SessionScreen
      plan={{ mode: 'rounds', items: ROUND_ITEMS, topic }}
      title={localize(def.names, locale)}
      handle={handle}
    />
  )
}
