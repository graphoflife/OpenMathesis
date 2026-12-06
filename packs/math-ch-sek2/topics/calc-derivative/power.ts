/**
 * calc.diff.power (theory.md sections 3 and 7): five levels.
 * 1. One power c·xⁿ.
 * 2. Polynomials of 2–4 terms (factor and sum rule).
 * 3. One root c·√x or reciprocal c/xⁿ, rewritten as a power first.
 * 4. Mixed: a power, a reciprocal and a root.
 * 5. f'(a) as a number for a polynomial.
 */
import { E, R, rat, type AnswerSpec, type Expr, type Rational, type Rng } from '@openmathesis/core'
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
  exprBug,
  fPrime,
  fx,
  nonzero,
  num,
  numberBugs,
  over,
  put,
  said,
  scaled,
  sum,
  x,
  xPow,
} from './notation.ts'

/** c·xⁿ (pow, n ≥ 0), c·√x (root) or c/xⁿ (recip, n ≥ 1). */
export interface PTerm {
  readonly c: number
  readonly k: 'pow' | 'root' | 'recip'
  readonly n: number
}

export type PowerData =
  | { readonly form: 'term'; readonly terms: readonly PTerm[] }
  | { readonly form: 'value'; readonly terms: readonly PTerm[]; readonly a: number }

type Stage = 'one' | 'sum' | 'roots' | 'mixed' | 'value'

interface PowerLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly PowerLevel[] = [
  {
    b: -1.2,
    stage: 'one',
    names: localized('Eine Potenz', 'Une puissance', 'Una potenza', 'One power', 'Ina potenza'),
  },
  {
    b: -0.5,
    stage: 'sum',
    names: localized(
      'Faktoren und Summen',
      'Facteurs et sommes',
      'Fattori e somme',
      'Factors and sums',
      'Facturs e summas',
    ),
  },
  {
    b: 0.2,
    stage: 'roots',
    names: localized(
      'Wurzeln und Kehrwerte',
      'Racines et inverses',
      'Radici e reciproci',
      'Roots and reciprocals',
      'Ragischs e valurs inversas',
    ),
  },
  {
    b: 0.8,
    stage: 'mixed',
    names: localized(
      'Gemischte Terme',
      'Termes mixtes',
      'Termini misti',
      'Mixed terms',
      'Terms maschadads',
    ),
  },
  {
    b: 1.3,
    stage: 'value',
    names: localized(
      'Ableitung an einer Stelle',
      'Dérivée en un point',
      'Derivata in un punto',
      'Derivative at a point',
      'Derivaziun en in punct',
    ),
  },
]

export const POWER_TAG = {
  exponentKept: 'calc.diff.power.exponent-kept',
  factorForgotten: 'calc.diff.power.factor-forgotten',
  constantKept: 'calc.diff.power.constant-kept',
  exponentUp: 'calc.diff.power.exponent-up',
  rootExponent: 'calc.diff.power.root-exponent',
} as const

const K = 'calc.diff.power'

// Terms ----------------------------------------------------------------------------------

/** The exponent of a term as a rational: n, 1/2 or −n. */
export const exponentOf = (p: PTerm): Rational =>
  p.k === 'pow' ? rat(p.n) : p.k === 'root' ? rat(1, 2) : rat(-p.n)

/** The term as written: 3x⁴, 4√x, 6/x². */
export function termExpr(p: PTerm): Expr | undefined {
  switch (p.k) {
    case 'pow':
      return scaled(p.c, xPow(p.n))
    case 'root':
      return scaled(p.c, E.fn('sqrt', x))
    case 'recip':
      return over(p.c, xPow(p.n)!)
  }
}

/** The term as a power: 4x^(1/2), 6x^(−2). */
export const powerForm = (p: PTerm): Expr | undefined => scaled(p.c, xPow(exponentOf(p)))

/** The derivative of a term, written back with roots and fractions: 2/√x, −12/x³. */
export function termDerivative(p: PTerm): Expr | undefined {
  switch (p.k) {
    case 'pow':
      return p.n === 0 ? undefined : scaled(p.c * p.n, xPow(p.n - 1))
    case 'root':
      return over(rat(p.c, 2), E.fn('sqrt', x))
    case 'recip':
      return over(-p.c * p.n, xPow(p.n + 1)!)
  }
}

/** n·c·x^(n−1) before collecting: 3 · 4x³, the step of the power rule. */
function ruleForm(p: PTerm): Expr | undefined {
  const e = exponentOf(p)
  if (e.n === 0) return undefined
  const lowered = xPow(R.sub(e, rat(1)))
  const factors: Expr[] = []
  if (p.c !== 1) factors.push(p.c < 0 ? E.group(E.num(p.c)) : E.num(p.c))
  factors.push(e.n < 0 ? E.group(num(e)) : num(e))
  if (lowered) factors.push(lowered)
  return factors.length === 1 ? factors[0]! : E.mul(...factors)
}

export const fExpr = (terms: readonly PTerm[]): Expr => sum(terms.map(termExpr))
export const dExpr = (terms: readonly PTerm[]): Expr => sum(terms.map(termDerivative))

/** The value of a polynomial term's derivative at a. */
const dValue = (p: PTerm, a: number): Rational =>
  p.n === 0 ? rat(0) : R.mul(rat(p.c * p.n), R.pow(rat(a), p.n - 1))

const hasNonPower = (terms: readonly PTerm[]) => terms.some((p) => p.k !== 'pow')

// Bugs -----------------------------------------------------------------------------------

/** The largest power term with n ≥ 2 (for exponent-kept and factor-forgotten). */
function topIndex(terms: readonly PTerm[], min: number): number {
  let best = -1
  terms.forEach((p, i) => {
    if (p.k === 'pow' && p.n >= min && (best < 0 || p.n > terms[best]!.n)) best = i
  })
  return best
}

/** The derivative with term i replaced by `wrong` (undefined if i < 0). */
function replaced(
  terms: readonly PTerm[],
  i: number,
  wrong: (p: PTerm) => Expr | undefined,
): Expr | undefined {
  if (i < 0) return undefined
  return sum(terms.map((p, j) => (j === i ? wrong(p) : termDerivative(p))))
}

/** The wrong derivatives of section 6, as expressions. */
function wrongDerivatives(terms: readonly PTerm[]): { tag: string; e: Expr | undefined }[] {
  const top = topIndex(terms, 2)
  const constant = terms.find((p) => p.k === 'pow' && p.n === 0)
  const recip = terms.findIndex((p) => p.k === 'recip')
  const root = terms.findIndex((p) => p.k === 'root')
  return [
    {
      tag: POWER_TAG.exponentKept,
      e: replaced(terms, top, (p) => scaled(p.c * p.n, xPow(p.n))),
    },
    {
      tag: POWER_TAG.factorForgotten,
      e: replaced(terms, top, (p) => scaled(p.c, xPow(p.n - 1))),
    },
    {
      tag: POWER_TAG.constantKept,
      e: constant ? sum([dExpr(terms), scaled(constant.c)]) : undefined,
    },
    {
      // n·x^(n+1) for the negative exponent −n: −n·c·x^(1−n).
      tag: POWER_TAG.exponentUp,
      e: replaced(terms, recip, (p) =>
        p.n === 1 ? scaled(-p.c) : over(-p.c * p.n, xPow(p.n - 1)!),
      ),
    },
    {
      tag: POWER_TAG.rootExponent,
      e: replaced(terms, root, (p) => scaled(rat(p.c, 2), xPow(rat(3, 2)))),
    },
  ]
}

function valueAt(terms: readonly PTerm[], a: number): Rational {
  return terms.reduce((s, p) => R.add(s, dValue(p, a)), rat(0))
}

function bugsOf(d: PowerData): BugDef[] {
  const wrong = wrongDerivatives(d.terms)
  if (d.form === 'term') {
    return distinctBugs(
      { kind: 'expression', value: dExpr(d.terms) },
      wrong.map((w) => exprBug(w.tag, w.e)),
    )
  }
  // f'(a) from the wrong derivative (polynomials only).
  return numberBugs(
    valueAt(d.terms, d.a),
    undefined,
    wrong.map((w) => ({
      tag: w.tag,
      value: w.e ? evalPoly(w.e, d.a) : undefined,
    })),
  )
}

/** A polynomial expression in x at a (whole exponents only). */
function evalPoly(e: Expr, a: number): Rational {
  switch (e.t) {
    case 'num':
      return e.v
    case 'var':
      return rat(a)
    case 'neg':
      return R.neg(evalPoly(e.arg, a))
    case 'group':
      return evalPoly(e.arg, a)
    case 'add':
      return e.args.reduce((s, p) => R.add(s, evalPoly(p, a)), rat(0))
    case 'mul':
      return e.args.reduce((s, p) => R.mul(s, evalPoly(p, a)), rat(1))
    case 'pow': {
      const n = e.exp.t === 'num' ? e.exp.v.n : 1
      return R.pow(evalPoly(e.base, a), n)
    }
    default:
      throw new Error(`not a polynomial: ${e.t}`)
  }
}

// Generation -----------------------------------------------------------------------------

/** 2–4 polynomial terms with distinct degrees from 4 down to 0, the first positive. */
function polynomial(rng: Rng, count: number, maxDegree: number): PTerm[] {
  const degrees: number[] = []
  const top = rng.int(2, maxDegree)
  degrees.push(top)
  const rest = [...Array(top).keys()].reverse()
  while (degrees.length < count && rest.length > 0) {
    const i = rng.int(0, rest.length - 1)
    degrees.push(rest.splice(i, 1)[0]!)
  }
  degrees.sort((a, b) => b - a)
  return degrees.map((n, i) => ({ c: i === 0 ? rng.int(1, 9) : nonzero(rng, 9), k: 'pow', n }))
}

function candidate(level: PowerLevel, rng: Rng): PowerData {
  switch (level.stage) {
    case 'one':
      return {
        form: 'term',
        terms: [{ c: rng.int(1, 9), k: 'pow', n: rng.int(2, 6) }],
      }
    case 'sum':
      return { form: 'term', terms: polynomial(rng, rng.int(2, 4), 4) }
    case 'roots':
      return {
        form: 'term',
        terms: [
          rng.chance(0.4)
            ? { c: rng.pick([1, 2, 4, 6, 8, 10, -2, -4, -6]), k: 'root', n: 0 }
            : { c: nonzero(rng, 8), k: 'recip', n: rng.int(1, 3) },
        ],
      }
    case 'mixed': {
      const terms: PTerm[] = [
        { c: rng.int(1, 6), k: 'pow', n: rng.int(2, 3) },
        { c: nonzero(rng, 9), k: 'recip', n: rng.int(1, 2) },
        { c: rng.pick([2, 4, 6, -2, -4, -6]), k: 'root', n: 0 },
      ]
      if (rng.chance(0.3)) terms.push({ c: nonzero(rng, 9), k: 'pow', n: 0 })
      return { form: 'term', terms }
    }
    case 'value':
      return {
        form: 'value',
        terms: polynomial(rng, rng.int(2, 3), 3),
        a: rng.pick([-3, -2, -1, 2, 3, 4]),
      }
  }
}

function problems(d: PowerData, level: PowerLevel): string[] {
  const out: string[] = []
  const pows = d.terms.filter((p) => p.k === 'pow')
  switch (level.stage) {
    case 'one':
      if (d.form !== 'term' || d.terms.length !== 1 || pows.length !== 1) out.push('one power')
      else if (pows[0]!.n < 2 || pows[0]!.n > 6) out.push('n from 2 to 6')
      break
    case 'sum':
      if (d.form !== 'term' || hasNonPower(d.terms)) out.push('a polynomial')
      if (d.terms.length < 2 || d.terms.length > 4) out.push('2–4 terms')
      break
    case 'roots':
      if (d.form !== 'term' || d.terms.length !== 1 || !hasNonPower(d.terms))
        out.push('one root or reciprocal')
      break
    case 'mixed':
      if (
        d.form !== 'term' ||
        !d.terms.some((p) => p.k === 'recip') ||
        !d.terms.some((p) => p.k === 'root')
      )
        out.push('a power, a reciprocal and a root')
      break
    case 'value':
      if (d.form !== 'value' || hasNonPower(d.terms)) out.push("f'(a) of a polynomial")
      else if (d.a === 0 || d.a === 1 || d.a < -3 || d.a > 4) out.push('a from −3 to 4, not 0 or 1')
      break
  }
  if (d.terms.some((p) => Math.abs(p.c) > 10 || p.c === 0)) out.push('coefficients ±1–10')
  return out
}

const FALLBACK: Readonly<Record<Stage, PowerData>> = {
  one: { form: 'term', terms: [{ c: 1, k: 'pow', n: 5 }] },
  sum: {
    form: 'term',
    terms: [
      { c: 3, k: 'pow', n: 4 },
      { c: -2, k: 'pow', n: 2 },
      { c: 7, k: 'pow', n: 1 },
      { c: -5, k: 'pow', n: 0 },
    ],
  },
  roots: { form: 'term', terms: [{ c: 4, k: 'root', n: 0 }] },
  mixed: {
    form: 'term',
    terms: [
      { c: 5, k: 'pow', n: 2 },
      { c: -6, k: 'recip', n: 1 },
      { c: 2, k: 'root', n: 0 },
    ],
  },
  value: {
    form: 'value',
    terms: [
      { c: 1, k: 'pow', n: 2 },
      { c: -3, k: 'pow', n: 1 },
    ],
    a: 4,
  },
}

function answerOf(d: PowerData): AnswerSpec {
  return d.form === 'term'
    ? { kind: 'expression', value: dExpr(d.terms) }
    : { kind: 'number', value: valueAt(d.terms, d.a) }
}

// Texts ----------------------------------------------------------------------------------

const fEq = (t: Toolkit, terms: readonly PTerm[]) => said(eqM(ex(t, fx), ex(t, fExpr(terms))))

function render(d: PowerData, t: Toolkit): Prompt {
  if (d.form === 'term') {
    return {
      ...t.say(`${K}.prompt.term`, { f: fEq(t, d.terms) }),
      input: { kind: 'expression', variables: ['x'], before: `$${fPrime(t).tex} =$` },
    }
  }
  const at = fPrime(t, E.num(d.a))
  return {
    ...t.say(`${K}.prompt.value`, { f: fEq(t, d.terms), at: said(at) }),
    input: { kind: 'number', keypad: 'signed', before: `$${at.tex} =$` },
  }
}

function explain(d: PowerData, t: Toolkit): Step[] {
  const steps: Step[] = []
  const fp = fPrime(t)
  if (hasNonPower(d.terms)) {
    steps.push({
      ...t.say(`${K}.step.rewrite`),
      math: chain(t, [fx, fExpr(d.terms), sum(d.terms.map(powerForm))]).tex,
    })
  }
  steps.push({
    ...t.say(`${K}.step.rule`),
    math: `${fp.tex} = ${t.latex(sum(d.terms.map(ruleForm)))}`,
  })
  if (d.terms.some((p) => p.k === 'pow' && p.n === 0)) steps.push(t.say(`${K}.step.constant`))
  const result = eqM(fp, ex(t, dExpr(d.terms)))
  if (d.form === 'term') {
    steps.push({
      ...t.say(hasNonPower(d.terms) ? `${K}.step.back` : `${K}.step.collect`),
      math: result.tex,
    })
    return steps
  }
  steps.push({ ...t.say(`${K}.step.collect`), math: result.tex })
  const a = E.num(d.a)
  steps.push({
    ...t.say(`${K}.step.insert`, { a: d.a }),
    math: chain(t, [fPrime(t, a), put(dExpr(d.terms), a), E.num(valueAt(d.terms, d.a))]).tex,
  })
  return steps
}

function hints(d: PowerData, t: Toolkit): Said[] {
  if (d.form === 'value') return [t.say(`${K}.hint.first-derive`), t.say(`${K}.hint.insert`)]
  if (hasNonPower(d.terms)) return [t.say(`${K}.hint.rewrite`), t.say(`${K}.hint.rule`)]
  return [t.say(`${K}.hint.rule`), t.say(`${K}.hint.terms`)]
}

function feedback(tag: string, d: PowerData, t: Toolkit): Said | undefined {
  const top = d.terms[topIndex(d.terms, 2)]
  const recip = d.terms.find((p) => p.k === 'recip')
  switch (tag) {
    case POWER_TAG.exponentKept:
      return top ? t.say(`${K}.feedback.exponent-kept`, { n: top.n, n1: top.n - 1 }) : undefined
    case POWER_TAG.factorForgotten:
      return top ? t.say(`${K}.feedback.factor-forgotten`, { n: top.n }) : undefined
    case POWER_TAG.constantKept:
      return t.say(`${K}.feedback.constant-kept`)
    case POWER_TAG.exponentUp:
      return recip
        ? t.say(`${K}.feedback.exponent-up`, {
            e: E.eq(E.add(E.num(-recip.n), E.num(-1)), E.num(-recip.n - 1)),
          })
        : undefined
    case POWER_TAG.rootExponent:
      return t.say(`${K}.feedback.root-exponent`, {
        e: E.eq(E.add(E.frac(E.num(1), E.num(2)), E.num(-1)), E.neg(E.frac(E.num(1), E.num(2)))),
      })
    default:
      return undefined
  }
}

export const calcDiffPowerGenerator = defineGenerator({
  id: 'calc.diff.power.basic',
  skill: 'calc.diff.power',
  levels: LEVELS,
  generate(level, rng): PowerData {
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

/** Classic examples for lessons and the summary. */
export const POLY_EXAMPLE: PowerData = FALLBACK.sum
export const ROOT_EXAMPLE: PowerData = FALLBACK.roots
export const RECIP_EXAMPLE: PowerData = { form: 'term', terms: [{ c: 1, k: 'recip', n: 3 }] }
