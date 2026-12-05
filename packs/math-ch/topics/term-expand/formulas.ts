/**
 * The binomial formulas (theory.md, skill term.binomial-formulas):
 * (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b².
 * Three levels for the three stages of section 3; the top level asks for one
 * missing part (a box) or uses the formulas for mental arithmetic (21², 31·29).
 * Items use x, y, m, n, so a and b stay free for the formulas themselves.
 */
import { E, evaluate, rat, substitute, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  box,
  boxSaid,
  bracket,
  collected,
  factorOf,
  lettersIn,
  maxCoef,
  mono,
  monoAt,
  monoOf,
  neg,
  sumOf,
  testValues,
  times,
  type Mono,
} from './terms.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Data ---------------------------------------------------------------------------------

export type FormulaKind = 'plus' | 'minus' | 'diff'
export type FormulaForm = 'expand' | 'box-middle' | 'box-q' | 'box-last' | 'mental'

export interface FormulaData {
  readonly kind: FormulaKind
  /** First and second summand; q is positive, the kind gives the sign. */
  readonly p: Mono
  readonly q: Mono
  readonly form: FormulaForm
  /** (p − q)(p + q) instead of (p + q)(p − q). */
  readonly swap?: boolean
}

export const FORMULA_TAG = {
  middleMissing: 'term.binomial-formulas.middle-missing',
  middleNotDoubled: 'term.binomial-formulas.middle-not-doubled',
  lastSign: 'term.binomial-formulas.last-sign',
  coefficientNotSquared: 'term.binomial-formulas.coefficient-not-squared',
} as const

const twice = (m: Mono): Mono => ({ c: 2 * m.c, v: m.v })

/** The expanded summands: p², ±2pq, q² or p², −q². */
export function formulaMonos(d: FormulaData): Mono[] {
  const p2 = times(d.p, d.p)
  const q2 = times(d.q, d.q)
  const pq = twice(times(d.p, d.q))
  switch (d.kind) {
    case 'plus':
      return [p2, pq, q2]
    case 'minus':
      return [p2, neg(pq), q2]
    case 'diff':
      return [p2, neg(q2)]
  }
}

/** The product as written: (x + 3)², (2x − 5)², (x + 4)(x − 4). */
export function formulaItem(d: FormulaData): Expr {
  const plus = bracket([d.p, d.q])
  const minus = bracket([d.p, neg(d.q)])
  switch (d.kind) {
    case 'plus':
      return E.pow(plus, 2)
    case 'minus':
      return E.pow(minus, 2)
    case 'diff':
      return d.swap ? E.mul(minus, plus) : E.mul(plus, minus)
  }
}

/** Mental arithmetic: 21², 49², 31 · 29. */
function mentalItem(d: FormulaData): Expr {
  const a = d.p.c + d.q.c
  const b = d.p.c - d.q.c
  switch (d.kind) {
    case 'plus':
      return E.pow(E.num(a), 2)
    case 'minus':
      return E.pow(E.num(b), 2)
    case 'diff':
      return E.mul(E.num(a), E.num(b))
  }
}

const valueOf = (ms: readonly Mono[]) => ms.reduce((s, m) => s + m.c, 0)

/** The expanded result in formula order (p², ±2pq, q²): already collected, 100 − y² stays as it is. */
export const formulaAnswer = (d: FormulaData): Expr => sumOf(formulaMonos(d))

function answerNumber(d: FormulaData): number {
  switch (d.form) {
    case 'box-middle':
      return Math.abs(2 * d.p.c * d.q.c)
    case 'box-q':
      return d.q.c
    case 'box-last':
      return d.q.c * d.q.c
    default:
      return valueOf(formulaMonos(d))
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function wrongMonos(d: FormulaData): [string, Mono[]][] {
  const right = formulaMonos(d)
  const p2 = right[0]!
  const out: [string, Mono[]][] = []
  if (d.kind !== 'diff') {
    const q2 = times(d.q, d.q)
    const pq = times(d.p, d.q)
    const s = d.kind === 'plus' ? 1 : -1
    out.push(
      [FORMULA_TAG.middleMissing, [p2, { c: s * q2.c, v: q2.v }]],
      [FORMULA_TAG.middleNotDoubled, [p2, { c: s * pq.c, v: pq.v }, q2]],
    )
    if (d.kind === 'minus') out.push([FORMULA_TAG.lastSign, [p2, neg(twice(pq)), neg(q2)]])
  }
  if (d.p.v !== '' && Math.abs(d.p.c) !== 1) {
    out.push([FORMULA_TAG.coefficientNotSquared, [{ c: d.p.c, v: p2.v }, ...right.slice(1)]])
  }
  return out
}

function formulaBugs(d: FormulaData): BugDef[] {
  switch (d.form) {
    case 'expand':
      return distinctBugs(
        { kind: 'expression', value: formulaAnswer(d) },
        wrongMonos(d).map(([tag, ms]) => ({
          tag,
          answer: { kind: 'expression', value: collected(ms) },
        })),
      )
    case 'mental':
      return distinctBugs(
        numberValue(answerNumber(d)),
        wrongMonos(d).map(([tag, ms]) => ({ tag, answer: numberValue(valueOf(ms)) })),
      )
    case 'box-middle':
      return distinctBugs(numberValue(answerNumber(d)), [
        { tag: FORMULA_TAG.middleNotDoubled, answer: numberValue(Math.abs(d.p.c * d.q.c)) },
      ])
    default:
      return []
  }
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3

interface FormulaLevel extends LevelDef {
  readonly stage: Stage
}

const FORMULA_LEVELS: readonly FormulaLevel[] = [
  {
    b: -0.5,
    stage: 1,
    names: same(
      'Variable und Zahl',
      'Lettre et nombre',
      'Lettera e numero',
      'Letter and number',
      'Variabla e dumber',
    ),
  },
  {
    b: 0.3,
    stage: 2,
    names: same(
      'Koeffizienten und zwei Variablen',
      'Coefficients et deux lettres',
      'Coefficienti e due lettere',
      'Coefficients and two letters',
      'Coefficients e duas variablas',
    ),
  },
  {
    b: 1.1,
    stage: 3,
    names: same(
      'Lücken und Kopfrechnen',
      'Cases vides et calcul mental',
      'Caselle vuote e calcolo mentale',
      'Gaps and mental arithmetic',
      'Largias e quint a chau',
    ),
  },
]

const LETTERS = ['x', 'y', 'm', 'n'] as const
const KINDS = ['plus', 'minus', 'diff'] as const

function stage1(rng: Rng): FormulaData {
  const kind = rng.pick(KINDS)
  return {
    kind,
    p: mono(1, rng.pick(LETTERS)),
    q: mono(rng.int(1, 12)),
    form: 'expand',
    ...(kind === 'diff' && rng.chance(0.4) ? { swap: true } : {}),
  }
}

function stage2(rng: Rng): FormulaData {
  const kind = rng.pick(KINDS)
  const swap = kind === 'diff' && rng.chance(0.4) ? { swap: true } : {}
  switch (rng.pick(['coefficient', 'two', 'number'] as const)) {
    case 'coefficient':
      return {
        kind,
        p: mono(rng.int(2, 5), rng.pick(LETTERS)),
        q: mono(rng.int(1, 9)),
        form: 'expand',
        ...swap,
      }
    case 'two':
      return {
        kind,
        p: mono(rng.int(1, 4), 'x'),
        q: mono(rng.int(1, 4), 'y'),
        form: 'expand',
        ...swap,
      }
    case 'number':
      return {
        kind: 'diff',
        p: mono(rng.int(2, 12)),
        q: mono(1, rng.pick(LETTERS)),
        form: 'expand',
        ...swap,
      }
  }
}

function stage3(rng: Rng): FormulaData {
  if (rng.chance(0.35)) {
    const kind = rng.pick(KINDS)
    return { kind, p: mono(10 * rng.int(2, 9)), q: mono(rng.int(1, 2)), form: 'mental' }
  }
  const x = rng.pick(LETTERS)
  const kind = rng.pick(KINDS)
  const q = mono(rng.int(2, 12))
  if (kind === 'diff') return { kind, p: mono(1, x), q, form: 'box-last' }
  return { kind, p: mono(1, x), q, form: rng.chance(0.5) ? 'box-middle' : 'box-q' }
}

const STAGES: Record<Stage, (rng: Rng) => FormulaData> = { 1: stage1, 2: stage2, 3: stage3 }

const FALLBACK: Record<Stage, FormulaData> = {
  1: { kind: 'plus', p: mono(1, 'x'), q: mono(3), form: 'expand' },
  2: { kind: 'minus', p: mono(2, 'x'), q: mono(5), form: 'expand' },
  3: { kind: 'plus', p: mono(20), q: mono(1), form: 'mental' },
}

function formulaFits(d: FormulaData, level: FormulaLevel): string[] {
  const problems: string[] = []
  if (d.q.c < 1 || d.p.c < 1) problems.push('positive summands')
  if (d.form !== 'mental' && maxCoef(formulaMonos(d)) > 150) problems.push('coefficients up to 150')
  switch (level.stage) {
    case 1:
      if (d.form !== 'expand' || d.p.c !== 1 || d.p.v === '') problems.push('a letter and a number')
      break
    case 2:
      if (d.form !== 'expand') problems.push('expand')
      if (d.p.c === 1 && d.q.v === '' && d.p.v !== '') problems.push('a coefficient or two letters')
      break
    case 3:
      if (d.form === 'expand') problems.push('a box or mental arithmetic')
      if (d.form === 'mental' && (d.p.v !== '' || d.q.v !== '')) problems.push('numbers')
      break
  }
  return problems
}

function generateFormula(level: FormulaLevel, rng: Rng): FormulaData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (formulaFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

const a = E.v('a')
const b = E.v('b')

/** The formula of this kind with a and b. */
function generalFormula(kind: FormulaKind) {
  switch (kind) {
    case 'plus':
      return E.eq(
        E.pow(E.group(E.add(a, b)), 2),
        E.add(E.pow(a, 2), E.mul(E.num(2), a, b), E.pow(b, 2)),
      )
    case 'minus':
      return E.eq(
        E.pow(E.group(E.add(a, E.neg(b))), 2),
        E.add(E.pow(a, 2), E.neg(E.mul(E.num(2), a, b)), E.pow(b, 2)),
      )
    case 'diff':
      return E.eq(
        E.mul(E.group(E.add(a, b)), E.group(E.add(a, E.neg(b)))),
        E.add(E.pow(a, 2), E.neg(E.pow(b, 2))),
      )
  }
}

function boxEquation(d: FormulaData) {
  const x = monoOf(d.p)
  const [p2, , q2] = formulaMonos(d)
  const minus = d.kind === 'minus'
  switch (d.form) {
    case 'box-middle': {
      const mid = E.mul(box, x)
      return E.eq(formulaItem(d), E.add(monoOf(p2!), minus ? E.neg(mid) : mid, monoAt(q2!, false)))
    }
    case 'box-q':
      return E.eq(E.pow(E.group(E.add(x, minus ? E.neg(box) : box)), 2), formulaAnswer(d))
    default:
      return E.eq(E.add(monoOf(p2!), E.neg(box)), formulaItem(d))
  }
}

/** (x + q)² as a square of side x + q: the two rectangles qx are the middle term. */
function squareScene(d: FormulaData, t: Toolkit): { scenes?: Scene[] } {
  if (d.kind !== 'plus' || d.p.c !== 1 || d.p.v === '' || d.q.v !== '' || d.form === 'mental')
    return {}
  const side = [t.plain(monoOf(d.p)), d.form === 'box-q' ? '?' : t.plain(monoOf(d.q))]
  const sizes = [3, 1 + d.q.c / 6]
  return {
    scenes: [{ type: 'area-model', rows: side, cols: side, rowSizes: sizes, colSizes: sizes }],
  }
}

function renderFormula(d: FormulaData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'expand':
      return {
        ...t.say('term.binomial-formulas.prompt', { term: formulaItem(d) }),
        ...squareScene(d, t),
        input: { kind: 'expression', variables: lettersIn([d.p, d.q]) },
      }
    case 'mental':
      return {
        ...t.say('term.binomial-formulas.prompt.mental', { term: mentalItem(d) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    default:
      return {
        ...t.say('term.binomial-formulas.prompt.box', {
          eq: boxSaid(t, boxEquation(d), t.msg('term.expand.box')),
        }),
        ...squareScene(d, t),
        input: { kind: 'number', keypad: 'digits' },
      }
  }
}

// Explanation ----------------------------------------------------------------------------

/** A square written out: (2x)² = 4x², 5² = 25. */
function squareLatex(t: Toolkit, m: Mono): string {
  if (m.c === 1 && m.v !== '') return t.latex(monoOf(times(m, m)))
  const base = m.v === '' ? monoOf(m) : E.group(monoOf(m))
  return t.latex(E.eq(E.pow(base, 2), monoOf(times(m, m))))
}

/** The middle term written out: 2 · 2x · 5 = 20x. */
function middleLatex(t: Toolkit, d: FormulaData): string {
  return `2 \\cdot ${t.latex(factorOf(d.p))} \\cdot ${t.latex(factorOf(d.q))} = ${t.latex(
    monoOf(twice(times(d.p, d.q))),
  )}`
}

function termsStep(d: FormulaData, t: Toolkit): Step {
  const parts =
    d.kind === 'diff'
      ? [squareLatex(t, d.p), squareLatex(t, d.q)]
      : [squareLatex(t, d.p), middleLatex(t, d), squareLatex(t, d.q)]
  return {
    ...t.say(
      d.kind === 'diff'
        ? 'term.binomial-formulas.step.squares'
        : 'term.binomial-formulas.step.terms',
    ),
    math: parts.join(',\\quad '),
  }
}

function formulaStep(d: FormulaData, t: Toolkit): Step {
  return t.say('term.binomial-formulas.step.formula', {
    which: d.kind,
    formula: generalFormula(d.kind),
  })
}

function explainFormula(d: FormulaData, t: Toolkit): Step[] {
  const steps: Step[] = []
  switch (d.form) {
    case 'expand':
      steps.push(
        formulaStep(d, t),
        t.say('term.binomial-formulas.step.parts', {
          a: E.eq(a, monoOf(d.p)),
          b: E.eq(b, monoOf(d.q)),
        }),
        termsStep(d, t),
        t.say('common.result', { result: E.eq(formulaItem(d), formulaAnswer(d)) }),
      )
      return steps
    case 'mental': {
      const ms = formulaMonos(d)
      steps.push(
        t.say('term.binomial-formulas.step.mental', { eq: E.eq(mentalItem(d), formulaItem(d)) }),
        formulaStep(d, t),
        termsStep(d, t),
        t.say('common.result', { result: E.eq(sumOf(ms), E.num(valueOf(ms))) }),
      )
      return steps
    }
    case 'box-middle':
      steps.push(formulaStep(d, t), {
        ...t.say('term.binomial-formulas.step.middle'),
        math: middleLatex(t, d),
      })
      break
    case 'box-q':
      steps.push(formulaStep(d, t), {
        ...t.say('term.binomial-formulas.step.find-q', {
          eq: E.eq(E.num(d.q.c * d.q.c), E.pow(E.num(d.q.c), 2)),
        }),
        math: middleLatex(t, d),
      })
      break
    case 'box-last':
      steps.push(formulaStep(d, t), {
        ...t.say('term.binomial-formulas.step.last'),
        math: squareLatex(t, d.q),
      })
      break
  }
  steps.push(t.say('term.binomial-formulas.step.box', { value: E.num(answerNumber(d)) }))
  return steps
}

function hintsFormula(d: FormulaData, t: Toolkit): Said[] {
  const which = t.say('term.binomial-formulas.hint.which', { formula: generalFormula(d.kind) })
  if (d.form === 'mental') {
    return [
      t.say('term.binomial-formulas.hint.mental', { eq: E.eq(mentalItem(d), formulaItem(d)) }),
      which,
    ]
  }
  const second =
    d.kind === 'diff'
      ? 'term.binomial-formulas.hint.cancel'
      : d.form === 'box-q'
        ? 'term.binomial-formulas.hint.last'
        : 'term.binomial-formulas.hint.middle'
  return [which, t.say(second)]
}

function feedbackFormula(tag: string, d: FormulaData, t: Toolkit): Said | undefined {
  const pq = times(d.p, d.q)
  switch (tag) {
    case FORMULA_TAG.middleMissing: {
      const middle = formulaMonos(d)[1]!
      if (d.form === 'mental') {
        return t.say('term.binomial-formulas.feedback.middle-missing-mental', {
          middle: E.eq(E.mul(E.num(2), E.num(d.p.c), E.num(d.q.c)), E.num(Math.abs(middle.c))),
        })
      }
      const wrong = wrongMonos(d).find(([tg]) => tg === tag)?.[1]
      if (!wrong) return undefined
      const values = testValues(lettersIn([d.p, d.q]))
      const item = formulaItem(d)
      const wrongExpr = collected(wrong)
      return t.say('term.binomial-formulas.feedback.middle-missing', {
        right: E.eq(substitute(item, values), E.num(evaluate(item, values))),
        wrong: E.eq(substitute(wrongExpr, values), E.num(evaluate(wrongExpr, values))),
        middle: monoOf(middle),
      })
    }
    case FORMULA_TAG.middleNotDoubled:
      return t.say('term.binomial-formulas.feedback.middle-not-doubled', {
        eq: E.eq(E.add(monoOf(pq), monoOf(pq)), monoOf(twice(pq))),
      })
    case FORMULA_TAG.lastSign:
      return t.say('term.binomial-formulas.feedback.last-sign', {
        eq: E.eq(E.pow(E.group(monoOf(neg(d.q))), 2), monoOf(times(d.q, d.q))),
      })
    case FORMULA_TAG.coefficientNotSquared:
      return t.say('term.binomial-formulas.feedback.coefficient-not-squared', {
        eq: E.eq(E.pow(E.group(monoOf(d.p)), 2), monoOf(times(d.p, d.p))),
      })
    default:
      return undefined
  }
}

export const formulaGenerator = defineGenerator({
  id: 'term.binomial-formulas.basic',
  skill: 'term.binomial-formulas',
  levels: FORMULA_LEVELS,
  generate: (level, rng): FormulaData => generateFormula(level, rng),
  check: (d, level) => formulaFits(d, level),
  answer: (d) =>
    d.form === 'expand'
      ? { kind: 'expression', value: formulaAnswer(d), collected: true }
      : { kind: 'number', value: rat(answerNumber(d)) },
  bugs: formulaBugs,
  render: renderFormula,
  explain: explainFormula,
  hints: hintsFormula,
  feedback: feedbackFormula,
})
