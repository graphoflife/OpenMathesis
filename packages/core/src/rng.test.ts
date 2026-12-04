import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { createRng, seedOf } from './rng.ts'

describe('createRng', () => {
  it('is deterministic for the same seed', () => {
    fc.assert(
      fc.property(fc.oneof(fc.string(), fc.integer()), (seed) => {
        const a = createRng(seed)
        const b = createRng(seed)
        for (let i = 0; i < 20; i++) expect(a.next()).toBe(b.next())
      }),
    )
  })

  it('pins the sequence so it never changes across releases', () => {
    // Problem instances are identified by seed; changing the algorithm would
    // change every stored instance. Update only with a migration.
    const rng = createRng(seedOf('frac.add.unlike', 2, 7))
    expect([rng.int(1, 100), rng.int(1, 100), rng.int(1, 100), rng.int(1, 100)]).toEqual(PINNED)
  })

  it('differs for different seeds', () => {
    const values = new Set<number>()
    for (let seed = 0; seed < 200; seed++) values.add(createRng(seed).next())
    expect(values.size).toBe(200)
  })

  it('keeps int() inside the inclusive range', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: -1000, max: 1000 }),
        fc.nat(500),
        fc.string(),
        (min, span, seed) => {
          const rng = createRng(seed)
          for (let i = 0; i < 20; i++) {
            const x = rng.int(min, min + span)
            expect(Number.isInteger(x)).toBe(true)
            expect(x).toBeGreaterThanOrEqual(min)
            expect(x).toBeLessThanOrEqual(min + span)
          }
        },
      ),
    )
  })

  it('hits every value of a small range roughly uniformly', () => {
    const rng = createRng('uniform')
    const counts = [0, 0, 0, 0, 0, 0]
    for (let i = 0; i < 60000; i++) counts[rng.int(0, 5)]!++
    for (const c of counts) expect(Math.abs(c - 10000)).toBeLessThan(500)
  })

  it('shuffles to a permutation and samples distinct elements', () => {
    fc.assert(
      fc.property(fc.array(fc.integer(), { maxLength: 30 }), fc.string(), (items, seed) => {
        const rng = createRng(seed)
        expect([...rng.shuffle(items)].sort()).toEqual([...items].sort())
        const unique = [...new Set(items)]
        const k = Math.floor(unique.length / 2)
        const picked = rng.sample(unique, k)
        expect(new Set(picked).size).toBe(k)
      }),
    )
  })

  it('respects weights', () => {
    const rng = createRng('weights')
    let a = 0
    for (let i = 0; i < 10000; i++)
      if (
        rng.weighted([
          ['a', 3],
          ['b', 1],
        ] as const) === 'a'
      )
        a++
    expect(a / 10000).toBeGreaterThan(0.72)
    expect(a / 10000).toBeLessThan(0.78)
    expect(
      rng.weighted([
        ['only', 1],
        ['never', 0],
      ] as const),
    ).toBe('only')
  })

  it('rejects invalid ranges', () => {
    const rng = createRng(1)
    expect(() => rng.int(5, 4)).toThrow(RangeError)
    expect(() => rng.int(0.5, 4)).toThrow(RangeError)
    expect(() => rng.pick([])).toThrow(RangeError)
  })
})

const PINNED = [23, 6, 74, 85]
