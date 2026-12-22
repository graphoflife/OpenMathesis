import { describe, expect, it } from 'vitest'
import { dayOf } from './calendar.ts'
import { FREE_PRIOR_G } from './config.ts'
import { suggestExamDates } from './exams.ts'
import { newLearner, setGoal } from './learner.ts'
import { recordAttempt } from './record.ts'
import {
  cardCollected,
  collectedCards,
  endSession,
  summarizeProgress,
  summarizeSession,
} from './progress.ts'
import { afterAttempt, nextItem, startSession } from './scheduler/index.ts'
import {
  CURRICULUM,
  DAY,
  attempt,
  ctxAt,
  freeArea,
  rng,
  withDeckKnown,
} from './fixture.test-util.ts'

const ctx = ctxAt(DAY, 2)

describe('summarizeProgress', () => {
  it('shows a new profile as not started, later topics as later', () => {
    const summary = summarizeProgress(CURRICULUM, newLearner(CURRICULUM, ctx), ctx)
    expect(summary.topics['t1']).toMatchObject({ level: 'notStarted', later: false })
    expect(summary.topics['t2']).toMatchObject({ level: 'notStarted', later: true })
    expect(summary.skills['c']!.practicable).toBe(false)
    expect(summary.next.length).toBeGreaterThan(0)
  })

  it('marks nothing as later without a school year', () => {
    const free = { ...ctx, schoolYear: undefined }
    const summary = summarizeProgress(CURRICULUM, newLearner(CURRICULUM, free), free)
    expect(summary.topics['t2']).toMatchObject({ level: 'notStarted', later: false })
    expect(Object.values(summary.skills).some((s) => s.later)).toBe(false)
  })

  // A subject with its own levels (CEFR): its areas are free of the school year (user, 2026-12-07).
  it('treats free areas as without a school year, and leaves them out of the year progress', () => {
    const own = freeArea('numbers')
    const learner = newLearner(own, ctx)
    expect(learner.areas['numbers']!.g).toBe(FREE_PRIOR_G)
    expect(learner.areas['shape']!.g).not.toBe(FREE_PRIOR_G)
    const summary = summarizeProgress(own, learner, ctx)
    expect(summary.topics['t2']).toMatchObject({ level: 'notStarted', later: false })
  })

  it('raises a topic once most of its practicable skills are up', () => {
    let learner = withDeckKnown(newLearner(CURRICULUM, ctx), ctx.now)
    for (let i = 0; i < 15; i++) {
      learner = recordAttempt(CURRICULUM, learner, attempt('a', 'first', { ms: 1500 }), ctx).learner
      learner = recordAttempt(CURRICULUM, learner, attempt('b', 'first'), ctx).learner
    }
    const summary = summarizeProgress(CURRICULUM, learner, ctx)
    expect(summary.skills['a']!.level).toBe('mastered')
    expect(summary.topics['t1']!.level).toBe('mastered')
    expect(summary.topics['t1']!.progress).toBe(1)
    expect(summary.progress).toBeGreaterThan(0.5)
  })

  it('counts the cards of a deck collected per topic and area, never taken back', () => {
    const fresh = summarizeProgress(CURRICULUM, newLearner(CURRICULUM, ctx), ctx)
    expect(fresh.topics['t1']!.cards).toEqual({ collected: 0, total: 3 })
    expect(fresh.areas['numbers']!.cards).toEqual({ collected: 0, total: 3 })
    expect(fresh.topics['t2']!.cards).toBeUndefined()
    expect(fresh.topics['t3']!.cards).toBeUndefined()
    expect(fresh.areas['shape']!.cards).toBeUndefined()

    let learner = newLearner(CURRICULUM, ctx)
    learner = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'missed', { fact: '2+8' }),
      ctx,
    ).learner
    learner = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'first', { fact: '3+7' }),
      ctx,
    ).learner
    expect(summarizeProgress(CURRICULUM, learner, ctx).topics['t1']!.cards).toEqual({
      collected: 1,
      total: 3,
    })
    expect(collectedCards(learner, CURRICULUM.decks.get('t1.deck')!)).toEqual(['3+7'])
    expect(cardCollected(learner, 'a', '2+8')).toBe(false)
    learner = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'missed', { fact: '3+7' }),
      ctx,
    ).learner
    expect(summarizeProgress(CURRICULUM, learner, ctx).areas['numbers']!.cards).toEqual({
      collected: 1,
      total: 3,
    })
  })

  it('names the open goal of a topic', () => {
    const goal = {
      id: 'g',
      topics: ['t2'],
      due: DAY + 10,
      source: 'student' as const,
      created: DAY,
    }
    const summary = summarizeProgress(CURRICULUM, setGoal(newLearner(CURRICULUM, ctx), goal), ctx)
    expect(summary.topics['t2']!.goal).toEqual(goal)
  })
})

describe('session end', () => {
  it('summarizes effort and keeps a weekly snapshot and twins', () => {
    const r = rng('summary')
    let learner = newLearner(CURRICULUM, ctx)
    let session = startSession(CURRICULUM, learner, { mode: 'rounds', items: 8 }, ctx)
    for (let i = 0; !session.over; i++) {
      const c = ctxAt(DAY, 2, i)
      const choice = nextItem(CURRICULUM, learner, session, c, r)!
      const a = {
        ...attempt(
          choice.skill,
          i === 2 ? 'missed' : 'first',
          i === 2 ? { solution: true } : {},
          c,
        ),
        generator: choice.generator,
        level: choice.level,
      }
      const out = recordAttempt(CURRICULUM, learner, a, c)
      learner = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    const summary = summarizeSession(CURRICULUM, learner, session, ctx)
    expect(summary.items).toBe(8)
    expect(summary.skills.length).toBeGreaterThan(0)
    const ended = endSession(CURRICULUM, learner, session, ctx, false)
    expect(ended.snapshots).toHaveLength(1)
    expect(ended.twins.length).toBeGreaterThan(0)
    expect(ended.traits.sessions).toBe(1)
  })
})

describe('suggested exam dates', () => {
  it('puts a date a few weeks after the topic is taught, inside the school year', () => {
    const dates = suggestExamDates(CURRICULUM, 1, DAY)
    // f (1.4) is taught before b (1.6), so t3's exam comes first.
    expect(dates.map((d) => d.topic)).toEqual(['t3', 't1'])
    for (const d of dates) {
      expect(d.day).toBeGreaterThanOrEqual(dayOf(2026, 8, 17))
      expect(d.day).toBeLessThan(dayOf(2027, 7, 10))
    }
    // t1's year-1 skills end at 1.6: about 70 % into the year, i.e. in spring.
    expect(dates[1]!.day).toBeGreaterThan(dayOf(2027, 3, 1))
  })
})
