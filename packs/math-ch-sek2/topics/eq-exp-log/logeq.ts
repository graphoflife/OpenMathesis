/**
 * eq.log (theory.md sections 3 and 7): four levels; the skill is extended.
 * 1. log_b(px + q) = k (log₂(x + 1) = 3 → 7; ln x = 2 → 7.39 rounded).
 * 2. log_b u = log_b v with linear u, v (log(2x + 1) = log(x + 4) → 3).
 * 3. Two logs combined, one false solution: log x + log(x − 3) = 1 → 5; 2 log x = log(4x) → 4.
 *    Half the items ask x, half the solution set (choice).
 * 4. Domain and solution set, a valid negative solution (log₃(x² − 7) = 2 → {−4; 4}), and
 *    sets of level 3.
 */
import {
  E,
  rat,
  type AnswerSpec,
  type AnswerValue,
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
  ex,
  lg,
  lit,
  nm,
  numExpr,
  round2,
  said,
  sameSet,
  setSaid,
  terminating,
  TOLERANCE,
  chain,
  join,
  power,
  approx,
  type M,
  mth,
} from './notation.ts'
import { linExpr, quadExpr, X_EXPR } from './terms.ts'

/** A base: a whole number or Euler's e. */
export type LogBase = number | 'e'

export type LogEqData =
  /** log_b(px + q) = k. */
  | {
      readonly form: 'def'
      readonly b: LogBase
      readonly p: number
      readonly q: number
      readonly k: number
    }
  /** log_b(p1 x + q1) = log_b(p2 x + q2). */
  | {
      readonly form: 'equal'
      readonly b: LogBase
      readonly p1: number
      readonly q1: number
      readonly p2: number
      readonly q2: number
    }
  /** log_b(x + a1) + log_b(x + a2) = k (a1 < a2). */
  | {
      readonly form: 'sum'
      readonly b: number
      readonly a1: number
      readonly a2: number
      readonly k: number
      readonly ask: 'number' | 'set'
      readonly rot: number
    }
  /** 2 · log_b x = log_b(c x). */
  | {
      readonly form: 'double'
      readonly b: LogBase
      readonly c: number
      readonly ask: 'number' | 'set'
      readonly rot: number
    }
  /** log_b(x² − d) = k: x = ±m with m² = bᵏ + d. */
  | {
      readonly form: 'square'
      readonly b: number
      readonly d: number
      readonly k: number
      readonly rot: number
    }

type Stage = 'def' | 'equal' | 'false-root' | 'set'

interface LogEqLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LogEqLevel[] = [
  {
    b: -1.0,
    stage: 'def',
    names: localized(
      'Mit der Definition lösen',
      'Résoudre avec la définition',
      'Risolvere con la definizione',
      'Solving with the definition',
      'Schliar cun la definiziun',
    ),
  },
  {
    b: -0.3,
    stage: 'equal',
    names: localized(
      'Gleiche Logarithmen',
      'Logarithmes égaux',
      'Logaritmi uguali',
      'Equal logarithms',
      'Logaritmus eguals',
    ),
  },
  {
    b: 0.5,
    stage: 'false-root',
    names: localized(
      'Zwei Logarithmen, eine Scheinlösung',
      'Deux logarithmes, une solution parasite',
      'Due logaritmi, una soluzione estranea',
      'Two logarithms, one false solution',
      'Dus logaritmus, ina soluziun apparenta',
    ),
  },
  {
    b: 1.2,
    stage: 'set',
    names: localized(
      'Definitionsmenge und Lösungsmenge',
      'Domaine de définition et ensemble des solutions',
      'Dominio e insieme delle soluzioni',
      'Domain and solution set',
      'Quantitad da definiziun e quantitad da soluziuns',
    ),
  },
]

const TAG = {
  dropped: 'eq.log.log-dropped',
  times: 'eq.log.base-times',
  sumMerged: 'eq.log.sum-merged',
  kept: 'eq.log.false-solution-kept',
  negative: 'eq.log.negative-dropped',
} as const

type Def = Extract<LogEqData, { form: 'def' }>
type Equal = Extract<LogEqData, { form: 'equal' }>
type Sum = Extract<LogEqData, { form: 'sum' }>
type Double = Extract<LogEqData, { form: 'double' }>
type Square = Extract<LogEqData, { form: 'square' }>

// Values --------------------------------------------------------------------------------

/** bᵏ for a whole base. */
const bk = (b: number, k: number): number => b ** k

/** x of a def item: exact for whole bases, a decimal for e. */
function defValue(d: Def): Rational {
  if (d.b === 'e') return round2((Math.exp(d.k) - d.q) / d.p)
  return rat(bk(d.b, d.k) - d.q, d.p)
}

const equalValue = (d: Equal): Rational => rat(d.q2 - d.q1, d.p1 - d.p2)

/** Both roots of (x + a1)(x + a2) = bᵏ: [false, valid]. */
function sumRoots(d: Sum): [number, number] {
  const s = d.a1 + d.a2
  const disc = (d.a1 - d.a2) ** 2 + 4 * bk(d.b, d.k)
  const r = Math.sqrt(disc)
  return [(-s - r) / 2, (-s + r) / 2]
}

/** The roots of the polynomial step (all), and the valid ones, of a set-able item. */
function rootsOf(d: Sum | Double | Square): { all: number[]; valid: number[] } {
  switch (d.form) {
    case 'sum': {
      const [s, r] = sumRoots(d)
      return { all: [s, r], valid: [r] }
    }
    case 'double':
      return { all: [0, d.c], valid: [d.c] }
    case 'square': {
      const m = Math.sqrt(bk(d.b, d.k) + d.d)
      return { all: [-m, m], valid: [-m, m] }
    }
  }
}

/** sum-merged: (x + a1) + (x + a2) = bᵏ. */
const sumMerged = (d: Sum): Rational => rat(bk(d.b, d.k) - d.a1 - d.a2, 2)

const rats = (xs: readonly number[]): Rational[] => xs.map((v) => rat(v))

interface Option {
  readonly set: Rational[]
  readonly tag?: string
}

/** The four options before rotation; the correct set first. */
function optionsOf(d: Sum | Double | Square): Option[] {
  const { all, valid } = rootsOf(d)
  const correct = rats(valid)
  const opts: Option[] = [{ set: correct }]
  const push = (o: Option) => {
    if (opts.length < 4 && !opts.some((p) => sameSet(p.set, o.set))) opts.push(o)
  }
  switch (d.form) {
    case 'sum': {
      push({ set: rats(all), tag: TAG.kept })
      push({ set: [] })
      push({ set: [sumMerged(d)], tag: TAG.sumMerged })
      push({ set: [rat(all[0]!)] })
      break
    }
    case 'double':
      push({ set: rats(all), tag: TAG.kept })
      push({ set: [] })
      push({ set: [rat(0)] })
      break
    case 'square': {
      const m = valid[1]!
      push({ set: [rat(m)], tag: TAG.negative })
      push({ set: [] })
      const timesSq = Math.sqrt(d.b * d.k + d.d)
      const droppedSq = Math.sqrt(d.k + d.d)
      if (d.b * d.k !== bk(d.b, d.k) && Number.isInteger(timesSq))
        push({ set: rats([-timesSq, timesSq]), tag: TAG.times })
      if (Number.isInteger(droppedSq))
        push({ set: rats([-droppedSq, droppedSq]), tag: TAG.dropped })
      push({ set: [rat(-m)] })
      break
    }
  }
  return opts
}

const asks = (d: LogEqData): 'number' | 'set' =>
  d.form === 'square' ? 'set' : d.form === 'sum' || d.form === 'double' ? d.ask : 'number'

function answerOf(d: LogEqData): AnswerSpec {
  switch (d.form) {
    case 'def':
      return d.b === 'e'
        ? { kind: 'number', value: defValue(d), places: 2, tolerance: TOLERANCE }
        : { kind: 'number', value: defValue(d) }
    case 'equal':
      return { kind: 'number', value: equalValue(d) }
    case 'sum':
    case 'double':
      if (d.ask === 'number') return { kind: 'number', value: rat(rootsOf(d).valid[0]!) }
      return { kind: 'choice', count: 4, correct: (4 - d.rot) % 4 }
    case 'square':
      return { kind: 'choice', count: 4, correct: (4 - d.rot) % 4 }
  }
}

const numberAnswer = (v: Rational): AnswerValue => ({ kind: 'number', value: v })

// Bugs (theory.md section 6) ------------------------------------------------------------

function bugsOf(d: LogEqData): BugDef[] {
  if (asks(d) === 'set') {
    const s = d as Sum | Double | Square
    return optionsOf(s).flatMap((o, i): BugDef[] =>
      o.tag ? [{ tag: o.tag, answer: { kind: 'choice', index: (i + 4 - s.rot) % 4 } }] : [],
    )
  }
  const spec = answerOf(d)
  const correct = numberAnswer((spec as { value: Rational }).value)
  const out: BugDef[] = []
  const bug = (tag: string, v: Rational) => {
    if (!terminating(v)) return
    out.push({ tag, answer: numberAnswer(v) })
  }
  switch (d.form) {
    case 'def':
      if (d.b === 'e') {
        bug(TAG.dropped, round2((d.k - d.q) / d.p))
        bug(TAG.times, round2((Math.E * d.k - d.q) / d.p))
      } else {
        bug(TAG.dropped, rat(d.k - d.q, d.p))
        if (d.b * d.k !== bk(d.b, d.k)) bug(TAG.times, rat(d.b * d.k - d.q, d.p))
      }
      break
    case 'sum':
      bug(TAG.sumMerged, sumMerged(d))
      break
    default:
      break
  }
  return distinctBugs(correct, out)
}

// Generation ----------------------------------------------------------------------------

const DEF_BASES: readonly LogBase[] = [2, 3, 5, 10, 'e']
const EQUAL_BASES: readonly LogBase[] = [2, 3, 10, 'e']
const SUM_BASES = [2, 3, 10] as const

/**
 * All (b, k, a1, a2) of sum items with whole roots in −9–12: few combinations have whole
 * roots, so they are listed once instead of drawn and rejected.
 */
const SUM_POOL: readonly (readonly [number, number, number, number])[] = SUM_BASES.flatMap((b) =>
  Array.from({ length: b === 10 ? 2 : b === 3 ? 3 : 5 }, (_, i) => i + 1).flatMap((k) =>
    Array.from({ length: 13 }, (_, i) => i - 6).flatMap((a1) =>
      Array.from({ length: 13 }, (_, j) => j - 6)
        .filter((a2) => a2 > a1)
        .filter((a2) => {
          const d = { form: 'sum', b, k, a1, a2, ask: 'number', rot: 0 } as const
          const [lo, hi] = sumRoots(d)
          return Number.isInteger(lo) && Number.isInteger(hi) && lo >= -9 && hi <= 12
        })
        .map((a2) => [b, k, a1, a2] as const),
    ),
  ),
)

/** All (b, k, m) of square items: x² − d = bᵏ with x = ±m, m ≤ 12 and d = m² − bᵏ in 1–20. */
const SQUARE_POOL: readonly (readonly [number, number, number])[] = [2, 3, 5, 10].flatMap((b) =>
  [1, 2, 3, 4].flatMap((k) =>
    Array.from({ length: 11 }, (_, i) => i + 2)
      .filter((m) => m * m - bk(b, k) >= 1 && m * m - bk(b, k) <= 20)
      .map((m) => [b, k, m] as const),
  ),
)

function problems(d: LogEqData, level: LogEqLevel): string[] {
  const out: string[] = []
  const range = (k: number, lo: number, hi: number, what: string) => {
    if (!Number.isInteger(k) || k < lo || k > hi) out.push(`${what} outside ${lo}–${hi}`)
  }
  const forms: Readonly<Record<Stage, readonly LogEqData['form'][]>> = {
    def: ['def'],
    equal: ['equal'],
    'false-root': ['sum', 'double'],
    set: ['square', 'sum', 'double'],
  }
  if (!forms[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  if (level.stage === 'set' && d.form !== 'square' && asks(d) !== 'set')
    out.push('level 4 asks for the set')
  if ('rot' in d) range(d.rot, 0, 3, 'rotation')
  switch (d.form) {
    case 'def':
      if (!DEF_BASES.includes(d.b)) out.push('base not in the list')
      range(d.k, 1, 4, 'value of the log')
      range(d.p, 1, 5, 'factor of x')
      range(d.q, -5, 5, 'constant')
      if (d.b !== 'e') {
        if (bk(d.b, d.k) > 1000) out.push('Numerus above 1000')
        if ((bk(d.b, d.k) - d.q) % d.p !== 0) out.push('solution not whole')
        if (d.b === 2 && d.k === 2) out.push('b · k equals bᵏ')
      } else if (d.p !== 1) out.push('base e only with x + q')
      break
    case 'equal': {
      if (!EQUAL_BASES.includes(d.b)) out.push('base not in the list')
      range(d.p1, 1, 5, 'left factor')
      range(d.p2, 1, 5, 'right factor')
      range(d.q1, -9, 9, 'left constant')
      range(d.q2, -20, 20, 'right constant')
      if (d.p1 <= d.p2) out.push('left factor not the larger one')
      const v = equalValue(d)
      if (v.d !== 1 || v.n < 1 || v.n > 20) out.push('solution not whole in 1–20')
      if (d.p1 * v.n + d.q1 <= 0 * v.d) out.push('Numerus at the solution not positive')
      break
    }
    case 'sum': {
      if (!(SUM_BASES as readonly number[]).includes(d.b)) out.push('base not in the list')
      range(d.k, 1, d.b === 10 ? 2 : d.b === 3 ? 3 : 5, 'value of the sum')
      range(d.a1, -6, 6, 'first constant')
      range(d.a2, -6, 6, 'second constant')
      if (d.a1 >= d.a2) out.push('constants not distinct and ordered')
      const [s, r] = sumRoots(d)
      if (!Number.isInteger(s) || !Number.isInteger(r)) out.push('roots not whole')
      if (s < -9 || r > 12) out.push('roots outside −9–12')
      break
    }
    case 'double':
      if (!EQUAL_BASES.includes(d.b)) out.push('base not in the list')
      range(d.c, 2, 12, 'factor')
      break
    case 'square': {
      if (![2, 3, 5, 10].includes(d.b)) out.push('base not in the list')
      range(d.k, 1, 4, 'value of the log')
      range(d.d, 1, 20, 'constant')
      const m = Math.sqrt(bk(d.b, d.k) + d.d)
      if (!Number.isInteger(m) || m > 12) out.push('x² not a square up to 144')
      break
    }
  }
  if (out.length === 0 && asks(d) === 'set') {
    const opts = optionsOf(d as Sum | Double | Square)
    if (opts.length < 4) out.push('fewer than four options')
  }
  return out
}

function candidate(level: LogEqLevel, rng: Rng): LogEqData {
  const sum = (ask: 'number' | 'set'): LogEqData => {
    const [b, k, a1, a2] = rng.pick(SUM_POOL)
    return { form: 'sum', b, k, a1, a2, ask, rot: rng.int(0, 3) }
  }
  const double = (ask: 'number' | 'set'): LogEqData => ({
    form: 'double',
    b: rng.pick(EQUAL_BASES),
    c: rng.int(2, 12),
    ask,
    rot: rng.int(0, 3),
  })
  switch (level.stage) {
    case 'def': {
      const b = rng.pick(DEF_BASES)
      return {
        form: 'def',
        b,
        p:
          b === 'e'
            ? 1
            : rng.weighted([
                [1, 2],
                [2, 1],
                [3, 0.6],
                [4, 0.4],
                [5, 0.4],
              ] as const),
        q: rng.int(-5, 5),
        k: rng.int(1, b === 10 ? 3 : 4),
      }
    }
    case 'equal': {
      const p2 = rng.int(1, 4)
      const p1 = rng.int(p2 + 1, 5)
      const x = rng.int(1, 20)
      const q1 = rng.int(-9, 9)
      return { form: 'equal', b: rng.pick(EQUAL_BASES), p1, q1, p2, q2: (p1 - p2) * x + q1 }
    }
    case 'false-root': {
      const ask = rng.chance(0.5) ? 'number' : 'set'
      return rng.chance(0.7) ? sum(ask) : double(ask)
    }
    case 'set': {
      if (rng.chance(0.4)) return rng.chance(0.7) ? sum('set') : double('set')
      const [b, k, m] = rng.pick(SQUARE_POOL)
      return { form: 'square', b, k, d: m * m - bk(b, k), rot: rng.int(0, 3) }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, LogEqData>> = {
  def: { form: 'def', b: 2, p: 1, q: 1, k: 3 },
  equal: { form: 'equal', b: 10, p1: 2, q1: 1, p2: 1, q2: 4 },
  'false-root': { form: 'sum', b: 10, a1: -3, a2: 0, k: 1, ask: 'number', rot: 0 },
  set: { form: 'square', b: 3, d: 7, k: 2, rot: 1 },
}

// Math pieces ---------------------------------------------------------------------------

const lin = (t: Toolkit, p: number, q: number): M => ex(t, linExpr(p, q))
const L = (t: Toolkit, b: LogBase, arg: M): M => lg(t, b, arg)

function given(d: LogEqData, t: Toolkit): M {
  switch (d.form) {
    case 'def':
      return chain(t, L(t, d.b, lin(t, d.p, d.q)), nm(t, d.k))
    case 'equal':
      return chain(t, L(t, d.b, lin(t, d.p1, d.q1)), L(t, d.b, lin(t, d.p2, d.q2)))
    case 'sum':
      return chain(
        t,
        join(t, 'add', L(t, d.b, lin(t, 1, d.a1)), L(t, d.b, lin(t, 1, d.a2))),
        nm(t, d.k),
      )
    case 'double':
      return chain(t, twice(t, L(t, d.b, lit('x', 'x'))), L(t, d.b, lin(t, d.c, 0)))
    case 'square':
      return chain(t, L(t, d.b, ex(t, quadExpr(1, 0, -d.d))), nm(t, d.k))
  }
}

/** 2 · m written as 2 log x (implicit product, read "2 log x"). */
const twice = (t: Toolkit, m: M): M => ({ tex: `2${m.tex}`, sp: `${t.speak(2)} ${m.sp}` })

/** bᵏ as math (eᵏ for base e). */
const baseToK = (t: Toolkit, b: LogBase, k: number): M =>
  power(t, b === 'e' ? ex(t, E.EULER) : nm(t, b), nm(t, k))

/** x > v as math. */
const greater = (t: Toolkit, left: M, v: number): M => ({
  tex: `${left.tex} > ${t.latex(E.num(v))}`,
  sp: t.say('eq.exp-log.sp.greater', { a: left.sp, b: t.speak(v) }).spoken,
})

// Texts ---------------------------------------------------------------------------------

function render(d: LogEqData, t: Toolkit): Prompt {
  const eq = said(given(d, t))
  const before = `${t.math(X_EXPR)} =`
  if (asks(d) === 'set') {
    const sets = optionsOf(d as Sum | Double | Square).map((o) => setSaid(t, o.set).text)
    return {
      ...t.say('eq.log.prompt.set', { eq }),
      input: {
        kind: 'choice',
        options: sets.map((_, i) => sets[(i + (d as { rot: number }).rot) % 4]!),
      },
    }
  }
  if (d.form === 'def' && d.b === 'e')
    return {
      ...t.say('eq.log.prompt.round', { eq }),
      input: { kind: 'number', keypad: 'signed', before },
    }
  return {
    ...t.say(
      d.form === 'sum' || d.form === 'double' ? 'eq.log.prompt.valid' : 'eq.log.prompt.solve',
      {
        eq,
      },
    ),
    input: { kind: 'number', keypad: 'signed', before },
  }
}

const result = (t: Toolkit, v: Rational): Step =>
  t.say('common.result', { result: mth(t, E.eq(X_EXPR, numExpr(v))) })

function explainDef(d: Def, t: Toolkit): Step[] {
  const u = lin(t, d.p, d.q)
  const steps: Step[] = [
    t.say('eq.log.step.definition', {
      eq1: said(given(d, t)),
      eq2: said(chain(t, u, baseToK(t, d.b, d.k))),
    }),
  ]
  if (d.b === 'e') {
    const v = Math.exp(d.k)
    steps.push(
      t.say('eq.log.step.calculate', {
        eq: said(
          approx(t, chain(t, u, baseToK(t, 'e', d.k)), nm(t, rat(Math.round(v * 10000), 10000))),
        ),
      }),
    )
  } else {
    steps.push(t.say('eq.log.step.calculate', { eq: said(chain(t, u, nm(t, bk(d.b, d.k)))) }))
  }
  if (d.p !== 1 || d.q !== 0)
    steps.push(
      t.say('eq.log.step.linear', {
        eq: said(
          d.b === 'e'
            ? approx(t, lit('x', 'x'), nm(t, defValue(d)))
            : chain(t, lit('x', 'x'), nm(t, defValue(d))),
        ),
      }),
    )
  if (d.b !== 'e')
    steps.push(
      t.say('eq.log.step.check', {
        eq: said(chain(t, L(t, d.b, nm(t, bk(d.b, d.k))), nm(t, d.k))),
      }),
    )
  steps.push(result(t, defValue(d)))
  return steps
}

function explainEqual(d: Equal, t: Toolkit): Step[] {
  const v = equalValue(d)
  const u = d.p1 * v.n + d.q1
  return [
    t.say('eq.log.step.equal', {
      eq: said(chain(t, lin(t, d.p1, d.q1), lin(t, d.p2, d.q2))),
    }),
    t.say('eq.log.step.linear', {
      eq: said(chain(t, ex(t, linExpr(d.p1 - d.p2, 0)), nm(t, d.q2 - d.q1))),
    }),
    t.say('eq.log.step.check-numerus', { x: v, u }),
    result(t, v),
  ]
}

function explainSum(d: Sum, t: Toolkit): Step[] {
  const [s, r] = sumRoots(d)
  const B = bk(d.b, d.k)
  const prod = ex(
    t,
    E.mul(
      ...[d.a1, d.a2]
        .map((a) => (a === 0 ? X_EXPR : E.group(linExpr(1, a))))
        .sort((p, q) => (p === X_EXPR ? -1 : q === X_EXPR ? 1 : 0)),
    ),
  )
  const steps: Step[] = [
    t.say('eq.log.step.domain', { cond: said(greater(t, lit('x', 'x'), -d.a1)) }),
    t.say('eq.log.step.product', {
      eq: said(chain(t, L(t, d.b, prod), nm(t, d.k))),
    }),
    t.say('eq.log.step.definition', {
      eq1: said(chain(t, L(t, d.b, prod), nm(t, d.k))),
      eq2: said(chain(t, prod, nm(t, B))),
    }),
    t.say('eq.log.step.quadratic', {
      eq: said(chain(t, ex(t, quadExpr(1, d.a1 + d.a2, d.a1 * d.a2 - B)), nm(t, 0))),
      a: s,
      b: r,
    }),
    t.say('eq.log.step.false', {
      x: s,
      u: said(chain(t, ex(t, linExpr(1, d.a1)), nm(t, s + d.a1))),
    }),
  ]
  steps.push(
    asks(d) === 'set'
      ? t.say('eq.exp-log.step.set', { set: setSaid(t, [rat(r)]) })
      : result(t, rat(r)),
  )
  return steps
}

function explainDouble(d: Double, t: Toolkit): Step[] {
  const x2 = ex(t, E.pow(X_EXPR, 2))
  const steps: Step[] = [
    t.say('eq.log.step.domain', { cond: said(greater(t, lit('x', 'x'), 0)) }),
    t.say('eq.log.step.power', {
      eq: said(chain(t, twice(t, L(t, d.b, lit('x', 'x'))), L(t, d.b, x2))),
    }),
    t.say('eq.log.step.equal', { eq: said(chain(t, x2, lin(t, d.c, 0))) }),
    t.say('eq.log.step.factor', {
      eq: said(chain(t, ex(t, E.mul(X_EXPR, E.group(linExpr(1, -d.c)))), nm(t, 0))),
      a: 0,
      b: d.c,
    }),
    t.say('eq.log.step.false-zero'),
  ]
  steps.push(
    asks(d) === 'set'
      ? t.say('eq.exp-log.step.set', { set: setSaid(t, [rat(d.c)]) })
      : result(t, rat(d.c)),
  )
  return steps
}

function explainSquare(d: Square, t: Toolkit): Step[] {
  const B = bk(d.b, d.k)
  const m = Math.sqrt(B + d.d)
  const u = ex(t, quadExpr(1, 0, -d.d))
  return [
    t.say('eq.log.step.domain-square', { cond: said(greater(t, ex(t, E.pow(X_EXPR, 2)), d.d)) }),
    t.say('eq.log.step.definition', {
      eq1: said(given(d, t)),
      eq2: said(chain(t, u, nm(t, B))),
    }),
    t.say('eq.log.step.square', {
      eq: said(chain(t, ex(t, E.pow(X_EXPR, 2)), nm(t, m * m))),
      a: -m,
      b: m,
    }),
    t.say('eq.log.step.both-valid', {
      eq: said(chain(t, ex(t, E.sub(E.pow(E.group(E.num(-m)), 2), E.num(d.d))), nm(t, B))),
    }),
    t.say('eq.exp-log.step.set', { set: setSaid(t, rats([-m, m])) }),
  ]
}

function explain(d: LogEqData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'def':
      return explainDef(d, t)
    case 'equal':
      return explainEqual(d, t)
    case 'sum':
      return explainSum(d, t)
    case 'double':
      return explainDouble(d, t)
    case 'square':
      return explainSquare(d, t)
  }
}

function hints(d: LogEqData, t: Toolkit): Said[] {
  const gate = t.say('eq.log.hint.gate')
  switch (d.form) {
    case 'def':
      return [
        t.say('eq.log.hint.definition'),
        t.say('eq.log.hint.power', { eq: said(baseToK(t, d.b, d.k)) }),
      ]
    case 'equal':
      return [t.say('eq.log.hint.equal'), gate]
    case 'sum':
      return [t.say('eq.log.hint.product'), gate]
    case 'double':
      return [t.say('eq.log.hint.power-law'), gate]
    case 'square':
      return [t.say('eq.log.hint.definition'), t.say('eq.log.hint.negative')]
  }
}

function feedback(tag: string, d: LogEqData, t: Toolkit): Said | undefined {
  switch (tag) {
    case TAG.dropped:
      return t.say('eq.log.feedback.log-dropped')
    case TAG.times:
      if (d.form !== 'def' && d.form !== 'square') return undefined
      return t.say('eq.log.feedback.base-times', {
        eq: said(
          d.b === 'e'
            ? approx(t, baseToK(t, 'e', d.k), nm(t, round2(Math.exp(d.k))))
            : chain(t, baseToK(t, d.b, d.k), nm(t, bk(d.b, d.k))),
        ),
        wrong: said(
          d.b === 'e'
            ? approx(t, join(t, 'mul', ex(t, E.EULER), nm(t, d.k)), nm(t, round2(Math.E * d.k)))
            : chain(t, join(t, 'mul', nm(t, d.b), nm(t, d.k)), nm(t, d.b * d.k)),
        ),
      })
    case TAG.sumMerged:
      return t.say('eq.log.feedback.sum-merged')
    case TAG.kept: {
      if (d.form !== 'sum' && d.form !== 'double') return undefined
      const s = rootsOf(d).all[0]!
      const u = d.form === 'sum' ? lin(t, 1, d.a1) : lit('x', 'x')
      const val = d.form === 'sum' ? s + d.a1 : 0
      return t.say('eq.log.feedback.false-solution-kept', {
        x: s,
        u: said(u),
        v: val,
      })
    }
    case TAG.negative: {
      if (d.form !== 'square') return undefined
      const m = Math.sqrt(bk(d.b, d.k) + d.d)
      return t.say('eq.log.feedback.negative-dropped', {
        eq: said(
          chain(t, ex(t, E.sub(E.pow(E.group(E.num(-m)), 2), E.num(d.d))), nm(t, bk(d.b, d.k))),
        ),
      })
    }
    default:
      return undefined
  }
}

export const eqLogGenerator = defineGenerator({
  id: 'eq.log.basic',
  skill: 'eq.log',
  levels: LEVELS,
  generate(level, rng): LogEqData {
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
export const LOG2_X_PLUS_1: LogEqData = FALLBACK.def
export const LOG_X_X3: LogEqData = { form: 'sum', b: 10, a1: -3, a2: 0, k: 1, ask: 'set', rot: 0 }
export const LOG3_SQUARE: LogEqData = FALLBACK.set
