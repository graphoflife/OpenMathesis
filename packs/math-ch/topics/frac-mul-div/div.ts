/**
 * Fraction divided by fraction (frac.div, theory.md): "how many fit" by a
 * common denominator first (3/4 : 1/8 = 6/8 : 1/8 = 6), then multiplying by
 * the reciprocal (sections 1, 5 and 8 C). Levels of section 3, bug rules of
 * section 6; the size check is a choice item.
 */
import { E, gcd, lcm, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type LevelDef,
  type Person,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fracExpr, NNBSP } from '../../src/lib.ts'
import type { ExpandData } from '../frac-equivalent/generators.ts'
import { relation } from '../frac-equivalent/generators.ts'
import { chain } from '../frac-convert/generators.ts'
import { factStep } from '../num-times-tables/generators.ts'
import {
  answerFor,
  answerStep,
  DENS,
  fitLine,
  fracOf,
  fraction,
  improperOf,
  improperStep,
  inputFor,
  isMixed,
  isProper,
  isWhole,
  mixedNumber,
  productSteps,
  qExpr,
  reciprocalOf,
  resultStep,
  validOrder,
  valueExpr,
  valueOf,
  whole,
  type Frac,
  type Q,
} from './shared.ts'

export type DivForm = 'bare' | 'fit' | 'estimate' | 'word'
export type DivStory = 'bottle' | 'ribbon' | 'flour'

/**
 * x : y. 'fit': "how many times does y fit into x?". 'estimate': is x : y
 * more or less than x? Options in `order`: 0 less, 1 more, 2 the same.
 * 'word': a story where y is measured out of x (whole results).
 */
export interface DivData {
  readonly form: DivForm
  /** The dividend: a whole number, a fraction or a mixed number. */
  readonly x: Q
  /** The divisor: a fraction or a mixed number. */
  readonly y: Q
  readonly story: DivStory | null
  readonly person: Person | null
  readonly order: readonly number[]
}

type Stage = 'unit' | 'whole' | 'reciprocal' | 'mixed'

interface DivLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly DivLevel[] = [
  {
    b: -0.9,
    stage: 'unit',
    names: localized(
      'Wie oft passt ein Stammbruch? Gleicher Nenner',
      `Combien de fois une fraction unitaire${NNBSP}? Même dénominateur`,
      'Quante volte ci sta una frazione unitaria? Stesso denominatore',
      'How often does a unit fraction fit? Same denominator',
      'Quantas giadas cabe ina fracziun unitara? Medem numnader',
    ),
  },
  {
    b: -0.2,
    stage: 'whole',
    names: localized(
      'Ganze Ergebnisse, ganze Zahl durch Bruch',
      'Résultats entiers, nombre entier divisé par une fraction',
      'Risultati interi, numero intero diviso per una frazione',
      'Whole results, whole number divided by a fraction',
      'Resultats entirs, dumber entir tras ina fracziun',
    ),
  },
  {
    b: 0.5,
    stage: 'reciprocal',
    names: localized(
      'Mit dem Kehrwert multiplizieren',
      'Multiplier par l’inverse',
      'Moltiplicare per il reciproco',
      'Multiplying by the reciprocal',
      'Multiplitgar cun la valur inversa',
    ),
  },
  {
    b: 1.2,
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

/** Amounts of the stories (section 7): glasses from a bottle, ribbon in TTG, flour for cakes. */
const STORY_X: Readonly<Record<DivStory, readonly Q[]>> = {
  bottle: [fraction(1, 2), fraction(3, 4), mixedNumber(1, 1, 2)],
  ribbon: [
    whole(2),
    whole(3),
    fraction(3, 4),
    mixedNumber(1, 1, 2),
    mixedNumber(2, 1, 4),
    mixedNumber(2, 1, 2),
  ],
  flour: [whole(2), fraction(3, 4), mixedNumber(1, 1, 2), mixedNumber(2, 1, 2)],
}
const STORY_Y: Readonly<Record<DivStory, readonly Q[]>> = {
  bottle: [fraction(1, 4), fraction(3, 8)],
  ribbon: [fraction(1, 4), fraction(1, 2), fraction(3, 4), fraction(3, 8)],
  flour: [fraction(1, 4), fraction(1, 2), fraction(3, 4), fraction(3, 8)],
}
const STORIES: readonly DivStory[] = ['bottle', 'ribbon', 'flour']

const sameQ = (a: Q, b: Q) => a.w === b.w && a.n === b.n && a.d === b.d
const resultOf = (d: DivData): Rational => R.div(valueOf(d.x), valueOf(d.y))
const lhsOf = (d: DivData): Expr => E.divide(qExpr(d.x), qExpr(d.y))
const isUnit = (q: Q) => q.w === 0 && q.n === 1

/** A number as written for this skill: whole 1–10, reduced proper or improper fraction, mixed number. */
function numberOk(q: Q, maxWhole: number): boolean {
  if (isWhole(q)) return q.w >= 1 && q.w <= 10
  if (!DENS.includes(q.d) || q.n < 1 || gcd(q.n, q.d) !== 1) return false
  if (q.w === 0) return q.n !== q.d && q.n <= 4 * q.d
  return q.w >= 1 && q.w <= maxWhole && q.n < q.d
}

/** The common denominator of x and y. */
const commonDen = (d: DivData) => lcm(improperOf(d.x).d, improperOf(d.y).d)

/** The whole-number work of x · 1/y after reducing crosswise: both parts within 100. */
function workOk(d: DivData): boolean {
  const X = improperOf(d.x)
  const Y = reciprocalOf(improperOf(d.y))
  const g1 = gcd(X.n, Y.d)
  const g2 = gcd(Y.n, X.d)
  return ((X.n / g1) * Y.n) / g2 <= 100 && ((X.d / g2) * Y.d) / g1 <= 100
}

function problems(d: DivData, level: DivLevel): string[] {
  const out: string[] = []
  const { x, y } = d
  if (!numberOk(x, 4)) out.push('dividend not a whole number, reduced fraction or mixed number')
  if (isWhole(y) || !numberOk(y, 2)) out.push('divisor not a reduced fraction or mixed number')
  if (out.length > 0) return out
  const v = resultOf(d)
  if (R.eq(v, R.ONE)) out.push('dividing a number by itself')
  if (R.compare(v, rat(30)) > 0 || v.d > 100) out.push('result too large')
  if (!workOk(d)) out.push('whole-number work beyond the times tables')
  if ((d.story !== null) !== (d.form === 'word')) out.push('only word problems have a story')
  if ((d.person !== null) !== (d.story !== null)) out.push('person')
  if (d.form === 'estimate' ? !validOrder(d.order, 3) : d.order.length > 0) out.push('options')
  if (d.story) {
    if (!STORY_X[d.story].some((q) => sameQ(q, x)) || !STORY_Y[d.story].some((q) => sameQ(q, y)))
      out.push('amounts not in the story')
    if (!R.isInteger(v) || R.compare(v, R.ONE) <= 0) out.push('a story asks how many fit')
  }
  const integer = R.isInteger(v)
  switch (level.stage) {
    case 'unit':
      if (!['bare', 'fit'].includes(d.form)) out.push('form')
      if (isWhole(x) || (!isProper(x) && !isMixed(x)) || x.w > 3) out.push('dividend')
      if (!isUnit(y) || y.d % x.d !== 0) out.push('not a unit fraction with a multiple denominator')
      break
    case 'whole':
      if (!['bare', 'fit'].includes(d.form)) out.push('form')
      if (!(isProper(x) || (isWhole(x) && x.w >= 2)) || !isProper(y) || isUnit(y))
        out.push('numbers')
      if (!integer || v.n < 2) out.push('result not a whole number')
      if (commonDen(d) > 24 || (improperOf(x).n * commonDen(d)) / improperOf(x).d > 60)
        out.push('common denominator')
      break
    case 'reciprocal':
      if (d.form !== 'bare') out.push('form')
      if (!(isProper(x) || (isWhole(x) && x.w >= 2 && x.w <= 5)) || !isProper(y))
        out.push('numbers')
      if (integer) out.push('whole result')
      break
    case 'mixed':
      if (!['bare', 'estimate', 'word'].includes(d.form)) out.push('form')
      if (d.form === 'bare' && (isWhole(x) || (isProper(x) && isProper(y))))
        out.push('no mixed number')
      if (d.form === 'estimate' && (isWhole(x) || (!isProper(y) && !isMixed(y))))
        out.push('estimate')
      break
  }
  return out
}

function properFraction(rng: Rng, dens: readonly number[] = DENS, unit = true): Q {
  const b = rng.pick(dens)
  const options: number[] = []
  for (let a = unit ? 1 : 2; a < b; a++) if (gcd(a, b) === 1) options.push(a)
  return options.length > 0 ? fraction(rng.pick(options), b) : fraction(1, b)
}

/** A mixed number with 1–`max` wholes, now and then written as an improper fraction. */
function aboveOne(rng: Rng, max: number, improper = 0.2): Q {
  const p = properFraction(rng, [2, 3, 4, 5, 6, 8])
  const w = rng.int(1, max)
  return rng.chance(improper) ? fraction(w * p.d + p.n, p.d) : mixedNumber(w, p.n, p.d)
}

function candidate(level: DivLevel, rng: Rng): DivData {
  const base = { story: null, person: null, order: [] as number[] }
  const form = (fit: number): DivForm => (rng.chance(fit) ? 'fit' : 'bare')
  switch (level.stage) {
    case 'unit': {
      const u = rng.pick(DENS)
      const divisors = DENS.filter((b) => u % b === 0 && (b < u || rng.chance(0.3)))
      const b = rng.pick(divisors.length > 0 ? divisors : [u])
      const p = properFraction(rng, [b])
      const x = rng.chance(0.25) ? mixedNumber(rng.int(1, 2), p.n, p.d) : p
      return { ...base, form: form(0.4), x, y: fraction(1, u) }
    }
    case 'whole': {
      const y = properFraction(rng, DENS, false)
      if (rng.chance(0.5)) return { ...base, form: form(0.3), x: whole(rng.int(2, 10)), y }
      const q = rng.int(2, 6)
      const top = q * y.n
      const g = gcd(top, y.d)
      return { ...base, form: form(0.3), x: fraction(top / g, y.d / g), y }
    }
    case 'reciprocal': {
      const x = rng.chance(0.2) ? whole(rng.int(2, 5)) : properFraction(rng)
      return { ...base, form: 'bare', x, y: properFraction(rng) }
    }
    case 'mixed': {
      const r = rng.next()
      if (r < 0.3) {
        const story = rng.pick(STORIES)
        return {
          form: 'word',
          x: rng.pick(STORY_X[story]),
          y: rng.pick(STORY_Y[story]),
          story,
          person: pickPerson(rng),
          order: [],
        }
      }
      if (r < 0.45) {
        const x = rng.chance(0.6) ? aboveOne(rng, 3, 0) : properFraction(rng)
        const y = rng.chance(0.5) ? aboveOne(rng, 2, 0) : properFraction(rng)
        return { ...base, form: 'estimate', x, y, order: rng.shuffle([0, 1, 2]) }
      }
      const x = aboveOne(rng, 4)
      const y = rng.chance(0.4) ? aboveOne(rng, 2) : properFraction(rng)
      return { ...base, form: 'bare', x, y }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, DivData>> = {
  unit: {
    form: 'bare',
    x: fraction(3, 4),
    y: fraction(1, 8),
    story: null,
    person: null,
    order: [],
  },
  whole: {
    form: 'bare',
    x: fraction(3, 4),
    y: fraction(3, 8),
    story: null,
    person: null,
    order: [],
  },
  reciprocal: {
    form: 'bare',
    x: fraction(2, 3),
    y: fraction(4, 5),
    story: null,
    person: null,
    order: [],
  },
  mixed: {
    form: 'bare',
    x: mixedNumber(4, 1, 2),
    y: mixedNumber(1, 1, 2),
    story: null,
    person: null,
    order: [],
  },
}

/** Whether x : y is less (0), more (1) or as much (2) as x. */
function estimateAnswer(d: DivData): number {
  const c = R.compare(valueOf(d.y), R.ONE)
  return c > 0 ? 0 : c < 0 ? 1 : 2
}

const ESTIMATE_OPTIONS = ['less', 'more', 'same'] as const

const estimateOption = (t: Toolkit, d: DivData, base: number): Said =>
  t.say(`frac.div.option.${ESTIMATE_OPTIONS[base]!}`, { x: qExpr(d.x) })

function bugsOf(d: DivData): BugDef[] {
  if (d.form === 'estimate') {
    return estimateAnswer(d) === 1
      ? [{ tag: 'frac.div.makes-smaller', answer: { kind: 'choice', index: d.order.indexOf(0) } }]
      : []
  }
  const { x, y } = d
  const X = improperOf(x)
  const Y = improperOf(y)
  let separate: Rational | undefined
  const parts = rat(x.n * y.d, x.d * y.n)
  if (isMixed(x) && isMixed(y) && x.w % y.w === 0) separate = R.add(rat(x.w / y.w), parts)
  else if (isMixed(x) && isProper(y)) separate = R.add(rat(x.w), parts)
  return distinctBugs({ kind: 'fraction', value: resultOf(d) }, [
    { tag: 'frac.div.no-invert', answer: { kind: 'fraction', value: rat(X.n * Y.n, X.d * Y.d) } },
    {
      tag: 'frac.div.dividend-inverted',
      answer: { kind: 'fraction', value: rat(X.d * Y.n, X.n * Y.d) },
    },
    separate
      ? { tag: 'frac.div.mixed-separately', answer: { kind: 'fraction', value: separate } }
      : undefined,
  ])
}

const storyArgs = (d: DivData) => ({
  name: d.person!.name,
  gender: d.person!.gender,
  x: qExpr(d.x),
  y: qExpr(d.y),
})

/** x : y written with improper fractions (whole numbers stay whole). */
const improperLhs = (d: DivData): Expr => E.divide(fracOf(improperOf(d.x)), fracOf(improperOf(d.y)))

/** "Write 3/4 in eighths: 3/4 = 6/8", opening frac.expand when the fraction is proper. */
function expandStep(t: Toolkit, f: Frac, D: number): Step {
  const k = D / f.d
  const eq = E.eq(fracOf(f), fracExpr(f.n * k, D))
  if (f.d === 1) return t.say('frac.div.step.whole-as', { n: f.n, D, eq })
  const said = t.say('frac.div.step.expand', { f: fracOf(f), D, eq })
  if (f.n >= f.d || k > 10) return { ...said, uses: 'frac.expand' }
  const sub: ExpandData = { n: f.n, d: f.d, k, missing: 'num' }
  return {
    ...said,
    uses: 'frac.expand',
    sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
  }
}

/** How many fit, by a common denominator (whole results): expand, then divide the numerators. */
function commonSteps(t: Toolkit, d: DivData): Step[] {
  const X = improperOf(d.x)
  const Y = improperOf(d.y)
  const D = commonDen(d)
  const A = (X.n * D) / X.d
  const C = (Y.n * D) / Y.d
  const q = A / C
  const steps: Step[] = []
  if (X.d !== D) steps.push(expandStep(t, X, D))
  if (Y.d !== D) steps.push(expandStep(t, Y, D))
  const same = E.divide(fracExpr(A, D), fracExpr(C, D))
  const line = fitLine(valueOf(d.x), Y, D, { jumps: true })
  const scene = line ? { scene: line } : {}
  if (C === 1) {
    steps.push({
      ...t.say('frac.div.step.count', { u: fracExpr(1, D), A, eq: E.eq(same, E.num(q)) }),
      ...scene,
    })
  } else {
    const said = t.say('frac.div.step.numerators', {
      D,
      eq: chain(t, same, E.divide(E.num(A), E.num(C)), E.num(q)),
    })
    const fact = q >= 2 && q <= 10 && C >= 2 && C <= 10
    steps.push({ ...(fact ? factStep(said, { a: q, b: C, missing: 'a' }) : said), ...scene })
  }
  steps.push(t.say('common.result', { result: E.eq(lhsOf(d), E.num(q)) }))
  return steps
}

/** Multiply by the reciprocal of the divisor (section 5 b). */
function reciprocalSteps(t: Toolkit, d: DivData): Step[] {
  const X = improperOf(d.x)
  const Y = improperOf(d.y)
  const K = reciprocalOf(Y)
  const product = E.mul(fracOf(X), fracOf(K))
  const steps: Step[] = [
    t.say('frac.div.step.reciprocal', {
      y: fracOf(Y),
      r: fracOf(K),
      eq: E.eq(improperLhs(d), product),
    }),
    ...productSteps(t, [X, K], product).steps,
  ]
  steps.push(resultStep(t, lhsOf(d), resultOf(d)))
  return steps
}

export const divGenerator = defineGenerator({
  id: 'frac.div.basic',
  skill: 'frac.div',
  levels: LEVELS,
  generate(level, rng): DivData {
    for (let i = 0; i < 400; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'estimate')
      return { kind: 'choice', count: 3, correct: d.order.indexOf(estimateAnswer(d)) }
    return answerFor(resultOf(d))
  },
  bugs: bugsOf,
  render(d, t) {
    const v = resultOf(d)
    switch (d.form) {
      case 'estimate':
        return {
          ...t.say('frac.div.prompt.estimate', { expr: lhsOf(d), x: qExpr(d.x) }),
          input: { kind: 'choice', options: d.order.map((b) => estimateOption(t, d, b).text) },
        }
      case 'fit': {
        const Y = improperOf(d.y)
        const line = fitLine(valueOf(d.x), Y, commonDen(d), { jumps: false, conceal: true })
        return {
          ...t.say('frac.div.prompt.fit', { x: qExpr(d.x), y: qExpr(d.y), expr: lhsOf(d) }),
          ...(line && isUnit(d.y) ? { scenes: [line] } : {}),
          input: inputFor(v),
        }
      }
      case 'word':
        return { ...t.say(`frac.div.prompt.${d.story!}`, storyArgs(d)), input: inputFor(v) }
      default:
        return { ...t.say('common.calculate', { expr: lhsOf(d) }), input: inputFor(v) }
    }
  },
  explain(d, t) {
    const v = resultOf(d)
    const steps: Step[] = []
    if (d.form === 'estimate') {
      const more = estimateAnswer(d) === 1
      steps.push(
        t.say(more ? 'frac.div.step.estimate-more' : 'frac.div.step.estimate-less', {
          x: qExpr(d.x),
          y: qExpr(d.y),
          rel: relation(t, lhsOf(d), more ? 'gt' : 'lt', qExpr(d.x)),
        }),
        t.say('frac.div.step.estimate-exact', { eq: E.eq(lhsOf(d), valueExpr(v)) }),
        answerStep(t, estimateOption(t, d, estimateAnswer(d))),
      )
      return steps
    }
    if (d.form === 'word')
      steps.push(t.say('frac.div.step.word', { x: qExpr(d.x), y: qExpr(d.y), expr: lhsOf(d) }))
    if (d.form === 'fit')
      steps.push(t.say('frac.div.step.fit', { x: qExpr(d.x), y: qExpr(d.y), expr: lhsOf(d) }))
    for (const q of [d.x, d.y]) if (isMixed(q)) steps.push(improperStep(t, q))
    steps.push(...(R.isInteger(v) ? commonSteps(t, d) : reciprocalSteps(t, d)))
    return steps
  },
  hints(d, t) {
    const X = improperOf(d.x)
    const Y = improperOf(d.y)
    const K = reciprocalOf(Y)
    if (d.form === 'estimate') {
      return [
        t.say('frac.div.hint.estimate', { y: qExpr(d.y) }),
        t.say('frac.div.hint.fit', { x: qExpr(d.x), y: qExpr(d.y) }),
      ]
    }
    const mixed = [d.x, d.y].find(isMixed)
    const first = mixed ? t.say('frac.mul-div.hint.improper', { m: qExpr(mixed) }) : undefined
    if (R.isInteger(resultOf(d))) {
      const D = commonDen(d)
      if (!first && X.d === D && Y.d === D) {
        const same = t.say('frac.div.hint.same', { D, a: X.n, b: Y.n })
        return [same, t.say('frac.div.hint.reciprocal', { y: fracOf(Y), r: fracOf(K) })]
      }
      const common = t.say('frac.div.hint.common', { D })
      const count = t.say('frac.div.hint.count', {
        expr: E.divide(fracExpr((X.n * D) / X.d, D), fracExpr((Y.n * D) / Y.d, D)),
      })
      return first ? [first, common] : [common, count]
    }
    const reciprocal = t.say('frac.div.hint.reciprocal', { y: fracOf(Y), r: fracOf(K) })
    if (first) return [first, reciprocal]
    return [
      reciprocal,
      t.say('frac.div.hint.reciprocal-eq', {
        eq: E.eq(improperLhs(d), E.mul(fracOf(X), fracOf(K))),
      }),
    ]
  },
  feedback(tag, d, t) {
    const X = improperOf(d.x)
    const Y = improperOf(d.y)
    const K = reciprocalOf(Y)
    const right = E.eq(improperLhs(d), E.mul(fracOf(X), fracOf(K)))
    switch (tag) {
      case 'frac.div.no-invert':
        return t.say('frac.div.feedback.no-invert', { y: fracOf(Y), r: fracOf(K), eq: right })
      case 'frac.div.dividend-inverted':
        return t.say('frac.div.feedback.dividend-inverted', { x: fracOf(X), eq: right })
      case 'frac.div.mixed-separately':
        return t.say('frac.div.feedback.mixed-separately', { eq: E.eq(lhsOf(d), improperLhs(d)) })
      case 'frac.div.makes-smaller':
        return t.say('frac.div.feedback.makes-smaller', { x: qExpr(d.x), y: qExpr(d.y) })
      default:
        return undefined
    }
  },
})
