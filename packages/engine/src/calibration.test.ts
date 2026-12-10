import { describe, expect, it } from 'vitest'
import {
  areasToCalibrate,
  finishCalibration,
  nextCalibrationItem,
  posterior,
  recordCalibration,
  startCalibration,
  startFromZero,
  placeLike,
  placeUnasked,
} from './calibration.ts'
import { newLearner, recordAttempt } from './learner.ts'
import { afterAttempt, attemptAt, nextItem, startSession } from './scheduler/index.ts'
import { predictAt, priorTheta, skillLevel } from './model.ts'
import { CURRICULUM, DAY, attempt, ctxAt, freeArea, rng } from './fixture.test-util.ts'
import type { Attempt } from './types.ts'

function run(schoolYear: number, trueG: number) {
  const ctx = ctxAt(DAY, schoolYear)
  let learner = newLearner(CURRICULUM, ctx)
  let cal = startCalibration(CURRICULUM, 'numbers', ctx)
  const r = rng(`cal-${trueG}`)
  const asked: string[] = []
  while (!cal.done) {
    const choice = nextCalibrationItem(CURRICULUM, cal, r)
    if (!choice) break
    asked.push(choice.skill)
    const info = CURRICULUM.skills.get(choice.skill)!
    const p = predictAt(CURRICULUM, priorTheta(trueG, info), choice.generator, choice.level)
    const result: Attempt['result'] = p > 0.5 ? 'first' : 'missed'
    const a = {
      ...attempt(choice.skill, result, {}, ctx),
      generator: choice.generator,
      level: choice.level,
    }
    ;({ learner, calibration: cal } = recordCalibration(CURRICULUM, learner, cal, a, ctx))
  }
  return { learner: finishCalibration(CURRICULUM, learner, cal, ctx), cal, asked, ctx }
}

describe('calibration', () => {
  it('lists areas with practicable skills that are not calibrated', () => {
    const learner = newLearner(CURRICULUM, ctxAt())
    expect(areasToCalibrate(CURRICULUM, learner)).toEqual(['numbers', 'shape'])
  })

  it('moves the estimate toward the answers', () => {
    const up = posterior(CURRICULUM, 2, [{ skill: 'd', generator: 'd.gen', level: 2, s: 1 }])
    const down = posterior(CURRICULUM, 2, [{ skill: 'a', generator: 'a.gen', level: 0, s: 0 }])
    expect(up.g).toBeGreaterThan(2.3)
    expect(down.g).toBeLessThan(1.7)
    expect(up.sd).toBeLessThan(1.5)
  })

  it('starts from the school year, or from a given starting point that only narrows the prior', () => {
    const ctx = ctxAt(DAY, 4)
    const plain = startCalibration(CURRICULUM, 'numbers', ctx)
    expect(plain.g).toBeGreaterThan(4)
    expect(plain.priorSd).toBe(1.5)
    const start = startCalibration(CURRICULUM, 'numbers', ctx, { g: 2.5, sd: 0.8 })
    expect(start.g).toBe(2.5)
    expect(start.priorSd).toBe(0.8)
    // Answers still decide: a success far above the start moves the estimate up.
    const up = posterior(CURRICULUM, 2.5, [{ skill: 'e', generator: 'e.gen', level: 1, s: 1 }], 0.8)
    expect(up.g).toBeGreaterThan(2.5)
  })

  it('counts only a first-try success as success', () => {
    const second = posterior(CURRICULUM, 2, [{ skill: 'b', generator: 'b.gen', level: 1, s: 0.5 }])
    const missed = posterior(CURRICULUM, 2, [{ skill: 'b', generator: 'b.gen', level: 1, s: 0 }])
    expect(second.g).toBeCloseTo(missed.g)
  })

  it('places a strong and a weak student near the truth within the item limit', () => {
    const strong = run(2, 3.4)
    const weak = run(2, 1.3)
    expect(strong.cal.responses.length).toBeLessThanOrEqual(15)
    expect(Math.abs(strong.cal.g - 3.4)).toBeLessThan(0.7)
    expect(Math.abs(weak.cal.g - 1.3)).toBeLessThan(0.7)
    expect(weak.learner.areas['numbers']!.calibrated).toBe(DAY)
  })

  it('infers prerequisites as probably known and marks them so', () => {
    const { learner, ctx } = run(2, 3.4)
    // a was probably never asked twice, but d or e succeeded, so a is at least secure (inferred or own).
    const a = skillLevel(CURRICULUM, learner, 'a', ctx)
    expect(['secure', 'mastered']).toContain(a.level)
    expect(learner.skills['c']?.floor ?? -Infinity).toBeGreaterThan(-Infinity)
  })
})

describe('calibration without a school year', () => {
  it('starts in the middle of the scale with a wide prior', () => {
    const free = { ...ctxAt(DAY, 9), schoolYear: undefined }
    const cal = startCalibration(CURRICULUM, 'numbers', free)
    expect(cal.prior).toBe(5)
    expect(cal.priorSd).toBe(2.5)
    const learner = newLearner(CURRICULUM, free)
    expect(Object.values(learner.areas).every((a) => a.g === 5)).toBe(true)
  })
})

describe('calibration items with few options', () => {
  it('does not ask a two-option item far above the student, though a guess passes half the time', async () => {
    const { buildCurriculum } = await import('./curriculum.ts')
    const { GENERATORS } = await import('./fixture.test-util.ts')
    const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }
    const curriculum = buildCurriculum({
      areas: [{ id: 'numbers' }],
      topics: [
        { id: 't1', area: 'numbers', names, icon: 'plus', years: [1, 9], skills: ['a', 'b', 'e'] },
      ],
      skills: [
        {
          id: 'a',
          index: 0,
          topic: 't1',
          names,
          year: 1.2,
          tier: 'basic',
          kind: 'fact',
          prerequisites: [],
        },
        {
          id: 'b',
          index: 1,
          topic: 't1',
          names,
          year: 1.6,
          tier: 'basic',
          kind: 'procedure',
          prerequisites: ['a'],
        },
        {
          id: 'e',
          index: 2,
          topic: 't1',
          names,
          year: 8,
          tier: 'basic',
          kind: 'procedure',
          prerequisites: ['b'],
        },
      ],
      generators: GENERATORS.filter((g) => ['a', 'b', 'e'].includes(g.skill)).map((g) =>
        g.skill === 'e' ? { ...g, choices: 2 } : g,
      ),
    })
    // Past the first items, the target is 0.5: where a guess between two options sits.
    const earlier = { skill: 'x', generator: 'x.gen', level: 0, s: 1 }
    const cal = {
      ...startCalibration(CURRICULUM, 'numbers', ctxAt(DAY, 1)),
      responses: [earlier, earlier],
    }
    const r = rng('two-options')
    for (let i = 0; i < 50; i++)
      expect(nextCalibrationItem(curriculum, cal, r)!.skill).not.toBe('e')
  })
})

describe('starting from zero', () => {
  it('places the area at its first skill, so the feed begins there', () => {
    const ctx = ctxAt(DAY, 9)
    const learner = startFromZero(CURRICULUM, newLearner(CURRICULUM, ctx), 'numbers', ctx)
    expect(learner.areas['numbers']!.g).toBeCloseTo(0.7)
    expect(areasToCalibrate(CURRICULUM, learner)).not.toContain('numbers')
    const session = startSession(
      CURRICULUM,
      learner,
      { mode: 'endless', skills: ['a', 'b', 'c', 'd', 'e'] },
      ctx,
    )
    const first = nextItem(CURRICULUM, learner, session, ctx, rng('zero'))
    expect(first?.skill).toBe('a')
  })
})

describe('placing an area without answers', () => {
  it('starts a free area from zero instead of trusting the prior', () => {
    const ctx = ctxAt(DAY, 9)
    const own = freeArea('numbers')
    const learner = placeUnasked(own, newLearner(own, ctx), 'numbers', ctx)
    expect(learner.areas['numbers']!.g).toBeCloseTo(0.7)
  })
  it('keeps the school-year prior for an area that follows the school year', () => {
    const ctx = ctxAt(DAY, 3)
    const learner = placeUnasked(CURRICULUM, newLearner(CURRICULUM, ctx), 'numbers', ctx)
    expect(learner.areas['numbers']!.g).toBeGreaterThan(2)
  })
})

describe('one level check per subject (phase 18 A)', () => {
  const ctx = ctxAt(DAY, 4)
  const answered = (s: number) => {
    let learner = newLearner(CURRICULUM, ctx)
    let cal = startCalibration(CURRICULUM, 'numbers', ctx)
    for (const skill of ['a', 'b', 'd']) {
      const gen = CURRICULUM.skills.get(skill)!.generators[0]!
      const a = attempt(skill, s > 0 ? 'first' : 'missed', { generator: gen, level: 0 }, ctx)
      const out = recordCalibration(CURRICULUM, learner, cal, a, ctx)
      learner = out.learner
      cal = out.calibration
    }
    return { learner: finishCalibration(CURRICULUM, learner, cal, ctx), cal }
  }

  it('places the other area by as much as the answers moved the checked one', () => {
    const low = answered(0)
    const placed = placeLike(CURRICULUM, low.learner, 'shape', ctx, low.cal)
    const shape = placed.areas['shape']!
    expect(shape.calibrated).toBe(DAY)
    // Moved down like numbers, but never below the area's first skills.
    expect(shape.g).toBeLessThan(startCalibration(CURRICULUM, 'shape', ctx).prior)
    expect(shape.g).toBeGreaterThanOrEqual(1.4 - 0.5)
    // Nothing is marked known from the shared result alone: no bounds on the area's skills.
    expect(placed.skills['f']?.floor).toBeUndefined()
  })

  it('without answers places the other area as if unasked', () => {
    const learner = newLearner(CURRICULUM, ctx)
    const cal = startCalibration(CURRICULUM, 'numbers', ctx)
    const placed = placeLike(CURRICULUM, learner, 'shape', ctx, cal)
    expect(placed.areas['shape']).toEqual(
      placeUnasked(CURRICULUM, learner, 'shape', ctx).areas['shape'],
    )
  })

  it('"Ich kann schon viel" starts the check one spread higher', () => {
    const plain = startCalibration(CURRICULUM, 'numbers', ctx)
    const ahead = startCalibration(CURRICULUM, 'numbers', ctx, undefined, true)
    expect(ahead.prior).toBeCloseTo(plain.prior + plain.priorSd)
  })
})

describe('the level check goes on in the feed (phase 18 A)', () => {
  it('reaches past year 12', () => {
    // A Gymnasium or a language's top level: the grid ends at year 15, not 12.
    expect(posterior(CURRICULUM, 14, [], 1).g).toBeGreaterThan(13.5)
  })

  it('keeps the spread of the check and serves checks at the level of G while it is wide', () => {
    const ctx = ctxAt(DAY, 4)
    const cal = startCalibration(CURRICULUM, 'numbers', ctx, { g: 3, sd: 1 })
    let learner = finishCalibration(CURRICULUM, newLearner(CURRICULUM, ctx), cal, ctx)
    expect(learner.areas['numbers']!.spread).toBe(1)
    const r = rng('probe')
    let session = startSession(CURRICULUM, learner, { mode: 'endless' }, ctx)
    const probes: number[] = []
    for (let i = 0; i < 20; i++) {
      const c = ctxAt(DAY, 4, i)
      const choice = nextItem(CURRICULUM, learner, session, c, r)
      if (!choice) break
      const a = attemptAt(
        choice,
        attempt(choice.skill, 'first', { generator: choice.generator, level: choice.level }, c),
      )
      if (choice.reason === 'check' && choice.slot === 'stretch') probes.push(i)
      const before = learner.areas[CURRICULUM.skills.get(choice.skill)!.area]
      const out = recordAttempt(CURRICULUM, learner, a, c)
      const after = out.learner.areas[CURRICULUM.skills.get(choice.skill)!.area]
      // Only checks narrow the spread: practice tells about the practice.
      if (before?.spread !== undefined && !a.check) expect(after?.spread).toBe(before.spread)
      learner = out.learner
      session = afterAttempt(CURRICULUM, session, choice, a, out.s).session
    }
    expect(probes.length).toBeGreaterThan(0)
    // Right answers to checks while unsure move G up by more than the Elo step would.
    expect(learner.areas['numbers']!.g).toBeGreaterThan(3)
    expect(learner.areas['numbers']!.spread!).toBeLessThan(1)
  })
})
