import { describe, expect, it } from 'vitest'
import * as E from './expr.ts'
import { toLatex, toText, variablesOf, type Expr } from './expr.ts'
import { NOTATION } from './notation.ts'
import { evaluateFloat } from './evaluate.ts'
import { equivalent } from './evaluate.ts'
import { rat } from './rational.ts'
import { replaceVariable, substitute } from './simplify.ts'
import * as UP from './upoly.ts'

const de = NOTATION['de-CH']
const en = NOTATION.en
const x = E.v('x')
const latex = (e: Expr) => toLatex(e, de)
const text = (e: Expr) => toText(e, en)

describe('Gymnasium notation nodes', () => {
  it('writes n-th roots; the square root stays the function sqrt', () => {
    expect(latex(E.root(3, E.num(8)))).toBe('\\sqrt[3]{8}')
    expect(text(E.root(3, E.num(8)))).toBe('³√8')
    expect(text(E.root(4, E.add(x, E.num(1))))).toBe('⁴√(x + 1)')
    expect(E.root(2, x)).toEqual(E.fn('sqrt', x))
    expect(latex(E.mul(E.num(2), E.root(3, x)))).toBe('2\\sqrt[3]{x}')
  })

  it('writes logarithms with the base, brackets only around a compound argument', () => {
    expect(latex(E.log(2, E.num(32)))).toBe('\\log_{2} 32')
    expect(latex(E.log(2, E.add(x, E.num(1))))).toBe('\\log_{2}\\left(x + 1\\right)')
    expect(latex(E.log(10, E.num(1000)))).toBe('\\log 1000')
    expect(latex(E.log(E.EULER, x))).toBe('\\ln x')
    expect(latex(E.log(E.frac(E.num(1), E.num(2)), x))).toBe('\\log_{\\frac{1}{2}} x')
    expect(text(E.log(2, E.num(32)))).toBe('log₂ 32')
    expect(text(E.log(E.v('b'), x))).toBe('log_b x')
    expect(latex(E.mul(E.num(3), E.log(2, x)))).toBe('3\\log_{2} x')
    expect(latex(E.pow(E.log(2, x), 2))).toBe('\\left(\\log_{2} x\\right)^{2}')
  })

  it('writes f(x), f′(x), f⁻¹(x) and trigonometric inverses', () => {
    expect(latex(E.apply('f', x))).toBe('f(x)')
    expect(latex(E.apply('f', E.num(-2), { primes: 1 }))).toBe("f'(-2)")
    expect(latex(E.apply('f', x, { primes: 2 }))).toBe("f''(x)")
    expect(latex(E.apply('f', x, { inverse: true }))).toBe('f^{-1}(x)')
    expect(latex(E.apply('F', E.frac(E.num(1), E.num(2))))).toBe('F\\left(\\frac{1}{2}\\right)')
    expect(latex(E.apply('sin', E.num(rat(1, 2)), { inverse: true }))).toBe('\\sin^{-1}(0.5)')
    expect(text(E.apply('f', x, { inverse: true }))).toBe('f⁻¹(x)')
    expect(latex(E.mul(E.num(2), E.apply('f', x)))).toBe('2f(x)')
    expect(variablesOf(E.apply('f', x))).toEqual(['x'])
  })

  it('writes degrees, and a function of an angle without brackets', () => {
    expect(latex(E.deg(35))).toBe('35^\\circ')
    expect(latex(E.fn('sin', E.deg(35)))).toBe('\\sin 35^\\circ')
    expect(text(E.fn('cos', E.deg(60)))).toBe('cos 60°')
    expect(evaluateFloat(E.fn('sin', E.deg(30)), {})).toBeCloseTo(0.5)
  })

  it('writes Greek letters as commands, and a function of one letter without brackets', () => {
    const alpha = E.v('α')
    expect(latex(alpha)).toBe('\\alpha')
    expect(text(alpha)).toBe('α')
    expect(latex(E.fn('sin', alpha))).toBe('\\sin \\alpha')
    expect(latex(E.fn('ln', x))).toBe('\\ln x')
    // Plain text keeps the brackets; a compound argument keeps them everywhere.
    expect(text(E.fn('sin', x))).toBe('sin(x)')
    expect(latex(E.fn('sin', E.mul(E.num(2), x)))).toBe('\\sin\\left(2x\\right)')
    // As a power base the unbracketed function is bracketed; after a number it is a factor.
    expect(latex(E.pow(E.fn('sin', x), 2))).toBe('\\left(\\sin x\\right)^{2}')
    expect(latex(E.mul(E.num(2), E.fn('cos', alpha)))).toBe('2\\cos \\alpha')
    expect(latex(E.mul(E.num(2), alpha, x))).toBe('2\\alpha x')
    // An index after `_` is kept as written, after the Greek command.
    expect(latex(E.v('β_1'))).toBe('\\beta_1')
    expect(latex(E.v('x_{12}'))).toBe('x_{12}')
    expect(latex(E.dotted(E.num(6), E.v('A_1')))).toBe('6 \\cdot A_1')
  })

  it('writes integrals, the bracket [F] and limits', () => {
    const f = E.add(E.pow(x, 2), E.num(1))
    expect(latex(E.integral(f, 'x', E.num(0), E.num(2)))).toBe(
      '\\int_{0}^{2} \\left(x^{2} + 1\\right) \\, \\mathrm{d}x',
    )
    expect(latex(E.integral(E.pow(x, 2)))).toBe('\\int x^{2} \\, \\mathrm{d}x')
    expect(latex(E.integral(E.neg(x)))).toBe('\\int \\left(-x\\right) \\, \\mathrm{d}x')
    expect(text(E.integral(E.pow(x, 2), 'x', E.num(0), E.num(1)))).toBe('∫_0^1 x² dx')
    expect(latex(E.evalAt(E.pow(x, 3), E.num(1), E.num(2)))).toBe('\\left[ x^{3} \\right]_{1}^{2}')
    expect(latex(E.limit(f, 'x', E.num(2)))).toBe('\\lim_{x \\to 2} \\left(x^{2} + 1\\right)')
    expect(latex(E.limit(E.frac(E.num(1), x), 'x', E.num(0), 'left'))).toBe(
      '\\lim_{x \\to 0^{-}} \\frac{1}{x}',
    )
    expect(latex(E.limit(x, 'x', E.neg(E.INF)))).toBe('\\lim_{x \\to -\\infty} x')
    expect(variablesOf(E.integral(E.mul(E.v('a'), x)))).toEqual(['a'])
    expect(variablesOf(E.limit(x, 'x', E.v('a')))).toEqual(['a'])
  })

  it('writes sets, relation chains and the answer box', () => {
    expect(latex(E.set(E.num(-1), E.num(3)))).toBe('\\{-1;\\ 3\\}')
    expect(latex(E.set())).toBe('\\{\\,\\}')
    expect(text(E.set(E.num(2)))).toBe('{2}')
    expect(latex(E.rel(x, '≈', E.num(rat(141, 100)), '<', E.num(2)))).toBe('x \\approx 1.41 < 2')
    expect(latex(E.chain('=', E.v('a'), E.num(2), E.num(2)))).toBe('a = 2 = 2')
    expect(latex(E.rel(x, '≤', E.num(3), '≠', E.num(1)))).toBe('x \\le 3 \\neq 1')
    expect(text(E.rel(x, '≥', E.num(0)))).toBe('x ≥ 0')
    expect(latex(E.pow(E.num(2), E.BOX))).toBe('2^{\\square}')
    expect(text(E.mul(E.num(3), E.BOX))).toBe('3□')
    expect(latex(E.dotted(E.pow(E.v('a'), 3), E.pow(E.v('a'), 4)))).toBe('a^{3} \\cdot a^{4}')
  })

  it('substitutes into the free letters only', () => {
    const i = E.integral(E.mul(E.v('a'), x), 'x', E.num(0), E.v('b'))
    expect(substitute(i, { x: rat(5), a: rat(2), b: rat(3) })).toEqual(
      E.integral(E.mul(E.num(2), x), 'x', E.num(0), E.num(3)),
    )
    expect(replaceVariable(E.apply('f', x), 'x', E.group(E.num(-2)))).toEqual(
      E.apply('f', E.group(E.num(-2))),
    )
  })

  it('evaluates roots and logarithms numerically', () => {
    expect(equivalent(E.root(3, x), E.pow(x, E.frac(E.num(1), E.num(3))))).toBe(true)
    expect(equivalent(E.log(2, x), E.frac(E.fn('ln', x), E.fn('ln', E.num(2))))).toBe(true)
  })
})

describe('sum and term', () => {
  it('leaves out missing parts', () => {
    expect(E.sum([])).toEqual(E.num(0))
    expect(E.sum([undefined, x])).toEqual(x)
    expect(latex(E.sum([E.term(3, x), E.term(-1), E.term(0, x)]))).toBe('3x - 1')
  })

  it('writes k · base as school does', () => {
    expect(E.term(0, x)).toBeUndefined()
    expect(E.term(1, x)).toEqual(x)
    expect(E.term(-1, x)).toEqual(E.neg(x))
    expect(latex(E.term(rat(-3, 4), E.pow(x, 2))!)).toBe('-\\frac{3}{4} \\cdot x^{2}')
    expect(latex(E.term(rat(3, 4), E.pow(x, 2), { over: true })!)).toBe('\\frac{3x^{2}}{4}')
    expect(latex(E.term(rat(1, 4), x, { over: true })!)).toBe('\\frac{x}{4}')
    expect(E.term(2, E.mul(x, E.v('y')))).toEqual(E.mul(E.num(2), x, E.v('y')))
    expect(E.term(-2)).toEqual(E.num(-2))
    expect(E.term(rat(1, 2))).toEqual(E.frac(E.num(1), E.num(2)))
  })
})

describe('UP: dense polynomials, lowest power first', () => {
  const p = UP.of(-4, 0, 1) // x² − 4

  it('computes values, sums, products, derivatives and antiderivatives', () => {
    expect(UP.at(p, 3)).toEqual(rat(5))
    expect(UP.degree(p)).toBe(2)
    expect(UP.degree([])).toBe(-1)
    expect(UP.add(p, UP.of(4, 0, -1))).toEqual([])
    expect(UP.mul(UP.of(-2, 1), UP.of(2, 1))).toEqual(p)
    expect(UP.diff(p)).toEqual(UP.of(0, 2))
    expect(UP.anti(UP.of(0, 2))).toEqual(UP.of(0, 0, 1))
    expect(UP.integrate(UP.of(0, 0, 3), 0, 2)).toEqual(rat(8))
    expect(UP.fromRoots(2, [1, -1])).toEqual(UP.of(-2, 0, 2))
    expect(UP.fromHighest([1, 0, -4])).toEqual(p)
    expect(UP.scale(p, rat(1, 2))).toEqual(UP.of(-2, 0, rat(1, 2)))
  })

  it('writes the polynomial and its value at a number', () => {
    expect(latex(UP.toExpr(p))).toBe('x^{2} - 4')
    expect(latex(UP.toExpr(UP.of(0, rat(-1, 2), rat(1, 3))))).toBe(
      '\\frac{x^{2}}{3} - \\frac{x}{2}',
    )
    expect(latex(UP.toExpr(UP.of(0, 0, rat(1, 2)), { fractionFactor: true }))).toBe(
      '\\frac{1}{2} \\cdot x^{2}',
    )
    expect(latex(UP.toExpr(UP.of(1, 1), { variable: 't' }))).toBe('t + 1')
    expect(latex(UP.toExpr([]))).toBe('0')
    expect(latex(UP.atExpr(UP.of(-3, 0, 3), 2))).toBe('3 \\cdot 2^{2} - 3')
    expect(latex(UP.atExpr(UP.of(0, 4, 2), -1))).toBe(
      '2 \\cdot \\left(-1\\right)^{2} + 4 \\cdot \\left(-1\\right)',
    )
  })

  it('reads a polynomial back from an expression', () => {
    expect(UP.fromExpr(E.add(E.pow(x, 2), E.num(-4)))).toEqual(p)
    expect(UP.fromExpr(E.v('y'))).toBeUndefined()
  })
})
