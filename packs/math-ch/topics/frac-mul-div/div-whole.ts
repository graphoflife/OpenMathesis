/**
 * Dividing fractions and whole numbers (frac.div.whole, theory.md): how many
 * unit fractions fit into a whole number (measuring, n : 1/b = n · b) and
 * sharing a fraction (a/b : n), by dividing the numerator or by re-cutting
 * every piece (sections 1, 5 and 8 D). Levels of section 3, bug rules of
 * section 6.
 */
import { E, gcd, R, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type FractionBarsScene,
  type LevelDef,
  type Person,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr, NBSP, NNBSP } from '../../src/lib.ts'
import type { ExpandData } from '../frac-equivalent/generators.ts'
import { factStep } from '../num-times-tables/generators.ts'
import {
  answerFor,
  checkStep,
  DENS,
  fitLine,
  fraction,
  improperStep,
  inputFor,
  isMixed,
  isProper,
  mixedNumber,
  mixedProblems,
  properReduced,
  qExpr,
  reduceStep,
  resultStep,
  topOf,
  valueExpr,
  valueOf,
  type Q,
} from './shared.ts'

export type DivWholeStory = 'glasses' | 'ribbon' | 'pie' | 'juice'

/** 'measure': n : f with f a unit fraction (how many fit). 'share': f : n. */
export interface DivWholeData {
  readonly form: 'measure' | 'share'
  /** The whole number, 2–6. */
  readonly n: number
  /** measure: 1/b; share: a fraction or a mixed number. */
  readonly f: Q
  readonly story: DivWholeStory | null
  readonly person: Person | null
}

type Stage = 'measure' | 'divisible' | 'recut' | 'mixed'

interface DivWholeLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly DivWholeLevel[] = [
  {
    b: -1.1,
    stage: 'measure',
    names: localized(
      'Wie oft passt ein Stammbruch? Mit Bild',
      `Combien de fois une fraction unitaire${NNBSP}? Avec une image`,
      'Quante volte ci sta una frazione unitaria? Con un’immagine',
      'How often does a unit fraction fit? With a picture',
      'Quantas giadas cabe ina fracziun unitara? Cun in maletg',
    ),
  },
  {
    b: -0.4,
    stage: 'divisible',
    names: localized(
      'Bruch durch ganze Zahl, Zähler teilbar',
      'Fraction divisée par un nombre entier, numérateur divisible',
      'Frazione divisa per un numero intero, numeratore divisibile',
      'Fraction divided by a whole number, numerator divisible',
      'Fracziun tras dumber entir, dumbrader divisibel',
    ),
  },
  {
    b: 0.4,
    stage: 'recut',
    names: localized(
      'Bruch durch ganze Zahl: Stücke neu schneiden',
      `Fraction divisée par un nombre entier${NBSP}: recouper les parts`,
      'Frazione divisa per un numero intero: ritagliare le parti',
      'Fraction divided by a whole number: re-cutting the pieces',
      'Fracziun tras dumber entir: tagliar danovamain las parts',
    ),
  },
  {
    b: 1.1,
    stage: 'mixed',
    names: localized(
      'Gemischte Zahlen und Textaufgaben',
      'Nombres mixtes et problèmes',
      'Numeri misti e problemi',
      'Mixed numbers and word problems',
      'Dumbers maschadads e problems cun text',
    ),
  },
]

/** Which stories measure and which share, and the amounts they use (section 7). */
const MEASURE_STORIES = ['glasses', 'ribbon'] as const
const STORY_DENS: Readonly<Record<'glasses' | 'ribbon' | 'pie', readonly number[]>> = {
  glasses: [4, 5, 10],
  ribbon: [2, 4, 5, 10],
  pie: [2, 3, 4, 6, 8],
}
const JUICE: readonly Q[] = [
  fraction(1, 2),
  fraction(3, 4),
  mixedNumber(1, 1, 2),
  mixedNumber(1, 1, 4),
  mixedNumber(2, 1, 2),
]

const isMeasureStory = (s: DivWholeStory | null) =>
  s !== null && (MEASURE_STORIES as readonly string[]).includes(s)
const sameQ = (a: Q, b: Q) => a.w === b.w && a.n === b.n && a.d === b.d

const resultOf = (d: DivWholeData) =>
  d.form === 'measure' ? rat(d.n * d.f.d) : R.div(valueOf(d.f), rat(d.n))

const lhsOf = (d: DivWholeData): Expr =>
  d.form === 'measure' ? E.divide(E.num(d.n), qExpr(d.f)) : E.divide(qExpr(d.f), E.num(d.n))

function problems(d: DivWholeData, level: DivWholeLevel): string[] {
  const out: string[] = []
  const { n, f } = d
  if (!Number.isInteger(n) || n < 2 || n > 6) out.push('n must be 2–6')
  if (!DENS.includes(f.d)) out.push('denominator not in the list')
  if (d.form === 'measure') {
    if (f.w !== 0 || f.n !== 1) out.push('measuring needs a unit fraction')
    if (n * f.d > 60) out.push('more than 60 parts')
  } else if (isMixed(f)) out.push(...mixedProblems(f, 4))
  else if (!isProper(f)) out.push('the fraction must be proper')
  if (out.length > 0) return out
  const story = d.story
  if (story !== null && isMeasureStory(story) !== (d.form === 'measure')) out.push('story kind')
  if ((d.person !== null) !== (story !== null && story !== 'pie')) out.push('person')
  const A = topOf(f)
  switch (level.stage) {
    case 'measure':
      if (d.form !== 'measure' || story !== null) out.push('not a bare measuring item')
      break
    case 'divisible':
      if (d.form !== 'share' || story !== null || isMixed(f)) out.push('not a bare sharing item')
      if (A % n !== 0) out.push('numerator not divisible')
      if (gcd(f.n, f.d) !== 1 && f.d % n !== 0) out.push('unreduced only when n divides both')
      break
    case 'recut':
      if (d.form !== 'share' || story !== null || isMixed(f)) out.push('not a bare sharing item')
      if (!properReduced(f)) out.push('fraction not reduced')
      if (A % n === 0) out.push('numerator divisible')
      if (f.d * n > 60) out.push('more than 60 parts')
      break
    case 'mixed':
      if (story === null && (d.form !== 'share' || !isMixed(f)))
        out.push('bare items share a mixed number')
      if (story === 'glasses' || story === 'ribbon') {
        if (!STORY_DENS[story].includes(f.d)) out.push('unit not in the story')
        if (story === 'glasses' && n > 3) out.push('too many litres')
        if (n * f.d > 40) out.push('too many pieces')
      }
      if (story === 'pie' && (!properReduced(f) || !STORY_DENS.pie.includes(f.d))) out.push('pie')
      if (story === 'juice' && !JUICE.some((q) => sameQ(q, f))) out.push('juice')
      break
  }
  return out
}

function properFraction(rng: Rng, dens: readonly number[]): Q {
  const b = rng.pick(dens)
  const options: number[] = []
  for (let a = 1; a < b; a++) if (gcd(a, b) === 1) options.push(a)
  return fraction(rng.pick(options), b)
}

function candidate(level: DivWholeLevel, rng: Rng): DivWholeData {
  const base = { story: null, person: null }
  switch (level.stage) {
    case 'measure':
      return { ...base, form: 'measure', n: rng.int(2, 6), f: fraction(1, rng.pick(DENS)) }
    case 'divisible': {
      const n = rng.int(2, 4)
      const b = rng.pick(DENS)
      const a = n * rng.int(1, Math.max(1, Math.floor((b - 1) / n)))
      return { ...base, form: 'share', n, f: fraction(a, b) }
    }
    case 'recut':
      return { ...base, form: 'share', n: rng.int(2, 6), f: properFraction(rng, DENS) }
    case 'mixed': {
      const kind = rng.int(0, 4)
      if (kind === 0) {
        const p = properFraction(rng, DENS)
        return { ...base, form: 'share', n: rng.int(2, 6), f: mixedNumber(rng.int(1, 4), p.n, p.d) }
      }
      const story = (['glasses', 'ribbon', 'pie', 'juice'] as const)[kind - 1]!
      const person = story === 'pie' ? null : pickPerson(rng)
      if (story === 'glasses' || story === 'ribbon') {
        return {
          form: 'measure',
          n: rng.int(2, story === 'glasses' ? 3 : 6),
          f: fraction(1, rng.pick(STORY_DENS[story])),
          story,
          person,
        }
      }
      const f = story === 'pie' ? properFraction(rng, STORY_DENS.pie) : rng.pick(JUICE)
      return { form: 'share', n: rng.int(2, 6), f, story, person }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, DivWholeData>> = {
  measure: { form: 'measure', n: 2, f: fraction(1, 5), story: null, person: null },
  divisible: { form: 'share', n: 3, f: fraction(6, 8), story: null, person: null },
  recut: { form: 'share', n: 2, f: fraction(3, 4), story: null, person: null },
  mixed: { form: 'share', n: 5, f: mixedNumber(2, 1, 2), story: null, person: null },
}

function bugsOf(d: DivWholeData): BugDef[] {
  const correct = { kind: 'fraction' as const, value: resultOf(d) }
  const { n, f } = d
  if (d.form === 'measure') {
    return distinctBugs(correct, [
      { tag: 'frac.div.whole.multiplied', answer: fractionValue(n, f.d) },
      { tag: 'frac.div.whole.swapped', answer: fractionValue(1, n * f.d) },
    ])
  }
  const A = topOf(f)
  return distinctBugs(correct, [
    { tag: 'frac.div.whole.multiplied', answer: fractionValue(A * n, f.d) },
    A % n === 0 && f.d % n === 0
      ? { tag: 'frac.div.whole.both-divided', answer: fractionValue(A, f.d) }
      : undefined,
  ])
}

/** Sharing as bars: the fraction, then (re-cut) the finer pieces, then one share. */
function shareBars(d: DivWholeData): FractionBarsScene | undefined {
  const { n, f } = d
  if (!isProper(f)) return undefined
  if (f.n % n === 0) {
    return {
      type: 'fraction-bars',
      bars: [
        { parts: f.d, shaded: f.n, tone: 'a' },
        { parts: f.d, shaded: f.n / n, tone: 'b' },
      ],
    }
  }
  if (f.d * n > 60) return undefined
  return {
    type: 'fraction-bars',
    bars: [
      { parts: f.d, shaded: f.n, tone: 'a' },
      { parts: f.d * n, shaded: f.n * n, tone: 'a' },
      { parts: f.d * n, shaded: f.n, tone: 'b' },
    ],
  }
}

const storyArgs = (d: DivWholeData) => ({
  ...(d.person ? { name: d.person.name, gender: d.person.gender } : {}),
  n: d.n,
  f: qExpr(d.f),
})

export const divWholeGenerator = defineGenerator({
  id: 'frac.div.whole.basic',
  skill: 'frac.div.whole',
  levels: LEVELS,
  generate(level, rng): DivWholeData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: (d) => answerFor(resultOf(d)),
  bugs: bugsOf,
  render(d, t) {
    const v = resultOf(d)
    if (d.story) {
      return { ...t.say(`frac.div.whole.prompt.${d.story}`, storyArgs(d)), input: inputFor(v) }
    }
    if (d.form === 'measure') {
      const scene = fitLine(rat(d.n), { n: 1, d: d.f.d }, d.f.d, { jumps: false, conceal: true })
      return {
        ...t.say('frac.div.whole.prompt.measure', { expr: lhsOf(d), u: qExpr(d.f), n: d.n }),
        ...(scene ? { scenes: [scene] } : {}),
        input: inputFor(v),
      }
    }
    return { ...t.say('common.calculate', { expr: lhsOf(d) }), input: inputFor(v) }
  },
  explain(d, t) {
    const v = resultOf(d)
    const lhs = lhsOf(d)
    const steps: Step[] = []
    if (d.form === 'measure') {
      const b = d.f.d
      const u = qExpr(d.f)
      if (d.story) steps.push(t.say('frac.div.whole.step.word-measure', { u, n: d.n, expr: lhs }))
      const scene = fitLine(rat(d.n), { n: 1, d: b }, b, { jumps: true })
      steps.push(
        { ...t.say('frac.div.whole.step.fit-one', { u, b }), ...(scene ? { scene } : {}) },
        factStep(
          t.say('frac.div.whole.step.fit-all', {
            u,
            n: d.n,
            eq: E.eq(E.mul(E.num(d.n), E.num(b)), E.num(d.n * b)),
          }),
          { a: d.n, b, missing: 'none' },
        ),
        t.say('common.result', { result: E.eq(lhs, E.num(d.n * b)) }),
      )
      return steps
    }
    if (d.story) {
      steps.push(t.say('frac.div.whole.step.word-share', { f: qExpr(d.f), n: d.n, expr: lhs }))
    }
    if (isMixed(d.f)) steps.push(improperStep(t, d.f))
    const A = topOf(d.f)
    const D = d.f.d
    const scene = shareBars(d)
    let N: number
    let Dn: number
    if (A % d.n === 0) {
      steps.push({
        ...t.say('frac.div.whole.step.share', {
          A,
          n: d.n,
          u: fracExpr(1, D),
          k: A / d.n,
          eq: E.eq(E.divide(E.num(A), E.num(d.n)), E.num(A / d.n)),
        }),
        ...(scene ? { scene } : {}),
      })
      ;[N, Dn] = [A / d.n, D]
    } else {
      const sub: ExpandData = { n: A, d: D, k: d.n, missing: 'num' }
      steps.push(
        {
          ...t.say('frac.div.whole.step.recut', {
            A,
            n: d.n,
            eq: E.eq(fracExpr(A, D), fracExpr(A * d.n, D * d.n)),
          }),
          ...(scene ? { scene } : {}),
          uses: 'frac.expand',
          // frac.expand explains proper, reduced fractions only.
          ...(A < D && gcd(A, D) === 1
            ? { sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub } }
            : {}),
        },
        t.say('frac.div.whole.step.share', {
          A: A * d.n,
          n: d.n,
          u: fracExpr(1, D * d.n),
          k: A,
          eq: E.eq(E.divide(E.num(A * d.n), E.num(d.n)), E.num(A)),
        }),
      )
      ;[N, Dn] = [A, D * d.n]
    }
    steps.push(t.say('frac.div.whole.step.share-result', { eq: E.eq(lhs, fracExpr(N, Dn)) }))
    if (gcd(N, Dn) > 1) steps.push(reduceStep(t, N, Dn))
    steps.push(checkStep(t, E.eq(E.mul(E.num(d.n), valueExpr(v)), qExpr(d.f))))
    steps.push(resultStep(t, lhs, v))
    return steps
  },
  hints(d, t) {
    if (d.form === 'measure') {
      const u = qExpr(d.f)
      return [
        t.say('frac.div.whole.hint.fit', { u }),
        t.say('frac.div.whole.hint.fit-all', {
          u,
          n: d.n,
          expr: E.mul(E.num(d.n), E.num(d.f.d)),
        }),
      ]
    }
    const A = topOf(d.f)
    const first = isMixed(d.f) ? [t.say('frac.mul-div.hint.improper', { m: qExpr(d.f) })] : []
    if (A % d.n === 0) {
      return [
        ...first,
        ...(first.length > 0 ? [] : [t.say('frac.div.whole.hint.share')]),
        t.say('frac.div.whole.hint.share-num', {
          expr: E.divide(E.num(A), E.num(d.n)),
          b: d.f.d,
        }),
      ]
    }
    return [
      ...first,
      t.say('frac.div.whole.hint.recut', { A, n: d.n }),
      ...(first.length > 0
        ? []
        : [
            t.say('frac.div.whole.hint.recut-eq', {
              eq: E.eq(fracExpr(A, d.f.d), fracExpr(A * d.n, d.f.d * d.n)),
            }),
          ]),
    ]
  },
  feedback(tag, d, t) {
    const u = qExpr(d.f)
    switch (tag) {
      case 'frac.div.whole.multiplied':
        return d.form === 'measure'
          ? t.say('frac.div.whole.feedback.multiplied-measure', { u, n: d.n, b: d.f.d })
          : t.say('frac.div.whole.feedback.multiplied-share', { f: u, n: d.n })
      case 'frac.div.whole.swapped':
        return t.say('frac.div.whole.feedback.swapped', { u, n: d.n, b: d.f.d })
      case 'frac.div.whole.both-divided': {
        const A = topOf(d.f)
        return t.say('frac.div.whole.feedback.both-divided', {
          wrong: fracExpr(A / d.n, d.f.d / d.n),
          f: u,
          eq: E.eq(lhsOf(d), fracExpr(A / d.n, d.f.d)),
        })
      }
      default:
        return undefined
    }
  },
})
