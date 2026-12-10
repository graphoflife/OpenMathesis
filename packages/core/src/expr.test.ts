import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  add,
  divide,
  eq,
  frac,
  group,
  mixed,
  mul,
  neg,
  num,
  PI,
  pow,
  sub,
  toLatex,
  toText,
  v,
  type Expr,
} from './expr.ts'
import { NOTATION } from './notation.ts'
import { parseEquation, parseExpr } from './parse.ts'
import { equivalent } from './evaluate.ts'
import { hasNegativeExponent, hasPowerForm, isCollected, isScientific } from './form.ts'
import { evaluate, solveLinear, toPoly } from './poly.ts'
import { rat } from './rational.ts'

const de = NOTATION['de-CH']
const fr = NOTATION['fr-CH']

function parsed(text: string): Expr {
  const result = parseExpr(text)
  if (!result.ok) throw new Error(`could not parse ${text}: ${result.error}`)
  return result.value
}

describe('parseExpr', () => {
  it('reads plain text the way students type it', () => {
    expect(parsed('3x + 5')).toEqual(add(mul(num(3), v('x')), num(5)))
    expect(parsed('2,5')).toEqual(num(rat(5, 2)))
    expect(parsed('12 : 3')).toEqual(divide(num(12), num(3)))
    expect(parsed('1/4')).toEqual(frac(num(1), num(4)))
    expect(parsed('x^2 - 3')).toEqual(add(pow(v('x'), 2), neg(num(3))))
    expect(parsed('3(x+1)')).toEqual(mul(num(3), group(add(v('x'), num(1)))))
    expect(parsed('2·3a')).toEqual(mul(num(2), num(3), v('a')))
    expect(parsed('x²')).toEqual(pow(v('x'), 2))
    expect(parsed('12’345 + 1')).toEqual(add(num(12345), num(1)))
    expect(parsed('12 345,5')).toEqual(num(rat(24691, 2)))
    expect(parseExpr("1'23").ok).toBe(false)
  })

  it('reads the LaTeX that MathLive produces', () => {
    expect(parsed('\\frac{1}{4}+\\frac{1}{6}')).toEqual(
      add(frac(num(1), num(4)), frac(num(1), num(6))),
    )
    expect(parsed('3\\cdot x')).toEqual(mul(num(3), v('x')))
    expect(parsed('x^{2}')).toEqual(pow(v('x'), 2))
    expect(parsed('3{,}5')).toEqual(num(rat(7, 2)))
    expect(parsed('\\left(x+1\\right)')).toEqual(group(add(v('x'), num(1))))
    expect(parsed('2\\frac{3}{4}')).toEqual(mixed(2, 3, 4))
    expect(parsed('2\\frac{x}{4}')).toEqual(mul(num(2), frac(v('x'), num(4))))
    expect(parsed('12\\div 4')).toEqual(divide(num(12), num(4)))
  })

  it('gives minus the school precedence', () => {
    expect(evaluate(parsed('-3^2'))).toEqual(rat(-9))
    expect(evaluate(parsed('(-3)^2'))).toEqual(rat(9))
    expect(evaluate(parsed('5 - -2'))).toEqual(rat(7))
    expect(evaluate(parsed('4 · -2'))).toEqual(rat(-8))
    expect(evaluate(parsed('2^-1'))).toEqual(rat(1, 2))
    expect(evaluate(parsed('12 : 3 · 2'))).toEqual(rat(8))
  })

  it('rejects what is not an expression', () => {
    for (const text of ['', '3 +', '(x', 'x)', '3 ++ ', '\\sqrt', '1 = 2', '#']) {
      expect(parseExpr(text).ok, text).toBe(false)
    }
  })

  it('parses equations', () => {
    const result = parseEquation('3x + 5 = 2x - 4')
    expect(result.ok).toBe(true)
    if (result.ok) expect(solveLinear(result.value)).toEqual({ variable: 'x', value: rat(-9) })
    expect(parseEquation('3x').ok).toBe(false)
  })
})

describe('toLatex and toText', () => {
  it('writes school notation per locale', () => {
    expect(toLatex(add(frac(num(1), num(4)), frac(num(1), num(6))), de)).toBe(
      '\\frac{1}{4} + \\frac{1}{6}',
    )
    expect(toLatex(num(rat(7, 2)), fr)).toBe('3{,}5')
    expect(toText(num(rat(7, 2)), fr)).toBe('3,5')
    expect(toText(divide(num(12), num(4)), de)).toBe('12 : 4')
    expect(toText(mul(num(3), v('x')), de)).toBe('3x')
    expect(toText(mul(num(3), num(4)), de)).toBe('3 · 4')
    expect(toText(mul(num(3), num(4)), NOTATION.en)).toBe('3 × 4')
    expect(toText(sub(pow(v('x'), 2), num(3)), de)).toBe('x² − 3')
    expect(toText(pow(group(neg(num(3))), 2), de)).toBe('(−3)²')
    expect(toText(neg(pow(num(3), 2)), de)).toBe('−3²')
    expect(toText(add(num(5), neg(group(neg(num(8))))), de)).toBe('5 − (−8)')
    // Products as the theory notes write them.
    expect(toText(neg(mul(num(3), v('a'))), de)).toBe('−3a')
    expect(toLatex(neg(mul(num(3), v('a'))), de)).toBe('-3a')
    // A control word before a letter keeps a space, or KaTeX reads \\pit.
    expect(toLatex(mul(num(2), PI, v('t')), de)).toBe('2\\pi t')
    expect(toText(neg(mul(num(-3), v('a'))), de)).toBe('−(−3a)')
    expect(toText(mul(num(2), group(neg(num(8)))), de)).toBe('2 · (−8)')
    expect(toText(mul(num(2), num(-8)), de)).toBe('2 · (−8)')
    expect(toText(mul(num(2), group(add(v('x'), num(1)))), de)).toBe('2(x + 1)')
    const xm3 = group(add(v('x'), num(-3)))
    const xp5 = group(add(v('x'), num(5)))
    expect(toText(mul(xm3, xp5), de)).toBe('(x − 3)(x + 5)')
    expect(toLatex(mul(xm3, xp5), de)).toBe('\\left(x - 3\\right)\\left(x + 5\\right)')
    expect(toText(mul(xp5, v('x')), de)).toBe('(x + 5) · x')
    expect(toText(mul(group(neg(num(3))), xp5), de)).toBe('(−3) · (x + 5)')
    expect(toText(mul(v('a'), v('a')), de)).toBe('a · a')
    expect(toText(mul(v('U'), v('I')), de)).toBe('U · I')
    expect(toText(mul(num(2), v('U')), de)).toBe('2U')
    expect(toText(mul(v('a'), v('b')), de)).toBe('ab')
    expect(toText(mul(num(2), v('x')), NOTATION.en)).toBe('2x')
    expect(toText(mul(num(2), v('x'), v('x')), NOTATION.en)).toBe('2x · x')
    expect(toLatex(mul(v('x'), num(3)), NOTATION.en)).toBe('x \\cdot 3')
    expect(toLatex(eq(add(mul(num(3), v('x')), num(5)), num(11)), de)).toBe('3x + 5 = 11')
    expect(toText(mixed(2, 3, 4), de)).toBe('2 3/4')
  })

  it('round-trips through the parser', () => {
    const leaf: fc.Arbitrary<Expr> = fc.oneof(
      fc.integer({ min: 0, max: 99 }).map((n) => num(n)),
      fc.constantFrom('x', 'y', 'a').map(v),
    )
    const tree = fc.letrec<{ e: Expr }>((tie) => ({
      e: fc.oneof(
        { depthSize: 'small' },
        leaf,
        fc.tuple(tie('e'), tie('e')).map(([a, b]) => add(a, b)),
        fc.tuple(tie('e'), tie('e')).map(([a, b]) => mul(a, b)),
        fc.tuple(tie('e'), tie('e')).map(([a, b]) => frac(a, b)),
        tie('e').map((a) => neg(a)),
        fc.tuple(tie('e'), fc.integer({ min: 2, max: 3 })).map(([a, k]) => pow(a, k)),
      ),
    })).e
    fc.assert(
      fc.property(tree, (e) => {
        for (const render of [(x: Expr) => toText(x, de), (x: Expr) => toLatex(x, fr)]) {
          const back = parseExpr(render(e))
          expect(back.ok).toBe(true)
          if (back.ok) {
            const p1 = toPoly(e)
            if (p1) expect(equivalent(back.value, e)).toBe(true)
          }
        }
      }),
      { numRuns: 300 },
    )
  })
})

describe('equivalence', () => {
  it('decides polynomial identities exactly', () => {
    expect(equivalent(parsed('3x + 5 - x + 2y - 4'), parsed('2x + 2y + 1'))).toBe(true)
    expect(equivalent(parsed('(a+b)^2'), parsed('a^2 + 2ab + b^2'))).toBe(true)
    expect(equivalent(parsed('(a+b)^2'), parsed('a^2 + b^2'))).toBe(false)
    expect(equivalent(parsed('x/2'), parsed('0.5x'))).toBe(true)
    expect(equivalent(parsed('2·3a'), parsed('6a'))).toBe(true)
  })

  it('falls back to evaluation for variables in a denominator', () => {
    expect(equivalent(parsed('1/x + 1/x'), parsed('2/x'))).toBe(true)
    expect(equivalent(parsed('1/x + 1/y'), parsed('2/(x+y)'))).toBe(false)
  })
})

describe('isCollected', () => {
  it('accepts collected terms in any order', () => {
    for (const text of [
      '2x + 2y + 1',
      '1 + 2y + 2x',
      '-x',
      'x^2 - 3x',
      '6a',
      '7',
      'x/2 + 1',
      '3xy - y',
      // A fraction in brackets is one number, as plain text writes it.
      '-(1/4)',
      '-(3/4)x + 1',
    ])
      expect(isCollected(parsed(text)), text).toBe(true)
  })

  it('rejects terms that can still be combined', () => {
    for (const text of [
      '3x + 5 - x',
      '2·3a',
      'x·x',
      '2(x + 1)',
      '3 + 4',
      'x + 0',
      'xx',
      '(1 + 2)x',
    ])
      expect(isCollected(parsed(text)), text).toBe(false)
  })
})

describe('power forms', () => {
  it('compares powers with the expected form', () => {
    const same = (text: string, expected: string) => hasPowerForm(parsed(text), parsed(expected))
    expect(same('2^7', '2^7')).toBe(true)
    expect(same('a^7', 'a^7')).toBe(true)
    expect(same('-3x^2y', '-3yx^2')).toBe(true)
    expect(same('(1/2)^3', '(1/2)^3')).toBe(true)
    expect(same('10^0', '1')).toBe(true)
    expect(same('a^3 + a^5', 'a^5 + a^3')).toBe(true)
    expect(same('2/x^3', '2/x^3')).toBe(true)
    // Not one power per base, or not the expected one.
    expect(same('128', '2^7')).toBe(false)
    expect(same('a^3 a^4', 'a^7')).toBe(false)
    expect(same('a a^6', 'a^7')).toBe(false)
    expect(same('4^3', '2^6')).toBe(false)
    expect(same('(a^2)^3', 'a^6')).toBe(false)
    expect(same('(2x)^3', '8x^3')).toBe(false)
    expect(same('a^{-3}', '1/a^3')).toBe(false)
    expect(same('a^3 + a^3', '2a^3')).toBe(false)
    expect(same('a^2 + a^3', 'a^5')).toBe(false)
    // The expected value is not written with powers: any such form will do.
    expect(same('a^2', '(a + 1)(a - 1) + 1')).toBe(true)
  })

  it('recognizes scientific notation', () => {
    for (const text of ['4.8 * 10^7', '3.4 * 10^{-4}', '-2.5 * 10^3', '10^9', '1 * 10^5', '7'])
      expect(isScientific(parsed(text)), text).toBe(true)
    for (const text of ['48 * 10^6', '0.48 * 10^8', '48000000', '10^7 * 4.8', '4.8 * 2^7', '12'])
      expect(isScientific(parsed(text)), text).toBe(false)
  })

  it('finds negative exponents', () => {
    for (const text of ['a^{-3}', '10^(-2)', 'x^2 y^{-1}', '1/a^{-2}', '2^{1-3}'])
      expect(hasNegativeExponent(parsed(text)), text).toBe(true)
    for (const text of ['a^3', '1/a^3', '-a^2', '10^0', 'x^n'])
      expect(hasNegativeExponent(parsed(text)), text).toBe(false)
  })
})
