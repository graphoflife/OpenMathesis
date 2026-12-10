import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { toLatex, toText, type Expr } from './expr.ts'
import { NOTATION } from './notation.ts'
import { parseEquation, parseExpr } from './parse.ts'
import { equivalent } from './evaluate.ts'
import { isCollected } from './form.ts'
import { polyEquals, toPoly } from './poly.ts'
import { rat } from './rational.ts'
import {
  linearSolutions,
  polyToExpr,
  simplify,
  substitute,
  substituteEquation,
} from './simplify.ts'

const de = NOTATION['de-CH']

function expr(text: string): Expr {
  const parsed = parseExpr(text)
  if (!parsed.ok) throw new Error(`cannot parse ${text}: ${parsed.error}`)
  return parsed.value
}

function collected(text: string, decimals = false): string {
  const out = simplify(expr(text), { decimals })
  if (!out) throw new Error(`not a polynomial: ${text}`)
  return toText(out, de)
}

describe('simplify', () => {
  it('collects like terms in school order', () => {
    expect(collected('3x + 2 - x + 5')).toBe('2x + 7')
    expect(collected('2 + x^2 - 3x')).toBe('x² − 3x + 2')
    expect(collected('(x + 1)(x - 1)')).toBe('x² − 1')
    expect(collected('(a + b)^2')).toBe('a² + 2ab + b²')
    expect(collected('y + x + 1 + xy')).toBe('xy + x + y + 1')
    expect(collected('2·3a')).toBe('6a')
  })

  it('writes coefficients 1 and −1 without the number', () => {
    expect(collected('2x - x')).toBe('x')
    expect(collected('x - 2x')).toBe('−x')
    expect(collected('-a + 3 - 3')).toBe('−a')
  })

  it('gives 0 when everything cancels', () => {
    expect(collected('x - x')).toBe('0')
    expect(collected('3 - 3')).toBe('0')
  })

  it('computes numbers exactly', () => {
    expect(collected('3/4 + 1/6')).toBe('11/12')
    expect(toLatex(simplify(expr('-1/2 - 1/4'))!, de)).toBe('-\\frac{3}{4}')
    expect(collected('12 : 4')).toBe('3')
  })

  it('writes fractional coefficients as school fractions, or as decimals on request', () => {
    expect(toLatex(simplify(expr('x/2 + x/4'))!, de)).toBe('\\frac{3x}{4}')
    expect(toLatex(simplify(expr('x/2 - 1/3'))!, de)).toBe('\\frac{x}{2} - \\frac{1}{3}')
    expect(collected('0.5x + 0.25x', true)).toBe('0.75x')
    expect(toLatex(simplify(expr('0.5x + 1'), { decimals: true })!, NOTATION['fr-CH'])).toBe(
      '0{,}5x + 1',
    )
    // A coefficient without a finite decimal stays a fraction.
    expect(toLatex(simplify(expr('x/3'), { decimals: true })!, de)).toBe('\\frac{1}{3}x')
  })

  it('leaves what is not a polynomial', () => {
    expect(simplify(expr('1/x + 1/x'))).toBeUndefined()
    expect(simplify(expr('x^(1/2)'))).toBeUndefined()
    expect(simplify(expr('x / 0'))).toBeUndefined()
  })

  it('round-trips: same normal form, collected, and readable by the parser', () => {
    const terms = [
      '3x + 2 - x + 5',
      '(2a - 3b)(a + b) - a',
      'x/2 + x/3 - 7/6',
      '(x - 1)^3',
      '-(4y - 2)·3 + y^2',
      '5',
      '0',
    ]
    for (const text of terms) {
      const e = expr(text)
      const out = simplify(e)!
      expect(polyEquals(toPoly(out)!, toPoly(e)!), text).toBe(true)
      expect(isCollected(out), text).toBe(true)
      const again = parseExpr(toLatex(out, de))
      expect(again.ok && equivalent(again.value, e), text).toBe(true)
    }
  })

  it('agrees with the normal form on random polynomials', () => {
    const coefficient = fc
      .tuple(fc.integer({ min: -9, max: 9 }), fc.integer({ min: 1, max: 6 }))
      .map(([n, d]) => rat(n, d))
    const monomial = fc.constantFrom('', 'x', 'y', 'x^2', 'x*y', 'y^3')
    const poly = fc
      .array(fc.tuple(monomial, coefficient), { maxLength: 6 })
      .map((entries) => new Map(entries.filter(([, c]) => c.n !== 0)))
    fc.assert(
      fc.property(poly, fc.boolean(), (p, decimals) => {
        const e = polyToExpr(p, { decimals })
        return polyEquals(toPoly(e)!, p) && isCollected(e)
      }),
    )
  })
})

describe('substitute', () => {
  it('puts known values in for letters and keeps the others', () => {
    const e = substitute(expr('2a + b'), { a: rat(3) })
    expect(toPoly(e)).toEqual(toPoly(expr('6 + b')))
  })

  it('keeps the meaning of powers and products with negative values', () => {
    const values = { x: rat(-3) }
    expect(toPoly(substitute(expr('x^2'), values))).toEqual(toPoly(expr('9')))
    expect(toPoly(substitute(expr('-x^2'), values))).toEqual(toPoly(expr('-9')))
    expect(toPoly(substitute(expr('2x'), values))).toEqual(toPoly(expr('-6')))
  })

  it('works on both sides of an equation', () => {
    const parsed = parseEquation('a·x = a + 1')
    if (!parsed.ok) throw new Error('parse')
    const e = substituteEquation(parsed.value, { a: rat(2) })
    expect(linearSolutions(e)).toEqual({ kind: 'one', variable: 'x', value: rat(3, 2) })
  })
})

describe('linearSolutions', () => {
  const solve = (text: string) => {
    const parsed = parseEquation(text)
    if (!parsed.ok) throw new Error(`cannot parse ${text}`)
    return linearSolutions(parsed.value)
  }

  it('finds the one solution', () => {
    expect(solve('2x + 3 = 11')).toEqual({ kind: 'one', variable: 'x', value: rat(4) })
    expect(solve('3(y - 1) = y')).toEqual({ kind: 'one', variable: 'y', value: rat(3, 2) })
    expect(solve('x^2 - x^2 + x = 3')).toEqual({ kind: 'one', variable: 'x', value: rat(3) })
  })

  it('says when no number or every number fits', () => {
    expect(solve('x + 1 = x + 2')).toEqual({ kind: 'none', variable: 'x' })
    expect(solve('2(x + 1) = 2x + 2')).toEqual({ kind: 'all', variable: 'x' })
  })

  it('leaves other equations', () => {
    expect(solve('x^2 = 4')).toBeUndefined()
    expect(solve('x + y = 3')).toBeUndefined()
    expect(solve('3 + 4 = 7')).toBeUndefined()
    expect(solve('1/x = 2')).toBeUndefined()
  })
})
