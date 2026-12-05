/**
 * Factoring out (theory.md, skill term.factor): the largest common factor,
 * the gcd of the coefficients times every common letter with its smallest
 * power. Answers use the `factored` form; some items ask for the bracket or
 * the factor alone (6x + 9 = 3(□)), as section 10 suggests.
 */
import { E, type Expr, type Rng } from '@openmathesis/core'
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
import type { ExpandData } from './expand.ts'
import {
  box,
  boxSaid,
  bracket,
  collected,
  commonLetters,
  divide,
  expandOne,
  factorOf,
  gcdOf,
  lettersIn,
  maxCoef,
  mono,
  monoOf,
  productOf,
  productWith,
  sumOf,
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

export interface FactorData {
  /** factor: the whole product; bracket: 6x + 9 = 3(□); factor-box: 6x + 9 = □(2x + 3). */
  readonly form: 'factor' | 'bracket' | 'factor-box'
  /** The largest common factor, with its sign. */
  readonly k: Mono
  /** What stays in the bracket: no common factor left. */
  readonly b: readonly Mono[]
}

export const FACTOR_TAG = {
  oneDropped: 'term.factor.one-dropped',
  firstOnlyDivided: 'term.factor.first-only-divided',
} as const

/** The item: the expanded sum. */
const itemOf = (d: FactorData) => expandOne(d.k, d.b)
const factoredOf = (d: FactorData) => productOf(d.k, d.b)

function answerOf(d: FactorData): Expr {
  switch (d.form) {
    case 'factor':
      return factoredOf(d)
    case 'bracket':
      return sumOf(d.b)
    case 'factor-box':
      return monoOf(d.k)
  }
}

// Bugs (theory.md section 6) -------------------------------------------------------------

/** The wrong brackets by tag. */
function wrongBrackets(d: FactorData): [string, Mono[]][] {
  const out: [string, Mono[]][] = []
  const rest = d.b.filter((s) => !(s.v === '' && Math.abs(s.c) === 1))
  if (rest.length < d.b.length && rest.length > 0) out.push([FACTOR_TAG.oneDropped, rest])
  out.push([FACTOR_TAG.firstOnlyDivided, [d.b[0]!, ...itemOf(d).slice(1)]])
  return out
}

function factorBugs(d: FactorData): BugDef[] {
  if (d.form === 'factor-box') return []
  return distinctBugs(
    { kind: 'expression', value: answerOf(d) },
    wrongBrackets(d).map(([tag, b]) => ({
      tag,
      answer: {
        kind: 'expression',
        value:
          d.form === 'bracket'
            ? sumOf(b)
            : b.length === 1
              ? collected(expandOne(d.k, b))
              : productOf(d.k, b),
      },
    })),
  )
}

// Levels and generation ------------------------------------------------------------------

type Stage = 1 | 2 | 3 | 4

interface FactorLevel extends LevelDef {
  readonly stage: Stage
}

const FACTOR_LEVELS: readonly FactorLevel[] = [
  {
    b: -0.9,
    stage: 1,
    names: same(
      'Eine Zahl ausklammern',
      'Mettre un nombre en évidence',
      'Raccogliere un numero',
      'Factoring out a number',
      'Metter avant in dumber',
    ),
  },
  {
    b: -0.2,
    stage: 2,
    names: same(
      'Eine Variable ausklammern',
      'Mettre une lettre en évidence',
      'Raccogliere una lettera',
      'Factoring out a letter',
      'Metter avant ina variabla',
    ),
  },
  {
    b: 0.5,
    stage: 3,
    names: same(
      'Zahl und Variable, drei Summanden',
      'Nombre et lettre, trois termes',
      'Numero e lettera, tre termini',
      'Number and letter, three terms',
      'Dumber e variabla, trais summands',
    ),
  },
  {
    b: 1.2,
    stage: 4,
    names: same(
      'Es bleibt 1, negativer Faktor',
      'Il reste 1, facteur négatif',
      'Resta 1, fattore negativo',
      'A 1 is left, a negative factor',
      'I resta 1, factur negativ',
    ),
  },
]

const LETTERS = ['x', 'a', 'y', 'm', 'n'] as const
const sign = (rng: Rng) => (rng.chance(0.5) ? -1 : 1)

function withForm(rng: Rng, k: Mono, b: Mono[]): FactorData {
  const r = rng.next()
  const form = r < 0.55 ? 'factor' : r < 0.85 ? 'bracket' : 'factor-box'
  return { form, k, b }
}

function stage1(rng: Rng): FactorData {
  const x = rng.pick(LETTERS)
  const b = [mono(rng.int(1, 9), x), mono(sign(rng) * rng.int(2, 9))]
  return withForm(rng, mono(rng.int(2, 12)), rng.chance(0.2) ? [b[1]!, b[0]!] : b)
}

function stage2(rng: Rng): FactorData {
  if (rng.chance(0.6)) {
    const x = rng.pick(LETTERS)
    return withForm(rng, mono(1, x), [mono(rng.int(1, 5), x), mono(sign(rng) * rng.int(2, 9))])
  }
  const [p, q] = rng.pick([
    ['a', 'b'],
    ['m', 'n'],
    ['x', 'y'],
  ] as const)
  return withForm(rng, mono(1, p), [mono(rng.int(2, 9), q), mono(sign(rng) * rng.int(2, 9))])
}

function stage3(rng: Rng): FactorData {
  const x = rng.pick(LETTERS)
  const k = mono(rng.int(2, 6), x)
  if (rng.chance(0.5))
    return withForm(rng, k, [mono(rng.int(1, 5), x), mono(sign(rng) * rng.int(1, 9))])
  return withForm(rng, k, [
    mono(1, `${x}2`),
    mono(sign(rng) * rng.int(1, 5), x),
    mono(sign(rng) * rng.int(1, 9)),
  ])
}

function stage4(rng: Rng): FactorData {
  const x = rng.pick(LETTERS)
  switch (rng.pick(['one', 'letter-one', 'negative'] as const)) {
    case 'one':
      return withForm(rng, mono(rng.int(2, 12)), [mono(rng.int(1, 5), x), mono(sign(rng))])
    case 'letter-one':
      return withForm(rng, mono(rng.int(1, 4), x), [mono(rng.int(1, 4), x), mono(sign(rng))])
    case 'negative':
      return withForm(rng, mono(-rng.int(2, 9)), [mono(rng.int(1, 5), x), mono(rng.int(1, 9))])
  }
}

const STAGES: Record<Stage, (rng: Rng) => FactorData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
}

const FALLBACK: Record<Stage, FactorData> = {
  1: { form: 'factor', k: mono(3), b: [mono(2, 'x'), mono(3)] },
  2: { form: 'factor', k: mono(1, 'x'), b: [mono(1, 'x'), mono(4)] },
  3: { form: 'factor', k: mono(2, 'x'), b: [mono(2, 'x'), mono(-3)] },
  4: { form: 'factor', k: mono(5), b: [mono(1, 'x'), mono(1)] },
}

function factorFits(d: FactorData, level: FactorLevel): string[] {
  const problems: string[] = []
  const item = itemOf(d)
  if (gcdOf(d.b) !== 1 || commonLetters(d.b) !== '')
    problems.push('nothing common left in the bracket')
  if (maxCoef(item) > 150) problems.push('coefficients up to 150')
  if (new Set(item.map((m) => m.v)).size !== item.length) problems.push('no like terms')
  if (d.k.v === '' && Math.abs(d.k.c) < 2) problems.push('a factor')
  const one = d.b.some((s) => s.v === '' && Math.abs(s.c) === 1)
  switch (level.stage) {
    case 1:
      if (d.k.v !== '' || d.k.c < 0 || one || d.b.length !== 2) problems.push('a number factor')
      break
    case 2:
      if (d.k.c !== 1 || d.k.v === '' || one) problems.push('a letter factor')
      break
    case 3:
      if (d.k.c < 2 || d.k.v === '' || one) problems.push('number and letter')
      break
    case 4:
      if (!one && d.k.c > 0) problems.push('a 1 left or a negative factor')
      if (d.k.c < 0 && d.b.some((s) => s.c < 0))
        problems.push('a negative factor takes all minus signs')
      break
  }
  return problems
}

function generateFactor(level: FactorLevel, rng: Rng): FactorData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = STAGES[level.stage](rng)
    if (factorFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Rendering ------------------------------------------------------------------------------

function renderFactor(d: FactorData, t: Toolkit): Prompt {
  const item = sumOf(itemOf(d))
  const input = { kind: 'expression' as const, variables: lettersIn([...itemOf(d)]) }
  const word = t.msg('term.expand.box')
  switch (d.form) {
    case 'factor':
      return { ...t.say('term.factor.prompt', { term: item }), input }
    case 'bracket':
      return {
        ...t.say('term.factor.prompt.bracket', {
          eq: boxSaid(t, E.eq(item, productWith(d.k, E.group(box))), word),
        }),
        input,
      }
    case 'factor-box':
      return {
        ...t.say('term.factor.prompt.factor', {
          eq: boxSaid(t, E.eq(item, E.mul(box, bracket(d.b))), word),
        }),
        input,
      }
  }
}

// Explanation ----------------------------------------------------------------------------

function explainFactor(d: FactorData, t: Toolkit): Step[] {
  const item = itemOf(d)
  const steps: Step[] = []
  const g = gcdOf(item)
  if (g > 1) {
    steps.push({
      ...t.say('term.factor.step.gcd', {
        nums: item.map((m) => t.num(Math.abs(m.c))).join(', '),
        g,
      }),
      uses: 'num.gcd',
    })
  }
  const letters = commonLetters(item)
  if (letters !== '') steps.push(t.say('term.factor.step.letter', { v: monoOf(mono(1, letters)) }))
  if (d.k.c < 0) steps.push(t.say('term.factor.step.negative', { k: monoOf(d.k) }))
  steps.push({
    ...t.say('term.factor.step.divide', { k: monoOf(d.k) }),
    math: item
      .map((s) => t.latex(E.eq(E.divide(factorOf(s), factorOf(d.k)), monoOf(divide(s, d.k)))))
      .join(',\\quad '),
  })
  const check: ExpandData = { parts: [{ k: d.k, b: d.b }] }
  steps.push({
    ...t.say('term.factor.step.check', { eq: E.eq(factoredOf(d), sumOf(item)) }),
    sub: { skill: 'term.expand', generator: 'term.expand.basic', data: check },
  })
  return steps
}

function hintsFactor(d: FactorData, t: Toolkit): Said[] {
  return [t.say('term.factor.hint.common'), t.say('term.factor.hint.factor', { k: monoOf(d.k) })]
}

function feedbackFactor(tag: string, d: FactorData, t: Toolkit): Said | undefined {
  switch (tag) {
    case FACTOR_TAG.oneDropped: {
      const one = d.b.find((s) => s.v === '' && Math.abs(s.c) === 1)
      if (!one) return undefined
      const s = itemOf(d)[d.b.indexOf(one)]!
      return t.say('term.factor.feedback.one-dropped', {
        s: monoOf(s),
        k: monoOf(d.k),
        eq: E.eq(E.divide(factorOf(s), factorOf(d.k)), monoOf(one)),
      })
    }
    case FACTOR_TAG.firstOnlyDivided: {
      const wrong = [d.b[0]!, ...itemOf(d).slice(1)]
      return t.say('term.factor.feedback.first-only-divided', {
        k: monoOf(d.k),
        eq: E.eq(productOf(d.k, wrong), sumOf(expandOne(d.k, wrong))),
      })
    }
    default:
      return undefined
  }
}

export const factorGenerator = defineGenerator({
  id: 'term.factor.basic',
  skill: 'term.factor',
  levels: FACTOR_LEVELS,
  generate: (level, rng): FactorData => generateFactor(level, rng),
  check: (d, level) => factorFits(d, level),
  answer: (d) =>
    d.form === 'factor'
      ? { kind: 'expression', value: answerOf(d), factored: true }
      : { kind: 'expression', value: answerOf(d), collected: true },
  bugs: factorBugs,
  render: renderFactor,
  explain: explainFactor,
  hints: hintsFactor,
  feedback: feedbackFactor,
})
