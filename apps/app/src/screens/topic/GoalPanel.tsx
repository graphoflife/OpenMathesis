/**
 * A goal on the topic page (PLAN.md 8.9): "secure by" a day. The student sets
 * it here for now; a teacher's goal arrives by QR later (phase 6). With a goal
 * the feed works on the topic more often. The status says how many skills are
 * secure, never a countdown.
 */
import { useState } from 'react'
import { CalendarCheck, CalendarPlus } from 'lucide-react'
import {
  expectedYear,
  goalStatus,
  removeGoal,
  setGoal,
  suggestExamDates,
} from '@openmathesis/engine'
import { Button, TextField } from '@openmathesis/ui'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { dayToIso, formatDay, isoToDay } from '../../learning/dates.ts'
import { getCurriculum } from '../../learning/engine.ts'
import type { ProgressHandle } from '../../learning/useProgress.ts'
import styles from './TopicScreen.module.css'

/** A new goal is due two weeks from today unless the exam suggestion says otherwise. */
const DEFAULT_GOAL_DAYS = 14

export function GoalPanel({ topic, handle }: { topic: string; handle: ProgressHandle }) {
  const t = useT()
  const locale = useLocale()
  const { learner, ctx, save, summary } = handle
  const goal = summary.topics[topic]?.goal
  const [date, setDate] = useState<string>()
  // Exam suggestions follow the school year; without one, or for CEFR levels, there are none.
  const curriculum = getCurriculum()
  const year = expectedYear(curriculum, ctx, curriculum.topics.get(topic)?.area ?? '')
  const suggestion =
    year === undefined
      ? undefined
      : suggestExamDates(curriculum, year, ctx.day).find(
          (s) => s.topic === topic && s.day > ctx.day,
        )?.day

  const title = (
    <h2 id="goal-title" className={styles.sectionTitle}>
      {t('topic.goal.title')}
    </h2>
  )

  if (goal) {
    const status = goalStatus(getCurriculum(), learner, goal, ctx)
    const met = status.met.length
    const total = status.skills.length
    return (
      <section aria-labelledby="goal-title" className={styles.goal} data-goal>
        {title}
        <p className={styles.goalDue}>
          <CalendarCheck size={22} aria-hidden="true" />
          {t('topic.goal.due', { date: formatDay(goal.due, locale) })}
        </p>
        <p>{t('topic.goal.status', { met, total })}</p>
        <p className={styles.hint}>
          {met >= total
            ? t('topic.goal.met')
            : status.pressure > 1
              ? `${t('topic.goal.behind')} ${t('topic.goal.steer')}`
              : t('topic.goal.steer')}
        </p>
        {goal.source === 'teacher' ? (
          <p className={styles.hint}>{t('topic.goal.teacher')}</p>
        ) : (
          <Button
            variant="ghost"
            onClick={() => save(removeGoal(learner, goal.id))}
            data-goal-remove
          >
            {t('topic.goal.remove')}
          </Button>
        )}
      </section>
    )
  }

  const due = date === undefined ? undefined : isoToDay(date)
  const valid = due !== undefined && due > ctx.day
  return (
    <section aria-labelledby="goal-title" className={styles.goal} data-goal>
      {title}
      {date === undefined ? (
        <>
          <p className={styles.hint}>{t('topic.goal.none')}</p>
          <Button
            variant="secondary"
            icon={<CalendarPlus aria-hidden="true" />}
            onClick={() => setDate(dayToIso(suggestion ?? ctx.day + DEFAULT_GOAL_DAYS))}
            data-goal-set
          >
            {t('topic.goal.set')}
          </Button>
        </>
      ) : (
        <form
          className={styles.goalForm}
          onSubmit={(event) => {
            event.preventDefault()
            if (!valid) return
            save(
              setGoal(learner, {
                id: `student.${topic}`,
                topics: [topic],
                due,
                source: 'student',
                created: ctx.day,
              }),
            )
            setDate(undefined)
          }}
        >
          <TextField
            label={t('topic.goal.date')}
            type="date"
            min={dayToIso(ctx.day + 1)}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            data-goal-date
          />
          {suggestion !== undefined ? (
            <button
              type="button"
              className={styles.suggestion}
              onClick={() => setDate(dayToIso(suggestion))}
            >
              {t('topic.goal.suggest', { date: formatDay(suggestion, locale) })}
            </button>
          ) : null}
          <div className={styles.goalActions}>
            <Button type="submit" disabled={!valid} data-goal-save>
              {t('topic.goal.save')}
            </Button>
            <Button variant="ghost" type="button" onClick={() => setDate(undefined)}>
              {t('common.cancel')}
            </Button>
          </div>
        </form>
      )}
    </section>
  )
}
