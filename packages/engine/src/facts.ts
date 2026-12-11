/**
 * Facts (times tables, number bonds): one ts-fsrs card per fact, so the app
 * knows that 7 · 8 is weak and 2 · 5 is not (PLAN.md 8.2).
 *
 * ts-fsrs 6 with the FSRS-6 model and its numeric chronology: time is a
 * number of days, and `now` is the number of days since the last review
 * (numericChrono measures from 0). Cards stay plain JSON. No learning steps
 * and no fuzz, so the schedule is deterministic.
 */
import { defineScheduler, numericChrono, Rating } from 'ts-fsrs'
import {
  schedulerDesiredRetentionMiddleware,
  schedulerMaximumIntervalMiddleware,
  schedulerScheduledDaysMiddleware,
  schedulerStatsMiddleware,
} from 'ts-fsrs/middlewares'
import { FSRS6_DEFAULT_WEIGHTS, FSRS6Model } from 'ts-fsrs/models/fsrs-6'
import { MS_PER_DAY } from './calendar.ts'
import { FACT_EASY_SHARE, FACT_MAX_INTERVAL_DAYS, FACT_RETENTION } from './config.ts'
import type { FactCard, FactState } from './types.ts'

const scheduler = defineScheduler({ model: FSRS6Model, chrono: numericChrono })
  .use(schedulerDesiredRetentionMiddleware)
  .use(schedulerStatsMiddleware)
  .use(schedulerScheduledDaysMiddleware)
  .use(schedulerMaximumIntervalMiddleware)
  .create({
    config: {
      weights: [...FSRS6_DEFAULT_WEIGHTS],
      enableShortTerm: false,
      numRelearningSteps: 0,
      desiredRetention: FACT_RETENTION,
      maximumInterval: FACT_MAX_INTERVAL_DAYS,
    },
  })

export type FactGrade = 1 | 2 | 3 | 4

/**
 * Rating from correctness and time: not solved → again; with help or at the
 * second try → hard; right at the first try → easy when quick, good when
 * fluent, hard when slow. A choice among options is weaker evidence than a
 * typed answer: at most good.
 */
export function factGrade(s: number, ms: number, fluentMs: number, choice = false): FactGrade {
  if (s <= 0) return Rating.Again
  if (s < 1) return Rating.Hard
  if (ms <= fluentMs * FACT_EASY_SHARE) return choice ? Rating.Good : Rating.Easy
  if (ms <= fluentMs) return Rating.Good
  return Rating.Hard
}

function plain(card: object): FactCard {
  const c = card as FactCard
  return {
    stability: c.stability,
    difficulty: c.difficulty,
    state: c.state,
    scheduleStatus: c.scheduleStatus,
    reps: c.reps,
    lapses: c.lapses,
    scheduledDays: c.scheduledDays,
  }
}

/** The card after a review at `at` (ms). */
export function reviewFact(state: FactState | undefined, grade: FactGrade, at: number): FactState {
  const card = state ? state.card : plain(scheduler.newCard({ now: 0 }))
  const elapsed = state ? Math.max(0, (at - state.last) / MS_PER_DAY) : 0
  const result = scheduler.review({
    card: card as Parameters<typeof scheduler.review>[0]['card'],
    grade,
    now: elapsed,
  })
  return { card: plain(result.card), last: at }
}

/** Chance of recalling the fact at `at`; undefined for a fact never seen. */
export function factRecall(state: FactState | undefined, at: number): number | undefined {
  if (!state) return undefined
  const elapsed = Math.max(0, (at - state.last) / MS_PER_DAY)
  return scheduler.model.forgettingCurve(state.card, elapsed)
}

/** Due when the scheduled interval has passed. */
export function factDue(state: FactState | undefined, at: number): boolean {
  if (!state) return false
  return (at - state.last) / MS_PER_DAY >= state.card.scheduledDays
}

export const factKey = (skill: string, fact: string): string => `${skill}|${fact}`

/** The skills with a due fact at `at`: one pass over the facts (the skill is the key before '|'). */
export function dueFactSkills(facts: Readonly<Record<string, FactState>>, at: number): Set<string> {
  const skills = new Set<string>()
  for (const [key, state] of Object.entries(facts)) {
    const bar = key.indexOf('|')
    if (bar < 0) continue
    const skill = key.slice(0, bar)
    if (!skills.has(skill) && factDue(state, at)) skills.add(skill)
  }
  return skills
}

/**
 * Recall assumed for a fact the student has not met yet when choosing what to
 * ask: below a fact answered well, above one missed recently (FSRS-6's curve
 * is flat: a fact missed yesterday is still at about 0.77).
 */
export const NEW_FACT_RECALL = 0.85
