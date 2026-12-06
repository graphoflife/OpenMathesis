/**
 * Notation shared by the generators of calc.derivative: f(x) and f'(x) as
 * symbols, terms c·base with the sign in front, sums, numbers shown in place
 * of x (in brackets when negative), and number bugs with a tolerance. A piece
 * of math is kept as LaTeX and its spoken form together (`M`).
 */
import { E, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  distinctBugs,
  numberValue,
  type BugDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'

/** Math as LaTeX (without dollars) and spoken. */
export interface M {
  readonly tex: string
  readonly sp: string
}

export const x = E.v('x')
export const h = E.v('h')

/** f(x), written as the function's name applied to x. */
export const fx = E.mul(E.v('f'), E.group(x))

/** A core expression as M. */
export const ex = (t: Toolkit, e: Expr): M => ({ tex: t.latex(e), sp: t.speak(e) })

/** As a Said with inline math. */
export const said = (m: M): Said => ({ text: `$${m.tex}$`, spoken: m.sp })

/** f'(x), or f'(a) for a value shown as an expression. */
export function fPrime(t: Toolkit, at?: Expr, name = 'f'): M {
  const arg = at ? t.latex(at) : 'x'
  return {
    tex: `${name}'(${arg})`,
    sp: t.say('calc.derivative.sp.prime', { f: name, at: at ? t.speak(at) : 'x' }).spoken,
  }
}

/** f(a) for a value, as one symbol: f(3), f(−2). */
export const fAt = (t: Toolkit, at: Expr, name = 'f'): Expr => E.v(`${name}(${t.latex(at)})`)

/** left = right, as M. */
export function eqM(left: M, right: M): M {
  return { tex: `${left.tex} = ${right.tex}`, sp: `${left.sp} = ${right.sp}` }
}

/** A chain left = a = b = …, as M (the parts already M or expressions). */
export function chain(t: Toolkit, parts: readonly (M | Expr)[]): M {
  const ms = parts.map((p) => ('tex' in p ? p : ex(t, p)))
  return { tex: ms.map((m) => m.tex).join(' = '), sp: ms.map((m) => m.sp).join(' = ') }
}

/** A number (integer or rational) as an expression; a fraction for non-integers. */
export function num(v: number | Rational): Expr {
  const q = typeof v === 'number' ? rat(v) : v
  if (q.d === 1) return E.num(q)
  const body = E.frac(E.num(Math.abs(q.n)), E.num(q.d))
  return q.n < 0 ? E.neg(body) : body
}

/** A value written in place of x: in brackets when negative or not a plain number. */
export function shown(v: Expr): Expr {
  if (v.t === 'num' && v.v.n >= 0 && v.v.d === 1) return v
  if (v.t === 'const') return v
  return E.group(v)
}

/** e with every x replaced by `v` (shown in brackets where needed). */
export function put(e: Expr, v: Expr): Expr {
  const s = shown(v)
  const go = (n: Expr): Expr => {
    switch (n.t) {
      case 'var':
        return n.name === 'x' ? s : n
      case 'num':
      case 'mixed':
      case 'const':
        return n
      case 'neg':
      case 'group':
      case 'fn':
        return { ...n, arg: go(n.arg) }
      case 'add':
      case 'mul':
        // 3x with x = 2 is written 3 · 2: a product of numbers keeps its dot.
        return { ...n, args: n.args.map(go) }
      case 'div':
        return { ...n, num: go(n.num), den: go(n.den) }
      case 'pow':
        return { ...n, base: go(n.base), exp: go(n.exp) }
    }
  }
  return go(e)
}

/** c·base with the sign in front (1·base = base, −1·base = −base); undefined for c = 0. */
export function scaled(c: number | Rational, base?: Expr): Expr | undefined {
  const q = typeof c === 'number' ? rat(c) : c
  if (q.n === 0) return undefined
  if (!base) return num(q)
  if (q.n < 0) return E.neg(scaled(R.neg(q), base)!)
  if (R.eq(q, rat(1))) return base
  const factor = num(q)
  return base.t === 'mul' ? E.mul(factor, ...base.args) : E.mul(factor, base)
}

/** c/base with the sign in front; c = 0 gives undefined. */
export function over(c: number | Rational, base: Expr): Expr | undefined {
  const q = typeof c === 'number' ? rat(c) : c
  if (q.n === 0) return undefined
  if (q.n < 0) return E.neg(over(R.neg(q), base)!)
  if (q.d === 1) return E.frac(E.num(q.n), base)
  return E.frac(
    E.num(q.n),
    base.t === 'mul' ? E.mul(E.num(q.d), ...base.args) : E.mul(E.num(q.d), base),
  )
}

/** The sum of the defined parts (0 if none). A negative part is written with a minus. */
export function sum(parts: readonly (Expr | undefined)[]): Expr {
  const kept = parts.filter((p): p is Expr => p !== undefined)
  if (kept.length === 0) return E.num(0)
  return kept.length === 1 ? kept[0]! : E.add(...kept)
}

/** xⁿ (x for n = 1, 1 for n = 0). */
export const xPow = (n: number | Rational): Expr | undefined => {
  const q = typeof n === 'number' ? rat(n) : n
  if (q.n === 0) return undefined
  if (R.eq(q, rat(1))) return x
  return E.pow(x, num(q))
}

/** k·x + b. */
export const linear = (k: number, b: number): Expr => sum([scaled(k, x), scaled(b)])

/** e^arg. */
export const expOf = (arg: Expr): Expr => E.pow(E.EULER, arg)

/** A value rounded to `places` decimals, as a rational. */
export function rounded(value: number, places = 2): Rational {
  const f = 10 ** places
  return rat(Math.round(value * f), f)
}

/** A candidate number bug: a tag and its value (undefined: does not apply). */
export interface NumBug {
  readonly tag: string
  readonly value: Rational | undefined
}

/**
 * Number bugs: drops those that do not apply or lie within the tolerance of the
 * correct answer or of an earlier bug, then distinctBugs.
 */
export function numberBugs(
  correct: Rational,
  tolerance: Rational | undefined,
  list: readonly NumBug[],
): BugDef[] {
  const kept: BugDef[] = []
  const values: Rational[] = [correct]
  for (const b of list) {
    if (!b.value) continue
    const near = values.some((v) => {
      const gap = R.abs(R.sub(b.value!, v))
      return tolerance ? R.compare(gap, tolerance) <= 0 : gap.n === 0
    })
    if (near) continue
    values.push(b.value)
    kept.push({ tag: b.tag, answer: numberValue(b.value) })
  }
  return distinctBugs(numberValue(correct), kept)
}

/** An expression bug, undefined when the bug expression is missing. */
export const exprBug = (tag: string, value: Expr | undefined): BugDef | undefined =>
  value ? { tag, answer: { kind: 'expression', value } } : undefined

/** A rotation of options: shown[i] = options[(i + rot) % n]; the shown index of option j. */
export const shownIndex = (j: number, rot: number, n: number): number => (j - rot + n) % n
export const rotate = <T>(options: readonly T[], rot: number): T[] =>
  options.map((_, i) => options[(i + rot) % options.length]!)

/** A random nonzero integer in −max…max. */
export const nonzero = (rng: Rng, max: number): number =>
  rng.int(1, max) * (rng.chance(0.5) ? -1 : 1)
