/**
 * Math of calc.integral that core does not write: integral signs, the
 * bracket [F(x)] from a to b, functions as plain JSON terms c·g(ax + b),
 * polynomials as coefficient lists and exact values with e, ln and π.
 * A piece of math is kept as LaTeX and its spoken form together (`M`).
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
import type { Rich, Said, Step, Toolkit } from '@openmathesis/pack-sdk'

export const x = E.v('x')
/** f(x) and F(x) as one symbol each (read aloud as written). */
export const fX = E.v('f(x)')
export const FX = E.v('F(x)')

/** Math as LaTeX (without dollars) and spoken. */
export interface M {
  readonly tex: string
  readonly sp: string
}

export const ex = (t: Toolkit, e: Expr | Equation): M => ({ tex: t.latex(e), sp: t.speak(e) })
/** As a Said with inline math. */
export const said = (m: M): Said => ({ text: `$${m.tex}$`, spoken: m.sp })
export const rich = (tex: string): Rich => `$${tex}$`
export const num = (v: Rational | number): Expr => E.num(typeof v === 'number' ? rat(v) : v)
export const q = (n: number, d = 1): Rational => rat(n, d)
/** An exact value as written in calculus: a whole number or a fraction (−26/3, not −8.67). */
export function ratExpr(value: Rational | number): Expr {
  const v = typeof value === 'number' ? rat(value) : value
  if (v.d === 1) return E.num(v.n)
  const f = E.frac(E.num(Math.abs(v.n)), E.num(v.d))
  return v.n < 0 ? E.neg(f) : f
}
export const isZero = (v: Rational): boolean => v.n === 0

/** k·body written as school does: x³/3, −eˣ, 2·√x/3. */
export function scaled(k: Rational, body: Expr): Expr {
  if (isZero(k)) return E.num(0)
  const a = R.abs(k)
  const top = a.n === 1 ? body : E.mul(E.num(a.n), body)
  const out = a.d === 1 ? top : E.frac(top, E.num(a.d))
  return k.n < 0 ? E.neg(out) : out
}

/** A sum of terms; a single term alone, none as 0. */
export function sum(parts: readonly Expr[]): Expr {
  if (parts.length === 0) return E.num(0)
  return parts.length === 1 ? parts[0]! : E.add(...parts)
}

// Integrals -------------------------------------------------------------------------------

/** A bound of a definite integral: v, v·π or e^v. */
export interface Bound {
  readonly u: 'n' | 'pi' | 'e'
  readonly v: Rational
}

export const nb = (v: number | Rational): Bound => ({ u: 'n', v: typeof v === 'number' ? q(v) : v })
export const pib = (n: number, d = 1): Bound => ({ u: 'pi', v: q(n, d) })
export const eb = (v: number): Bound => ({ u: 'e', v: q(v) })

export function boundExpr(b: Bound): Expr {
  switch (b.u) {
    case 'n':
      return num(b.v)
    case 'pi':
      return isZero(b.v) ? E.num(0) : scaled(b.v, PI)
    case 'e':
      return isZero(b.v) ? E.num(1) : R.eq(b.v, R.ONE) ? EULER : E.pow(EULER, num(b.v))
  }
}

export function boundFloat(b: Bound): number {
  const v = R.toNumber(b.v)
  return b.u === 'n' ? v : b.u === 'pi' ? v * Math.PI : Math.exp(v)
}

/** ∫ₐᵇ body dx (body in brackets when it is a sum); `v` is the variable (x or t). */
export function definiteM(t: Toolkit, body: Expr, lo: Bound, hi: Bound, v = 'x'): M {
  const f = ex(t, body)
  const a = ex(t, boundExpr(lo))
  const b = ex(t, boundExpr(hi))
  const inner = body.t === 'add' || f.tex.startsWith('-') ? `\\left(${f.tex}\\right)` : f.tex
  return {
    tex: `\\int_{${a.tex}}^{${b.tex}} ${inner} \\, \\mathrm{d}${v}`,
    sp: t.say('calc.integral.sp.definite', { a: a.sp, b: b.sp, f: f.sp, v }).spoken,
  }
}

/** ∫ body dx. */
export function indefiniteM(t: Toolkit, body: Expr): M {
  const f = ex(t, body)
  const inner = body.t === 'add' || f.tex.startsWith('-') ? `\\left(${f.tex}\\right)` : f.tex
  return {
    tex: `\\int ${inner} \\, \\mathrm{d}x`,
    sp: t.say('calc.integral.sp.indefinite', { f: f.sp }).spoken,
  }
}

/** [F]ₐᵇ in LaTeX. */
export const bracketTex = (t: Toolkit, F: Expr, lo: Bound, hi: Bound): string =>
  `\\left[ ${t.latex(F)} \\right]_{${t.latex(boundExpr(lo))}}^{${t.latex(boundExpr(hi))}}`

/** A value in brackets when it is negative or a sum (for F(b) − (F(a))). */
export function parenTex(t: Toolkit, e: Expr): string {
  const s = t.latex(e)
  return e.t === 'neg' || e.t === 'add' || s.startsWith('-') ? `\\left(${s}\\right)` : s
}

export const result = (t: Toolkit, r: Said | Expr | Equation): Step =>
  t.say('common.result', { result: r })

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
export const bOf = (s: Term): Rational => s.b ?? R.ZERO
export const nOf = (s: Term): Rational => s.n ?? R.ONE
export const plain = (s: Term): boolean => R.eq(aOf(s), R.ONE) && isZero(bOf(s))

export const powT = (c: number | Rational, n: number | Rational): Term => ({
  k: 'pow',
  c: typeof c === 'number' ? q(c) : c,
  n: typeof n === 'number' ? q(n) : n,
})
export const fnT = (k: Exclude<Kind, 'pow'>, c: number | Rational): Term => ({
  k,
  c: typeof c === 'number' ? q(c) : c,
})

/** ax + b. */
export function innerExpr(s: Term): Expr {
  if (plain(s)) return x
  return tidy(E.add(E.mul(num(aOf(s)), x), num(bOf(s))))
}
const innerGroup = (s: Term): Expr => (plain(s) ? x : E.group(innerExpr(s)))

/** xᵐ for a rational m: √x for 1/2, x√x is not used; x^(p/q) with a fraction. */
function powerBody(s: Term, m: Rational): Expr {
  if (R.eq(m, R.ONE)) return plain(s) ? x : innerExpr(s)
  if (plain(s) && R.eq(m, q(1, 2))) return E.fn('sqrt', x)
  const exp = m.d === 1 ? E.num(m.n) : E.frac(E.num(m.n), E.num(m.d))
  return E.pow(innerGroup(s), exp)
}

/** k/body as a fraction (3/x², −1/√x). */
function over(k: Rational, body: Expr): Expr {
  const a = R.abs(k)
  const top = E.num(a.n)
  const bottom = a.d === 1 ? body : E.mul(E.num(a.d), body)
  const out = E.frac(top, bottom)
  return k.n < 0 ? E.neg(out) : out
}

/** k·(ax + b)ᵐ with negative m written as a fraction. */
function powerTerm(s: Term, k: Rational, m: Rational): Expr {
  if (isZero(m)) return num(k)
  if (m.n < 0) return over(k, powerBody(s, R.neg(m)))
  return scaled(k, powerBody(s, m))
}

/** The term as the integrand is written. */
export function termExpr(s: Term): Expr {
  switch (s.k) {
    case 'pow':
      return powerTerm(s, s.c, nOf(s))
    case 'inv':
      return over(s.c, innerExpr(s))
    case 'exp':
      return scaled(s.c, E.pow(EULER, innerExpr(s)))
    case 'sin':
    case 'cos':
      return scaled(s.c, E.fn(s.k, innerExpr(s)))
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
      return scaled(k, E.fn('ln', E.fn('abs', innerExpr(s))))
    case 'exp':
      return scaled(k, E.pow(EULER, innerExpr(s)))
    case 'sin':
      return scaled(k, E.fn('cos', innerExpr(s)))
    case 'cos':
      return scaled(k, E.fn('sin', innerExpr(s)))
  }
}

/** The antiderivative (C = 0) of one term. */
export const antiTerm = (s: Term): Expr => antiWith(s, antiParts(s).k)

export const fExpr = (terms: readonly Term[]): Expr => sum(terms.map(termExpr))
export const FExpr = (terms: readonly Term[]): Expr => sum(terms.map(antiTerm))

// Exact values ---------------------------------------------------------------------------

/**
 * A value r + Σ cᵢ·atomᵢ, atoms e^v ('e:v'), ln v ('ln:v'), π ('pi'); the
 * rational part under 'one'.
 */
export type Exact = Readonly<Record<string, Rational>>

export const exact = (r: Rational | number): Exact => ({ one: typeof r === 'number' ? q(r) : r })

export function addX(...vs: readonly Exact[]): Exact {
  const out: Record<string, Rational> = {}
  for (const v of vs)
    for (const [key, c] of Object.entries(v)) out[key] = R.add(out[key] ?? R.ZERO, c)
  for (const key of Object.keys(out)) if (isZero(out[key]!)) delete out[key]
  return out
}

export function scaleX(k: Rational, v: Exact): Exact {
  const out: Record<string, Rational> = {}
  for (const [key, c] of Object.entries(v)) if (!isZero(R.mul(k, c))) out[key] = R.mul(k, c)
  return out
}

export const subX = (a: Exact, b: Exact): Exact => addX(a, scaleX(q(-1), b))
export const negX = (a: Exact): Exact => scaleX(q(-1), a)
export const isZeroX = (a: Exact): boolean => Object.keys(a).length === 0
export const sameX = (a: Exact, b: Exact): boolean => isZeroX(subX(a, b))
/** The rational value, if there are no atoms. */
export const rationalOf = (a: Exact): Rational | undefined =>
  Object.keys(a).every((k) => k === 'one') ? (a['one'] ?? R.ZERO) : undefined

function atomExpr(key: string): Expr {
  if (key === 'pi') return PI
  const [kind, v] = key.split(':') as [string, string]
  const [n, d] = v.split('/').map(Number) as [number, number | undefined]
  const value = q(n, d ?? 1)
  if (kind === 'e') return R.eq(value, R.ONE) ? EULER : E.pow(EULER, num(value))
  return E.fn('ln', num(value))
}

export const atomKey = (kind: 'e' | 'ln', v: Rational): string =>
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
    const whole = R.mul(v[k]!, q(d))
    return k === 'one' ? num(whole) : scaled(whole, atomExpr(k))
  })
  // A sum with a leading minus reads better with the number first.
  const top = sum(parts)
  return d === 1 ? top : E.frac(top, E.num(d))
}

/** The rational value r of a bound written as a number (for a·v + b). */
const linAt = (s: Term, v: Rational): Rational => R.add(R.mul(aOf(s), v), bOf(s))

/** sin and cos at s·π for s a multiple of 1/2. */
function trigAt(name: 'sin' | 'cos', s: Rational): Rational | undefined {
  const twice = R.mul(s, q(2))
  if (twice.d !== 1) return undefined
  const k = (((twice.n % 4) + 4) % 4) as 0 | 1 | 2 | 3
  const sin = [0, 1, 0, -1][k]!
  const cos = [1, 0, -1, 0][k]!
  return q(name === 'sin' ? sin : cos)
}

/** e^w with w rational: an atom, or 1 for w = 0. */
const ePow = (k: Rational, w: Rational): Exact => (isZero(w) ? exact(k) : { [atomKey('e', w)]: k })

/**
 * The exact value of k·G(ax + b) at a bound, where G is the antiderivative body of
 * s ('F') or the integrand itself ('f'); undefined when it is not exact here.
 */
export function valueAt(s: Term, bound: Bound, which: 'F' | 'f', k?: Rational): Exact | undefined {
  const parts = antiParts(s)
  const factor = k ?? (which === 'F' ? parts.k : s.c)
  if (bound.u === 'n') {
    const u = linAt(s, bound.v)
    switch (s.k) {
      case 'pow': {
        const m = which === 'F' ? parts.m! : nOf(s)
        if (m.d !== 1) return undefined
        if (isZero(u) && m.n < 0) return undefined
        return exact(R.mul(factor, R.pow(u, m.n)))
      }
      case 'inv':
        if (isZero(u)) return undefined
        if (which === 'f') return exact(R.div(factor, u))
        if (R.eq(R.abs(u), R.ONE)) return {}
        if (u.d !== 1) return undefined
        return { [atomKey('ln', R.abs(u))]: factor }
      case 'exp':
        return u.d === 1 ? ePow(factor, u) : undefined
      case 'sin':
      case 'cos': {
        if (!isZero(u)) return undefined
        const name = which === 'f' ? s.k : s.k === 'sin' ? 'cos' : 'sin'
        return exact(R.mul(factor, trigAt(name, R.ZERO)!))
      }
    }
  }
  if (bound.u === 'pi') {
    if (s.k !== 'sin' && s.k !== 'cos') return undefined
    if (!isZero(bOf(s))) return undefined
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

/** A float value of an Exact (for checks). */
export function floatOf(v: Exact): number {
  let out = 0
  for (const [key, c] of Object.entries(v)) {
    const k = R.toNumber(c)
    if (key === 'one') out += k
    else if (key === 'pi') out += k * Math.PI
    else {
      const [kind, w] = key.split(':') as [string, string]
      const [n, d] = w.split('/').map(Number) as [number, number | undefined]
      const val = n / (d ?? 1)
      out += k * (kind === 'e' ? Math.exp(val) : Math.log(val))
    }
  }
  return out
}

// Polynomials ------------------------------------------------------------------------------

/** Coefficients, index = power. */
export type Poly = readonly Rational[]

export function trim(p: readonly Rational[]): Poly {
  const out = [...p]
  while (out.length > 0 && isZero(out.at(-1)!)) out.pop()
  return out
}
export const polyAdd = (a: Poly, b: Poly): Poly =>
  trim(
    Array.from({ length: Math.max(a.length, b.length) }, (_, i) =>
      R.add(a[i] ?? R.ZERO, b[i] ?? R.ZERO),
    ),
  )
export const polyScale = (k: Rational, a: Poly): Poly => trim(a.map((c) => R.mul(k, c)))
export const polySub = (a: Poly, b: Poly): Poly => polyAdd(a, polyScale(q(-1), b))
export function polyMul(a: Poly, b: Poly): Poly {
  const out: Rational[] = Array.from({ length: a.length + b.length - 1 }, () => R.ZERO)
  a.forEach((ca, i) =>
    b.forEach((cb, j) => {
      out[i + j] = R.add(out[i + j]!, R.mul(ca, cb))
    }),
  )
  return trim(out)
}
/** k·Π(x − r). */
export const fromRoots = (k: Rational, roots: readonly number[]): Poly =>
  roots.reduce<Poly>((p, r) => polyMul(p, [q(-r), R.ONE]), [k])

export const polyAt = (p: Poly, v: Rational): Rational =>
  p.reduceRight<Rational>((acc, c) => R.add(R.mul(acc, v), c), R.ZERO)

/** The antiderivative with constant 0. */
export const polyAnti = (p: Poly): Poly => [R.ZERO, ...p.map((c, i) => R.div(c, q(i + 1)))]

export const polyInt = (p: Poly, lo: Rational | number, hi: Rational | number): Rational => {
  const F = polyAnti(p)
  const a = typeof lo === 'number' ? q(lo) : lo
  const b = typeof hi === 'number' ? q(hi) : hi
  return R.sub(polyAt(F, b), polyAt(F, a))
}

/** As pow terms (highest power first, zero coefficients left out). */
export const polyTerms = (p: Poly): Term[] =>
  p
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => !isZero(c))
    .reverse()
    .map(({ c, i }) => powT(c, i))

/** The polynomial in collected form (x²/3, 2x − 5), in x or another variable. */
export const polyExpr = (p: Poly, v = 'x'): Expr =>
  tidy(
    sum(
      p
        .map((c, i) => ({ c, i }))
        .filter(({ c }) => !isZero(c))
        .reverse()
        .map(({ c, i }) => (i === 0 ? num(c) : E.mul(num(c), E.pow(E.v(v), i)))),
    ),
  )

/** k(x − r₁)(x − r₂)… with x alone for r = 0. */
export function factoredExpr(k: Rational, roots: readonly number[]): Expr {
  const factors = [...roots]
    .sort((a, b) => a - b)
    .map((r) => (r === 0 ? x : E.group(E.add(x, E.num(-r)))))
  const body = factors.length === 1 ? factors[0]! : E.mul(...factors)
  if (R.eq(k, R.ONE)) return body
  if (R.eq(k, q(-1))) return E.neg(body)
  return E.mul(num(k), ...(body.t === 'mul' ? body.args : [body]))
}

// Choices ------------------------------------------------------------------------------------

/** shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)
