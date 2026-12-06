/**
 * calc.diff.functions (theory.md sections 3 and 7): four levels, x in radians.
 * 1. One function: sin x, cos x or eˣ.
 * 2. Factors and sums of sin, cos, eˣ and a constant.
 * 3. With ln x and powers of x.
 * 4. f'(a) as a number at a = 0, π/2, π, 1 or e (rounded to two decimals when it
 *    is not a whole number).
 */
import {
  E,
  PI,
  EULER,
  rat,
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
  eqM,
  ex,
  expOf,
  exprBug,
  fPrime,
  fx,
  nonzero,
  numberBugs,
  over,
  put,
  rounded,
  said,
  scaled,
  sum,
  x,
  xPow,
} from './notation.ts'

export type G = 'sin' | 'cos' | 'exp' | 'ln' | 'pow' | 'const'

/** c·g(x); for pow c·xⁿ. */
export interface FTerm {
  readonly c: number
  readonly g: G
  readonly n?: number
}

export type At = 'zero' | 'half-pi' | 'pi' | 'one' | 'e'

export type FunctionsData =
  | { readonly form: 'term'; readonly terms: readonly FTerm[] }
  | { readonly form: 'value'; readonly terms: readonly FTerm[]; readonly at: At }

type Stage = 'one' | 'sum' | 'ln' | 'value'

interface FunctionsLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly FunctionsLevel[] = [
  {
    b: -1.1,
    stage: 'one',
    names: localized(
      'sin, cos und eˣ',
      'sin, cos et eˣ',
      'sin, cos ed eˣ',
      'sin, cos and eˣ',
      'sin, cos ed eˣ',
    ),
  },
  {
    b: -0.3,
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
    b: 0.4,
    stage: 'ln',
    names: localized(
      'Mit ln x und Potenzen',
      'Avec ln x et des puissances',
      'Con ln x e potenze',
      'With ln x and powers',
      'Cun ln x e potenzas',
    ),
  },
  {
    b: 1.1,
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

export const FUNCTIONS_TAG = {
  cosSign: 'calc.diff.functions.cos-sign',
  expPowerRule: 'calc.diff.functions.exp-power-rule',
  lnAsExp: 'calc.diff.functions.ln-as-exp',
} as const

const K = 'calc.diff.functions'

// Mathematics ----------------------------------------------------------------------------

export function termExpr(p: FTerm): Expr | undefined {
  switch (p.g) {
    case 'sin':
    case 'cos':
    case 'ln':
      return scaled(p.c, E.fn(p.g, x))
    case 'exp':
      return scaled(p.c, expOf(x))
    case 'pow':
      return scaled(p.c, xPow(p.n ?? 1))
    case 'const':
      return scaled(p.c)
  }
}

export function termDerivative(p: FTerm): Expr | undefined {
  switch (p.g) {
    case 'sin':
      return scaled(p.c, E.fn('cos', x))
    case 'cos':
      return scaled(-p.c, E.fn('sin', x))
    case 'exp':
      return scaled(p.c, expOf(x))
    case 'ln':
      return over(p.c, x)
    case 'pow': {
      const n = p.n ?? 1
      return scaled(p.c * n, xPow(n - 1))
    }
    case 'const':
      return undefined
  }
}

export const fExpr = (terms: readonly FTerm[]): Expr => sum(terms.map(termExpr))
export const dExpr = (terms: readonly FTerm[]): Expr => sum(terms.map(termDerivative))

const AT_VALUE: Readonly<Record<At, number>> = {
  zero: 0,
  'half-pi': Math.PI / 2,
  pi: Math.PI,
  one: 1,
  e: Math.E,
}

export const atExpr = (at: At): Expr => {
  switch (at) {
    case 'zero':
      return E.num(0)
    case 'half-pi':
      return E.frac(PI, E.num(2))
    case 'pi':
      return PI
    case 'one':
      return E.num(1)
    case 'e':
      return EULER
  }
}

/** The derivative of a term at v as a float; `wrong` gives a bug's version. */
function termSlope(p: FTerm, v: number): number {
  switch (p.g) {
    case 'sin':
      return p.c * Math.cos(v)
    case 'cos':
      return -p.c * Math.sin(v)
    case 'exp':
      return p.c * Math.exp(v)
    case 'ln':
      return p.c / v
    case 'pow': {
      const n = p.n ?? 1
      return p.c * n * v ** (n - 1)
    }
    case 'const':
      return 0
  }
}

/** A float as an answer: exact when it is (almost) whole, else rounded to two decimals. */
function asAnswer(v: number): { value: Rational; exact: boolean } {
  const r = Math.round(v)
  if (Math.abs(v - r) < 1e-9) return { value: rat(r === 0 ? 0 : r), exact: true }
  return { value: rounded(v), exact: false }
}

const slopeAt = (
  terms: readonly FTerm[],
  at: At,
  swap?: (p: FTerm, v: number) => number | undefined,
) => terms.reduce((s, p) => s + (swap?.(p, AT_VALUE[at]) ?? termSlope(p, AT_VALUE[at])), 0)

const TOLERANCE = rat(1, 100)

function answerOf(d: FunctionsData): AnswerSpec {
  if (d.form === 'term') return { kind: 'expression', value: dExpr(d.terms) }
  const { value, exact } = asAnswer(slopeAt(d.terms, d.at))
  return exact ? { kind: 'number', value } : { kind: 'number', value, tolerance: TOLERANCE }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

/** The wrong derivative of a term under a bug, or undefined if the bug does not touch it. */
function wrongTerm(tag: string, p: FTerm): Expr | undefined {
  if (tag === FUNCTIONS_TAG.cosSign && p.g === 'cos') return scaled(p.c, E.fn('sin', x))
  if (tag === FUNCTIONS_TAG.expPowerRule && p.g === 'exp')
    return scaled(p.c, E.mul(x, expOf(E.add(x, E.num(-1)))))
  if (tag === FUNCTIONS_TAG.lnAsExp && p.g === 'ln') return scaled(p.c, E.fn('ln', x))
  return undefined
}

function wrongSlope(tag: string, p: FTerm, v: number): number | undefined {
  if (tag === FUNCTIONS_TAG.cosSign && p.g === 'cos') return p.c * Math.sin(v)
  if (tag === FUNCTIONS_TAG.expPowerRule && p.g === 'exp') return p.c * v * Math.exp(v - 1)
  if (tag === FUNCTIONS_TAG.lnAsExp && p.g === 'ln') return p.c * Math.log(v)
  return undefined
}

const TAGS = [FUNCTIONS_TAG.cosSign, FUNCTIONS_TAG.expPowerRule, FUNCTIONS_TAG.lnAsExp] as const

const touches = (tag: string, terms: readonly FTerm[]) =>
  terms.some((p) => wrongTerm(tag, p) !== undefined)

function bugsOf(d: FunctionsData): BugDef[] {
  const tags = TAGS.filter((tag) => touches(tag, d.terms))
  if (d.form === 'term') {
    return distinctBugs(
      { kind: 'expression', value: dExpr(d.terms) },
      tags.map((tag) =>
        exprBug(tag, sum(d.terms.map((p) => wrongTerm(tag, p) ?? termDerivative(p)))),
      ),
    )
  }
  const spec = answerOf(d)
  if (spec.kind !== 'number') return []
  return numberBugs(
    spec.value,
    spec.tolerance,
    tags.map((tag) => {
      const v = slopeAt(d.terms, d.at, (p, at) => wrongSlope(tag, p, at))
      return { tag, value: Number.isFinite(v) ? asAnswer(v).value : undefined }
    }),
  )
}

// Generation -----------------------------------------------------------------------------

const ALLOWED_AT: Readonly<Record<At, readonly G[]>> = {
  zero: ['sin', 'cos', 'exp', 'pow', 'const'],
  'half-pi': ['sin', 'cos', 'const'],
  pi: ['sin', 'cos', 'const'],
  one: ['ln', 'pow', 'exp', 'const'],
  e: ['ln', 'pow', 'const'],
}

function pickTerms(rng: Rng, kinds: readonly G[], count: number, maxC: number): FTerm[] {
  const pool = [...kinds]
  const out: FTerm[] = []
  while (out.length < count && pool.length > 0) {
    const g = pool.splice(rng.int(0, pool.length - 1), 1)[0]!
    const c = out.length === 0 ? rng.int(1, maxC) : nonzero(rng, maxC)
    out.push(g === 'pow' ? { c, g, n: rng.int(2, 3) } : { c, g })
  }
  // A constant goes last.
  return [...out.filter((p) => p.g !== 'const'), ...out.filter((p) => p.g === 'const')]
}

function candidate(level: FunctionsLevel, rng: Rng): FunctionsData {
  switch (level.stage) {
    case 'one':
      return {
        form: 'term',
        terms: [
          { c: rng.chance(0.4) ? 1 : nonzero(rng, 9), g: rng.pick(['sin', 'cos', 'exp'] as const) },
        ],
      }
    case 'sum':
      return {
        form: 'term',
        terms: pickTerms(rng, ['sin', 'cos', 'exp', 'const'], rng.int(2, 3), 9),
      }
    case 'ln': {
      const terms = pickTerms(rng, ['pow', 'sin', 'cos', 'exp'], 2, 6)
      const ln: FTerm = { c: rng.chance(0.5) ? 1 : nonzero(rng, 5), g: 'ln' }
      return { form: 'term', terms: rng.chance(0.5) ? [ln, ...terms] : [...terms, ln] }
    }
    case 'value': {
      const at = rng.pick(['zero', 'zero', 'half-pi', 'pi', 'one', 'e'] as const)
      const kinds = ALLOWED_AT[at]
      let terms = pickTerms(rng, kinds, 2, 5)
      if (at === 'e' || at === 'one') {
        if (!terms.some((p) => p.g === 'ln'))
          terms = [{ c: rng.int(1, 4), g: 'ln' }, ...terms.slice(1)]
      }
      if (at === 'e') terms = terms.map((p) => (p.g === 'pow' ? { ...p, n: 1 } : p))
      return { form: 'value', terms, at }
    }
  }
}

function problems(d: FunctionsData, level: FunctionsLevel): string[] {
  const out: string[] = []
  const gs = d.terms.map((p) => p.g)
  if (new Set(gs).size !== gs.length) out.push('each kind once')
  switch (level.stage) {
    case 'one':
      if (d.form !== 'term' || d.terms.length !== 1 || !['sin', 'cos', 'exp'].includes(gs[0]!))
        out.push('one of sin, cos, eˣ')
      break
    case 'sum':
      if (d.form !== 'term' || d.terms.length < 2 || gs.includes('ln') || gs.includes('pow'))
        out.push('sums of sin, cos, eˣ and a constant')
      if (!gs.some((g) => g !== 'const')) out.push('a function in the sum')
      break
    case 'ln':
      if (d.form !== 'term' || !gs.includes('ln')) out.push('with ln x')
      break
    case 'value':
      if (d.form !== 'value') out.push('a value')
      else {
        if (!gs.every((g) => ALLOWED_AT[d.at].includes(g))) out.push(`functions at ${d.at}`)
        if (d.at === 'e' && d.terms.some((p) => p.g === 'pow' && p.n !== 1)) out.push('only x at e')
        if (!gs.some((g) => g !== 'const')) out.push('a function in the sum')
        if (!Number.isFinite(slopeAt(d.terms, d.at))) out.push("f'(a) defined")
      }
      break
  }
  if (d.terms.some((p) => p.c === 0 || Math.abs(p.c) > 9)) out.push('coefficients ±1–9')
  return out
}

const FALLBACK: Readonly<Record<Stage, FunctionsData>> = {
  one: { form: 'term', terms: [{ c: 1, g: 'cos' }] },
  sum: {
    form: 'term',
    terms: [
      { c: 3, g: 'exp' },
      { c: -2, g: 'sin' },
      { c: 5, g: 'const' },
    ],
  },
  ln: {
    form: 'term',
    terms: [
      { c: 1, g: 'ln' },
      { c: 1, g: 'pow', n: 2 },
      { c: -1, g: 'cos' },
    ],
  },
  value: {
    form: 'value',
    terms: [
      { c: 2, g: 'sin' },
      { c: 1, g: 'const' },
    ],
    at: 'zero',
  },
}

// Texts ----------------------------------------------------------------------------------

const fEq = (t: Toolkit, terms: readonly FTerm[]) => said(eqM(ex(t, fx), ex(t, fExpr(terms))))

function render(d: FunctionsData, t: Toolkit): Prompt {
  if (d.form === 'term') {
    return {
      ...t.say(`${K}.prompt.term`, { f: fEq(t, d.terms) }),
      input: { kind: 'expression', variables: ['x'], before: `$${fPrime(t).tex} =$` },
    }
  }
  const at = fPrime(t, atExpr(d.at))
  const spec = answerOf(d)
  const exact = spec.kind === 'number' && !spec.tolerance
  return {
    ...t.say(`${K}.prompt.value`, {
      f: fEq(t, d.terms),
      at: said(at),
      exact: exact ? 'yes' : 'no',
    }),
    input: { kind: 'number', keypad: 'signed', before: `$${at.tex} =$` },
  }
}

/** The rules used, one sentence each, in the order of the terms. */
function ruleSteps(terms: readonly FTerm[], t: Toolkit): Step[] {
  const seen = new Set<G>()
  const steps: Step[] = []
  for (const p of terms) {
    if (seen.has(p.g)) continue
    seen.add(p.g)
    steps.push(t.say(`${K}.step.rule.${p.g}`))
  }
  return steps
}

function explain(d: FunctionsData, t: Toolkit): Step[] {
  const steps = ruleSteps(d.terms, t)
  const fp = fPrime(t)
  const result = eqM(fp, ex(t, dExpr(d.terms)))
  if (d.form === 'term') {
    steps.push({ ...t.say(`${K}.step.result`), math: result.tex })
    return steps
  }
  steps.push({ ...t.say(`${K}.step.derive`), math: result.tex })
  const a = atExpr(d.at)
  const spec = answerOf(d)
  const value = spec.kind === 'number' ? spec.value : rat(0)
  const exact = spec.kind === 'number' && !spec.tolerance
  steps.push({
    ...t.say(`${K}.step.insert`, { a: said(ex(t, a)) }),
    math: `${fPrime(t, a).tex} = ${t.latex(put(dExpr(d.terms), a))} ${exact ? '=' : '\\approx'} ${t.latex(E.num(value))}`,
  })
  return steps
}

function hints(d: FunctionsData, t: Toolkit): Said[] {
  if (d.form === 'value') return [t.say(`${K}.hint.first-derive`), t.say(`${K}.hint.radians`)]
  return [t.say(`${K}.hint.table`), t.say(`${K}.hint.factors`)]
}

function feedback(tag: string, _d: FunctionsData, t: Toolkit): Said | undefined {
  switch (tag) {
    case FUNCTIONS_TAG.cosSign:
      return t.say(`${K}.feedback.cos-sign`)
    case FUNCTIONS_TAG.expPowerRule:
      return t.say(`${K}.feedback.exp-power-rule`)
    case FUNCTIONS_TAG.lnAsExp:
      return t.say(`${K}.feedback.ln-as-exp`)
    default:
      return undefined
  }
}

export const calcDiffFunctionsGenerator = defineGenerator({
  id: 'calc.diff.functions.basic',
  skill: 'calc.diff.functions',
  levels: LEVELS,
  generate(level, rng): FunctionsData {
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
export const MIXED_EXAMPLE: FunctionsData = {
  form: 'term',
  terms: [
    { c: 3, g: 'exp' },
    { c: -2, g: 'sin' },
    { c: 1, g: 'ln' },
  ],
}
export const LN_AT_E: FunctionsData = { form: 'value', terms: [{ c: 1, g: 'ln' }], at: 'e' }
