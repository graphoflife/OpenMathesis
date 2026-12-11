import { describe, expect, it } from 'vitest'
import { R, rat } from '@openmathesis/core'
import { rotate, roundTo } from './helpers.ts'

describe('roundTo', () => {
  it('rounds to the given places as an exact rational', () => {
    expect(roundTo(2.345678, 2)).toEqual(rat(47, 20))
    expect(roundTo(Math.PI, 4)).toEqual(rat(31416, 10000))
    expect(roundTo(12.5, 0)).toEqual(rat(13))
    expect(roundTo(-0.004, 2)).toEqual(rat(0))
  })

  it('gives the same number as Math.round(x · 10^p) / 10^p', () => {
    for (const x of [0.1 + 0.2, 1 / 3, 2 / 3, 1234.5678, -7.25, 0.005]) {
      for (const p of [0, 1, 2, 4, 8]) {
        expect(R.toNumber(roundTo(x, p))).toBe(Math.round(x * 10 ** p) / 10 ** p + 0)
      }
    }
  })
})

describe('rotate', () => {
  it('rotates left by rot places', () => {
    expect(rotate(['a', 'b', 'c'], 0)).toEqual(['a', 'b', 'c'])
    expect(rotate(['a', 'b', 'c'], 1)).toEqual(['b', 'c', 'a'])
    expect(rotate(['a', 'b', 'c'], 5)).toEqual(['c', 'a', 'b'])
  })

  it('rotates right for a negative rot and keeps an empty list empty', () => {
    expect(rotate(['a', 'b', 'c'], -1)).toEqual(['c', 'a', 'b'])
    expect(rotate([], 2)).toEqual([])
  })

  it('does not change its input', () => {
    const items = [1, 2, 3] as const
    rotate(items, 1)
    expect(items).toEqual([1, 2, 3])
  })
})
