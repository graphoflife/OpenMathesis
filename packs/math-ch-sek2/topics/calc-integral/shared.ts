/**
 * The math data of calc.integral: bounds of a definite integral (v, v·π or
 * e^v), functions as plain JSON terms c·g(ax + b), exact values with e, ln and
 * π, and the choice rotation. Everything is written with core's expressions
 * (E.integral, E.evalAt, E.term, E.sum) and polynomials with UP.
 */
import {
  E,
  EULER,
  PI,
  R,
  lcm,
  rat,
  tidy,
  type Equation,
  type Expr,
  type Rational,
} from '@openmathesis/core'
import type { Said, Step, Toolkit } from '@openmathesis/pack-sdk'

const x = E.v('x')
export const fX = E.apply('f', x)
export const FX = E.apply('F', x)

/** A fraction coefficient over the body: x³/3, 2√x/3 (not ⅓x³). */
const OVER = { over: true } as const

/** An exact value as written in calculus: a whole number or a fraction (−26/3, not −8.67). */
export function ratExpr(value: Rational | number): Expr {
  const v = typeof value === 'number' ? rat(value) : value
  return v.d === 1 ? E.num(v.n) : E.fractionExpr(v)
}

export const result = (t: Toolkit, r: Said | Expr | Equation): Step =>
  t.say('common.result', { result: r })

// Integrals -------------------------------------------------------------------------------

/** A bound of a definite integral: v, v·π or e^v. */
export interface Bound {
  readonly u: 'n' | 'pi' | 'e'
  readonly v: Rational
}

export const nb = (v: number | Rational): Bound => ({
  u: 'n',
  v: typeof v === 'number' ? rat(v) : v,
})
export const pib = (n: number, d = 1): Bound => ({ u: 'pi', v: rat(n, d) })
export const eb = (v: number): Bound => ({ u: 'e', v: rat(v) })

export function boundExpr(b: Bound): Expr {
  switch (b.u) {
    case 'n':
      return E.num(b.v)
    case 'pi':
      return E.term(b.v, PI, OVER) ?? E.num(0)
    case 'e':
      return b.v.n === 0 ? E.num(1) : R.eq(b.v, R.ONE) ? EULER : E.pow(EULER, E.num(b.v))
  }
}

export function boundFloat(b: Bound): number {
  const v = R.toNumber(b.v)
  return b.u === 'n' ? v : b.u === 'pi' ? v * Math.PI : Math.exp(v)
}

/** ∫ from lo to hi of body d`v`. */
export const definite = (body: Expr, lo: Bound, hi: Bound, v = 'x'): Expr =>
  E.integral(body, v, boundExpr(lo), boundExpr(hi))

// Terms c·g(ax + b) ---------------------------------------------------------------------

/** pow: c·(ax + b)ⁿ (n ≠ −1); inv: c/(ax + b); exp: c·e^(ax + b); sin, cos: c·sin(ax + b). */
export type Kind = 'pow' | 'inv' | 'exp' | 'sin' | 'cos'

export interface Term {
  readonly k: Kind
  readonly c: Rational
  /** The exponent of a pow term. */
  readonly n?: Rational
  /** Inner function ax + b; a = 1, b = 0 when left out. */
  readonly a?: Rational
  readonly b?: Rational
}

export const aOf = (s: Term): Rational => s.a ?? R.ONE
const bOf = (s: Term): Rational => s.b ?? R.ZERO
export const nOf = (s: Term): Rational => s.n ?? R.ONE
export const plain = (s: Term): boolean => R.eq(aOf(s), R.ONE) && bOf(s).n === 0

export const powT = (c: number | Rational, n: number | Rational): Term => ({
  k: 'pow',
  c: typeof c === 'number' ? rat(c) : c,
  n: typeof n === 'number' ? rat(n) : n,
})
export const fnT = (k: Exclude<Kind, 'pow'>, c: number | Rational): Term => ({
  k,
  c: typeof c === 'number' ? rat(c) : c,
})

/** ax + b. */
export function innerExpr(s: Term): Expr {
  if (plain(s)) return x
  return tidy(E.add(E.mul(E.num(aOf(s)), x), E.num(bOf(s))))
}
const innerGroup = (s: Term): Expr => (plain(s) ? x : E.group(innerExpr(s)))

/** xᵐ for a rational m: √x for 1/2, x^(p/q) with a fraction. */
function powerBody(s: Term, m: Rational): Expr {
  if (R.eq(m, R.ONE)) return plain(s) ? x : innerExpr(s)
  if (plain(s) && R.eq(m, rat(1, 2))) return E.fn('sqrt', x)
  const exp = m.d === 1 ? E.num(m.n) : E.frac(E.num(m.n), E.num(m.d))
  return E.pow(innerGroup(s), exp)
}

/** k/body as a fraction (3/x², −1/√x). */
function over(k: Rational, body: Expr): Expr {
  const a = R.abs(k)
  const bottom = a.d === 1 ? body : E.mul(E.num(a.d), body)
  const out = E.frac(E.num(a.n), bottom)
  return k.n < 0 ? E.neg(out) : out
}

/** k·(ax + b)ᵐ with negative m written as a fraction. */
function powerTerm(s: Term, k: Rational, m: Rational): Expr {
  if (m.n === 0) return E.num(k)
  if (m.n < 0) return over(k, powerBody(s, R.neg(m)))
  return E.term(k, powerBody(s, m), OVER)!
}

/** The term as the integrand is written. */
export function termExpr(s: Term): Expr {
  switch (s.k) {
    case 'pow':
      return powerTerm(s, s.c, nOf(s))
    case 'inv':
      return over(s.c, innerExpr(s))
    case 'exp':
      return E.term(s.c, E.pow(EULER, innerExpr(s)), OVER)!
    case 'sin':
    case 'cos':
      return E.term(s.c, E.fn(s.k, innerExpr(s)), OVER)!
  }
}

/** The body of the antiderivative and the factor that a correct F has in front of it. */
export function antiParts(s: Term): { readonly k: Rational; readonly m?: Rational } {
  const a = aOf(s)
  switch (s.k) {
    case 'pow': {
      const m = R.add(nOf(s), R.ONE)
      return { k: R.div(s.c, R.mul(a, m)), m }
    }
    case 'sin':
      return { k: R.neg(R.div(s.c, a)) }
    default:
      return { k: R.div(s.c, a) }
  }
}

/** k times the antiderivative body of s (m: the new exponent for pow terms). */
export function antiWith(s: Term, k: Rational, m?: Rational): Expr {
  switch (s.k) {
    case 'pow':
      return powerTerm(s, k, m ?? R.add(nOf(s), R.ONE))
    case 'inv':
      return E.term(k, E.fn('ln', E.fn('abs', innerExpr(s))), OVER)!
    case 'exp':
      return E.term(k, E.pow(EULER, innerExpr(s)), OVER)!
    case 'sin':
      return E.term(k, E.fn('cos', innerExpr(s)), OVER)!
    case 'cos':
      return E.term(k, E.fn('sin', innerExpr(s)), OVER)!
  }
}

/** The antiderivative (C = 0) of one term. */
export const antiTerm = (s: Term): Expr => antiWith(s, antiParts(s).k)

export const fExpr = (terms: readonly Term[]): Expr => E.sum(terms.map(termExpr))
export const FExpr = (terms: readonly Term[]): Expr => E.sum(terms.map(antiTerm))

// Exact values ---------------------------------------------------------------------------

/**
 * A value r + Σ cᵢ·atomᵢ, atoms e^v ('e:v'), ln v ('ln:v'), π ('pi'); the
 * rational part under 'one'.
 */
export type Exact = Readonly<Record<string, Rational>>

export const exact = (r: Rational | number): Exact => ({
  one: typeof r === 'number' ? rat(r) : r,
})

function addX(...vs: readonly Exact[]): Exact {
  const out: Record<string, Rational> = {}
  for (const v of vs)
    for (const [key, c] of Object.entries(v)) out[key] = R.add(out[key] ?? R.ZERO, c)
  for (const key of Object.keys(out)) if (out[key]!.n === 0) delete out[key]
  return out
}

export function scaleX(k: Rational, v: Exact): Exact {
  const out: Record<string, Rational> = {}
  for (const [key, c] of Object.entries(v)) if (R.mul(k, c).n !== 0) out[key] = R.mul(k, c)
  return out
}

export const subX = (a: Exact, b: Exact): Exact => addX(a, scaleX(rat(-1), b))
export const negX = (a: Exact): Exact => scaleX(rat(-1), a)
export const isZeroX = (a: Exact): boolean => Object.keys(a).length === 0

function atomExpr(key: string): Expr {
  if (key === 'pi') return PI
  const [kind, v] = key.split(':') as [string, string]
  const [n, d] = v.split('/').map(Number) as [number, number | undefined]
  const value = rat(n, d ?? 1)
  if (kind === 'e') return R.eq(value, R.ONE) ? EULER : E.pow(EULER, E.num(value))
  return E.fn('ln', E.num(value))
}

const atomKey = (kind: 'e' | 'ln', v: Rational): string =>
  `${kind}:${v.n}${v.d === 1 ? '' : `/${v.d}`}`

/** Order: e-powers (high first), ln, π, the number last. */
function keyOrder(key: string): [number, number] {
  if (key === 'one') return [3, 0]
  if (key === 'pi') return [2, 0]
  const [kind, v] = key.split(':') as [string, string]
  const [n, d] = v.split('/').map(Number) as [number, number | undefined]
  return [kind === 'e' ? 0 : 1, kind === 'e' ? -n / (d ?? 1) : n / (d ?? 1)]
}

/** The value as an expression: (e² − 1)/2, 26/3, 8π/3, 2 ln 3. */
export function exactExpr(v: Exact): Expr {
  const keys = Object.keys(v).sort((a, b) => {
    const [x1, y1] = keyOrder(a)
    const [x2, y2] = keyOrder(b)
    return x1 - x2 || y1 - y2
  })
  if (keys.length === 0) return E.num(0)
  if (keys.length === 1 && keys[0] === 'one') return ratExpr(v['one']!)
  const d = keys.reduce((acc, k) => lcm(acc, v[k]!.d), 1)
  const parts = keys.map((k) => {
    const whole = R.mul(v[k]!, rat(d))
    return k === 'one' ? E.num(whole) : E.term(whole, atomExpr(k), OVER)!
  })
  const top = E.sum(parts)
  return d === 1 ? top : E.frac(top, E.num(d))
}

/** The rational value r of a bound written as a number (for a·v + b). */
const linAt = (s: Term, v: Rational): Rational => R.add(R.mul(aOf(s), v), bOf(s))

/** sin and cos at s·π for s a multiple of 1/2. */
function trigAt(name: 'sin' | 'cos', s: Rational): Rational | undefined {
  const twice = R.mul(s, rat(2))
  if (twice.d !== 1) return undefined
  const k = (((twice.n % 4) + 4) % 4) as 0 | 1 | 2 | 3
  const sin = [0, 1, 0, -1][k]!
  const cos = [1, 0, -1, 0][k]!
  return rat(name === 'sin' ? sin : cos)
}

/** e^w with w rational: an atom, or 1 for w = 0. */
const ePow = (k: Rational, w: Rational): Exact => (w.n === 0 ? exact(k) : { [atomKey('e', w)]: k })

/**
 * The exact value of k·G(ax + b) at a bound, where G is the antiderivative body of
 * s ('F') or the integrand itself ('f'); undefined when it is not exact here.
 */
function valueAt(s: Term, bound: Bound, which: 'F' | 'f', k?: Rational): Exact | undefined {
  const parts = antiParts(s)
  const factor = k ?? (which === 'F' ? parts.k : s.c)
  if (bound.u === 'n') {
    const u = linAt(s, bound.v)
    switch (s.k) {
      case 'pow': {
        const m = which === 'F' ? parts.m! : nOf(s)
        if (m.d !== 1) return undefined
        if (u.n === 0 && m.n < 0) return undefined
        return exact(R.mul(factor, R.pow(u, m.n)))
      }
      case 'inv':
        if (u.n === 0) return undefined
        if (which === 'f') return exact(R.div(factor, u))
        if (R.eq(R.abs(u), R.ONE)) return {}
        if (u.d !== 1) return undefined
        return { [atomKey('ln', R.abs(u))]: factor }
      case 'exp':
        return u.d === 1 ? ePow(factor, u) : undefined
      case 'sin':
      case 'cos': {
        if (u.n !== 0) return undefined
        const name = which === 'f' ? s.k : s.k === 'sin' ? 'cos' : 'sin'
        return exact(R.mul(factor, trigAt(name, R.ZERO)!))
      }
    }
  }
  if (bound.u === 'pi') {
    if (s.k !== 'sin' && s.k !== 'cos') return undefined
    if (bOf(s).n !== 0) return undefined
    const name = which === 'f' ? s.k : s.k === 'sin' ? 'cos' : 'sin'
    const v = trigAt(name, R.mul(aOf(s), bound.v))
    return v === undefined ? undefined : exact(R.mul(factor, v))
  }
  // e^v, for 1/x and ln|x| with a plain inner function.
  if (s.k !== 'inv' || !plain(s)) return undefined
  return which === 'F' ? exact(R.mul(factor, bound.v)) : ePow(factor, R.neg(bound.v))
}

/** Σ over terms; undefined if one is not exact. */
export function sumAt(
  terms: readonly Term[],
  bound: Bound,
  which: 'F' | 'f',
  k?: (s: Term) => Rational,
): Exact | undefined {
  const vs = terms.map((s) => valueAt(s, bound, which, k?.(s)))
  if (vs.some((v) => v === undefined)) return undefined
  return addX(...(vs as Exact[]))
}

/** F(hi) − F(lo); undefined if not exact. */
export function integralOf(terms: readonly Term[], lo: Bound, hi: Bound): Exact | undefined {
  const a = sumAt(terms, lo, 'F')
  const b = sumAt(terms, hi, 'F')
  return a && b ? subX(b, a) : undefined
}

// Choices ------------------------------------------------------------------------------------

/** shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)
