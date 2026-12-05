import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  add,
  compare,
  decimalPlaces,
  div,
  eq,
  gcd,
  inv,
  isRational,
  lcm,
  mul,
  neg,
  pow,
  rat,
  sub,
  toMixed,
  ZERO,
  ONE,
  type Rational,
} from './rational.ts'

const small = fc.integer({ min: -2000, max: 2000 })
const nonZero = small.filter((x) => x !== 0)
const rational: fc.Arbitrary<Rational> = fc.tuple(small, nonZero).map(([n, d]) => rat(n, d))
const nonZeroRational = rational.filter((r) => r.n !== 0)

describe('rat', () => {
  it('normalizes sign and common factors', () => {
    expect(rat(6, -8)).toEqual({ n: -3, d: 4 })
    expect(rat(0, -5)).toEqual({ n: 0, d: 1 })
    expect(Object.is(rat(0, -5).n, 0)).toBe(true)
    expect(() => rat(1, 0)).toThrow(RangeError)
    expect(() => rat(1.5, 2)).toThrow(RangeError)
  })

  it('always produces a normalized value', () => {
    fc.assert(fc.property(rational, (r) => isRational(r)))
  })

  it('does not take an expression node with n and d for a rational', () => {
    expect(isRational({ t: 'mixed', whole: 1, n: 3, d: 8 })).toBe(false)
  })
})

describe('arithmetic', () => {
  it('is a field on the generated values', () => {
    fc.assert(
      fc.property(rational, rational, rational, (a, b, c) => {
        expect(add(a, b)).toEqual(add(b, a))
        expect(add(add(a, b), c)).toEqual(add(a, add(b, c)))
        expect(mul(a, b)).toEqual(mul(b, a))
        expect(mul(a, add(b, c))).toEqual(add(mul(a, b), mul(a, c)))
        expect(sub(a, a)).toEqual(ZERO)
        expect(add(a, neg(a))).toEqual(ZERO)
      }),
    )
  })

  it('divides exactly', () => {
    fc.assert(
      fc.property(rational, nonZeroRational, (a, b) => {
        expect(mul(div(a, b), b)).toEqual(a)
        expect(mul(b, inv(b))).toEqual(ONE)
      }),
    )
    expect(() => inv(ZERO)).toThrow(RangeError)
  })

  it('computes known values', () => {
    expect(add(rat(1, 4), rat(1, 6))).toEqual(rat(5, 12))
    expect(sub(rat(3, 4), rat(5, 6))).toEqual(rat(-1, 12))
    expect(pow(rat(-2, 3), 3)).toEqual(rat(-8, 27))
    expect(pow(rat(2), -2)).toEqual(rat(1, 4))
    expect(pow(rat(5), 0)).toEqual(ONE)
  })

  it('compares consistently with subtraction', () => {
    fc.assert(
      fc.property(rational, rational, (a, b) => {
        expect(compare(a, b)).toBe(-compare(b, a) || 0)
        expect(compare(a, b) === 0).toBe(eq(a, b))
      }),
    )
  })

  it('throws instead of overflowing', () => {
    const big = rat(2 ** 40)
    expect(() => mul(big, big)).toThrow(RangeError)
  })
})

describe('gcd and lcm', () => {
  it('satisfies gcd · lcm = |a · b|', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10000 }),
        fc.integer({ min: 1, max: 10000 }),
        (a, b) => {
          expect(gcd(a, b) * lcm(a, b)).toBe(a * b)
          expect(a % gcd(a, b)).toBe(0)
          expect(lcm(a, b) % b).toBe(0)
        },
      ),
    )
    expect(gcd(0, 0)).toBe(0)
    expect(lcm(0, 4)).toBe(0)
    expect(lcm(4, 6)).toBe(12)
  })
})

describe('forms', () => {
  it('splits mixed numbers', () => {
    expect(toMixed(rat(7, 4))).toEqual({ sign: 1, whole: 1, n: 3, d: 4 })
    expect(toMixed(rat(-7, 4))).toEqual({ sign: -1, whole: 1, n: 3, d: 4 })
    expect(toMixed(rat(8, 4))).toEqual({ sign: 1, whole: 2, n: 0, d: 1 })
  })

  it('finds decimal places of terminating fractions', () => {
    expect(decimalPlaces(rat(3, 8))).toBe(3)
    expect(decimalPlaces(rat(7, 20))).toBe(2)
    expect(decimalPlaces(rat(5))).toBe(0)
    expect(decimalPlaces(rat(1, 3))).toBeUndefined()
  })
})
