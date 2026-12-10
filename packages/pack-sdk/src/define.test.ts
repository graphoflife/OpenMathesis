import { describe, expect, it } from 'vitest'
import { createRng, rat } from '@openmathesis/core'
import { defineGenerator, SAMPLE_ATTEMPTS } from './define.ts'

const names = { 'de-CH': 'x', 'fr-CH': 'x', 'it-CH': 'x', en: 'x', rm: 'x' }

function sampling(fits: (n: number) => boolean) {
  let draws = 0
  const gen = defineGenerator({
    id: 'test.even',
    skill: 'num.even',
    levels: [{ b: 0, names }],
    candidate: (_level, rng) => {
      draws++
      return { n: rng.int(1, 9) }
    },
    fallback: () => ({ n: 4 }),
    check: (d) => (fits(d.n) ? [] : ['does not fit']),
    answer: (d) => ({ kind: 'number', value: rat(d.n) }),
    render: (_d, t) => ({ ...t.say('x'), input: { kind: 'number' } }),
    explain: () => [],
  })
  return { gen, draws: () => draws }
}

describe('sampling generators (phase 18 E)', () => {
  it('keep the first draw that passes check', () => {
    const { gen } = sampling((n) => n % 2 === 0)
    const level = gen.levels[0]!
    for (let s = 0; s < 20; s++) expect(gen.generate(level, createRng(s)).n % 2).toBe(0)
  })

  it('give the fallback after their attempts', () => {
    const { gen, draws } = sampling(() => false)
    expect(gen.generate(gen.levels[0]!, createRng(1))).toEqual({ n: 4 })
    expect(draws()).toBe(SAMPLE_ATTEMPTS)
    expect(gen.fallback?.(gen.levels[0]!)).toEqual({ n: 4 })
  })
})
