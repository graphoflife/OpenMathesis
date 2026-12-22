import { describe, expect, it } from 'vitest'
import { dayOf, schoolYearStart, yearFraction } from './calendar.ts'
import { newLearner } from './learner.ts'
import { recordAttempt } from './record.ts'
import { SLIP } from './config.ts'
import {
  cardCoverage,
  effectiveCount,
  expectedYear,
  isExpected,
  meetsMastery,
  predict,
  pTop,
  satisfiedSet,
  scoreOf,
  skillCards,
  skillLevel,
  stepSize,
  thetaOf,
} from './model.ts'
import { CURRICULUM, DAY, attempt, ctxAt, freeArea, withDeckKnown } from './fixture.test-util.ts'
import type { Curriculum, LearnerState } from './types.ts'

const ctx = ctxAt()

describe('calendar', () => {
  it('starts the school year on the Monday on or after 11 August', () => {
    expect(schoolYearStart(DAY)).toBe(dayOf(2026, 8, 17))
    expect(schoolYearStart(dayOf(2026, 8, 1))).toBe(dayOf(2025, 8, 11))
  })
  it('measures how much teaching has passed', () => {
    expect(yearFraction(dayOf(2026, 8, 17))).toBe(0)
    expect(yearFraction(DAY)).toBeGreaterThan(0.3)
    expect(yearFraction(DAY)).toBeLessThan(0.45)
    expect(yearFraction(dayOf(2027, 7, 20))).toBe(1)
  })
})

describe('prior and prediction', () => {
  const learner = newLearner(CURRICULUM, ctx)

  it('starts G at the school year plus the share of the year that has passed', () => {
    expect(learner.areas['numbers']!.g).toBeCloseTo(2 + yearFraction(DAY))
  })

  it('uses θ = c · (G − year) for untouched skills', () => {
    const g = learner.areas['numbers']!.g
    expect(thetaOf(CURRICULUM, learner, 'b', ctx)).toEqual({
      theta: 1.5 * (g - 1.6),
      source: 'prior',
    })
  })

  it('adds the guessing floor for single choice', () => {
    const p = predict(CURRICULUM, learner, 'e.gen', 0, ctx)
    const theta = thetaOf(CURRICULUM, learner, 'e', ctx).theta
    const plain = 1 / (1 + Math.exp(-(theta + 0.5)))
    expect(p).toBeCloseTo(1 / 3 + (2 / 3 - SLIP) * plain)
  })

  it('measures mastery at the top core level, not an extended one', () => {
    expect(CURRICULUM.skills.get('f')!.bTop).toBe(1)
  })
})

describe('scores', () => {
  it('follows 8.1', () => {
    expect(scoreOf(attempt('b', 'first')).s).toBe(1)
    expect(scoreOf(attempt('b', 'first', { hints: 1 })).s).toBe(0.5)
    expect(scoreOf(attempt('b', 'second')).s).toBe(0.5)
    expect(scoreOf(attempt('b', 'second', { solution: true })).s).toBe(0)
    expect(scoreOf(attempt('b', 'missed')).s).toBe(0)
    expect(scoreOf(attempt('b', 'missed', { notLearned: true })).guess).toBe(false)
  })
  it('weighs a very fast wrong answer as a guess', () => {
    const fast = scoreOf(attempt('b', 'missed', { ms: 600 }))
    expect(fast).toEqual({ s: 0, weight: 0.5, guess: true })
  })
  it('takes smaller steps with more attempts, and larger again after a break', () => {
    expect(stepSize(0)).toBe(1)
    expect(stepSize(20)).toBe(0.5)
    expect(effectiveCount(20, DAY - 45, DAY)).toBeCloseTo(10)
  })
})

function practise(
  learner: LearnerState,
  skill: string,
  results: ('first' | 'missed')[],
  ms = 3000,
) {
  let l = learner
  results.forEach((r, i) => {
    const c = ctxAt(DAY, 2, i)
    l = recordAttempt(CURRICULUM, l, attempt(skill, r, { ms, at: c.now }, c), c).learner
  })
  return l
}

describe('mastery', () => {
  it('needs P(top) ≥ 0.85, four attempts at the top levels and the last three right', () => {
    let learner = newLearner(CURRICULUM, ctx)
    learner = practise(learner, 'b', ['first', 'first', 'first'])
    expect(meetsMastery(CURRICULUM, learner, 'b', ctx)).toBe(false)
    learner = practise(learner, 'b', Array<'first'>(12).fill('first'))
    expect(pTop(CURRICULUM, learner, 'b', ctx)).toBeGreaterThan(0.85)
    expect(learner.skills['b']!.review).toBeDefined()
    expect(skillLevel(CURRICULUM, learner, 'b', ctx).level).toBe('mastered')
  })

  it('needs fluent times for facts', () => {
    const slow = practise(newLearner(CURRICULUM, ctx), 'a', Array<'first'>(15).fill('first'), 9000)
    expect(slow.skills['a']!.review).toBeUndefined()
    const fluent = practise(
      withDeckKnown(newLearner(CURRICULUM, ctx), ctx.now),
      'a',
      Array<'first'>(15).fill('first'),
      2500,
    )
    expect(fluent.skills['a']!.review).toBeDefined()
  })

  it('masters a deck only when most of its cards are known for the long run', () => {
    const few = practise(newLearner(CURRICULUM, ctx), 'a', Array<'first'>(15).fill('first'), 2500)
    expect(few.skills['a']!.review).toBeUndefined()
  })

  it('counts the cards a generator lists for its levels, also without a deck (phase 18 C)', () => {
    const gen = CURRICULUM.generators.get('a.gen')!
    const listed: Curriculum = {
      ...CURRICULUM,
      decks: new Map(),
      generators: new Map(CURRICULUM.generators).set('a.gen', {
        ...gen,
        levels: gen.levels.map((l) => ({ ...l, facts: ['2+8', '3+7', '4+6', '5+5'] })),
      }),
    }
    expect([...skillCards(listed, 'a')]).toEqual(['2+8', '3+7', '4+6', '5+5'])
    const learner = withDeckKnown(newLearner(CURRICULUM, ctx), ctx.now)
    expect(cardCoverage(listed, learner, 'a')).toBe(0.75)
    // Nothing listed (number facts drawn at random): no coverage rule.
    expect(cardCoverage({ ...CURRICULUM, decks: new Map() }, learner, 'a')).toBeUndefined()
  })
})

describe('display levels', () => {
  it('shows nothing inferred before calibration', () => {
    const learner = newLearner(CURRICULUM, ctxAt(DAY, 5))
    expect(skillLevel(CURRICULUM, learner, 'a', ctxAt(DAY, 5))).toMatchObject({
      level: 'notStarted',
      inferred: false,
    })
  })
  it('marks levels from calibration inference', () => {
    const c = ctxAt(DAY, 5)
    const base = newLearner(CURRICULUM, c)
    const learner = { ...base, areas: { ...base.areas, numbers: { g: 5, n: 0, calibrated: DAY } } }
    expect(skillLevel(CURRICULUM, learner, 'a', c)).toMatchObject({
      level: 'secure',
      inferred: true,
    })
  })
  it('treats skills without problems as transparent prerequisites', () => {
    const c = ctxAt(DAY, 1)
    let learner = newLearner(CURRICULUM, c)
    learner = { ...learner, areas: { ...learner.areas, numbers: { g: 1, n: 0 } } }
    learner = practise(learner, 'a', Array<'first'>(15).fill('first'), 2000)
    learner = practise(learner, 'b', Array<'first'>(15).fill('first'))
    const satisfied = satisfiedSet(CURRICULUM, learner, c)
    expect(satisfied.has('b')).toBe(true)
    // c (year 2.5) has no generator and is far ahead of G = 1, but b is there.
    expect(satisfied.has('c')).toBe(true)
  })
})

describe('expected year (phase 18 D)', () => {
  const c = ctxAt(DAY, 3)
  it('is the school year for an anchored area, none for a free one or without a year', () => {
    expect(expectedYear(CURRICULUM, c, 'numbers')).toBe(3)
    expect(expectedYear(freeArea('numbers'), c, 'numbers')).toBeUndefined()
    expect(expectedYear(CURRICULUM, { ...c, schoolYear: undefined }, 'numbers')).toBeUndefined()
  })
  it('counts skills up to the year, all of them without one, none of a free area', () => {
    const later = CURRICULUM.skills.get('c')!
    const early = CURRICULUM.skills.get('a')!
    expect(isExpected(CURRICULUM, ctxAt(DAY, 1), early)).toBe(true)
    expect(isExpected(CURRICULUM, ctxAt(DAY, 1), later)).toBe(false)
    expect(isExpected(CURRICULUM, { ...c, schoolYear: undefined }, later)).toBe(true)
    expect(isExpected(freeArea('numbers'), c, early)).toBe(false)
  })
})
