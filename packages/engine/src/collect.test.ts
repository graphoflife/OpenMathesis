import { describe, expect, it } from 'vitest'
import { createRng } from '@openmathesis/core'
import { collectAfterRound, COLLECT, EMPTY_COLLECTION, type CollectState } from './collect.ts'

const POOL = ['basis/star', 'basis/heart', 'basis/moon']
const round = (attempts: number, day = 1, persisted = 0, mastered = 0) => ({
  attempts,
  persisted,
  mastered,
  day,
})

describe('collectAfterRound', () => {
  it('gives the first sticker after the first real round', () => {
    const rng = createRng('c')
    expect(collectAfterRound(EMPTY_COLLECTION, round(3), POOL, rng).found).toBeUndefined()
    const out = collectAfterRound(EMPTY_COLLECTION, round(COLLECT.firstAfterAttempts), POOL, rng)
    expect(POOL).toContain(out.found)
    expect(out.state.owned).toEqual([out.found])
    expect(out.state.points).toBe(0)
  })

  it('counts effort and persistence, not only success', () => {
    const rng = createRng('c')
    const start: CollectState = { points: 0, threshold: 30, owned: ['basis/star'], lastDay: 1 }
    // 10 problems, 5 of them on the second try, on a new day: 10 + 10 + 4 = 24.
    const a = collectAfterRound(start, round(10, 2, 5), POOL, rng)
    expect(a.found).toBeUndefined()
    expect(a.state.points).toBe(24)
    const b = collectAfterRound(a.state, round(6, 2), POOL, rng)
    expect(b.found).toBeDefined()
    expect(b.state.points).toBe(0)
    expect(b.state.threshold).toBeGreaterThanOrEqual(COLLECT.thresholdMin)
    expect(b.state.threshold).toBeLessThanOrEqual(COLLECT.thresholdMax)
  })

  it('never gives a sticker twice and keeps the effort when all are found', () => {
    const rng = createRng('d')
    let state: CollectState = EMPTY_COLLECTION
    const found: string[] = []
    for (let i = 0; i < 40; i++) {
      const out = collectAfterRound(state, round(20, i), POOL, rng)
      if (out.found) found.push(out.found)
      state = out.state
    }
    expect([...found].sort()).toEqual([...POOL].sort())
    expect(state.points).toBeGreaterThan(100)
  })

  it('a round without answers changes nothing', () => {
    const out = collectAfterRound(EMPTY_COLLECTION, round(0), POOL, createRng('e'))
    expect(out.state).toBe(EMPTY_COLLECTION)
  })
})
