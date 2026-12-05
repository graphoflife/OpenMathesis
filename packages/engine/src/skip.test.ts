import { describe, expect, it } from 'vitest'
import { newLearner } from './learner.ts'
import { expectedMs, recordSkip, skipRule } from './skip.ts'
import { CURRICULUM, ctxAt } from './fixture.test-util.ts'

describe('skipping', () => {
  it('is free by default', () => {
    expect(skipRule(0, 60_000, 1, 50)).toEqual({ offered: true, afterMs: 0 })
  })

  it('waits longer for long problems and allows only a few skips under a limit', () => {
    const short = skipRule(1, 10_000, 1, 0)
    const long = skipRule(1, 60_000, 1, 0)
    expect(short.afterMs).toBeLessThan(long.afterMs)
    expect(skipRule(2, 60_000, 1, 0).afterMs).toBeGreaterThan(long.afterMs)
    // "some": one skip, then one more every four problems.
    expect(skipRule(1, 10_000, 3, 1).offered).toBe(false)
    expect(skipRule(1, 10_000, 4, 1).offered).toBe(true)
    expect(skipRule(3, 10_000, 40, 0).offered).toBe(false)
  })

  it('estimates longer times for higher levels', () => {
    const curriculum = CURRICULUM
    const [generator] = [...curriculum.generators.keys()]
    expect(expectedMs(curriculum, generator!, 2)).toBeGreaterThanOrEqual(
      expectedMs(curriculum, generator!, 0),
    )
    expect(expectedMs(curriculum, 'unknown', 0)).toBe(30_000)
  })

  it('moves only the skip rate', () => {
    const learner = newLearner(CURRICULUM, ctxAt())
    const after = recordSkip(learner)
    expect(after.traits.skip).toBeGreaterThan(0)
    expect(after.skills).toBe(learner.skills)
  })
})
