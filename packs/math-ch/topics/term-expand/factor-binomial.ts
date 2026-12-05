/**
 * Factoring with the binomial formulas (theory.md, skill term.factor.binomial):
 * the formulas read backwards. Stages 1 and 2 ask for the product (checked as
 * `factored`); stage 3 ("common factor first, and not factorable") offers
 * choices, because the form check accepts 2(x² − 9) as factored.
 */
import { E, gcd, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs } from '../../src/lib.ts'
import type { FactorData } from './factor.ts'
import type { FormulaData } from './formulas.ts'
import {
  bracket,
  collected,
  lettersIn,
  maxCoef,
  mono,
  monoOf,
  neg,
  productWith,
  sumOf,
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

/** diff: p² − q²; plus / minus: p² ± 2pq + q²; sum: p² + q² (not factorable). */
export type FbKind = 'diff' | 'plus' | 'minus' | 'sum'

/** A choice: k(p + q)², k(p − q)², k(p + q)(p − q), k(inner) or "not factorable". */
export type FbOption = 'square-plus' | 'square-minus' | 'product' | 'incomplete' | 'none'

export interface FactorBinomialData {
  readonly kind: FbKind
  /** Common factor in front (1 if none). */
  readonly k: number
  readonly p: Mono
  /** Positive; the kind gives the sign. */
  readonly q: Mono
  /** Stage 3: the choices in the order shown. */
  readonly options?: readonly FbOption[]
}

export const FB_TAG = {
  differenceAsSquare: 'term.factor.binomial.difference-as-square',
  signIgnored: 'term.factor.binomial.sign-ignored',
  sumOfSquares: 'term.factor.binomial.sum-of-squares',
} as const

const twice = (m: Mono): Mono => ({ c: 2 * m.c, v: m.v })

/** The summands inside, without the common factor. */
function innerMonos(d: FactorBinomialData): Mono[] {
  const p2 = times(d.p, d.p)
  const q2 = times(d.q, d.q)
  const pq = twice(times(d.p, d.q))
  switch (d.kind) {
    case 'diff':
      return [p2, neg(q2)]
    case 'plus':
      return [p2, pq, q2]
    case 'minus':
      return [p2, neg(pq), q2]
    case 'sum':
      return [p2, q2]
  }
}

const scaled = (ms: readonly Mono[], k: number) => ms.map((m) => ({ c: k * m.c, v: m.v }))

/** The item as the student sees it: 2x² − 18. */
export const fbItem = (d: FactorBinomialData): Mono[] => scaled(innerMonos(d), d.k)

const plusBracket = (d: FactorBinomialData) => bracket([d.p, d.q])
const minusBracket = (d: FactorBinomialData) => bracket([d.p, neg(d.q)])

function optionExpr(d: FactorBinomialData, o: Exclude<FbOption, 'none'>): Expr {
  const k = mono(d.k)
  switch (o) {
    case 'square-plus':
      return productWith(k, E.pow(plusBracket(d), 2))
    case 'square-minus':
      return productWith(k, E.pow(minusBracket(d), 2))
    case 'product':
      return productWith(k, plusBracket(d), minusBracket(d))
    case 'incomplete':
      return productWith(k, bracket(innerMonos(d)))
  }
}

/** The expanded form of an option, for "multiply back". */
function optionExpanded(d: FactorBinomialData, o: Exclude<FbOption, 'none'>): Mono[] {
  const p2 = times(d.p, d.p)
  const q2 = times(d.q, d.q)
  const pq = twice(times(d.p, d.q))
  switch (o) {
    case 'square-plus':
      return scaled([p2, pq, q2], d.k)
    case 'square-minus':
      return scaled([p2, neg(pq), q2], d.k)
    case 'product':
      return scaled([p2, neg(q2)], d.k)
    case 'incomplete':
      return fbItem(d)
  }
}

const RIGHT: Record<FbKind, FbOption> = {
  diff: 'product',
  plus: 'square-plus',
  minus: 'square-minus',
  sum: 'none',
}

/** The tag of a wrong option, where theory.md section 6 names one. */
function optionTag(d: FactorBinomialData, o: FbOption): string | undefined {
  if (d.kind === 'diff' && o === 'square-minus') return FB_TAG.differenceAsSquare
  if (d.kind === 'minus' && o === 'square-plus') return FB_TAG.signIgnored
  if (d.kind === 'sum' && o === 'square-plus') return FB_TAG.sumOfSquares
  return undefined
}

/** The fully factored form (not for 'sum'). */
export const fbAnswer = (d: FactorBinomialData): Expr =>
  optionExpr(d, RIGHT[d.kind] as Exclude<FbOption, 'none'>)

// Bugs (theory.md section 6) -------------------------------------------------------------

function fbBugs(d: FactorBinomialData): BugDef[] {
  if (d.options) {
    const right = d.options.indexOf(RIGHT[d.kind])
    return distinctBugs(
      { kind: 'choice', index: right },
      d.options.map((o, index) => {
        const tag = optionTag(d, o)
        return tag ? { tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  const wrong: [string, FbOption][] = []
  if (d.kind === 'diff') wrong.push([FB_TAG.differenceAsSquare, 'square-minus'])
  if (d.kind === 'minus') wrong.push([FB_TAG.signIgnored, 'square-plus'])
  return distinctBugs(
    { kind: 'expression', value: fbAnswer(d) },
    wrong.map(([tag, o]) => ({
      tag,
      answer: { kind: 'expression', value: optionExpr(d, o as Exclude<FbOption, 'none'>) },
    })),
  )
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3

interface FbLevel extends LevelDef {
  readonly stage: Stage
}

const FB_LEVELS: readonly FbLevel[] = [
  {
    b: -0.4,
    stage: 1,
    names: same(
      'Differenz von Quadraten',
      'Différence de deux carrés',
      'Differenza di quadrati',
      'Difference of squares',
      'Differenza da quadrats',
    ),
  },
  {
    b: 0.4,
    stage: 2,
    names: same('Quadrate', 'Carrés', 'Quadrati', 'Squares', 'Quadrats'),
  },
  {
    b: 1.2,
    stage: 3,
    names: same(
      'So weit wie möglich',
      'Aussi loin que possible',
      'Il più possibile',
      'As far as possible',
      'Uschè lunsch sco pussaivel',
    ),
  },
]

const LETTERS = ['x', 'y', 'm', 'n'] as const

function stage1(rng: Rng): FactorBinomialData {
  if (rng.chance(0.25)) {
    return { kind: 'diff', k: 1, p: mono(rng.int(1, 3), 'x'), q: mono(rng.int(1, 3), 'y') }
  }
  return { kind: 'diff', k: 1, p: mono(rng.int(1, 3), rng.pick(LETTERS)), q: mono(rng.int(1, 12)) }
}

function stage2(rng: Rng): FactorBinomialData {
  const c = rng.chance(0.6) ? 1 : rng.int(2, 3)
  return {
    kind: rng.pick(['plus', 'minus'] as const),
    k: 1,
    p: mono(c, rng.pick(LETTERS)),
    q: mono(rng.int(1, 9)),
  }
}

const STAGE3_OPTIONS: Record<FbKind, readonly FbOption[]> = {
  diff: ['product', 'incomplete', 'square-minus', 'none'],
  plus: ['square-plus', 'incomplete', 'square-minus', 'none'],
  minus: ['square-minus', 'incomplete', 'square-plus', 'none'],
  sum: ['none', 'square-plus', 'product', 'square-minus'],
}

function stage3(rng: Rng): FactorBinomialData {
  const x = mono(1, rng.pick(LETTERS))
  if (rng.chance(0.1)) {
    return {
      kind: 'sum',
      k: 1,
      p: x,
      q: mono(rng.int(2, 9)),
      options: rng.shuffle(STAGE3_OPTIONS.sum),
    }
  }
  const kind = rng.pick(['diff', 'plus', 'minus'] as const)
  return {
    kind,
    k: rng.int(2, 5),
    p: x,
    q: mono(rng.int(1, 6)),
    options: rng.shuffle(STAGE3_OPTIONS[kind]),
  }
}

const STAGES: Record<Stage, (rng: Rng) => FactorBinomialData> = { 1: stage1, 2: stage2, 3: stage3 }

const FALLBACK: Record<Stage, FactorBinomialData> = {
  1: { kind: 'diff', k: 1, p: mono(1, 'x'), q: mono(7) },
  2: { kind: 'plus', k: 1, p: mono(1, 'x'), q: mono(5) },
  3: {
    kind: 'diff',
    k: 2,
    p: mono(1, 'x'),
    q: mono(3),
    options: ['incomplete', 'product', 'none', 'square-minus'],
  },
}

function fbFits(d: FactorBinomialData, level: FbLevel): string[] {
  const problems: string[] = []
  if (d.p.c < 1 || d.q.c < 1) problems.push('positive parts')
  if (gcd(d.p.c, d.q.c) !== 1) problems.push('no common factor inside')
  if (maxCoef(fbItem(d)) > 150) problems.push('coefficients up to 150')
  if (d.p.v === d.q.v) problems.push('two different parts')
  switch (level.stage) {
    case 1:
      if (d.kind !== 'diff' || d.k !== 1 || d.options) problems.push('a difference of squares')
      break
    case 2:
      if ((d.kind !== 'plus' && d.kind !== 'minus') || d.k !== 1 || d.options)
        problems.push('a square')
      break
    case 3:
      if (!d.options || d.options.length < 3) problems.push('choices')
      else if (!d.options.includes(RIGHT[d.kind])) problems.push('the right choice')
      if (d.kind !== 'sum' && d.k < 2) problems.push('a common factor')
      if (d.kind === 'sum' && d.k !== 1) problems.push('a plain sum of squares')
      break
  }
  return problems
}

function generateFb(level: FbLevel, rng: Rng): FactorBinomialData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (fbFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

const itemExpr = (d: FactorBinomialData) => sumOf(fbItem(d))

function renderFb(d: FactorBinomialData, t: Toolkit): Prompt {
  if (d.options) {
    return {
      ...t.say('term.factor.binomial.prompt.choose', { term: itemExpr(d) }),
      input: {
        kind: 'choice',
        options: d.options.map((o) =>
          o === 'none' ? t.msg('term.factor.binomial.option.none') : t.math(optionExpr(d, o)),
        ),
      },
    }
  }
  return {
    ...t.say('term.factor.binomial.prompt', { term: itemExpr(d) }),
    input: { kind: 'expression', variables: lettersIn([d.p, d.q]) },
  }
}

// Explanation ----------------------------------------------------------------------------

const a = E.v('a')
const b = E.v('b')

function formulaOf(kind: 'diff' | 'plus' | 'minus') {
  switch (kind) {
    case 'plus':
      return E.eq(
        E.add(E.pow(a, 2), E.mul(E.num(2), a, b), E.pow(b, 2)),
        E.pow(E.group(E.add(a, b)), 2),
      )
    case 'minus':
      return E.eq(
        E.add(E.pow(a, 2), E.neg(E.mul(E.num(2), a, b)), E.pow(b, 2)),
        E.pow(E.group(E.add(a, E.neg(b))), 2),
      )
    case 'diff':
      return E.eq(
        E.add(E.pow(a, 2), E.neg(E.pow(b, 2))),
        E.mul(E.group(E.add(a, b)), E.group(E.add(a, E.neg(b)))),
      )
  }
}

/** A square read backwards: 4x² = (2x)², 25 = 5². */
function rootLatex(t: Toolkit, m: Mono): string {
  if (m.c === 1 && m.v !== '') return t.latex(monoOf(times(m, m)))
  const base = m.v === '' ? monoOf(m) : E.group(monoOf(m))
  return t.latex(E.eq(monoOf(times(m, m)), E.pow(base, 2)))
}

function middleLatex(t: Toolkit, d: FactorBinomialData): string {
  return `2 \\cdot ${t.latex(monoOf(d.p))} \\cdot ${t.latex(monoOf(d.q))} = ${t.latex(
    monoOf(twice(times(d.p, d.q))),
  )}`
}

/** The formula step for the part inside (no common factor). */
function formulaSteps(d: FactorBinomialData, t: Toolkit): Step[] {
  if (d.kind === 'sum') return []
  const roots = [rootLatex(t, d.p), rootLatex(t, d.q)]
  const steps: Step[] = [
    {
      ...t.say(
        d.kind === 'diff' ? 'term.factor.binomial.step.diff' : 'term.factor.binomial.step.square',
        {
          formula: formulaOf(d.kind),
        },
      ),
      math: (d.kind === 'diff' ? roots : [...roots, middleLatex(t, d)]).join(',\\quad '),
    },
    t.say('term.binomial-formulas.step.parts', {
      a: E.eq(a, monoOf(d.p)),
      b: E.eq(b, monoOf(d.q)),
    }),
  ]
  if (d.kind === 'minus') steps.push(t.say('term.factor.binomial.step.sign'))
  return steps
}

/** Multiplying back, as a term.binomial-formulas item. */
function checkStep(d: FactorBinomialData, t: Toolkit): Step {
  const data: FormulaData = {
    kind: d.kind === 'sum' ? 'plus' : d.kind,
    p: d.p,
    q: d.q,
    form: 'expand',
  }
  return {
    ...t.say('term.factor.binomial.step.check', { eq: E.eq(fbAnswer(d), itemExpr(d)) }),
    sub: { skill: 'term.binomial-formulas', generator: 'term.binomial-formulas.basic', data },
  }
}

function explainFb(d: FactorBinomialData, t: Toolkit): Step[] {
  const steps: Step[] = []
  if (d.k > 1) {
    const data: FactorData = { form: 'factor', k: mono(d.k), b: innerMonos(d) }
    steps.push({
      ...t.say('term.factor.binomial.step.common', {
        eq: E.eq(itemExpr(d), optionExpr(d, 'incomplete')),
      }),
      sub: { skill: 'term.factor', generator: 'term.factor.basic', data },
    })
  }
  if (d.kind === 'sum') {
    steps.push(
      t.say('term.factor.binomial.step.not', {
        term: itemExpr(d),
        square: E.eq(optionExpr(d, 'square-plus'), collected(optionExpanded(d, 'square-plus'))),
        diff: E.eq(optionExpr(d, 'product'), collected(optionExpanded(d, 'product'))),
      }),
    )
    return steps
  }
  steps.push(...formulaSteps(d, t))
  if (d.options) {
    steps.push(
      t.say('term.factor.binomial.step.choose', { result: E.eq(itemExpr(d), fbAnswer(d)) }),
    )
    return steps
  }
  steps.push(t.say('common.result', { result: E.eq(itemExpr(d), fbAnswer(d)) }), checkStep(d, t))
  return steps
}

function hintsFb(d: FactorBinomialData, t: Toolkit): Said[] {
  if (d.options) {
    return [
      t.say(
        d.kind === 'sum'
          ? 'term.factor.binomial.hint.formulas'
          : 'term.factor.binomial.hint.common',
      ),
      t.say('term.factor.binomial.hint.back'),
    ]
  }
  if (d.kind === 'diff') {
    return [
      t.say('term.factor.binomial.hint.squares'),
      t.say('term.factor.binomial.hint.formula', { formula: formulaOf('diff') }),
    ]
  }
  return [t.say('term.factor.binomial.hint.outer'), t.say('term.factor.binomial.hint.middle')]
}

function feedbackFb(tag: string, d: FactorBinomialData, t: Toolkit): Said | undefined {
  const back = (o: Exclude<FbOption, 'none'>) =>
    E.eq(optionExpr(d, o), collected(optionExpanded(d, o)))
  switch (tag) {
    case FB_TAG.differenceAsSquare:
      return t.say('term.factor.binomial.feedback.difference-as-square', {
        eq: back('square-minus'),
        formula: formulaOf('diff'),
      })
    case FB_TAG.signIgnored:
      return t.say('term.factor.binomial.feedback.sign-ignored', { eq: back('square-plus') })
    case FB_TAG.sumOfSquares:
      return t.say('term.factor.binomial.feedback.sum-of-squares', { eq: back('square-plus') })
    default:
      return undefined
  }
}

export const factorBinomialGenerator = defineGenerator({
  id: 'term.factor.binomial.basic',
  skill: 'term.factor.binomial',
  levels: FB_LEVELS,
  generate: (level, rng): FactorBinomialData => generateFb(level, rng),
  check: (d, level) => fbFits(d, level),
  answer: (d) =>
    d.options
      ? { kind: 'choice', count: d.options.length, correct: d.options.indexOf(RIGHT[d.kind]) }
      : { kind: 'expression', value: fbAnswer(d), factored: true },
  bugs: fbBugs,
  render: renderFb,
  explain: explainFb,
  hints: hintsFb,
  feedback: feedbackFb,
})
