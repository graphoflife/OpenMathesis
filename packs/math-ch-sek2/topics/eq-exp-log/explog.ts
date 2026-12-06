/**
 * eq.exp.log (theory.md sections 3 and 7): five levels with the calculator. Levels 1–4 ask
 * half the items for the exact value (an expression with ln, compared by value) and half for
 * x rounded to 2 decimals.
 * 1. bˣ = c (2ˣ = 10, eˣ = 7).
 * 2. a · bˣ = c (3 · 1.05ˣ = 6), also as a savings account in years.
 * 3. b^(px + q) = c (5²ˣ⁻¹ = 40).
 * 4. Two bases (2ˣ = 3ˣ⁻¹).
 * 5. Substitution u = bˣ (4ˣ − 3 · 2ˣ − 4 = 0), extended.
 */
import { E, rat, type AnswerSpec, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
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
  approx,
  baseExpr,
  chain,
  ex,
  lnOf,
  nearBoundary,
  nm,
  numExpr,
  round2,
  said,
  TOLERANCE,
  type M,
  mth,
} from './notation.ts'
import { linExpr, X_EXPR } from './terms.ts'

export type Mode = 'exact' | 'round'

/** A base in thousandths (1050 = 1.05) or Euler's e. */
export type BaseK = number | 'e'

export type ExpLogData =
  /** bˣ = c. */
  | { readonly form: 'simple'; readonly b: BaseK; readonly c: number; readonly mode: Mode }
  /** a · bˣ = c (c in hundredths); `savings`: a capital, b = 1 + interest, c the target, in years. */
  | {
      readonly form: 'coef'
      readonly a: number
      readonly b: number
      readonly c100: number
      readonly mode: Mode
      readonly savings: boolean
    }
  /** b^(px + q) = c. */
  | {
      readonly form: 'linear'
      readonly b: number
      readonly p: number
      readonly q: number
      readonly c: number
      readonly mode: Mode
    }
  /** b1ˣ = b2^(x + q). */
  | {
      readonly form: 'two'
      readonly b1: number
      readonly b2: number
      readonly q: number
      readonly mode: Mode
    }
  /** (b²)ˣ − (bᵏ − m) · bˣ − bᵏ · m = 0: u = bˣ is bᵏ or −m, x = k. */
  | { readonly form: 'subst'; readonly b: number; readonly k: number; readonly m: number }

type Stage = 'simple' | 'coef' | 'linear' | 'two' | 'subst'

interface ExpLogLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly ExpLogLevel[] = [
  {
    b: -1.2,
    stage: 'simple',
    names: localized('bˣ = c', 'bˣ = c', 'bˣ = c', 'bˣ = c', 'bˣ = c'),
  },
  {
    b: -0.5,
    stage: 'coef',
    names: localized(
      'Mit einem Faktor vor der Potenz',
      'Avec un facteur devant la puissance',
      'Con un fattore davanti alla potenza',
      'With a factor in front of the power',
      'Cun in factur davant la potenza',
    ),
  },
  {
    b: 0.2,
    stage: 'linear',
    names: localized(
      'Lineare Hochzahl',
      'Exposant linéaire',
      'Esponente lineare',
      'Linear exponent',
      'Exponent linear',
    ),
  },
  {
    b: 0.9,
    stage: 'two',
    names: localized(
      'Zwei verschiedene Basen',
      'Deux bases différentes',
      'Due basi diverse',
      'Two different bases',
      'Duas basas differentas',
    ),
  },
  {
    b: 1.4,
    stage: 'subst',
    extended: true,
    names: localized(
      'Substitution',
      'Substitution',
      'Sostituzione',
      'Substitution',
      'Substituziun',
    ),
  },
]

const TAG = {
  intoBase: 'eq.exp.log.coefficient-into-base',
  subtracted: 'eq.exp.log.coefficient-subtracted',
  merged: 'eq.exp.log.quotient-merged',
  notSolved: 'eq.exp.log.exponent-not-solved',
} as const

type Simple = Extract<ExpLogData, { form: 'simple' }>
type Coef = Extract<ExpLogData, { form: 'coef' }>
type Linear = Extract<ExpLogData, { form: 'linear' }>
type Two = Extract<ExpLogData, { form: 'two' }>
type Subst = Extract<ExpLogData, { form: 'subst' }>

// Values --------------------------------------------------------------------------------

const bValue = (b: BaseK): number => (b === 'e' ? Math.E : b / 1000)
/** The base as a core expression (1.05, 2 or e). */
const bExpr = (b: BaseK): Expr => (b === 'e' ? baseExpr('e') : numExpr(rat(b, 1000)))

/** The isolated right side q of a coef item: c / a. */
const coefQ = (d: Coef) => rat(d.c100, 100 * d.a)

/** A value as an exact expression and as a number. */
interface Val {
  readonly e: Expr
  readonly v: number
}

const lnNum = (x: number) => Math.log(x)

/** c · ln-term (c = 1: the term alone). */
const scaledLn = (c: number, l: Expr): Expr => (c === 1 ? l : E.mul(E.num(c), l))

/** ln c / ln b (base e: ln c). */
function quotient(c: Expr, cv: number, b: BaseK): Val {
  if (b === 'e') return { e: E.fn('ln', c), v: lnNum(cv) }
  return { e: E.frac(E.fn('ln', c), lnOf(bExpr(b))), v: lnNum(cv) / lnNum(bValue(b)) }
}

/** (w − q) / p for an exact w. */
function solveLinear(w: Val, p: number, q: number): Val {
  const top = q === 0 ? w.e : q > 0 ? E.sub(w.e, E.num(q)) : E.add(w.e, E.num(-q))
  return { e: p === 1 ? top : E.frac(top, E.num(p)), v: (w.v - q) / p }
}

function solution(d: ExpLogData): Val {
  switch (d.form) {
    case 'simple':
      return quotient(E.num(d.c), d.c, d.b)
    case 'coef': {
      const q = coefQ(d)
      return quotient(numExpr(q), q.n / q.d, d.b)
    }
    case 'linear':
      return solveLinear(quotient(E.num(d.c), d.c, d.b * 1000), d.p, d.q)
    case 'two': {
      // q < 0: numerator and denominator times −1, so the fraction shows no minus sign.
      const [l1, l2] = [lnOf(d.b1), lnOf(d.b2)]
      return {
        e: E.frac(scaledLn(Math.abs(d.q), l2), d.q > 0 ? E.sub(l1, l2) : E.sub(l2, l1)),
        v: (d.q * lnNum(d.b2)) / (lnNum(d.b1) - lnNum(d.b2)),
      }
    }
    case 'subst':
      return { e: E.num(d.k), v: d.k }
  }
}

function answerOf(d: ExpLogData): AnswerSpec {
  if (d.form === 'subst') return { kind: 'number', value: rat(d.k) }
  const s = solution(d)
  if (d.mode === 'exact') return { kind: 'expression', value: s.e }
  return { kind: 'number', value: round2(s.v), places: 2, tolerance: TOLERANCE }
}

function valueAs(d: ExpLogData, s: Val): AnswerValue {
  if (d.form !== 'subst' && d.mode === 'exact') return { kind: 'expression', value: s.e }
  return { kind: 'number', value: round2(s.v) }
}

// Bugs (theory.md section 6) ------------------------------------------------------------

/** log₁₀(q / b) for an exact q. */
function merged(q: Expr, qv: number, b: BaseK): Val | undefined {
  if (b === 'e') return undefined
  const bv = bValue(b)
  if (Math.abs(qv / bv - 1) < 1e-9) return undefined
  return { e: E.fn('log', E.frac(q, bExpr(b))), v: Math.log10(qv / bv) }
}

function bugsOf(d: ExpLogData): BugDef[] {
  const out: BugDef[] = []
  const bug = (tag: string, s: Val | undefined) => {
    if (!s || !Number.isFinite(s.v)) return
    out.push({ tag, answer: valueAs(d, s) })
  }
  switch (d.form) {
    case 'simple':
      bug(TAG.merged, merged(E.num(d.c), d.c, d.b))
      break
    case 'coef': {
      const q = coefQ(d)
      const c = rat(d.c100, 100)
      const ab = rat(d.a * d.b, 1000)
      if (ab.n !== ab.d)
        bug(TAG.intoBase, {
          e: E.frac(lnOf(numExpr(c)), lnOf(numExpr(ab))),
          v: lnNum(d.c100 / 100) / lnNum((d.a * d.b) / 1000),
        })
      if (d.c100 > 100 * d.a) {
        const diff = rat(d.c100 - 100 * d.a, 100)
        bug(TAG.subtracted, quotient(numExpr(diff), diff.n / diff.d, d.b))
      }
      bug(TAG.merged, merged(numExpr(q), q.n / q.d, d.b))
      break
    }
    case 'linear': {
      bug(TAG.notSolved, quotient(E.num(d.c), d.c, d.b * 1000))
      const m = merged(E.num(d.c), d.c, d.b * 1000)
      if (m) bug(TAG.merged, solveLinear(m, d.p, d.q))
      break
    }
    default:
      break
  }
  return distinctBugs(valueAs(d, solution(d)), out)
}

// Generation ----------------------------------------------------------------------------

/** Bases of level 1, in thousandths, and e. */
const SIMPLE_BASES: readonly BaseK[] = [1500, 2000, 3000, 4000, 5000, 6000, 7000, 9000, 'e']
const COEF_A = [2, 3, 4, 5, 8, 10, 20, 25, 50, 100, 200, 500, 1000, 2000, 5000] as const
const GROW_RATIO = [120, 125, 150, 200, 250, 300, 400, 500, 800, 1000] as const
const DECAY_RATIO = [10, 20, 25, 40, 50, 60, 75, 80] as const
const SAVINGS_RATE = [1005, 1010, 1015, 1020, 1025, 1030, 1040, 1050] as const
const SAVINGS_RATIO = [110, 120, 125, 150, 200] as const

/** True if c is bᵏ for a whole k ≥ 0 (b a whole number). */
function isPowerOf(b: number, c: number): boolean {
  if (!Number.isInteger(b)) return false
  let x = 1
  for (let k = 0; k <= 20 && x <= c; k++) {
    if (x === c) return true
    x *= b
  }
  return false
}

function problems(d: ExpLogData, level: ExpLogLevel): string[] {
  const out: string[] = []
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  if (d.form !== level.stage) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'simple':
      if (!SIMPLE_BASES.includes(d.b)) out.push('base not in the list')
      range(d.c, 2, 1000, 'value')
      if (d.b !== 'e' && isPowerOf(d.b / 1000, d.c)) out.push('value is a power of the base')
      break
    case 'coef': {
      if (d.savings) {
        if (!(SAVINGS_RATE as readonly number[]).includes(d.b)) out.push('rate not in the list')
        range(d.a, 1000, 10_000, 'capital')
        if (d.a % 500 !== 0) out.push('capital not a multiple of 500')
        if (d.mode !== 'round') out.push('savings only rounded')
      } else {
        if (!(COEF_A as readonly number[]).includes(d.a)) out.push('factor not in the list')
        const grows = d.b > 1000
        if (grows) range(d.b, 1010, 1100, 'growth base (thousandths)')
        else range(d.b, 800, 990, 'decay base (thousandths)')
        if (d.b % 10 !== 0) out.push('base not in hundredths')
      }
      const r = d.c100 / d.a
      if (r < 10 || r > 1000) out.push('c / a outside 0.1–10')
      if (r === 100) out.push('c equals a')
      if (d.b > 1000 !== r > 100) out.push('negative solution')
      break
    }
    case 'linear':
      if (![2, 3, 5, 7].includes(d.b)) out.push('base not in the list')
      range(d.p, 2, 4, 'factor of x')
      range(d.q, -3, 3, 'constant')
      range(d.c, 2, 1000, 'value')
      if (isPowerOf(d.b, d.c)) out.push('value is a power of the base')
      break
    case 'two':
      range(d.b1, 2, 7, 'left base')
      range(d.b2, 2, 7, 'right base')
      range(Math.abs(d.q), 1, 3, 'shift')
      if (d.b1 === d.b2) out.push('equal bases')
      if (isPowerOf(d.b1, d.b2) || isPowerOf(d.b2, d.b1)) out.push('bases with a common base')
      break
    case 'subst':
      if (![2, 3, 5].includes(d.b)) out.push('base not in the list')
      range(d.k, 1, 3, 'solution')
      range(d.m, 1, 6, 'negative root')
      if (d.b ** d.k > 125) out.push('u above 125')
      if (d.b ** d.k === d.m) out.push('middle term zero')
      break
  }
  if (d.form !== 'subst') {
    const v = solution(d).v
    if (!Number.isFinite(v) || Math.abs(v) > 200) out.push('solution not a moderate number')
    if (d.mode === 'round') {
      if (Math.round(v * 100) % 10 === 0) out.push('rounded value ends in 0')
      if (nearBoundary(v)) out.push('too close to a rounding boundary')
    }
    if (Math.abs(v - Math.round(v)) < 0.005) out.push('whole solution')
  }
  return out
}

function candidate(level: ExpLogLevel, rng: Rng): ExpLogData {
  const mode: Mode = rng.chance(0.5) ? 'exact' : 'round'
  switch (level.stage) {
    case 'simple':
      return {
        form: 'simple',
        b: rng.pick(SIMPLE_BASES),
        c: rng.weighted([
          [rng.int(2, 20), 1],
          [rng.int(21, 100), 1],
          [rng.int(101, 1000), 0.7],
        ] as const),
        mode,
      }
    case 'coef': {
      if (rng.chance(0.3)) {
        const a = 500 * rng.int(2, 20)
        return {
          form: 'coef',
          a,
          b: rng.pick(SAVINGS_RATE),
          c100: a * rng.pick(SAVINGS_RATIO),
          mode: 'round',
          savings: true,
        }
      }
      const grows = rng.chance(0.6)
      const a = rng.pick(COEF_A)
      return {
        form: 'coef',
        a,
        b: grows ? 10 * rng.int(101, 110) : 10 * rng.int(80, 99),
        c100: a * (grows ? rng.pick(GROW_RATIO) : rng.pick(DECAY_RATIO)),
        mode,
        savings: false,
      }
    }
    case 'linear':
      return {
        form: 'linear',
        b: rng.pick([2, 3, 5, 7] as const),
        p: rng.int(2, 4),
        q: rng.int(-3, 3),
        c: rng.weighted([
          [rng.int(2, 50), 1],
          [rng.int(51, 1000), 1],
        ] as const),
        mode,
      }
    case 'two':
      return {
        form: 'two',
        b1: rng.int(2, 7),
        b2: rng.int(2, 7),
        q: rng.pick([-3, -2, -1, 1, 2, 3] as const),
        mode,
      }
    case 'subst':
      return {
        form: 'subst',
        b: rng.pick([2, 2, 3, 5] as const),
        k: rng.int(1, 3),
        m: rng.int(1, 6),
      }
  }
}

const FALLBACK: Readonly<Record<Stage, ExpLogData>> = {
  simple: { form: 'simple', b: 2000, c: 10, mode: 'round' },
  coef: { form: 'coef', a: 3, b: 1050, c100: 600, mode: 'round', savings: false },
  linear: { form: 'linear', b: 5, p: 2, q: -1, c: 40, mode: 'round' },
  two: { form: 'two', b1: 2, b2: 3, q: -1, mode: 'round' },
  subst: { form: 'subst', b: 2, k: 2, m: 1 },
}

// Math pieces ---------------------------------------------------------------------------

const x = X_EXPR

/** The left side of a coef item: a · bˣ. */
const coefLeft = (d: Coef): Expr => E.mul(E.num(d.a), E.pow(bExpr(d.b), x))

/** The terms of a subst item: (b²)ˣ − (bᵏ − m) · bˣ − bᵏ · m. */
function substLeft(d: Subst): Expr {
  const u1 = d.b ** d.k
  const mid = u1 - d.m
  const bx = E.pow(E.num(d.b), x)
  const terms: Expr[] = [E.pow(E.num(d.b * d.b), x)]
  const midTerm = Math.abs(mid) === 1 ? bx : E.mul(E.num(Math.abs(mid)), bx)
  terms.push(mid > 0 ? E.neg(midTerm) : midTerm)
  terms.push(E.neg(E.num(u1 * d.m)))
  return E.add(...terms)
}

/** The substituted quadratic: u² − (bᵏ − m)u − bᵏm. */
function substU(d: Subst): Expr {
  const u = E.v('u')
  const u1 = d.b ** d.k
  const mid = u1 - d.m
  const midTerm = Math.abs(mid) === 1 ? u : E.mul(E.num(Math.abs(mid)), u)
  return E.add(E.pow(u, 2), mid > 0 ? E.neg(midTerm) : midTerm, E.neg(E.num(u1 * d.m)))
}

function given(d: ExpLogData): ReturnType<typeof E.eq> {
  switch (d.form) {
    case 'simple':
      return E.eq(E.pow(bExpr(d.b), x), E.num(d.c))
    case 'coef':
      return E.eq(coefLeft(d), numExpr(rat(d.c100, 100)))
    case 'linear':
      return E.eq(E.pow(E.num(d.b), linExpr(d.p, d.q)), E.num(d.c))
    case 'two':
      return E.eq(E.pow(E.num(d.b1), x), E.pow(E.num(d.b2), linExpr(1, d.q)))
    case 'subst':
      return E.eq(substLeft(d), E.num(0))
  }
}

// Texts ---------------------------------------------------------------------------------

function render(d: ExpLogData, t: Toolkit): Prompt {
  const eq = mth(t, given(d))
  const before = `${t.math(x)} =`
  if (d.form === 'subst')
    return {
      ...t.say('eq.exp.log.prompt.subst', { eq }),
      input: { kind: 'number', keypad: 'digits', before },
    }
  if (d.form === 'coef' && d.savings)
    return {
      ...t.say('eq.exp.log.prompt.savings', {
        k: d.a,
        p: rat(d.b - 1000, 10),
        target: rat(d.c100, 100),
      }),
      input: {
        kind: 'number',
        keypad: 'decimal',
        unit: { text: t.msg('eq.exp.log.unit.years') },
      },
    }
  if (d.mode === 'exact')
    return {
      ...t.say('eq.exp.log.prompt.exact', { eq }),
      input: { kind: 'expression', variables: [], before },
    }
  return {
    ...t.say('eq.exp.log.prompt.round', { eq }),
    input: { kind: 'number', keypad: 'signed', before },
  }
}

const dec = (t: Toolkit, v: number, places = 2): M =>
  nm(t, rat(Math.round(v * 10 ** places), 10 ** places))

const xm = (t: Toolkit): M => ex(t, x)

/** The last step: x = exact ≈ rounded (rounded only in a savings item: n ≈ …). */
function finish(t: Toolkit, s: Val): Step {
  return t.say('common.result', {
    result: said(
      approx(t, { tex: `${t.latex(E.eq(x, s.e))}`, sp: t.speak(E.eq(x, s.e)) }, dec(t, s.v)),
    ),
  })
}

/** Steps from bˣ = q to x = ln q / ln b (q exact). */
function takeLogs(t: Toolkit, b: BaseK, q: Expr, qv: number): Step[] {
  const bx = E.pow(bExpr(b), x)
  const lnb = lnOf(bExpr(b))
  if (b === 'e')
    return [
      t.say('eq.exp.log.step.ln-e', {
        eq: mth(t, E.eq(E.fn('ln', bx), E.fn('ln', q))),
        lin: mth(t, E.eq(x, E.fn('ln', q))),
      }),
    ]
  const s = quotient(q, qv, b)
  return [
    t.say('eq.exp.log.step.take-logs', { eq: mth(t, E.eq(E.fn('ln', bx), E.fn('ln', q))) }),
    t.say('eq.exp.log.step.bring-down', {
      eq: mth(t, E.eq(E.mul(x, lnb), E.fn('ln', q))),
    }),
    t.say('eq.exp.log.step.divide', { b: lnb, eq: mth(t, E.eq(x, s.e)) }),
  ]
}

function explainSimple(d: Simple, t: Toolkit): Step[] {
  return [...takeLogs(t, d.b, E.num(d.c), d.c), finish(t, solution(d))]
}

function explainCoef(d: Coef, t: Toolkit): Step[] {
  const q = coefQ(d)
  const steps: Step[] = []
  if (d.savings)
    steps.push(
      t.say('eq.exp.log.step.savings-model', {
        eq: mth(t, given(d)),
        b: numExpr(rat(d.b, 1000)),
        p: rat(d.b - 1000, 10),
      }),
    )
  steps.push(
    t.say('eq.exp.log.step.isolate', {
      a: d.a,
      eq: said(
        chain(
          t,
          ex(t, E.pow(bExpr(d.b), x)),
          ex(t, E.frac(numExpr(rat(d.c100, 100)), E.num(d.a))),
          ex(t, numExpr(q)),
        ),
      ),
    }),
  )
  steps.push(...takeLogs(t, d.b, numExpr(q), q.n / q.d))
  steps.push(finish(t, solution(d)))
  return steps
}

function explainLinear(d: Linear, t: Toolkit): Step[] {
  const b = E.num(d.b)
  const lin = linExpr(d.p, d.q)
  const w = quotient(E.num(d.c), d.c, d.b * 1000)
  return [
    t.say('eq.exp.log.step.take-logs', {
      eq: mth(t, E.eq(E.fn('ln', E.pow(b, lin)), E.fn('ln', E.num(d.c)))),
    }),
    t.say('eq.exp.log.step.bring-down', {
      eq: mth(t, E.eq(E.mul(E.group(lin), lnOf(b)), E.fn('ln', E.num(d.c)))),
    }),
    t.say('eq.exp.log.step.divide-exponent', {
      b: lnOf(b),
      eq: said(approx(t, chain(t, ex(t, lin), ex(t, w.e)), dec(t, w.v, 4))),
    }),
    t.say('eq.exp.log.step.solve-linear', {
      eq: said(approx(t, xm(t), dec(t, (w.v - d.q) / d.p, 4))),
    }),
    finish(t, solution(d)),
  ]
}

function explainTwo(d: Two, t: Toolkit): Step[] {
  const [l1, l2] = [lnOf(d.b1), lnOf(d.b2)]
  const lin = linExpr(1, d.q)
  const qAbs = scaledLn(Math.abs(d.q), l2)
  const qTerm = d.q > 0 ? qAbs : E.neg(qAbs)
  return [
    t.say('eq.exp.log.step.take-logs-both', {
      eq: mth(t, E.eq(E.mul(x, l1), E.mul(E.group(lin), l2))),
    }),
    t.say('eq.exp.log.step.expand', {
      eq: mth(t, E.eq(E.mul(x, l1), E.add(E.mul(x, l2), qTerm))),
    }),
    t.say('eq.exp.log.step.collect-x', {
      eq: mth(t, E.eq(E.mul(x, E.group(E.sub(l1, l2))), qTerm)),
    }),
    finish(t, solution(d)),
  ]
}

function explainSubst(d: Subst, t: Toolkit): Step[] {
  const u = E.v('u')
  const bx = E.pow(E.num(d.b), x)
  const u1 = d.b ** d.k
  return [
    t.say('eq.exp.log.step.substitute', {
      u: mth(t, E.eq(u, bx)),
      sq: mth(t, E.eq(E.pow(E.num(d.b * d.b), x), E.pow(u, 2))),
      eq: mth(t, E.eq(substU(d), E.num(0))),
    }),
    t.say('eq.exp.log.step.u-roots', {
      eq: mth(
        t,
        E.eq(E.mul(E.group(E.sub(u, E.num(u1))), E.group(E.add(u, E.num(d.m)))), E.num(0)),
      ),
      a: u1,
      b: -d.m,
    }),
    t.say('eq.exp.log.step.u-negative', {
      eq: mth(t, E.eq(bx, E.num(-d.m))),
      b: d.b,
    }),
    t.say('eq.exp.log.step.u-back', {
      eq: mth(t, E.eq(bx, E.num(u1))),
      pow: mth(t, E.eq(E.num(u1), E.pow(E.num(d.b), d.k))),
    }),
    t.say('common.result', { result: mth(t, E.eq(x, E.num(d.k))) }),
  ]
}

function explain(d: ExpLogData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'simple':
      return explainSimple(d, t)
    case 'coef':
      return explainCoef(d, t)
    case 'linear':
      return explainLinear(d, t)
    case 'two':
      return explainTwo(d, t)
    case 'subst':
      return explainSubst(d, t)
  }
}

function hints(d: ExpLogData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'simple':
      return [
        t.say('eq.exp.log.hint.no-base'),
        t.say(d.b === 'e' ? 'eq.exp.log.hint.ln-e' : 'eq.exp.log.hint.bring-down'),
      ]
    case 'coef':
      return [t.say('eq.exp.log.hint.isolate', { a: d.a }), t.say('eq.exp.log.hint.bring-down')]
    case 'linear':
      return [t.say('eq.exp.log.hint.bring-down'), t.say('eq.exp.log.hint.linear')]
    case 'two':
      return [t.say('eq.exp.log.hint.both-sides'), t.say('eq.exp.log.hint.collect-x')]
    case 'subst':
      return [
        t.say('eq.exp.log.hint.square', {
          eq: mth(t, E.eq(E.pow(E.num(d.b * d.b), x), E.pow(E.group(E.pow(E.num(d.b), x)), 2))),
        }),
        t.say('eq.exp.log.hint.substitute', { u: mth(t, E.eq(E.v('u'), E.pow(E.num(d.b), x))) }),
      ]
  }
}

function feedback(tag: string, d: ExpLogData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.intoBase:
      if (d.form !== 'coef') return undefined
      return t.say('eq.exp.log.feedback.coefficient-into-base', {
        left: mth(t, coefLeft(d)),
        a: d.a,
      })
    case TAG.subtracted:
      if (d.form !== 'coef') return undefined
      return t.say('eq.exp.log.feedback.coefficient-subtracted', { a: d.a })
    case TAG.merged:
      return t.say('eq.exp.log.feedback.quotient-merged')
    case TAG.notSolved:
      if (d.form !== 'linear') return undefined
      return t.say('eq.exp.log.feedback.exponent-not-solved', {
        lin: mth(t, linExpr(d.p, d.q)),
      })
    default:
      return undefined
  }
}

export const eqExpLogGenerator = defineGenerator({
  id: 'eq.exp.log.basic',
  skill: 'eq.exp.log',
  levels: LEVELS,
  generate(level, rng): ExpLogData {
    for (let i = 0; i < 300; i++) {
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
export const TWO_X_10: ExpLogData = { form: 'simple', b: 2000, c: 10, mode: 'round' }
export const TWO_X_10_EXACT: ExpLogData = { form: 'simple', b: 2000, c: 10, mode: 'exact' }
export const THREE_105: ExpLogData = FALLBACK.coef
