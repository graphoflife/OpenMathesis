/**
 * Writing terms (theory.md, skill term.write, year 7): words, prices, figure
 * sequences and figures to a term. Levels follow section 3 with stages 4 and 5
 * swapped: matching (choose the fitting term) is level 4, and the figures with
 * labelled sides come last as an extended level, since terms for lengths and
 * areas of figures carry the Erweiterung mark (section 2).
 */
import {
  E,
  R,
  equivalent,
  evaluate,
  rat,
  type Expr,
  type Rational,
  type Rng,
} from '@openmathesis/core'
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
import { put } from './evaluate.ts'
import type { Summand } from './generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

// Data ---------------------------------------------------------------------------------

/** One operation in words (stage 1). */
export type OnePhrase = 'more' | 'less' | 'subtract' | 'times' | 'div' | 'sum' | 'diff' | 'product'
/** Two operations, with and without brackets (stage 2). */
export type TwoPhrase = 'k-sum' | 'k-diff' | 'sum-div' | 'less-times' | 'times-plus'
export type Phrase = OnePhrase | TwoPhrase
export type PriceCtx = 'ride' | 'phone' | 'club'
export type SeqCtx = 'sticks' | 'tiles' | 'dots'
export type Shape = 'perimeter' | 'area-k' | 'area-v'

export type WriteData =
  /** Words to a term: X is the letter, k a factor or divisor, d a number added or taken away. */
  | {
      readonly form: 'words'
      readonly phrase: Phrase
      readonly x: string
      readonly k: number
      readonly d: number
    }
  /** A fixed amount plus a rate per unit (francs; the rate whole or with 50 Rp.). */
  | { readonly form: 'price'; readonly ctx: PriceCtx; readonly base: number; readonly rate: number }
  /** A linear figure sequence d·n + c; ask 0 asks for the term, otherwise the count in figure `ask`. */
  | {
      readonly form: 'sequence'
      readonly ctx: SeqCtx
      readonly d: number
      readonly c: number
      readonly ask: number
    }
  /** Which term fits the sequence? */
  | {
      readonly form: 'choose-seq'
      readonly ctx: SeqCtx
      readonly d: number
      readonly c: number
      readonly options: readonly Expr[]
    }
  /** Which term fits the words? */
  | {
      readonly form: 'choose-words'
      readonly phrase: TwoPhrase
      readonly x: string
      readonly k: number
      readonly d: number
      readonly options: readonly Expr[]
    }
  /** A rectangle v by v + d (perimeter, or area v(v + d)) or k by v + d (area). */
  | {
      readonly form: 'figure'
      readonly shape: Shape
      readonly v: string
      readonly k: number
      readonly d: number
    }

type Words = WriteData & { form: 'words' | 'choose-words' }
type Seq = WriteData & { form: 'sequence' | 'choose-seq' }
type Figure = WriteData & { form: 'figure' }

export const WRITE_TAG = {
  orderReversed: 'term.write.order-reversed',
  bracketsMissing: 'term.write.brackets-missing',
  startAsConstant: 'term.write.start-as-constant',
  stepAsAddend: 'term.write.step-as-addend',
} as const

const n = E.v('n')
const num = (k: number | Rational) => E.num(k)
const times = (k: number | Rational, x: Expr): Expr => E.mul(num(k), x)
const plus = (a: Expr, c: number): Expr => (c === 0 ? a : E.add(a, num(c)))
const minus = (a: Expr, b: Expr): Expr => E.add(a, E.neg(b))

/** The term of a phrase (section 1: word order and calculation order can differ). */
function phraseTerm(phrase: Phrase, x: Expr, k: number, d: number): Expr {
  switch (phrase) {
    case 'more':
    case 'sum':
      return E.add(x, num(d))
    case 'less':
    case 'subtract':
    case 'diff':
      return minus(x, num(d))
    case 'times':
    case 'product':
      return times(k, x)
    case 'div':
      return E.divide(x, num(k))
    case 'k-sum':
      return times(k, E.group(E.add(x, num(d))))
    case 'k-diff':
      return times(k, E.group(minus(x, num(d))))
    case 'sum-div':
      return E.divide(E.group(E.add(x, num(d))), num(k))
    case 'less-times':
      return minus(times(k, x), num(d))
    case 'times-plus':
      return E.add(times(k, x), num(d))
  }
}

/** Figure n of the sequence: d·n + c. */
const seqTerm = (d: number, c: number): Expr => plus(times(d, n), c)
/** The same sequence counted from the first figure: f + d(n − 1) (section 1). */
const seqTermFromFirst = (d: number, c: number): Expr =>
  E.add(num(d + c), times(d, E.group(minus(n, num(1)))))
const seqCount = (d: number, c: number, figure: number) => d * figure + c

const side = (f: Figure): Expr => E.add(E.v(f.v), num(f.d))
const shortSide = (f: Figure): Expr => (f.shape === 'area-k' ? num(f.k) : E.v(f.v))

/** The four sides of the rectangle, as written before collecting. */
const perimeterSum = (f: Figure): Expr => {
  const v = E.v(f.v)
  return E.add(v, E.group(side(f)), v, E.group(side(f)))
}
const perimeterItems = (f: Figure): Summand[] => {
  const a: Summand = { s: 1, f: [{ c: 1, v: f.v }] }
  const d: Summand = { s: 1, f: [{ c: f.d, v: '' }] }
  return [a, a, d, a, a, d]
}

function figureTerm(f: Figure): Expr {
  const v = E.v(f.v)
  if (f.shape === 'perimeter') return E.add(times(4, v), num(2 * f.d))
  return E.mul(shortSide(f), E.group(side(f)))
}

/** The two part rectangles added: k·v + k·d, or v² + d·v. */
function figureParts(f: Figure): Expr {
  const v = E.v(f.v)
  if (f.shape === 'area-k') return E.add(times(f.k, v), num(f.k * f.d))
  return E.add(E.pow(v, 2), times(f.d, v))
}

function termOf(d: WriteData): Expr {
  switch (d.form) {
    case 'words':
    case 'choose-words':
      return phraseTerm(d.phrase, E.v(d.x), d.k, d.d)
    case 'price':
      return E.add(num(d.base), times(R.fromNumber(d.rate), n))
    case 'sequence':
    case 'choose-seq':
      return seqTerm(d.d, d.c)
    case 'figure':
      return figureTerm(d)
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

/** The wrong terms of a phrase, by tag. */
function phraseBugs(phrase: Phrase, x: Expr, k: number, d: number): [string, Expr][] {
  switch (phrase) {
    case 'less':
    case 'subtract':
      return [[WRITE_TAG.orderReversed, minus(num(d), x)]]
    case 'less-times':
      return [[WRITE_TAG.orderReversed, minus(num(d), times(k, x))]]
    case 'k-sum':
      return [[WRITE_TAG.bracketsMissing, E.add(times(k, x), num(d))]]
    case 'k-diff':
      return [[WRITE_TAG.bracketsMissing, minus(times(k, x), num(d))]]
    case 'sum-div':
      return [[WRITE_TAG.bracketsMissing, E.add(x, E.divide(num(d), num(k)))]]
    default:
      return []
  }
}

function seqBugs(d: number, c: number): [string, Expr][] {
  return [
    [WRITE_TAG.startAsConstant, plus(times(d, n), d + c)],
    [WRITE_TAG.stepAsAddend, E.add(n, num(d))],
  ]
}

function wrongTerms(d: WriteData): [string, Expr][] {
  switch (d.form) {
    case 'words':
    case 'choose-words':
      return phraseBugs(d.phrase, E.v(d.x), d.k, d.d)
    case 'sequence':
    case 'choose-seq':
      return seqBugs(d.d, d.c)
    case 'figure':
      // The side v + d without its brackets: k·v + d, or v·v + d.
      return d.shape === 'perimeter'
        ? []
        : [[WRITE_TAG.bracketsMissing, E.add(E.mul(shortSide(d), E.v(d.v)), num(d.d))]]
    case 'price':
      return []
  }
}

const isChoice = (d: WriteData): d is WriteData & { form: 'choose-seq' | 'choose-words' } =>
  d.form === 'choose-seq' || d.form === 'choose-words'

function correctIndex(d: WriteData & { form: 'choose-seq' | 'choose-words' }): number {
  const right = termOf(d)
  return d.options.findIndex((o) => equivalent(o, right))
}

function writeBugs(d: WriteData): BugDef[] {
  const wrong = wrongTerms(d)
  if (isChoice(d)) {
    return distinctBugs(
      { kind: 'choice', index: correctIndex(d) },
      wrong.map(([tag, term]) => {
        const index = d.options.findIndex((o) => equivalent(o, term))
        return index >= 0 ? { tag, answer: { kind: 'choice', index } } : undefined
      }),
    )
  }
  if (d.form === 'sequence' && d.ask > 0) {
    const at = { n: rat(d.ask) }
    return distinctBugs(
      numberValue(seqCount(d.d, d.c, d.ask)),
      wrong.map(([tag, term]) => ({ tag, answer: numberValue(evaluate(term, at)) })),
    )
  }
  return distinctBugs(
    { kind: 'expression', value: termOf(d) },
    wrong.map(([tag, term]) => ({ tag, answer: { kind: 'expression', value: term } })),
  )
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4 | 5

interface WriteLevel extends LevelDef {
  readonly stage: Stage
}

const WRITE_LEVELS: readonly WriteLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: same(
      'Eine Rechenoperation in Worten',
      'Une opération en mots',
      'Un’operazione a parole',
      'One operation in words',
      'Ina operaziun en pleds',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: same(
      'Zwei Rechenoperationen, Preise',
      'Deux opérations, prix',
      'Due operazioni, prezzi',
      'Two operations, prices',
      'Duas operaziuns, pretschs',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: same(
      'Figurenfolgen',
      'Suites de figures',
      'Successioni di figure',
      'Figure sequences',
      'Successiuns da figuras',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: same(
      'Den passenden Term wählen',
      'Choisir l’expression qui convient',
      'Scegliere l’espressione giusta',
      'Choosing the fitting term',
      'Tscherner il term adattà',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    extended: true,
    names: same(
      'Umfang und Fläche von Rechtecken',
      'Périmètre et aire de rectangles',
      'Perimetro e area di rettangoli',
      'Perimeter and area of rectangles',
      'Circumferenza e surfatscha da rectangels',
    ),
  },
]

const LETTERS = ['x', 'y', 'a', 'b', 'm', 'n'] as const
const ONE_PHRASES: readonly OnePhrase[] = [
  'more',
  'less',
  'subtract',
  'times',
  'div',
  'sum',
  'diff',
  'product',
]
const TWO_PHRASES: readonly TwoPhrase[] = ['k-sum', 'k-diff', 'sum-div', 'less-times', 'times-plus']
/** Two-operation phrases with a tagged wrong term, for the matching level. */
const CHOOSE_PHRASES: readonly TwoPhrase[] = ['k-sum', 'k-diff', 'sum-div', 'less-times']

/** The number tried in place of the letter (section 5): 10, or 12 when 10 does not divide. */
const trialOf = (d: Words): number =>
  (d.phrase === 'div' || d.phrase === 'sum-div') && 10 % d.k !== 0 ? 12 : 10

function words(rng: Rng, phrase: Phrase): WriteData {
  const x = rng.pick(LETTERS)
  switch (phrase) {
    case 'div':
      return { form: 'words', phrase, x, k: rng.int(2, 6), d: 0 }
    case 'sum-div': {
      const k = rng.int(2, 6)
      return { form: 'words', phrase, x, k, d: k * rng.int(1, Math.floor(12 / k)) }
    }
    case 'times':
    case 'product':
      return { form: 'words', phrase, x, k: rng.int(2, 9), d: 0 }
    case 'less':
    case 'subtract':
    case 'diff':
      return { form: 'words', phrase, x, k: 0, d: rng.int(2, 9) }
    case 'more':
    case 'sum':
      return { form: 'words', phrase, x, k: 0, d: rng.int(2, 12) }
    default:
      return {
        form: 'words',
        phrase,
        x,
        k: rng.int(2, 6),
        d: rng.int(1, phrase === 'k-diff' ? 9 : 12),
      }
  }
}

function price(rng: Rng): WriteData {
  const ctx = rng.pick(['ride', 'phone', 'club'] as const)
  const half = rng.chance(0.4)
  const rate = half ? rng.int(1, 4) + 0.5 : rng.int(2, ctx === 'club' ? 30 : 8)
  const base = ctx === 'club' ? 10 * rng.int(4, 12) : rng.int(4, 25)
  return { form: 'price', ctx, base, rate }
}

const SEQ_CTX = ['sticks', 'tiles', 'dots'] as const

function sequence(rng: Rng): { ctx: SeqCtx; d: number; c: number } {
  return { ctx: rng.pick(SEQ_CTX), d: rng.int(2, 6), c: rng.int(-2, 6) }
}

function chooseSeq(rng: Rng): WriteData {
  const { ctx, d, c } = sequence(rng)
  const right = rng.chance(0.5) ? seqTerm(d, c) : seqTermFromFirst(d, c)
  const options = rng.shuffle([right, ...seqBugs(d, c).map(([, e]) => e), times(d + c, n)])
  return { form: 'choose-seq', ctx, d, c, options }
}

/** A wrong term without a tag: the right operations on the wrong numbers. */
function untaggedWrong(phrase: TwoPhrase, x: Expr, k: number, d: number): Expr {
  switch (phrase) {
    case 'k-sum':
      return E.add(x, num(k * d))
    case 'k-diff':
      return minus(x, num(k * d))
    case 'sum-div':
      return E.add(E.divide(x, num(k)), num(d))
    default:
      return times(k, E.group(minus(x, num(d))))
  }
}

function chooseWords(rng: Rng): WriteData {
  const base = words(rng, rng.pick(CHOOSE_PHRASES))
  if (base.form !== 'words') return base
  const phrase = base.phrase as TwoPhrase
  const x = E.v(base.x)
  const options = rng.shuffle([
    phraseTerm(phrase, x, base.k, base.d),
    ...phraseBugs(phrase, x, base.k, base.d).map(([, e]) => e),
    untaggedWrong(phrase, x, base.k, base.d),
  ])
  return { form: 'choose-words', phrase, x: base.x, k: base.k, d: base.d, options }
}

function figure(rng: Rng): WriteData {
  return {
    form: 'figure',
    shape: rng.pick(['perimeter', 'area-k', 'area-v'] as const),
    v: rng.pick(['a', 'b', 'x'] as const),
    k: rng.int(2, 9),
    d: rng.int(1, 8),
  }
}

const STAGES: Record<Stage, (rng: Rng) => WriteData> = {
  1: (rng) => words(rng, rng.pick(ONE_PHRASES)),
  2: (rng) => (rng.chance(0.35) ? price(rng) : words(rng, rng.pick(TWO_PHRASES))),
  3: (rng) => ({ form: 'sequence', ...sequence(rng), ask: rng.chance(0.6) ? 0 : rng.int(10, 25) }),
  4: (rng) => (rng.chance(0.5) ? chooseSeq(rng) : chooseWords(rng)),
  5: figure,
}

const FALLBACK: Record<Stage, WriteData> = {
  1: { form: 'words', phrase: 'less', x: 'x', k: 0, d: 5 },
  2: { form: 'words', phrase: 'k-sum', x: 'x', k: 2, d: 3 },
  3: { form: 'sequence', ctx: 'sticks', d: 3, c: 1, ask: 0 },
  4: {
    form: 'choose-seq',
    ctx: 'sticks',
    d: 3,
    c: 1,
    options: [seqTermFromFirst(3, 1), plus(times(3, n), 4), E.add(n, num(3)), times(4, n)],
  },
  5: { form: 'figure', shape: 'perimeter', v: 'a', k: 2, d: 3 },
}

const isWhole = (v: Rational) => v.d === 1

function writeFits(d: WriteData, level: WriteLevel): string[] {
  const problems: string[] = []
  const stageOf: Record<WriteData['form'], Stage[]> = {
    words: [1, 2],
    price: [2],
    sequence: [3],
    'choose-seq': [4],
    'choose-words': [4],
    figure: [5],
  }
  if (!stageOf[d.form].includes(level.stage)) problems.push('a form of this level')
  switch (d.form) {
    case 'words':
    case 'choose-words': {
      const one = (ONE_PHRASES as readonly string[]).includes(d.phrase)
      if (level.stage === 1 && !one) problems.push('one operation')
      if (level.stage !== 1 && one) problems.push('two operations')
      if (d.k > 9 || d.d > 12 || d.k < 0 || d.d < 0) problems.push('numbers 1–12')
      const trial = trialOf(d)
      if (!isWhole(evaluate(termOf(d), { [d.x]: rat(trial) }))) problems.push('a whole trial value')
      if (d.form === 'choose-words') problems.push(...optionProblems(d, { [d.x]: rat(trial) }))
      break
    }
    case 'price':
      if (d.base < 1 || d.rate <= 0 || (d.rate * 2) % 1 !== 0)
        problems.push('whole francs or 50 Rp.')
      break
    case 'sequence':
    case 'choose-seq':
      if (d.d < 2 || d.d > 6) problems.push('step 2–6')
      if (d.c < -2 || d.c > 6) problems.push('figure 0 from −2 to 6')
      if (d.d + d.c < 2) problems.push('the first figure at least 2')
      if (d.form === 'choose-seq') {
        if (d.c === 0) problems.push('first figure differs from the step')
        problems.push(...optionProblems(d, { n: rat(3) }))
      }
      break
    case 'figure':
      if (d.d < 1 || d.k < 2) problems.push('positive sides')
      break
  }
  return problems
}

/** One right option, 3–4 different options, and the test value tells them apart. */
function optionProblems(
  d: WriteData & { form: 'choose-seq' | 'choose-words' },
  test: Record<string, Rational>,
): string[] {
  const problems: string[] = []
  if (d.options.length < 3 || d.options.length > 4) problems.push('3–4 options')
  const right = termOf(d)
  if (d.options.filter((o) => equivalent(o, right)).length !== 1) problems.push('one right option')
  d.options.forEach((o, i) =>
    d.options.slice(i + 1).forEach((p) => {
      if (equivalent(o, p)) problems.push('different options')
    }),
  )
  const value = evaluate(right, test)
  d.options.forEach((o) => {
    if (!equivalent(o, right) && R.eq(evaluate(o, test), value))
      problems.push('the test tells the options apart')
  })
  return problems
}

function generateWrite(level: WriteLevel, rng: Rng): WriteData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (writeFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

/** The phrase in words, with the letter or with a number tried in its place. */
function phraseSaid(d: Words, t: Toolkit, x: Expr | number = E.v(d.x)): Said {
  return t.say(`term.write.phrase.${d.phrase}`, { x, k: d.k, d: d.d })
}

/** Francs as in a price list: whole, or with two decimals. */
const francs = (t: Toolkit, v: number) =>
  Number.isInteger(v) ? t.num(v) : t.num(v, { minFractionDigits: 2 })

function figuresSaid(d: Seq, t: Toolkit): Said {
  return t.say('term.write.seq.figures', {
    ctx: d.ctx,
    a: seqCount(d.d, d.c, 1),
    b: seqCount(d.d, d.c, 2),
    c: seqCount(d.d, d.c, 3),
  })
}

/** The rectangle with the long side split into v and d, as in the area model of term.mul. */
function figureScene(d: Figure): Scene {
  const short = d.shape === 'area-k' ? String(d.k) : d.v
  const shortSize = d.shape === 'area-k' ? d.k / 2 : 3
  return {
    type: 'area-model',
    rows: [short],
    cols: [d.v, String(d.d)],
    rowSizes: [shortSize],
    colSizes: [3, d.d / 2],
  }
}

function renderWrite(d: WriteData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'words':
      return {
        ...t.say('term.write.prompt.words', { phrase: phraseSaid(d, t) }),
        input: { kind: 'expression', variables: [d.x] },
      }
    case 'price':
      return {
        ...t.say(`term.write.prompt.price.${d.ctx}`, {
          base: francs(t, d.base),
          rate: francs(t, d.rate),
          n,
        }),
        input: { kind: 'expression', variables: ['n'] },
      }
    case 'sequence':
      return d.ask === 0
        ? {
            ...t.say('term.write.prompt.seq', { figures: figuresSaid(d, t), n }),
            input: { kind: 'expression', variables: ['n'] },
          }
        : {
            ...t.say('term.write.prompt.seq-count', {
              figures: figuresSaid(d, t),
              ctx: d.ctx,
              figure: d.ask,
            }),
            input: { kind: 'number', keypad: 'digits' },
          }
    case 'choose-seq':
      return {
        ...t.say('term.write.prompt.choose-seq', { figures: figuresSaid(d, t), n }),
        input: { kind: 'choice', options: d.options.map((o) => t.math(o)) },
      }
    case 'choose-words':
      return {
        ...t.say('term.write.prompt.choose-words', { phrase: phraseSaid(d, t) }),
        input: { kind: 'choice', options: d.options.map((o) => t.math(o)) },
      }
    case 'figure':
      return {
        ...t.say('term.write.prompt.figure', {
          what: d.shape === 'perimeter' ? 'perimeter' : 'area',
          a: shortSide(d),
          b: side(d),
        }),
        scenes: [figureScene(d)],
        input: { kind: 'expression', variables: [d.v] },
      }
  }
}

// Explanation ----------------------------------------------------------------------------

/** The term with a number in place of the letter, and its value: 10 − 5 = 5. */
function trialEq(term: Expr, x: string, trial: number) {
  const values = { [x]: rat(trial) }
  return E.eq(put(term, values), E.num(evaluate(term, values)))
}

function explainWords(d: Words, t: Toolkit): Step[] {
  const trial = trialOf(d)
  const term = termOf(d)
  const steps: Step[] = [
    t.say('term.write.step.try', {
      trial,
      x: E.v(d.x),
      phrase: phraseSaid(d, t, trial),
      calc: trialEq(term, d.x, trial),
    }),
  ]
  if (d.phrase === 'k-sum' || d.phrase === 'k-diff' || d.phrase === 'sum-div') {
    const inner = d.phrase === 'k-diff' ? minus(E.v(d.x), num(d.d)) : E.add(E.v(d.x), num(d.d))
    steps.push(t.say('term.write.step.brackets', { part: E.group(inner) }))
  }
  if (d.form === 'words') {
    steps.push(t.say('term.write.step.letter', { x: E.v(d.x), term }))
    return steps
  }
  for (const option of d.options) steps.push(optionStep(option, term, { [d.x]: rat(trial) }, t))
  steps.push(t.say('term.write.step.choose', { option: d.options[correctIndex(d)]! }))
  return steps
}

function optionStep(option: Expr, right: Expr, values: Record<string, Rational>, t: Toolkit): Step {
  const fits = R.eq(evaluate(option, values), evaluate(right, values))
  return t.say('term.write.step.option', {
    option,
    eq: E.eq(put(option, values), E.num(evaluate(option, values))),
    same: fits ? 'yes' : 'no',
  })
}

function explainSeq(d: Seq, t: Toolkit): Step[] {
  const term = seqTerm(d.d, d.c)
  const first = seqCount(d.d, d.c, 1)
  const steps: Step[] = [
    t.say('term.write.step.table', {
      d: d.d,
      a: first,
      b: seqCount(d.d, d.c, 2),
      c: seqCount(d.d, d.c, 3),
    }),
    t.say('term.write.step.back', {
      eq: E.eq(minus(num(first), num(d.d)), num(d.c)),
      term,
    }),
  ]
  if (d.form === 'choose-seq') {
    for (const option of d.options) steps.push(optionStep(option, term, { n: rat(3) }, t))
    steps.push(t.say('term.write.step.choose', { option: d.options[correctIndex(d)]! }))
    return steps
  }
  if (d.ask === 0) {
    steps.push(t.say('term.write.step.check', { eq: trialEq(term, 'n', 3), term }))
  } else {
    steps.push(t.say('common.result', { result: trialEq(term, 'n', d.ask) }))
  }
  return steps
}

function explainFigure(d: Figure, t: Toolkit): Step[] {
  const term = termOf(d)
  if (d.shape === 'perimeter') {
    const items = perimeterItems(d)
    return [
      t.say('term.write.step.sides', { sum: perimeterSum(d) }),
      {
        ...t.say('term.write.step.collect'),
        sub: { skill: 'term.collect', generator: 'term.collect.basic', data: { items } },
      },
      t.say('common.result', { result: E.eq(perimeterSum(d), term) }),
    ]
  }
  return [
    t.say('term.write.step.area', { side: side(d), term }),
    t.say('term.write.step.parts', { eq: E.eq(term, figureParts(d)) }),
  ]
}

function explainPrice(d: WriteData & { form: 'price' }, t: Toolkit): Step[] {
  const term = termOf(d)
  return [
    t.say(`term.write.step.price-try`, { ctx: d.ctx, calc: trialEq(term, 'n', 10) }),
    t.say('term.write.step.price-letter', { n, term }),
  ]
}

function explainWrite(d: WriteData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'words':
    case 'choose-words':
      return explainWords(d, t)
    case 'price':
      return explainPrice(d, t)
    case 'sequence':
    case 'choose-seq':
      return explainSeq(d, t)
    case 'figure':
      return explainFigure(d, t)
  }
}

function hintsWrite(d: WriteData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'words':
    case 'choose-words': {
      const trial = trialOf(d)
      const first = t.say('term.write.hint.try', { trial, x: E.v(d.x) })
      return [
        first,
        t.say('term.write.hint.try-value', {
          phrase: phraseSaid(d, t, trial),
          calc: trialEq(termOf(d), d.x, trial),
          x: E.v(d.x),
        }),
      ]
    }
    case 'price':
      return [
        t.say('term.write.hint.price-try', { ctx: d.ctx }),
        t.say('term.write.hint.price-value', { calc: trialEq(termOf(d), 'n', 10), n }),
      ]
    case 'sequence':
    case 'choose-seq': {
      const first = seqCount(d.d, d.c, 1)
      if (d.form === 'choose-seq')
        return [
          t.say('term.write.hint.check', { eq: E.eq(n, num(3)) }),
          t.say('term.write.hint.check-value', {
            count: seqCount(d.d, d.c, 3),
            eq: E.eq(n, num(3)),
          }),
        ]
      return [
        t.say('term.write.hint.step'),
        t.say('term.write.hint.back', {
          d: d.d,
          eq: E.eq(minus(num(first), num(d.d)), num(d.c)),
        }),
      ]
    }
    case 'figure':
      return d.shape === 'perimeter'
        ? [
            t.say('term.write.hint.perimeter'),
            t.say('term.write.hint.perimeter-sum', { sum: perimeterSum(d) }),
          ]
        : [t.say('term.write.hint.area'), t.say('term.write.hint.area-brackets', { side: side(d) })]
  }
}

/** The wrong term behind a tag: the option chosen, or the term typed. */
function wrongTerm(tag: string, d: WriteData): Expr | undefined {
  const found = wrongTerms(d).find(([t]) => t === tag)
  return found?.[1]
}

function feedbackWrite(tag: string, d: WriteData, t: Toolkit): Said | undefined {
  const wrong = wrongTerm(tag, d)
  if (!wrong) return undefined
  switch (d.form) {
    case 'words':
    case 'choose-words': {
      const trial = trialOf(d)
      const args = {
        phrase: phraseSaid(d, t, trial),
        right: trialEq(termOf(d), d.x, trial),
        wrong: trialEq(wrong, d.x, trial),
        trial,
      }
      return tag === WRITE_TAG.orderReversed
        ? t.say('term.write.feedback.order-reversed', args)
        : t.say('term.write.feedback.brackets-missing', args)
    }
    case 'sequence':
    case 'choose-seq':
      return tag === WRITE_TAG.startAsConstant
        ? t.say('term.write.feedback.start-as-constant', {
            eq: trialEq(wrong, 'n', 1),
            first: seqCount(d.d, d.c, 1),
          })
        : t.say('term.write.feedback.step-as-addend', { term: wrong, d: d.d })
    case 'figure':
      return t.say('term.write.feedback.brackets-missing-area', {
        side: side(d),
        k: shortSide(d),
        eq: E.eq(termOf(d), figureParts(d)),
      })
    case 'price':
      return undefined
  }
}

export const writeGenerator = defineGenerator({
  id: 'term.write.basic',
  skill: 'term.write',
  levels: WRITE_LEVELS,
  generate: (level, rng): WriteData => generateWrite(level, rng),
  check: (d, level) => writeFits(d, level),
  answer: (d) => {
    if (isChoice(d)) return { kind: 'choice', count: d.options.length, correct: correctIndex(d) }
    if (d.form === 'sequence' && d.ask > 0)
      return { kind: 'number', value: rat(seqCount(d.d, d.c, d.ask)) }
    return { kind: 'expression', value: termOf(d) }
  },
  bugs: writeBugs,
  render: renderWrite,
  explain: explainWrite,
  hints: hintsWrite,
  feedback: feedbackWrite,
})
