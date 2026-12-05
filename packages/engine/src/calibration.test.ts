import { describe, expect, it } from 'vitest'
import {
  areasToCalibrate,
  finishCalibration,
  nextCalibrationItem,
  posterior,
  recordCalibration,
  startCalibration,
} from './calibration.ts'
import { newLearner } from './learner.ts'
import { predictAt, priorTheta, skillLevel } from './model.ts'
import { CURRICULUM, DAY, attempt, ctxAt, rng } from './fixture.test-util.ts'
import type { Attempt } from './types.ts'

function run(schoolYear: number, trueG: number) {
  const ctx = ctxAt(DAY, schoolYear)
  let learner = newLearner(CURRICULUM, ctx)
  let cal = startCalibration('numbers', ctx)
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
    const plain = startCalibration('numbers', ctx)
    expect(plain.g).toBeGreaterThan(4)
    expect(plain.priorSd).toBe(1.5)
    const start = startCalibration('numbers', ctx, { g: 2.5, sd: 0.8 })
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
    const free = { ...ctxAt(DAY, 9), free: true }
    const cal = startCalibration('numbers', free)
    expect(cal.prior).toBe(5)
    expect(cal.priorSd).toBe(2.5)
    const learner = newLearner(CURRICULUM, free)
    expect(Object.values(learner.areas).every((a) => a.g === 5)).toBe(true)
  })
})
