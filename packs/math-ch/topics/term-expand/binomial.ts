/**
 * Multiplying two binomials (theory.md, skill term.binomial): each summand of
 * the first bracket times each of the second, four products, then collect.
 * The three stages of section 3, plus a missing middle coefficient with the
 * multiplication grid (Malkreuz) at stages 1 and 2.
 */
import { E, rat, type Expr, type Rng } from '@openmathesis/core'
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
  collect,
  collected,
  factorOf,
  lettersIn,
  maxCoef,
  mono,
  monoAt,
  monoOf,
  productLatex,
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

export interface BinomialData {
  readonly p: readonly [Mono, Mono]
  readonly q: readonly [Mono, Mono]
  /** Missing middle coefficient: (x + 3)(x + 5) = x² + □x + 15. */
  readonly box?: boolean
}

export const BINOMIAL_TAG = {
  firstsAndLasts: 'term.binomial.firsts-and-lasts',
  lastSign: 'term.binomial.last-sign',
} as const

export const binomialItem = (d: BinomialData): Expr => E.mul(bracket(d.p), bracket(d.q))

/** The four products in the order first·first, first·last, last·first, last·last. */
const products = (d: BinomialData): Mono[] => [
  times(d.p[0], d.q[0]),
  times(d.p[0], d.q[1]),
  times(d.p[1], d.q[0]),
  times(d.p[1], d.q[1]),
]

export const binomialAnswer = (d: BinomialData): Expr => collected(products(d))

/** The middle summand after collecting, when the two middle products are like terms. */
function middle(d: BinomialData): Mono | undefined {
  const [, b, c] = products(d)
  return b!.v === c!.v ? { c: b!.c + c!.c, v: b!.v } : undefined
}

// Bugs (theory.md section 6) -------------------------------------------------------------

function wrongProducts(d: BinomialData): [string, Mono[]][] {
  const [a, b, c, last] = products(d)
  const out: [string, Mono[]][] = [[BINOMIAL_TAG.firstsAndLasts, [a!, last!]]]
  if (last!.c < 0) out.push([BINOMIAL_TAG.lastSign, [a!, b!, c!, { c: -last!.c, v: last!.v }]])
  return out
}

function binomialBugs(d: BinomialData): BugDef[] {
  if (d.box) {
    return distinctBugs(numberValue(middle(d)?.c ?? 0), [
      { tag: BINOMIAL_TAG.firstsAndLasts, answer: numberValue(0) },
    ])
  }
  return distinctBugs(
    { kind: 'expression', value: binomialAnswer(d) },
    wrongProducts(d).map(([tag, ms]) => ({
      tag,
      answer: { kind: 'expression', value: collected(ms) },
    })),
  )
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3

interface BinomialLevel extends LevelDef {
  readonly stage: Stage
}

const BINOMIAL_LEVELS: readonly BinomialLevel[] = [
  {
    b: -0.6,
    stage: 1,
    names: same(
      'Positive Zahlen',
      'Nombres positifs',
      'Numeri positivi',
      'Positive numbers',
      'Dumbers positivs',
    ),
  },
  {
    b: 0.2,
    stage: 2,
    names: same(
      'Mit Minus',
      'Avec des signes moins',
      'Con il meno',
      'With minus signs',
      'Cun minus',
    ),
  },
  {
    b: 1.0,
    stage: 3,
    names: same(
      'Koeffizienten und zwei Variablen',
      'Coefficients et deux lettres',
      'Coefficienti e due lettere',
      'Coefficients and two letters',
      'Coefficients e duas variablas',
    ),
  },
]

const LETTERS = ['x', 'a', 'y', 'm', 'n'] as const
const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

function stage1(rng: Rng): BinomialData {
  const x = rng.pick(LETTERS)
  return {
    p: [mono(1, x), mono(rng.int(1, 9))],
    q: [mono(1, x), mono(rng.int(1, 9))],
    ...(rng.chance(0.25) ? { box: true } : {}),
  }
}

function stage2(rng: Rng): BinomialData {
  const x = rng.pick(LETTERS)
  const a = sign(rng) * rng.int(1, 9)
  const b = (a > 0 ? -1 : sign(rng)) * rng.int(1, 9)
  return {
    p: [mono(1, x), mono(a)],
    q: [mono(1, x), mono(b)],
    ...(rng.chance(0.25) ? { box: true } : {}),
  }
}

function stage3(rng: Rng): BinomialData {
  if (rng.chance(0.6)) {
    const x = rng.pick(LETTERS)
    return {
      p: [mono(rng.int(1, 4), x), mono(sign(rng) * rng.int(1, 9))],
      q: [mono(rng.int(1, 4), x), mono(sign(rng) * rng.int(1, 9))],
    }
  }
  const [p, q] = rng.pick([
    ['a', 'b'],
    ['m', 'n'],
    ['x', 'y'],
  ] as const)
  return {
    p: [mono(rng.int(1, 4), p), mono(sign(rng) * rng.int(1, 4), q)],
    q: [mono(rng.int(1, 4), p), mono(sign(rng) * rng.int(1, 4), q)],
  }
}

const STAGES: Record<Stage, (rng: Rng) => BinomialData> = { 1: stage1, 2: stage2, 3: stage3 }

const FALLBACK: Record<Stage, BinomialData> = {
  1: { p: [mono(1, 'x'), mono(3)], q: [mono(1, 'x'), mono(5)] },
  2: { p: [mono(1, 'x'), mono(-2)], q: [mono(1, 'x'), mono(7)] },
  3: { p: [mono(2, 'x'), mono(1)], q: [mono(3, 'x'), mono(-4)] },
}

const sameMonos = (a: readonly Mono[], b: readonly Mono[]) =>
  a.every((m, i) => m.c === b[i]!.c && m.v === b[i]!.v)

function binomialFits(d: BinomialData, level: BinomialLevel): string[] {
  const problems: string[] = []
  const result = collect(products(d))
  if (maxCoef(result) > 150) problems.push('coefficients up to 150')
  const mid = middle(d)
  if (!mid || mid.c === 0) problems.push('a middle term')
  else if (d.box && Math.abs(mid.c) === 1) problems.push('a box coefficient other than 1')
  // Squares and (a + b)(a − b) belong to the binomial formulas.
  if (sameMonos(d.p, d.q)) problems.push('not a square')
  if (d.p[0].c === d.q[0].c && d.p[0].v === d.q[0].v && d.p[1].c === -d.q[1].c)
    problems.push('not a difference of squares')
  const numbers = [d.p[1], d.q[1]]
  switch (level.stage) {
    case 1:
      if (numbers.some((m) => m.c < 0)) problems.push('positive numbers')
      break
    case 2:
      if (numbers.every((m) => m.c > 0)) problems.push('a minus')
      break
    case 3:
      if (d.box) problems.push('no box')
      if (d.p[0].c === 1 && d.q[0].c === 1 && d.p[1].v === '') problems.push('a coefficient')
      break
  }
  return problems
}

function generateBinomial(level: BinomialLevel, rng: Rng): BinomialData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (binomialFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

/** Rectangle (all positive) or Malkreuz; the box item shows the corners and asks for the middle. */
function gridScene(d: BinomialData, t: Toolkit): Scene {
  const label = (m: Mono) => t.plain(monoOf(m))
  const [a, , , last] = products(d)
  const positive = [...d.p, ...d.q].every((m) => m.c > 0)
  const cells = d.box
    ? {
        cells: [
          [label(a!), '?'],
          ['?', label(last!)],
        ],
      }
    : {}
  if (positive && !d.box && d.p[0].c === 1 && d.q[0].c === 1) {
    const size = (m: Mono) => (m.v === '' ? Math.max(1, m.c / 2) : 3)
    return {
      type: 'area-model',
      rows: d.p.map(label),
      cols: d.q.map(label),
      rowSizes: d.p.map(size),
      colSizes: d.q.map(size),
    }
  }
  return { type: 'area-model', rows: d.p.map(label), cols: d.q.map(label), cross: true, ...cells }
}

function boxEquation(d: BinomialData) {
  const [a, , , last] = products(d)
  const x = monoOf(mono(1, d.p[0].v))
  return E.eq(binomialItem(d), E.add(monoOf(a!), E.mul(box, x), monoAt(last!, false)))
}

function renderBinomial(d: BinomialData, t: Toolkit): Prompt {
  const scenes = { scenes: [gridScene(d, t)] }
  if (d.box) {
    const negative = (middle(d)?.c ?? 0) < 0
    return {
      ...t.say('term.binomial.prompt.box', {
        eq: boxSaid(t, boxEquation(d), t.msg('term.expand.box')),
      }),
      ...scenes,
      input: { kind: 'number', keypad: negative ? 'signed' : 'digits' },
    }
  }
  return {
    ...t.say('term.binomial.prompt', { term: binomialItem(d) }),
    ...scenes,
    input: { kind: 'expression', variables: lettersIn([...d.p, ...d.q]) },
  }
}

// Explanation ----------------------------------------------------------------------------

function everyStep(d: BinomialData, t: Toolkit): Step {
  const pairs: [Mono, Mono][] = [
    [d.p[0], d.q[0]],
    [d.p[0], d.q[1]],
    [d.p[1], d.q[0]],
    [d.p[1], d.q[1]],
  ]
  const signs = [...d.p, ...d.q].some((m) => m.c < 0)
  return {
    ...t.say('term.binomial.step.every'),
    math: `${pairs.map(([a, b]) => productLatex(t, a, b)).join(' + ')} = ${t.latex(sumOf(products(d)))}`,
    ...(signs ? { uses: 'int.muldiv' } : {}),
  }
}

function explainBinomial(d: BinomialData, t: Toolkit): Step[] {
  const [, b, c] = products(d)
  const mid = middle(d)
  const steps: Step[] = [everyStep(d, t)]
  if (mid)
    steps.push(t.say('term.binomial.step.collect', { eq: E.eq(sumOf([b!, c!]), monoOf(mid)) }))
  if (d.box) {
    steps.push(t.say('term.binomial.step.box', { value: E.num(mid?.c ?? 0) }))
    return steps
  }
  steps.push(t.say('common.result', { result: E.eq(binomialItem(d), binomialAnswer(d)) }))
  return steps
}

function hintsBinomial(d: BinomialData, t: Toolkit): Said[] {
  const [a, b, c, last] = products(d).map(monoOf)
  return [
    t.say('term.binomial.hint.four'),
    d.box
      ? t.say('term.binomial.hint.middle', { b: b!, c: c! })
      : t.say('term.binomial.hint.products', { a: a!, b: b!, c: c!, d: last! }),
  ]
}

function feedbackBinomial(tag: string, d: BinomialData, t: Toolkit): Said | undefined {
  const [, b, c, last] = products(d)
  switch (tag) {
    case BINOMIAL_TAG.firstsAndLasts:
      return t.say('term.binomial.feedback.firsts-and-lasts', { b: monoOf(b!), c: monoOf(c!) })
    case BINOMIAL_TAG.lastSign:
      return t.say('term.binomial.feedback.last-sign', {
        eq: E.eq(E.mul(factorOf(d.p[1]), factorOf(d.q[1])), monoOf(last!)),
      })
    default:
      return undefined
  }
}

export const binomialGenerator = defineGenerator({
  id: 'term.binomial.basic',
  skill: 'term.binomial',
  levels: BINOMIAL_LEVELS,
  generate: (level, rng): BinomialData => generateBinomial(level, rng),
  check: (d, level) => binomialFits(d, level),
  answer: (d) =>
    d.box
      ? { kind: 'number', value: rat(middle(d)?.c ?? 0) }
      : { kind: 'expression', value: binomialAnswer(d), collected: true },
  bugs: binomialBugs,
  render: renderBinomial,
  explain: explainBinomial,
  hints: hintsBinomial,
  feedback: feedbackBinomial,
})
