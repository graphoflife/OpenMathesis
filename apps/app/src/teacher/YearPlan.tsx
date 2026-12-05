/**
 * The teacher's year plan (PLAN.md 8.9): suggested exam dates per topic for
 * the class's school year, to move, merge or delete; the chosen ones are shown
 * as a goal code, and the students' feed steers toward them.
 */
import { useMemo, useState } from 'react'
import { Merge, Send, Sparkles, Trash2 } from 'lucide-react'
import {
  GOAL_SKILLS_MAX,
  GOAL_TOPICS_MAX,
  GOALS_MAX,
  suggestExamDates,
  type TeacherCode,
} from '@openmathesis/engine'
import { Button } from '@openmathesis/ui'
import type { ClassRecord, PlannedExam } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useLocale, useT } from '../i18n/I18nProvider.tsx'
import { dayToIso, formatDay, isoToDay } from '../learning/dates.ts'
import { getCurriculum, localDay } from '../learning/engine.ts'
import { CodeDisplay } from './CodeDisplay.tsx'
import { makeCode, type CodeContext } from './codes.ts'
import styles from './Codes.module.css'
import { topicName } from './names.ts'

/** The suggestions of the year as planned exams. */
export function suggestedPlan(schoolYear: number, today: number): PlannedExam[] {
  return suggestExamDates(getCurriculum(), schoolYear, today).map((s) => ({
    id: s.topic,
    topics: [s.topic],
    skills: [...s.skills],
    day: s.day,
  }))
}

/** Two or more exams as one: all their topics, on the latest of their dates. */
export function mergeExams(exams: readonly PlannedExam[]): PlannedExam {
  const skills = exams.every((e) => e.skills) ? exams.flatMap((e) => e.skills!) : undefined
  return {
    id: exams.map((e) => e.id).join('+'),
    topics: [...new Set(exams.flatMap((e) => e.topics))],
    ...(skills ? { skills: [...new Set(skills)] } : {}),
    day: Math.max(...exams.map((e) => e.day)),
  }
}

/** The goals of a goal code; skills only while they fit (otherwise the whole topics). */
export function goalsOf(exams: readonly PlannedExam[]) {
  return exams.slice(0, GOALS_MAX).map((e) => ({
    due: e.day,
    topics: e.topics.slice(0, GOAL_TOPICS_MAX),
    ...(e.skills && e.skills.length <= GOAL_SKILLS_MAX ? { skills: e.skills } : {}),
  }))
}

export function YearPlan({
  record,
  ctx,
  onChange,
}: {
  record: ClassRecord
  ctx: CodeContext
  onChange: () => void
}) {
  const t = useT()
  const locale = useLocale()
  const updateClass = useApp((s) => s.updateClass)
  const [selected, setSelected] = useState<string[]>([])
  const [code, setCode] = useState<string | undefined>()
  const [today] = useState(() => localDay(Date.now()))
  const plan = useMemo(() => [...(record.plan ?? [])].sort((a, b) => a.day - b.day), [record.plan])
  const schoolYear = record.schoolYear ?? 0

  const save = async (next: PlannedExam[]) => {
    await updateClass(record.id, { plan: next })
    setCode(undefined)
    onChange()
  }
  const chosen = plan.filter((e) => selected.includes(e.id))

  const send = async () => {
    const goals: TeacherCode = { kind: 'G', classId: ctx.classId, goals: goalsOf(chosen) }
    setCode(await makeCode(goals, ctx.key))
    await updateClass(record.id, {
      plan: plan.map((e) => (selected.includes(e.id) ? { ...e, sent: true } : e)),
    })
    onChange()
  }

  if (schoolYear === 0) {
    return (
      <section className={styles.panel} data-panel="goals">
        <p className={styles.note}>{t('plan.needYear')}</p>
      </section>
    )
  }

  return (
    <section className={styles.panel} data-panel="goals">
      <p className={styles.hint}>{t('plan.intro')}</p>
      {code ? <CodeDisplay text={code} label={t('codes.tab.goals')} /> : null}
      <div className={styles.planActions}>
        <Button
          variant="secondary"
          icon={<Sparkles aria-hidden="true" />}
          onClick={() => {
            setSelected([])
            void save(suggestedPlan(schoolYear, today))
          }}
          data-suggest
        >
          {plan.length ? t('plan.resuggest') : t('plan.suggest')}
        </Button>
        <Button
          icon={<Send aria-hidden="true" />}
          disabled={!chosen.length || chosen.length > GOALS_MAX}
          onClick={() => void send()}
          data-send-goals
        >
          {t('plan.send', { count: chosen.length })}
        </Button>
        <Button
          variant="secondary"
          icon={<Merge aria-hidden="true" />}
          disabled={chosen.length < 2}
          onClick={() => {
            const merged = mergeExams(chosen)
            setSelected([merged.id])
            void save([...plan.filter((e) => !selected.includes(e.id)), merged])
          }}
          data-merge
        >
          {t('plan.merge')}
        </Button>
        <Button
          variant="secondary"
          icon={<Trash2 aria-hidden="true" />}
          disabled={!chosen.length}
          onClick={() => {
            setSelected([])
            void save(plan.filter((e) => !selected.includes(e.id)))
          }}
        >
          {t('plan.delete')}
        </Button>
      </div>
      {chosen.length > GOALS_MAX ? (
        <p className={styles.note}>{t('plan.tooMany', { count: GOALS_MAX })}</p>
      ) : null}
      {plan.length ? (
        <ul role="list" className={styles.plan}>
          {plan.map((exam) => (
            <li key={exam.id} className={styles.exam} data-exam={exam.id}>
              <input
                type="checkbox"
                aria-label={t('plan.select')}
                checked={selected.includes(exam.id)}
                onChange={(e) =>
                  setSelected(
                    e.target.checked
                      ? [...selected, exam.id]
                      : selected.filter((id) => id !== exam.id),
                  )
                }
              />
              <input
                type="date"
                aria-label={t('plan.date')}
                value={dayToIso(exam.day)}
                onChange={(e) => {
                  const day = isoToDay(e.target.value)
                  if (day !== undefined) {
                    void save(plan.map((x) => (x.id === exam.id ? { ...x, day } : x)))
                  }
                }}
              />
              <span className={styles.examTopics}>
                {exam.topics.map((topic) => topicName(topic, locale)).join(', ')}
              </span>
              <span className={styles.examMeta}>
                {exam.sent ? t('plan.sent') : formatDay(exam.day, locale)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.note}>{t('plan.empty')}</p>
      )}
    </section>
  )
}
