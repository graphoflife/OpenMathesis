import { describe, expect, it } from 'vitest'
import { factDue, factKey, factRecall, reviewFact } from './facts.ts'
import { newLearner, recordAttempt, recordExpansion } from './learner.ts'
import { thetaOf } from './model.ts'
import { pickFact } from './pick.ts'
import { driftOf, newTraits, targetP } from './traits.ts'
import { CURRICULUM, DAY, attempt, ctxAt } from './fixture.test-util.ts'
import type { LearnerState } from './types.ts'

const ctx = ctxAt()

describe('recordAttempt', () => {
  const learner = newLearner(CURRICULUM, ctx)

  it('moves θ up after a success and down after a miss', () => {
    const theta0 = thetaOf(CURRICULUM, learner, 'b', ctx).theta
    const up = recordAttempt(CURRICULUM, learner, attempt('b', 'first'), ctx).learner
    const down = recordAttempt(CURRICULUM, learner, attempt('b', 'missed'), ctx).learner
    expect(up.skills['b']!.theta).toBeGreaterThan(theta0)
    expect(down.skills['b']!.theta).toBeLessThan(theta0)
  })

  it('moves G at a fifth of the step, in school years', () => {
    const g0 = learner.areas['numbers']!.g
    const theta0 = thetaOf(CURRICULUM, learner, 'b', ctx).theta
    const next = recordAttempt(CURRICULUM, learner, attempt('b', 'first'), ctx).learner
    const dTheta = next.skills['b']!.theta! - theta0
    expect(next.areas['numbers']!.g - g0).toBeCloseTo((0.2 * dTheta) / 1.5)
    expect(next.areas['shape']!.g).toBe(learner.areas['shape']!.g)
  })

  it('counts help, guesses and misconceptions, and lowers the tagged sub-skill a little', () => {
    const next = recordAttempt(
      CURRICULUM,
      learner,
      attempt('b', 'missed', { hints: 2, solution: true, ms: 800, bug: 'a.forgot-ten' }),
      ctx,
    ).learner
    expect(next.skills['b']).toMatchObject({
      hints: 2,
      solutions: 1,
      guesses: 1,
      bugs: { 'a.forgot-ten': 1 },
    })
    expect(next.skills['a']!.theta!).toBeLessThan(thetaOf(CURRICULUM, learner, 'a', ctx).theta)
  })

  it('keeps facts on their own cards', () => {
    const next = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'missed', { fact: '3+7' }),
      ctx,
    ).learner
    const card = next.facts[factKey('a', '3+7')]!
    expect(card.card.lapses + card.card.reps).toBeGreaterThan(0)
    // Plain JSON survives storage.
    expect(JSON.parse(JSON.stringify(next))).toEqual(next)
  })
})

describe('review ladder', () => {
  function mastered(): LearnerState {
    let l = newLearner(CURRICULUM, ctx)
    for (let i = 0; i < 15; i++)
      l = recordAttempt(CURRICULUM, l, attempt('b', 'first'), ctx).learner
    expect(l.skills['b']!.review).toMatchObject({ rung: 0, due: DAY + 1 })
    return l
  }

  it('moves up a rung after a passed review', () => {
    const c = ctxAt(DAY + 1)
    const out = recordAttempt(CURRICULUM, mastered(), attempt('b', 'first', {}, c), c)
    expect(out.learner.skills['b']!.review).toMatchObject({ rung: 1, due: DAY + 4 })
    expect(out.events).toContainEqual({ kind: 'reviewed', skill: 'b' })
  })

  it('moves down two rungs and marks the skill shaky after a miss', () => {
    let l = mastered()
    for (const [d, r] of [
      [1, 1],
      [4, 2],
      [11, 3],
    ] as const) {
      const c = ctxAt(DAY + d)
      l = recordAttempt(CURRICULUM, l, attempt('b', 'first', {}, c), c).learner
      expect(l.skills['b']!.review!.rung).toBe(r)
    }
    const c = ctxAt(DAY + 30)
    const out = recordAttempt(CURRICULUM, l, attempt('b', 'missed', {}, c), c)
    expect(out.learner.skills['b']).toMatchObject({
      shaky: true,
      review: { rung: 1, due: DAY + 33 },
    })
    expect(out.events).toContainEqual({ kind: 'shaky', skill: 'b' })
  })

  it('makes a mastered skill due when its sub-step is opened', () => {
    const l = recordExpansion(mastered(), 'b', DAY)
    expect(l.skills['b']!.review!.due).toBe(DAY)
    expect(l.skills['b']!.expanded).toBe(1)
  })
})

describe('facts', () => {
  it('schedules a fact further out after each good review', () => {
    const t0 = ctx.now
    let card = reviewFact(undefined, 3, t0)
    const first = card.card.scheduledDays
    card = reviewFact(card, 3, t0 + first * 86_400_000)
    expect(card.card.scheduledDays).toBeGreaterThan(first)
    expect(factDue(card, t0 + first * 86_400_000 + 3_600_000)).toBe(false)
    expect(factRecall(card, t0 + 400 * 86_400_000)!).toBeLessThan(0.9)
  })

  it('picks the weakest fact among candidates', () => {
    let learner = newLearner(CURRICULUM, ctx)
    learner = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'first', { fact: '2+8', ms: 1000 }),
      ctx,
    ).learner
    learner = recordAttempt(
      CURRICULUM,
      learner,
      attempt('a', 'missed', { fact: '3+7' }),
      ctx,
    ).learner
    const later = ctx.now + 86_400_000
    expect(pickFact(learner, 'a', ['2+8', '3+7', undefined], later)).toBe(1)
  })
})

describe('traits', () => {
  it('derives p* from the challenge, gentler in years 1–2', () => {
    expect(targetP(newTraits(), 4)).toBe(0.75)
    expect(targetP(newTraits(), 1)).toBe(0.8)
    expect(targetP(newTraits('bold'), 1)).toBe(0.6)
  })
  it('drifts at most ±0.05, and only when switched on', () => {
    const struggling = { ...newTraits(), items: 200, quitAfterError: 1, solution: 1, guess: 1 }
    expect(driftOf(struggling)).toBe(0.05)
    expect(targetP({ ...struggling, drift: 0.05, driftOff: true }, 4)).toBe(0.75)
  })
})
