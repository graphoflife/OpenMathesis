/**
 * Calculus on expression trees (phase 11): derivatives by the usual rules,
 * antiderivatives checked by differentiating the student's answer, and a tidy
 * step that makes a computed derivative readable. Deterministic and pure; the
 * checks compare with `equivalent`, which falls back to a numeric comparison
 * for functions (poly.ts).
 */
import { EULER, fn, mapChildren, num, variablesOf, type Expr } from './expr.ts'
import { equivalent } from './evaluate.ts'
import { toPoly } from './poly.ts'
import * as R from './rational.ts'
import { polyToExpr } from './simplify.ts'

const ZERO = num(0)
const ONE = num(1)

const dependsOn = (e: Expr, x: string): boolean => variablesOf(e).includes(x)

/** The derivative of `e` with respect to `x`, tidied (`tidy`). */
export function derivative(e: Expr, x: string): Expr {
  return tidy(raw(e, x))
}

/** Derivative by the rules, without tidying. */
function raw(e: Expr, x: string): Expr {
  switch (e.t) {
    case 'num':
    case 'mixed':
    case 'const':
      return ZERO
    case 'var':
      return e.name === x ? ONE : ZERO
    case 'group':
      return raw(e.arg, x)
    case 'neg':
      return { t: 'neg', arg: raw(e.arg, x) }
    case 'add':
      return { t: 'add', args: e.args.map((arg) => raw(arg, x)) }
    case 'mul':
      // (abc)' = a'bc + ab'c + abc'
      return {
        t: 'add',
        args: e.args.map((_, i) => ({
          t: 'mul' as const,
          args: e.args.map((arg, j) => (i === j ? raw(arg, x) : arg)),
        })),
      }
    case 'div': {
      if (!dependsOn(e.den, x)) return { t: 'div', num: raw(e.num, x), den: e.den }
      // (u/v)' = (u'v − uv') / v²
      return {
        t: 'div',
        num: {
          t: 'add',
          args: [
            { t: 'mul', args: [raw(e.num, x), e.den] },
            { t: 'neg', arg: { t: 'mul', args: [e.num, raw(e.den, x)] } },
          ],
        },
        den: { t: 'pow', base: e.den, exp: num(2) },
      }
    }
    case 'pow': {
      const u = e.base
      const v = e.exp
      if (!dependsOn(v, x)) {
        // (u^n)' = n·u^(n−1)·u'
        return {
          t: 'mul',
          args: [v, { t: 'pow', base: u, exp: { t: 'add', args: [v, num(-1)] } }, raw(u, x)],
        }
      }
      if (!dependsOn(u, x)) {
        // (a^v)' = a^v·ln(a)·v'
        return { t: 'mul', args: [e, lnOf(u), raw(v, x)] }
      }
      // (u^v)' = u^v·(v'·ln u + v·u'/u)
      return {
        t: 'mul',
        args: [
          e,
          {
            t: 'add',
            args: [
              { t: 'mul', args: [raw(v, x), lnOf(u)] },
              { t: 'div', num: { t: 'mul', args: [v, raw(u, x)] }, den: u },
            ],
          },
        ],
      }
    }
    case 'fn': {
      const u = e.arg
      const du = raw(u, x)
      const outer = ((): Expr => {
        switch (e.name) {
          case 'sin':
            return fn('cos', u)
          case 'cos':
            return { t: 'neg', arg: fn('sin', u) }
          case 'tan':
            return { t: 'div', num: ONE, den: { t: 'pow', base: fn('cos', u), exp: num(2) } }
          case 'arcsin':
            return { t: 'div', num: ONE, den: fn('sqrt', oneMinusSquare(u)) }
          case 'arccos':
            return { t: 'neg', arg: { t: 'div', num: ONE, den: fn('sqrt', oneMinusSquare(u)) } }
          case 'arctan':
            return {
              t: 'div',
              num: ONE,
              den: { t: 'add', args: [ONE, { t: 'pow', base: u, exp: num(2) }] },
            }
          case 'ln':
            return { t: 'div', num: ONE, den: u }
          case 'log':
            return { t: 'div', num: ONE, den: { t: 'mul', args: [u, fn('ln', num(10))] } }
          case 'sqrt':
            return { t: 'div', num: ONE, den: { t: 'mul', args: [num(2), fn('sqrt', u)] } }
          case 'abs':
            return { t: 'div', num: u, den: fn('abs', u) }
        }
      })()
      return { t: 'mul', args: [outer, du] }
    }
    case 'root':
      // ⁿ√u = u^(1/n)
      return raw({ t: 'pow', base: e.arg, exp: { t: 'div', num: ONE, den: num(e.index) } }, x)
    case 'log':
      // log_b u = ln u / ln b
      return raw({ t: 'div', num: fn('ln', e.arg), den: lnOf(e.base) }, x)
    default:
      throw new RangeError(`no derivative of ${e.t}`)
  }
}

const lnOf = (a: Expr): Expr => (a.t === 'const' && a.name === 'e' ? ONE : fn('ln', a))
const oneMinusSquare = (u: Expr): Expr => ({
  t: 'add',
  args: [ONE, { t: 'neg', arg: { t: 'pow', base: u, exp: num(2) } }],
})

const isZero = (e: Expr): boolean => e.t === 'num' && e.v.n === 0
const isOne = (e: Expr): boolean => e.t === 'num' && e.v.n === 1 && e.v.d === 1

/**
 * A readable form: polynomials collected; otherwise zeros and ones dropped,
 * numbers in a product multiplied into one leading factor, double negations
 * removed, x¹ = x and x⁰ = 1. Not a normal form: answers are compared with
 * `equivalent`, never by shape.
 */
export function tidy(e: Expr): Expr {
  const poly = toPoly(e)
  if (poly) return polyToExpr(poly)
  return tidyNode(e)
}

function tidyNode(e: Expr): Expr {
  switch (e.t) {
    case 'num':
    case 'var':
    case 'const':
    case 'mixed':
      return e
    case 'group':
      return tidyNode(e.arg)
    case 'root':
    case 'log':
    case 'apply':
    case 'deg':
    case 'integral':
    case 'limit':
    case 'eval':
    case 'set':
    case 'rel':
    case 'box':
      return mapChildren(e, tidy)
    case 'fn':
      return { ...e, arg: tidy(e.arg) }
    case 'neg': {
      const arg = tidyNode(e.arg)
      if (arg.t === 'neg') return arg.arg
      if (arg.t === 'num') return num(R.neg(arg.v))
      return { t: 'neg', arg }
    }
    case 'add': {
      const args: Expr[] = []
      let constant = R.ZERO
      for (const a of e.args.map(tidyNode)) {
        for (const part of a.t === 'add' ? a.args : [a]) {
          if (part.t === 'num') constant = R.add(constant, part.v)
          else args.push(part)
        }
      }
      if (constant.n !== 0) args.push(num(constant))
      if (args.length === 0) return ZERO
      return args.length === 1 ? args[0]! : { t: 'add', args }
    }
    case 'mul': {
      let factor = R.ONE
      const args: Expr[] = []
      for (const a of e.args.map(tidyNode)) {
        let part = a
        if (part.t === 'neg') {
          factor = R.neg(factor)
          part = part.arg
        }
        for (const p of part.t === 'mul' ? part.args : [part]) {
          if (p.t === 'num') factor = R.mul(factor, p.v)
          else args.push(p)
        }
      }
      if (factor.n === 0) return ZERO
      if (args.length === 0) return num(factor)
      const body = args.length === 1 ? args[0]! : { t: 'mul' as const, args }
      if (R.eq(factor, R.ONE)) return body
      if (R.eq(factor, R.rat(-1))) return { t: 'neg', arg: body }
      const lead = num(R.abs(factor))
      const product: Expr = { t: 'mul', args: [lead, ...(body.t === 'mul' ? body.args : [body])] }
      return factor.n < 0 ? { t: 'neg', arg: product } : product
    }
    case 'div': {
      const n = tidyNode(e.num)
      const d = tidyNode(e.den)
      if (isZero(n)) return ZERO
      if (isOne(d)) return n
      if (d.t === 'num' && d.v.n !== 0) return tidyNode({ t: 'mul', args: [num(R.inv(d.v)), n] })
      return { t: 'div', num: n, den: d }
    }
    case 'pow': {
      const base = tidyNode(e.base)
      const exp = tidy(e.exp)
      if (isZero(exp)) return ONE
      if (isOne(exp)) return base
      if (base.t === 'num' && exp.t === 'num' && exp.v.d === 1 && Math.abs(exp.v.n) <= 12) {
        return num(R.pow(base.v, exp.v.n))
      }
      // A compound base keeps its brackets when written.
      const needsGroup =
        base.t === 'add' || base.t === 'mul' || base.t === 'neg' || base.t === 'div'
      return { t: 'pow', base: needsGroup ? { t: 'group', arg: base } : base, exp }
    }
  }
}

/**
 * True if `F` is an antiderivative of `f` with respect to `x`: F' = f. A
 * constant of integration ("+ C") passes, since its derivative is 0.
 */
export function isAntiderivative(F: Expr, f: Expr, x: string): boolean {
  return equivalent(derivative(F, x), f)
}

/** e^x as an expression. */
export const expOf = (arg: Expr): Expr => ({ t: 'pow', base: EULER, exp: arg })
