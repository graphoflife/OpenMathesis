/**
 * calc.diff.rules (theory.md sections 3 and 7): six levels.
 * 1. Outer and inner function of a composition (choice of three).
 * 2. Product rule: c·xⁿ times eˣ, sin x, cos x or ln x.
 * 3. Chain rule with a linear inner function: sin(3x), (2x + 1)⁵.
 * 4. Chain rule with x², x³ or x² + c inside: e^(x²), ln(x² + 1), cos(x³).
 * 5. Quotient rule: sin x / x, x² / (x + 2).
 * 6. A rule inside a rule (x·e^(2x), (sin x)²), or f'(a) of such a function as a number.
 */
import {
  E,
  R,
  rat,
  EULER,
  type AnswerSpec,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  eqM,
  ex,
  expOf,
  exprBug,
  fPrime,
  fx,
  linear,
  nonzero,
  numberBugs,
  over,
  put,
  rotate,
  rounded,
  said,
  scaled,
  shownIndex,
  sum,
  x,
  xPow,
} from './notation.ts'

export type OuterKind = 'sin' | 'cos' | 'exp' | 'ln' | 'sqrt' | 'pow'
export interface Outer {
  readonly o: OuterKind
  readonly n?: number
}
/** a·x + b, xⁿ or x² + c. */
export type Inner =
  | { readonly k: 'lin'; readonly a: number; readonly b: number }
  | { readonly k: 'pow'; readonly n: number }
  | { readonly k: 'quad'; readonly c: number }

export type ProductV = 'exp' | 'sin' | 'cos' | 'ln'
export type QuotU = 'sin' | 'cos' | 'ln' | 'exp' | 'x' | 'x2'
export type QuotV = 'x' | 'x+m' | 'x2+m'

export type RulesData =
  | { readonly form: 'parts'; readonly outer: Outer; readonly inner: Inner; readonly rot: number }
  /** c·xⁿ · v(x). */
  | { readonly form: 'product'; readonly c: number; readonly n: number; readonly v: ProductV }
  | { readonly form: 'chain'; readonly outer: Outer; readonly inner: Inner }
  | { readonly form: 'quotient'; readonly u: QuotU; readonly v: QuotV; readonly m: number }
  /** x·e^(kx), x·sin(kx), (sin x)², (cos x)². */
  | {
      readonly form: 'mixed'
      readonly kind: 'xexp' | 'xsin' | 'sinsq' | 'cossq'
      readonly k: number
    }
  /** f'(a): xⁿ·eˣ at 1, (k·x + b)ⁿ at a, c·x·ln x at e. */
  | {
      readonly form: 'value'
      readonly kind: 'xexp' | 'linpow' | 'xln'
      readonly n: number
      readonly k: number
      readonly b: number
      readonly a: number
    }

type Stage = 'parts' | 'product' | 'linear' | 'general' | 'quotient' | 'mixed'

interface RulesLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly RulesLevel[] = [
  {
    b: -1.2,
    stage: 'parts',
    names: localized(
      'Äussere und innere Funktion',
      'Fonction extérieure et intérieure',
      'Funzione esterna e interna',
      'Outer and inner function',
      'Funcziun exteriura ed interna',
    ),
  },
  {
    b: -0.6,
    stage: 'product',
    names: localized(
      'Produktregel',
      'Dérivée d’un produit',
      'Derivata del prodotto',
      'Product rule',
      'Regla dal product',
    ),
  },
  {
    b: -0.1,
    stage: 'linear',
    names: localized(
      'Kettenregel, lineare innere Funktion',
      'Composée avec une fonction intérieure affine',
      'Funzione composta con funzione interna lineare',
      'Chain rule, linear inner function',
      'Regla da la chadaina, funcziun interna lineara',
    ),
  },
  {
    b: 0.4,
    stage: 'general',
    names: localized(
      'Kettenregel allgemein',
      'Dérivée d’une composée',
      'Derivata della funzione composta',
      'Chain rule in general',
      'Regla da la chadaina en general',
    ),
  },
  {
    b: 0.9,
    stage: 'quotient',
    names: localized(
      'Quotientenregel',
      'Dérivée d’un quotient',
      'Derivata del quoziente',
      'Quotient rule',
      'Regla dal quozient',
    ),
  },
  {
    b: 1.3,
    stage: 'mixed',
    names: localized(
      'Eine Regel in der anderen',
      'Une règle dans l’autre',
      'Una regola nell’altra',
      'One rule inside another',
      'Ina regla en l’autra',
    ),
  },
]

export const RULES_TAG = {
  productFactorwise: 'calc.diff.rules.product-factorwise',
  quotientFactorwise: 'calc.diff.rules.quotient-factorwise',
  quotientSign: 'calc.diff.rules.quotient-sign',
  quotientNoSquare: 'calc.diff.rules.quotient-no-square',
  chainOuterOnly: 'calc.diff.rules.chain-outer-only',
} as const

const K = 'calc.diff.rules'
const u = E.v('u')

// Building blocks ------------------------------------------------------------------------

/** a · b with ones dropped and the polynomial factor first. */
function prod(a: Expr, b: Expr): Expr {
  if (a.t === 'num' && R.eq(a.v, rat(1))) return b
  if (b.t === 'num' && R.eq(b.v, rat(1))) return a
  if (a.t === 'fn' && b.t !== 'fn') return prod(b, a)
  const args = [...(a.t === 'mul' ? a.args : [a]), ...(b.t === 'mul' ? b.args : [b])]
  return E.mul(...args)
}

/** The outer function applied to e. */
export function apply(o: Outer, e: Expr): Expr {
  switch (o.o) {
    case 'sin':
    case 'cos':
    case 'ln':
    case 'sqrt':
      return E.fn(o.o, e)
    case 'exp':
      return expOf(e)
    case 'pow':
      return E.pow(e.t === 'var' ? e : E.group(e), E.num(o.n ?? 2))
  }
}

export function innerExpr(g: Inner): Expr {
  switch (g.k) {
    case 'lin':
      return linear(g.a, g.b)
    case 'pow':
      return xPow(g.n)!
    case 'quad':
      return sum([xPow(2), scaled(g.c)])
  }
}

/** g' = k·x^p (every inner derivative here is a monomial). */
function innerSlope(g: Inner): { k: number; p: number } {
  switch (g.k) {
    case 'lin':
      return { k: g.a, p: 0 }
    case 'pow':
      return { k: g.n, p: g.n - 1 }
    case 'quad':
      return { k: 2, p: 1 }
  }
}

const monomial = (k: number, p: number): Expr => scaled(k, xPow(p)) ?? E.num(0)

/** outer'(g) · k·x^p, written tidily: 3cos(3x), 2xe^(x²), 2x/(x² + 1). */
function chainResult(o: Outer, g: Expr, k: number, p: number): Expr {
  const xp = xPow(p)
  const times = (c: number, f: Expr) => scaled(c, xp ? prod(xp, f) : f)!
  const grouped = g.t === 'var' ? g : E.group(g)
  switch (o.o) {
    case 'sin':
      return times(k, E.fn('cos', g))
    case 'cos':
      return times(-k, E.fn('sin', g))
    case 'exp':
      return times(k, expOf(g))
    case 'ln':
      return E.frac(monomial(k, p), g)
    case 'sqrt':
      return k % 2 === 0
        ? E.frac(monomial(k / 2, p), E.fn('sqrt', g))
        : E.frac(monomial(k, p), E.mul(E.num(2), E.fn('sqrt', g)))
    case 'pow': {
      const n = o.n ?? 2
      return times(n * k, n - 1 === 1 ? grouped : E.pow(grouped, E.num(n - 1)))
    }
  }
}

/** The outer derivative at u, for the explanation: cos(u), 1/u, n·u^(n−1). */
const outerDerivative = (o: Outer, at: Expr): Expr => chainResult(o, at, 1, 0)

// Product --------------------------------------------------------------------------------

type ProductData = Extract<RulesData, { form: 'product' }>

const vExpr = (v: ProductV): Expr => (v === 'exp' ? expOf(x) : E.fn(v, x))
const vDerivative = (v: ProductV): Expr => {
  switch (v) {
    case 'exp':
      return expOf(x)
    case 'sin':
      return E.fn('cos', x)
    case 'cos':
      return E.neg(E.fn('sin', x))
    case 'ln':
      return E.frac(E.num(1), x)
  }
}

/** c·x^p · F (c may be negative). */
const termOf = (c: number, p: number, f?: Expr): Expr | undefined => {
  const xp = xPow(p)
  const body = xp && f ? prod(xp, f) : (xp ?? f)
  return scaled(c, body)
}

function productParts(d: ProductData) {
  const { c, n, v } = d
  const uE = termOf(c, n)!
  const uP = termOf(c * n, n - 1) ?? E.num(c * n)
  // u'·v
  const first = termOf(c * n, n - 1, vExpr(v))
  // u·v'
  const second =
    v === 'ln'
      ? (termOf(c, n - 1) ?? E.num(c))
      : v === 'cos'
        ? termOf(-c, n, E.fn('sin', x))
        : termOf(c, n, v === 'exp' ? expOf(x) : E.fn('cos', x))
  // u'·v'
  const wrong =
    v === 'ln'
      ? n === 1
        ? over(c, x)
        : (termOf(c * n, n - 2) ?? E.num(c * n))
      : v === 'cos'
        ? termOf(-c * n, n - 1, E.fn('sin', x))
        : termOf(c * n, n - 1, v === 'exp' ? expOf(x) : E.fn('cos', x))
  return { uE, uP, answer: sum([first, second]), wrong }
}

// Quotient -------------------------------------------------------------------------------

type QuotData = Extract<RulesData, { form: 'quotient' }>

function quotU(q: QuotU): { e: Expr; d: Expr } {
  switch (q) {
    case 'sin':
      return { e: E.fn('sin', x), d: E.fn('cos', x) }
    case 'cos':
      return { e: E.fn('cos', x), d: E.neg(E.fn('sin', x)) }
    case 'ln':
      return { e: E.fn('ln', x), d: E.frac(E.num(1), x) }
    case 'exp':
      return { e: expOf(x), d: expOf(x) }
    case 'x':
      return { e: x, d: E.num(1) }
    case 'x2':
      return { e: xPow(2)!, d: E.mul(E.num(2), x) }
  }
}

function quotV(q: QuotV, m: number): { e: Expr; d: Expr } {
  switch (q) {
    case 'x':
      return { e: x, d: E.num(1) }
    case 'x+m':
      return { e: linear(1, m), d: E.num(1) }
    case 'x2+m':
      return { e: sum([xPow(2), scaled(m)]), d: E.mul(E.num(2), x) }
  }
}

/** a·b − c·d with a product whose minus goes in front. */
function minus(a: Expr, b: Expr): Expr {
  if (b.t === 'neg') return E.add(a, b.arg)
  return E.add(a, E.neg(b))
}

function quotientParts(d: QuotData) {
  const U = quotU(d.u)
  const V = quotV(d.v, d.m)
  const square = d.v === 'x' ? E.pow(x, E.num(2)) : E.pow(E.group(V.e), E.num(2))
  const top = minus(prod(U.d, V.e), prod(U.e, V.d))
  const reversedTop = minus(prod(U.e, V.d), prod(U.d, V.e))
  return {
    U,
    V,
    answer: E.frac(top, square),
    factorwise: V.d.t === 'num' ? U.d : E.frac(U.d, V.d),
    sign: E.frac(reversedTop, square),
    noSquare: E.frac(top, V.e),
    square,
    top,
  }
}

// Mixed and value ------------------------------------------------------------------------

type MixedData = Extract<RulesData, { form: 'mixed' }>
type ValueData = Extract<RulesData, { form: 'value' }>

function mixedParts(d: MixedData): { f: Expr; answer: Expr; outerOnly: Expr; factorwise?: Expr } {
  const kx = scaled(d.k, x)!
  switch (d.kind) {
    case 'xexp':
      return {
        f: prod(x, expOf(kx)),
        answer: sum([expOf(kx), scaled(d.k, prod(x, expOf(kx)))]),
        outerOnly: sum([expOf(kx), prod(x, expOf(kx))]),
        factorwise: scaled(d.k, expOf(kx)),
      }
    case 'xsin':
      return {
        f: prod(x, E.fn('sin', kx)),
        answer: sum([E.fn('sin', kx), scaled(d.k, prod(x, E.fn('cos', kx)))]),
        outerOnly: sum([E.fn('sin', kx), prod(x, E.fn('cos', kx))]),
        factorwise: scaled(d.k, E.fn('cos', kx)),
      }
    case 'sinsq':
      return {
        f: E.pow(E.group(E.fn('sin', x)), E.num(2)),
        answer: E.mul(E.num(2), E.fn('sin', x), E.fn('cos', x)),
        outerOnly: E.mul(E.num(2), E.fn('sin', x)),
      }
    case 'cossq':
      return {
        f: E.pow(E.group(E.fn('cos', x)), E.num(2)),
        answer: E.neg(E.mul(E.num(2), E.fn('cos', x), E.fn('sin', x))),
        outerOnly: E.mul(E.num(2), E.fn('cos', x)),
      }
  }
}

function valueF(d: ValueData): Expr {
  switch (d.kind) {
    case 'xexp':
      return prod(xPow(d.n)!, expOf(x))
    case 'linpow':
      return E.pow(E.group(linear(d.k, d.b)), E.num(d.n))
    case 'xln':
      return scaled(d.k, prod(x, E.fn('ln', x)))!
  }
}

/** f'(x) of a value item, tidy. */
function valueDerivative(d: ValueData): Expr {
  switch (d.kind) {
    case 'xexp':
      return E.mul(E.group(sum([termOf(d.n, d.n - 1), xPow(d.n)])), expOf(x))
    case 'linpow':
      return chainResult({ o: 'pow', n: d.n }, linear(d.k, d.b), d.k, 0)
    case 'xln':
      return scaled(d.k, E.group(E.add(E.fn('ln', x), E.num(1))))!
  }
}

/** f'(a) as a float, and the bug values. */
function valueNumbers(d: ValueData): { correct: number; bug?: { tag: string; v: number } } {
  switch (d.kind) {
    case 'xexp':
      return {
        correct: (d.n + 1) * Math.E,
        bug: { tag: RULES_TAG.productFactorwise, v: d.n * Math.E },
      }
    case 'linpow': {
      const inner = d.k * d.a + d.b
      return {
        correct: d.n * d.k * inner ** (d.n - 1),
        bug: { tag: RULES_TAG.chainOuterOnly, v: d.n * inner ** (d.n - 1) },
      }
    }
    case 'xln':
      return {
        correct: 2 * d.k,
        bug: { tag: RULES_TAG.productFactorwise, v: d.k / Math.E },
      }
  }
}

function asAnswer(v: number): { value: Rational; exact: boolean } {
  const r = Math.round(v)
  if (Math.abs(v - r) < 1e-9) return { value: rat(r), exact: true }
  return { value: rounded(v), exact: false }
}

const valueAt = (d: ValueData): Expr => (d.kind === 'xln' ? EULER : E.num(d.a))

// Answers and bugs -----------------------------------------------------------------------

const TOLERANCE = rat(1, 100)

function chainAnswer(d: Extract<RulesData, { form: 'chain' }>): Expr {
  const s = innerSlope(d.inner)
  return chainResult(d.outer, innerExpr(d.inner), s.k, s.p)
}

function answerOf(d: RulesData): AnswerSpec {
  switch (d.form) {
    case 'parts':
      return { kind: 'choice', count: 3, correct: shownIndex(0, d.rot, 3) }
    case 'product':
      return { kind: 'expression', value: productParts(d).answer }
    case 'chain':
      return { kind: 'expression', value: chainAnswer(d) }
    case 'quotient':
      return { kind: 'expression', value: quotientParts(d).answer }
    case 'mixed':
      return { kind: 'expression', value: mixedParts(d).answer }
    case 'value': {
      const { value, exact } = asAnswer(valueNumbers(d).correct)
      return exact ? { kind: 'number', value } : { kind: 'number', value, tolerance: TOLERANCE }
    }
  }
}

function bugsOf(d: RulesData): BugDef[] {
  switch (d.form) {
    case 'parts':
      return []
    case 'product': {
      const p = productParts(d)
      return distinctBugs({ kind: 'expression', value: p.answer }, [
        exprBug(RULES_TAG.productFactorwise, p.wrong),
      ])
    }
    case 'chain':
      return distinctBugs({ kind: 'expression', value: chainAnswer(d) }, [
        exprBug(RULES_TAG.chainOuterOnly, chainResult(d.outer, innerExpr(d.inner), 1, 0)),
      ])
    case 'quotient': {
      const q = quotientParts(d)
      return distinctBugs({ kind: 'expression', value: q.answer }, [
        exprBug(RULES_TAG.quotientFactorwise, q.factorwise),
        exprBug(RULES_TAG.quotientSign, q.sign),
        exprBug(RULES_TAG.quotientNoSquare, q.noSquare),
      ])
    }
    case 'mixed': {
      const m = mixedParts(d)
      return distinctBugs({ kind: 'expression', value: m.answer }, [
        exprBug(RULES_TAG.chainOuterOnly, m.outerOnly),
        exprBug(RULES_TAG.productFactorwise, m.factorwise),
      ])
    }
    case 'value': {
      const spec = answerOf(d)
      if (spec.kind !== 'number') return []
      const { bug } = valueNumbers(d)
      return numberBugs(
        spec.value,
        spec.tolerance,
        bug ? [{ tag: bug.tag, value: asAnswer(bug.v).value }] : [],
      )
    }
  }
}

// Generation -----------------------------------------------------------------------------

function outerOf(rng: Rng, kinds: readonly OuterKind[]): Outer {
  const o = rng.pick(kinds)
  return o === 'pow' ? { o, n: rng.int(2, 5) } : { o }
}

function candidate(level: RulesLevel, rng: Rng): RulesData {
  switch (level.stage) {
    case 'parts': {
      const inner: Inner = rng.pick([
        { k: 'lin', a: rng.int(2, 5), b: nonzero(rng, 5) },
        { k: 'pow', n: rng.int(2, 3) },
        { k: 'quad', c: rng.int(1, 5) },
      ] as const)
      const outer = outerOf(
        rng,
        inner.k === 'pow'
          ? ['sin', 'cos', 'exp', 'sqrt']
          : ['sin', 'cos', 'exp', 'ln', 'sqrt', 'pow'],
      )
      return { form: 'parts', outer, inner, rot: rng.int(0, 2) }
    }
    case 'product':
      return {
        form: 'product',
        c: rng.chance(0.6) ? 1 : rng.int(2, 4),
        n: rng.int(1, 3),
        v: rng.pick(['exp', 'sin', 'cos', 'ln'] as const),
      }
    case 'linear':
      return {
        form: 'chain',
        outer: outerOf(rng, ['sin', 'cos', 'exp', 'pow', 'pow', 'ln']),
        inner: { k: 'lin', a: rng.int(2, 5), b: rng.chance(0.3) ? 0 : nonzero(rng, 5) },
      }
    case 'general': {
      const o = rng.pick(['exp', 'sin', 'cos', 'ln', 'sqrt', 'pow'] as const)
      const inner: Inner =
        o === 'ln' || o === 'sqrt' || o === 'pow' || rng.chance(0.3)
          ? { k: 'quad', c: rng.int(1, 9) }
          : { k: 'pow', n: rng.int(2, 4) }
      return { form: 'chain', outer: o === 'pow' ? { o, n: rng.int(2, 4) } : { o }, inner }
    }
    case 'quotient': {
      const v = rng.pick(['x', 'x+m', 'x2+m'] as const)
      const uOptions: readonly QuotU[] =
        v === 'x' ? ['sin', 'cos', 'ln', 'exp'] : ['x', 'x2', 'sin', 'exp']
      return { form: 'quotient', u: rng.pick(uOptions), v, m: v === 'x' ? 0 : rng.int(1, 5) }
    }
    case 'mixed': {
      if (rng.chance(0.3)) {
        const kind = rng.pick(['xexp', 'linpow', 'xln'] as const)
        if (kind === 'xexp') return { form: 'value', kind, n: rng.int(1, 2), k: 1, b: 0, a: 1 }
        if (kind === 'xln') return { form: 'value', kind, n: 1, k: rng.int(1, 5), b: 0, a: 0 }
        return {
          form: 'value',
          kind,
          n: rng.int(2, 4),
          k: rng.int(2, 3),
          b: rng.int(-3, 3),
          a: rng.pick([-1, 0, 1, 2]),
        }
      }
      return {
        form: 'mixed',
        kind: rng.pick(['xexp', 'xsin', 'sinsq', 'cossq', 'xexp', 'xsin'] as const),
        k: rng.pick([2, 3, 4, 5, -2, -3, -4]),
      }
    }
  }
}

const STAGE_FORMS: Readonly<Record<Stage, readonly RulesData['form'][]>> = {
  parts: ['parts'],
  product: ['product'],
  linear: ['chain'],
  general: ['chain'],
  quotient: ['quotient'],
  mixed: ['mixed', 'value'],
}

function problems(d: RulesData, level: RulesLevel): string[] {
  const out: string[] = []
  if (!STAGE_FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'parts':
      if (d.outer.o === 'pow' && d.inner.k === 'pow') out.push('not a power of a power')
      if (d.rot < 0 || d.rot > 2) out.push('rotation 0–2')
      break
    case 'chain':
      if (level.stage === 'linear' && d.inner.k !== 'lin') out.push('a linear inner function')
      if (level.stage === 'general' && d.inner.k === 'lin') out.push('a non-linear inner function')
      if (d.inner.k === 'lin' && (d.inner.a < 2 || d.inner.a > 5)) out.push('inner slope 2–5')
      if (d.outer.o === 'pow' && d.inner.k === 'lin' && d.inner.b === 0)
        out.push('a power of a·x + b with b ≠ 0')
      if ((d.outer.o === 'ln' || d.outer.o === 'sqrt') && d.inner.k === 'pow')
        out.push('ln and √ of a positive inner function')
      break
    case 'product':
      if (d.n < 1 || d.n > 3 || d.c < 1 || d.c > 4) out.push('c·xⁿ with n 1–3, c 1–4')
      break
    case 'quotient':
      if (d.v === 'x' && !['sin', 'cos', 'ln', 'exp'].includes(d.u)) out.push('a function over x')
      if (d.v !== 'x' && (d.m < 1 || d.m > 5)) out.push('m from 1 to 5')
      break
    case 'mixed':
      if (d.k === 0 || d.k === 1 || Math.abs(d.k) > 5) out.push('k from ±2 to ±5')
      break
    case 'value':
      if (d.kind === 'linpow' && (d.k * d.a + d.b === 0 || Math.abs(d.k * d.a + d.b) > 6))
        out.push('inner value 1–6 in size')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, RulesData>> = {
  parts: { form: 'parts', outer: { o: 'exp' }, inner: { k: 'pow', n: 2 }, rot: 1 },
  product: { form: 'product', c: 1, n: 2, v: 'exp' },
  linear: { form: 'chain', outer: { o: 'sin' }, inner: { k: 'lin', a: 3, b: 0 } },
  general: { form: 'chain', outer: { o: 'exp' }, inner: { k: 'pow', n: 2 } },
  quotient: { form: 'quotient', u: 'sin', v: 'x', m: 0 },
  mixed: { form: 'mixed', kind: 'xexp', k: 2 },
}

// Texts ----------------------------------------------------------------------------------

const fEq = (t: Toolkit, e: Expr) => said(eqM(ex(t, fx), ex(t, e)))

/** x replaced by u (for the swapped option). */
function withU(e: Expr): Expr {
  switch (e.t) {
    case 'var':
      return e.name === 'x' ? u : e
    case 'num':
    case 'mixed':
    case 'const':
      return e
    case 'neg':
    case 'group':
    case 'fn':
      return { ...e, arg: withU(e.arg) }
    case 'add':
    case 'mul':
      return { ...e, args: e.args.map(withU) }
    case 'div':
      return { ...e, num: withU(e.num), den: withU(e.den) }
    case 'pow':
      return { ...e, base: withU(e.base), exp: withU(e.exp) }
  }
}

function fOf(d: RulesData): Expr {
  switch (d.form) {
    case 'parts':
    case 'chain':
      return apply(d.outer, innerExpr(d.inner))
    case 'product':
      return prod(termOf(d.c, d.n)!, vExpr(d.v))
    case 'quotient': {
      const q = quotientParts(d)
      return E.frac(q.U.e, q.V.e)
    }
    case 'mixed':
      return mixedParts(d).f
    case 'value':
      return valueF(d)
  }
}

function render(d: RulesData, t: Toolkit): Prompt {
  const f = fEq(t, fOf(d))
  switch (d.form) {
    case 'parts': {
      const g = innerExpr(d.inner)
      const options = [
        t.msg(`${K}.option.parts`, { outer: apply(d.outer, u), inner: E.eq(u, g) }),
        t.msg(`${K}.option.parts`, { outer: withU(g), inner: E.eq(u, apply(d.outer, x)) }),
        t.msg(`${K}.option.product`, { a: apply(d.outer, x), b: g }),
      ]
      return {
        ...t.say(`${K}.prompt.parts`, { f }),
        input: { kind: 'choice', options: rotate(options, d.rot) },
      }
    }
    case 'value': {
      const at = fPrime(t, valueAt(d))
      const spec = answerOf(d)
      const exact = spec.kind === 'number' && !spec.tolerance
      return {
        ...t.say(`${K}.prompt.value`, { f, at: said(at), exact: exact ? 'yes' : 'no' }),
        input: { kind: 'number', keypad: 'signed', before: `$${at.tex} =$` },
      }
    }
    default:
      return {
        ...t.say(`${K}.prompt.term`, { f }),
        input: { kind: 'expression', variables: ['x'], before: `$${fPrime(t).tex} =$` },
      }
  }
}

const result = (t: Toolkit, e: Expr): Step => ({
  ...t.say(`${K}.step.result`),
  math: eqM(fPrime(t), ex(t, e)).tex,
})

function chainSteps(t: Toolkit, outer: Outer, g: Expr, k: number, p: number): Step[] {
  return [
    t.say(`${K}.step.parts`, { outer: apply(outer, u), inner: E.eq(u, g) }),
    {
      ...t.say(`${K}.step.outer`),
      math: `${t.latex(outerDerivative(outer, u))} \\quad\\Rightarrow\\quad ${t.latex(outerDerivative(outer, g))}`,
    },
    { ...t.say(`${K}.step.inner`), math: `u' = ${t.latex(monomial(k, p))}` },
  ]
}

function explain(d: RulesData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'parts': {
      const g = innerExpr(d.inner)
      return [
        t.say(`${K}.step.last`, { g }),
        t.say(`${K}.step.parts`, { outer: apply(d.outer, u), inner: E.eq(u, g) }),
      ]
    }
    case 'product': {
      const p = productParts(d)
      return [
        t.say(`${K}.step.uv`, { u: E.eq(u, p.uE), v: E.eq(E.v('v'), vExpr(d.v)) }),
        t.say(`${K}.step.uv-prime`, {
          u: E.eq(E.v("u'"), p.uP),
          v: E.eq(E.v("v'"), vDerivative(d.v)),
        }),
        { ...t.say(`${K}.step.product-rule`), math: "f'(x) = u' \\cdot v + u \\cdot v'" },
        result(t, p.answer),
      ]
    }
    case 'chain': {
      const s = innerSlope(d.inner)
      return [
        ...chainSteps(t, d.outer, innerExpr(d.inner), s.k, s.p),
        { ...t.say(`${K}.step.chain-multiply`), math: eqM(fPrime(t), ex(t, chainAnswer(d))).tex },
      ]
    }
    case 'quotient': {
      const q = quotientParts(d)
      return [
        t.say(`${K}.step.uv`, { u: E.eq(u, q.U.e), v: E.eq(E.v('v'), q.V.e) }),
        t.say(`${K}.step.uv-prime`, { u: E.eq(E.v("u'"), q.U.d), v: E.eq(E.v("v'"), q.V.d) }),
        {
          ...t.say(`${K}.step.quotient-rule`),
          math: "f'(x) = \\frac{u' \\cdot v - u \\cdot v'}{v^{2}}",
        },
        result(t, q.answer),
      ]
    }
    case 'mixed': {
      const m = mixedParts(d)
      const kx = scaled(d.k, x)!
      if (d.kind === 'sinsq' || d.kind === 'cossq') {
        const g = E.fn(d.kind === 'sinsq' ? 'sin' : 'cos', x)
        return [
          t.say(`${K}.step.parts`, { outer: E.pow(u, E.num(2)), inner: E.eq(u, g) }),
          {
            ...t.say(`${K}.step.outer`),
            math: `2u \\quad\\Rightarrow\\quad ${t.latex(E.mul(E.num(2), g))}`,
          },
          {
            ...t.say(`${K}.step.inner`),
            math: `u' = ${t.latex(d.kind === 'sinsq' ? E.fn('cos', x) : E.neg(E.fn('sin', x)))}`,
          },
          { ...t.say(`${K}.step.chain-multiply`), math: eqM(fPrime(t), ex(t, m.answer)).tex },
        ]
      }
      const inner = d.kind === 'xexp' ? expOf(kx) : E.fn('sin', kx)
      const innerD = d.kind === 'xexp' ? scaled(d.k, expOf(kx))! : scaled(d.k, E.fn('cos', kx))!
      return [
        t.say(`${K}.step.uv`, { u: E.eq(u, x), v: E.eq(E.v('v'), inner) }),
        t.say(`${K}.step.v-chain`, { v: E.eq(E.v("v'"), innerD), k: d.k }),
        { ...t.say(`${K}.step.product-rule`), math: "f'(x) = u' \\cdot v + u \\cdot v'" },
        result(t, m.answer),
      ]
    }
    case 'value': {
      const spec = answerOf(d)
      const value = spec.kind === 'number' ? spec.value : rat(0)
      const exact = spec.kind === 'number' && !spec.tolerance
      const a = valueAt(d)
      return [
        {
          ...t.say(`${K}.step.value-rule.${d.kind}`),
          math: eqM(fPrime(t), ex(t, valueDerivative(d))).tex,
        },
        {
          ...t.say(`${K}.step.insert`, { a: said(ex(t, a)) }),
          math:
            chain(t, [fPrime(t, a), put(valueDerivative(d), a)]).tex +
            ` ${exact ? '=' : '\\approx'} ${t.latex(E.num(value))}`,
        },
      ]
    }
  }
}

function hints(d: RulesData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'parts':
      return [t.say(`${K}.hint.last`), t.say(`${K}.hint.inside`)]
    case 'product':
      return [t.say(`${K}.hint.product`), t.say(`${K}.hint.uv`)]
    case 'chain':
      return [t.say(`${K}.hint.chain`), t.say(`${K}.hint.inner`)]
    case 'quotient':
      return [t.say(`${K}.hint.quotient`), t.say(`${K}.hint.uv`)]
    case 'mixed':
    case 'value':
      return [t.say(`${K}.hint.which-rule`), t.say(`${K}.hint.inner`)]
  }
}

function feedback(tag: string, _d: RulesData, t: Toolkit): Said | undefined {
  switch (tag) {
    case RULES_TAG.productFactorwise:
      return t.say(`${K}.feedback.product-factorwise`)
    case RULES_TAG.quotientFactorwise:
      return t.say(`${K}.feedback.quotient-factorwise`)
    case RULES_TAG.quotientSign:
      return t.say(`${K}.feedback.quotient-sign`)
    case RULES_TAG.quotientNoSquare:
      return t.say(`${K}.feedback.quotient-no-square`)
    case RULES_TAG.chainOuterOnly:
      return t.say(`${K}.feedback.chain-outer-only`)
    default:
      return undefined
  }
}

export const calcDiffRulesGenerator = defineGenerator({
  id: 'calc.diff.rules.basic',
  skill: 'calc.diff.rules',
  levels: LEVELS,
  generate(level, rng): RulesData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** The note's examples. */
export const PRODUCT_EXAMPLE: RulesData = FALLBACK.product
export const CHAIN_EXAMPLE: RulesData = {
  form: 'chain',
  outer: { o: 'pow', n: 5 },
  inner: { k: 'lin', a: 2, b: 1 },
}
export const CHAIN_GENERAL: RulesData = FALLBACK.general
export const QUOTIENT_EXAMPLE: RulesData = FALLBACK.quotient
