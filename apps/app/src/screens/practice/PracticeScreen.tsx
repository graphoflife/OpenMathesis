/**
 * The ways into practice (PLAN.md 8.4): the subject's "Start practising"
 * (timed, rounds or endless; calibration first while an area is not
 * calibrated), and from the topic page a round of 10 inside the topic or
 * inside one skill. All run the engine-driven session screen.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { localize } from '@openmathesis/core'
import {
  areasToCalibrate,
  skillLevel,
  type SessionMode,
  type SessionPlan,
} from '@openmathesis/engine'
import { subjectById } from '@openmathesis/subjects'
import { Redirect } from '../../components/Redirect.tsx'
import type { PlaylistRecord } from '../../data/model.ts'
import { useApp } from '../../data/StoreProvider.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import {
  engineContext,
  getCurriculum,
  skillDef,
  subjectAreas,
  topicDef,
} from '../../learning/engine.ts'
import { lessonsFor } from '../../learning/packContent.ts'
import { markDone, playlistDone, playlistItem, playlistPlan } from '../../learning/playlist.ts'
import { lessonPlan } from '../../learning/teacherCode.ts'
import { useLearner, type LearnerHandle } from '../../learning/useLearner.ts'
import { randomId } from '../../platform/index.ts'
import { navigate } from '../../router.ts'
import { CalibrationFlow } from './CalibrationFlow.tsx'
import { SessionScreen, type Script } from './SessionScreen.tsx'
import { TheoryDeck } from './TheoryDeck.tsx'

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
    return areasToCalibrate(getCurriculum(), handle.learner).filter((a) => areas.has(a))
  })
  if (!def) return <Redirect route={{ name: 'home' }} />
  const [area, ...otherAreas] = calibrating
  if (area) {
    return (
      <CalibrationFlow
        key={area}
        area={area}
        otherAreas={otherAreas}
        handle={handle}
        onDone={() => setCalibrating([])}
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
    <TheoryFirst skills={[skill]} title={localize(def.names, locale)} handle={handle}>
      {(taught) => (
        <SessionScreen
          plan={{ mode: 'rounds', items: ROUND_ITEMS, skills: [skill] }}
          title={localize(def.names, locale)}
          handle={handle}
          taught={taught}
        />
      )}
    </TheoryFirst>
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
    <TheoryFirst skills={def.skills} title={localize(def.names, locale)} handle={handle}>
      {(taught) => (
        <SessionScreen
          taught={taught}
          plan={{ mode: 'rounds', items: ROUND_ITEMS, topic }}
          title={localize(def.names, locale)}
          handle={handle}
        />
      )}
    </TheoryFirst>
  )
}

/** A class session from the teacher's code (PLAN.md 8.4): the export code at the end when asked. */
export function LessonScreen({
  mode,
  amount,
  exportAtEnd,
  topics,
}: {
  mode: SessionMode
  amount: number
  exportAtEnd: boolean
  topics: readonly string[]
}) {
  const t = useT()
  const handle = useLearner()
  const plan = lessonPlan({ mode, amount, topics })
  return (
    <SessionScreen
      plan={plan}
      title={t('lesson.title')}
      handle={handle}
      {...(exportAtEnd
        ? {
            onDone: () => navigate({ name: 'export' }, { replace: true }),
            doneLabel: t('lesson.showCode'),
          }
        : {})}
    />
  )
}

/** Playing a playlist (PLAN.md 8.10): its problems in order, progress saved after each. */
export function PlayPlaylistScreen({ id }: { id: string }) {
  const handle = useLearner()
  const load = useApp((s) => s.playlist)
  const [record, setRecord] = useState<PlaylistRecord | null | undefined>()
  useEffect(() => {
    let live = true
    void load(id).then((r) => {
      if (live) setRecord(r ?? null)
    })
    return () => {
      live = false
    }
  }, [id, load])
  if (record === undefined) return null
  if (record === null) return <Redirect route={{ name: 'playlists' }} />
  return <PlaylistSession record={record} handle={handle} />
}

function PlaylistSession({ record, handle }: { record: PlaylistRecord; handle: LearnerHandle }) {
  const t = useT()
  const savePlaylist = useApp((s) => s.savePlaylist)
  const [start] = useState(() => {
    const order = playlistPlan(record.entries)
    return { order, from: playlistDone(record) }
  })
  const current = useRef(record)
  const [fresh] = useState(() => () => randomId())
  const left = start.order.length - start.from
  if (left <= 0) return <Redirect route={{ name: 'playlist', id: record.id }} />
  const script: Script = (served) => {
    const at = start.order[start.from + served]
    return at ? playlistItem(record.entries, at, record.seed, fresh) : undefined
  }
  return (
    <SessionScreen
      plan={{ mode: 'rounds', items: left }}
      title={record.name || t('board.untitled')}
      handle={handle}
      script={script}
      onItemDone={(index) => {
        const at = start.order[start.from + index]
        if (!at) return
        current.current = markDone(current.current, at)
        void savePlaylist(current.current)
      }}
      onDone={() => navigate({ name: 'playlist', id: record.id }, { replace: true })}
      doneLabel={t('playlist.back')}
    />
  )
}

/** At most this many lessons before a round (the rest come in the feed or from the topic page). */
const THEORY_LESSONS_MAX = 2

/** The lessons to read first: those of the skills not secure yet, in order (PLAN.md 7.6). */
export function theoryFor(skills: readonly string[], handle: LearnerHandle) {
  const ctx = engineContext(handle.schoolYear)
  const open = skills.filter((id) => {
    const level = skillLevel(getCurriculum(), handle.learner, id, ctx).level
    return level !== 'secure' && level !== 'mastered'
  })
  return lessonsFor(open).slice(0, THEORY_LESSONS_MAX)
}

/** Shows the theory pages first, then `children` (the practice). */
function TheoryFirst({
  skills,
  title,
  handle,
  children,
}: {
  skills: readonly string[]
  title: string
  handle: LearnerHandle
  children: (taught: readonly string[]) => ReactNode
}) {
  const [lessons] = useState(() => theoryFor(skills, handle))
  const [read, setRead] = useState(lessons.length === 0)
  if (!read) return <TheoryDeck lessons={lessons} title={title} onDone={() => setRead(true)} />
  return <>{children(lessons.map((l) => l.skill))}</>
}
