/**
 * Whole number times fraction (frac.mul.whole, theory.md): the levels of
 * section 3, the bug rules of section 6, repeated addition as bars
 * (section 4) and "multiply the numerator, keep the denominator, reduce"
 * (section 5). a/b · n is read "a/b of n" and opens frac.of-quantity.
 */
import { E, gcd, R, rat, type Expr, type Rng } from '@openmathesis/core'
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
import { distinctBugs, fractionValue, fracExpr, NNBSP } from '../../src/lib.ts'
import type { OfQuantityData } from '../frac-basics/generators.ts'
import { chain } from '../frac-convert/generators.ts'
import {
  answerFor,
  answerStep,
  DENS,
  fraction,
  improperOf,
  improperStep,
  inputFor,
  isMixed,
  isProper,
  mixedNumber,
  mixedProblems,
  properReduced,
  qExpr,
  reduceStep,
  repeatBars,
  resultStep,
  toMixedStep,
  validOrder,
  valueExpr,
  valueOf,
  type Q,
} from './shared.ts'

export type MulWholeForm = 'times' | 'of' | 'check' | 'word'
export type MulWholeStory = 'juice' | 'run' | 'flour'

/**
 * 'times': n · f. 'of': f · n, read "f of n". 'check': a person wrote
 * n · a/b = (n·a)/(n·b); three statements in `order` (0 right, 1 numerator
 * only, 2 denominator only). 'word': a story with n and f.
 */
export interface MulWholeData {
  readonly form: MulWholeForm
  readonly n: number
  /** A proper fraction or a mixed number. */
  readonly f: Q
  readonly story: MulWholeStory | null
  readonly person: Person | null
  readonly order: readonly number[]
}

type Stage = 'unit' | 'above-one' | 'reduce' | 'mixed'

interface MulWholeLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly MulWholeLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    names: localized(
      'Stammbrüche, mit Bild',
      'Fractions unitaires, avec une image',
      'Frazioni unitarie, con un’immagine',
      'Unit fractions, with a picture',
      'Fracziuns unitaras, cun in maletg',
    ),
  },
  {
    b: -0.4,
    stage: 'above-one',
    names: localized(
      'Ergebnis über 1 als gemischte Zahl',
      'Résultat plus grand que 1 en nombre mixte',
      'Risultato maggiore di 1 come numero misto',
      'Result above 1 as a mixed number',
      'Resultat pli grond che 1 sco dumber maschadà',
    ),
  },
  {
    b: 0.4,
    stage: 'reduce',
    names: localized(
      'Kürzen und «von»',
      `Simplifier et «${NNBSP}de${NNBSP}»`,
      'Semplificare e «di»',
      'Reducing and "of"',
      'Scursanir e «da»',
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

/** The amounts each story uses (section 7: glasses, a run, flour for a Zopf). */
const STORY_AMOUNTS: Readonly<Record<MulWholeStory, readonly Q[]>> = {
  juice: [fraction(1, 4), fraction(1, 5), fraction(3, 10), fraction(2, 5)],
  run: [
    fraction(1, 2),
    fraction(3, 4),
    fraction(2, 5),
    fraction(3, 5),
    mixedNumber(1, 1, 4),
    mixedNumber(1, 1, 2),
    mixedNumber(2, 1, 2),
  ],
  flour: [fraction(1, 2), fraction(3, 4), fraction(2, 5), fraction(3, 5)],
}

const sameQ = (a: Q, b: Q) => a.w === b.w && a.n === b.n && a.d === b.d
const resultOf = (d: MulWholeData) => R.mul(rat(d.n), valueOf(d.f))

/** The expression as shown: n · f, or f · n in the "of" form. */
const lhsOf = (d: MulWholeData): Expr =>
  d.form === 'of' ? E.mul(qExpr(d.f), E.num(d.n)) : E.mul(E.num(d.n), qExpr(d.f))

/** The "of" form that divides evenly: f proper, b divides n (3/4 · 12 = 12 : 4 · 3). */
const evenOf = (d: MulWholeData) =>
  d.form === 'of' && isProper(d.f) && d.n % d.f.d === 0 && d.n / d.f.d >= 2

function problems(d: MulWholeData, level: MulWholeLevel): string[] {
  const out: string[] = []
  const { f, n } = d
  if (!Number.isInteger(n) || n < 2 || n > (d.form === 'of' ? 20 : 9)) out.push('n out of range')
  if (!DENS.includes(f.d)) out.push('denominator not in the list')
  if (isMixed(f)) out.push(...mixedProblems(f, 4))
  else if (!properReduced(f)) out.push('the fraction must be proper and reduced')
  if (out.length > 0) return out
  const v = resultOf(d)
  if (R.compare(v, rat(10)) > 0) out.push('result above 10')
  const hasStory = d.form === 'word'
  if ((d.story !== null) !== hasStory) out.push('only word problems have a story')
  if ((d.person !== null) !== (hasStory || d.form === 'check')) out.push('person')
  if (d.form === 'check' ? !validOrder(d.order, 3) : d.order.length > 0) out.push('options')
  if (d.story && !STORY_AMOUNTS[d.story].some((q) => sameQ(q, f)))
    out.push('amount not in the story')
  const common = gcd(n, f.d)
  switch (level.stage) {
    case 'unit':
      if (!['times', 'of'].includes(d.form) || f.w !== 0 || f.n !== 1)
        out.push('not a unit fraction')
      if (n > f.d || (common !== 1 && n !== f.d)) out.push('n must not exceed b, nothing to reduce')
      break
    case 'above-one':
      if (!['times', 'check'].includes(d.form) || isMixed(f)) out.push('not times or check')
      if (R.compare(v, R.ONE) <= 0) out.push('result not above 1')
      if (common !== 1 && n % f.d !== 0) out.push('something to reduce')
      break
    case 'reduce':
      if (!['times', 'of'].includes(d.form) || isMixed(f)) out.push('not times or of')
      if (common === 1) out.push('nothing to reduce')
      if (d.form === 'times' && n > 9) out.push('n above 9')
      if (d.form === 'of' && n > 9 && n % f.d !== 0) out.push('large n only when b divides it')
      break
    case 'mixed':
      if (d.form === 'times' && !isMixed(f)) out.push('times items here have a mixed number')
      if (!['times', 'word'].includes(d.form)) out.push('not times or word')
      break
  }
  return out
}

function candidate(level: MulWholeLevel, rng: Rng): MulWholeData {
  const base = { story: null, person: null, order: [] as number[] }
  const proper = () => {
    const b = rng.pick(DENS)
    const options: number[] = []
    for (let a = 1; a < b; a++) if (gcd(a, b) === 1) options.push(a)
    return fraction(rng.pick(options), b)
  }
  switch (level.stage) {
    case 'unit': {
      const b = rng.pick(DENS.filter((x) => x >= 3))
      return {
        ...base,
        form: rng.chance(0.6) ? 'times' : 'of',
        n: rng.int(2, b),
        f: fraction(1, b),
      }
    }
    case 'above-one': {
      const f = proper()
      if (rng.chance(0.3)) {
        return {
          form: 'check',
          n: rng.int(2, 6),
          f,
          story: null,
          person: pickPerson(rng),
          order: rng.shuffle([0, 1, 2]),
        }
      }
      return { ...base, form: 'times', n: rng.int(2, 9), f }
    }
    case 'reduce': {
      const f = proper()
      if (rng.chance(0.4)) {
        const k = rng.int(2, 6)
        return { ...base, form: 'of', n: rng.chance(0.7) ? f.d * k : rng.int(2, 9), f }
      }
      return { ...base, form: 'times', n: rng.int(2, 9), f }
    }
    case 'mixed': {
      if (rng.chance(0.5)) {
        const story = rng.pick(['juice', 'run', 'flour'] as const)
        return {
          form: 'word',
          n: rng.int(2, story === 'juice' ? 9 : 6),
          f: rng.pick(STORY_AMOUNTS[story]),
          story,
          person: pickPerson(rng),
          order: [],
        }
      }
      const p = proper()
      return { ...base, form: 'times', n: rng.int(2, 5), f: mixedNumber(rng.int(1, 3), p.n, p.d) }
    }
  }
}

const FALLBACK: Readonly<Record<Stage, MulWholeData>> = {
  unit: { form: 'times', n: 3, f: fraction(1, 5), story: null, person: null, order: [] },
  'above-one': { form: 'times', n: 3, f: fraction(2, 5), story: null, person: null, order: [] },
  reduce: { form: 'of', n: 12, f: fraction(3, 4), story: null, person: null, order: [] },
  mixed: { form: 'times', n: 3, f: mixedNumber(2, 1, 4), story: null, person: null, order: [] },
}

/** Check items: the statement keys in base order. */
const CHECK_OPTIONS = ['right', 'num', 'den'] as const

function checkOption(t: Toolkit, d: MulWholeData, base: number): Said {
  const { n, f } = d
  const key = CHECK_OPTIONS[base]!
  if (key === 'right') return t.say('frac.mul.whole.option.right')
  return t.say(`frac.mul.whole.option.${key}`, {
    res: key === 'num' ? fracExpr(n * f.n, f.d) : fracExpr(f.n, n * f.d),
  })
}

/** The statement of a check item, a person's result with both parts multiplied. */
const checkClaim = (d: MulWholeData) =>
  E.eq(E.mul(E.num(d.n), qExpr(d.f)), fracExpr(d.n * d.f.n, d.n * d.f.d))

function bugsOf(d: MulWholeData): BugDef[] {
  const { n, f } = d
  if (d.form === 'check') {
    return [
      {
        tag: 'frac.mul.whole.both-multiplied',
        answer: { kind: 'choice', index: d.order.indexOf(0) },
      },
      {
        tag: 'frac.mul.whole.den-multiplied',
        answer: { kind: 'choice', index: d.order.indexOf(2) },
      },
    ]
  }
  const correct = { kind: 'fraction' as const, value: resultOf(d) }
  if (isMixed(f)) {
    return distinctBugs(correct, [
      {
        tag: 'frac.mul.whole.whole-part-only',
        answer: { kind: 'fraction', value: R.add(rat(n * f.w), rat(f.n, f.d)) },
      },
    ])
  }
  return distinctBugs(correct, [
    { tag: 'frac.mul.whole.both-multiplied', answer: fractionValue(n * f.n, n * f.d) },
    { tag: 'frac.mul.whole.den-multiplied', answer: fractionValue(f.n, n * f.d) },
  ])
}

const storyArgs = (d: MulWholeData) => ({
  name: d.person!.name,
  gender: d.person!.gender,
  n: d.n,
  f: qExpr(d.f),
})

/** "n times f: multiply the numerator" with the bars of repeated addition. */
function countStep(t: Toolkit, d: MulWholeData): { step: Step; N: number; D: number } {
  const F = improperOf(d.f)
  const N = d.n * F.n
  const lhs = E.mul(E.num(d.n), fracExpr(F.n, F.d))
  const scene = isProper(d.f) ? repeatBars(d.n, F) : undefined
  return {
    step: {
      ...t.say('frac.mul.whole.step.count', {
        n: d.n,
        f: fracExpr(F.n, F.d),
        eq: chain(t, lhs, E.frac(E.mul(E.num(d.n), E.num(F.n)), E.num(F.d)), fracExpr(N, F.d)),
      }),
      ...(scene ? { scene } : {}),
    },
    N,
    D: F.d,
  }
}

export const mulWholeGenerator = defineGenerator({
  id: 'frac.mul.whole.basic',
  skill: 'frac.mul.whole',
  levels: LEVELS,
  generate(level, rng): MulWholeData {
    for (let i = 0; i < 300; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer(d) {
    if (d.form === 'check') return { kind: 'choice', count: 3, correct: d.order.indexOf(1) }
    return answerFor(resultOf(d), isAboveOneItem(d) ? 'require' : 'allow')
  },
  bugs: bugsOf,
  render(d, t) {
    const v = resultOf(d)
    if (d.form === 'check') {
      return {
        ...t.say('frac.mul.whole.prompt.check', { name: d.person!.name, eq: checkClaim(d) }),
        input: { kind: 'choice', options: d.order.map((b) => checkOption(t, d, b).text) },
      }
    }
    if (d.form === 'word') {
      return { ...t.say(`frac.mul.whole.prompt.${d.story!}`, storyArgs(d)), input: inputFor(v) }
    }
    const scene = d.f.n === 1 && d.f.w === 0 ? repeatBars(d.n, improperOf(d.f)) : undefined
    const key = isAboveOneItem(d) && v.d !== 1 ? 'frac.mul.whole.prompt.mixed' : 'common.calculate'
    return {
      ...t.say(key, { expr: lhsOf(d) }),
      ...(scene ? { scenes: [scene] } : {}),
      input: inputFor(v),
    }
  },
  explain(d, t) {
    const v = resultOf(d)
    const lhs = lhsOf(d)
    const steps: Step[] = []
    if (d.form === 'word') {
      steps.push(t.say('frac.mul.whole.step.word', { n: d.n, f: qExpr(d.f), expr: lhs }))
    }
    if (evenOf(d)) {
      const sub: OfQuantityData = {
        kind: 'bare',
        unit: 'none',
        a: d.f.n,
        b: d.f.d,
        whole: d.n,
        person: null,
      }
      steps.push(
        {
          ...t.say('frac.mul.whole.step.of', {
            f: qExpr(d.f),
            n: d.n,
            b: d.f.d,
            a: d.f.n,
            eq: E.eq(E.mul(E.divide(E.num(d.n), E.num(d.f.d)), E.num(d.f.n)), E.num(v.n)),
          }),
          uses: 'frac.of-quantity',
          sub: { skill: 'frac.of-quantity', generator: 'frac.of-quantity.basic', data: sub },
        },
        t.say('common.result', { result: E.eq(lhs, E.num(v.n)) }),
      )
      return steps
    }
    if (d.form === 'of') {
      steps.push(
        t.say('frac.mul.whole.step.swap', {
          eq: E.eq(lhs, E.mul(E.num(d.n), qExpr(d.f))),
        }),
      )
    }
    if (isMixed(d.f)) steps.push(improperStep(t, d.f))
    const { step, N, D } = countStep(t, d)
    steps.push(step)
    if (gcd(N, D) > 1) steps.push(reduceStep(t, N, D))
    if (d.form === 'check') {
      steps.push(answerStep(t, checkOption(t, d, 1)))
      return steps
    }
    if (isAboveOneItem(d) && v.d !== 1) {
      steps.push(
        toMixedStep(t, v.n, v.d),
        t.say('common.result', { result: E.eq(lhs, valueExpr(v)) }),
      )
      return steps
    }
    steps.push(resultStep(t, lhs, v))
    return steps
  },
  hints(d, t) {
    const F = improperOf(d.f)
    const num = t.say('frac.mul.whole.hint.num', {
      expr: E.mul(E.num(d.n), E.num(F.n)),
      b: F.d,
    })
    if (evenOf(d)) {
      return [
        t.say('frac.mul.whole.hint.of', { f: qExpr(d.f), n: d.n }),
        t.say('frac.mul.whole.hint.of-calc', {
          expr: E.mul(E.divide(E.num(d.n), E.num(d.f.d)), E.num(d.f.n)),
        }),
      ]
    }
    if (isMixed(d.f)) return [t.say('frac.mul-div.hint.improper', { m: qExpr(d.f) }), num]
    if (d.form === 'check')
      return [t.say('frac.mul.whole.hint.check', { expr: E.mul(E.num(d.n), qExpr(d.f)) }), num]
    if (gcd(d.n, F.d) > 1 && d.n !== F.d) {
      return [num, t.say('frac.mul.whole.hint.reduce-first', { n: d.n, b: F.d, g: gcd(d.n, F.d) })]
    }
    return [t.say('frac.mul.whole.hint.count', { n: d.n, f: qExpr(d.f) }), num]
  },
  feedback(tag, d, t) {
    const F = improperOf(d.f)
    const right = E.eq(E.mul(E.num(d.n), fracExpr(F.n, F.d)), fracExpr(d.n * F.n, F.d))
    switch (tag) {
      case 'frac.mul.whole.both-multiplied':
        return t.say('frac.mul.whole.feedback.both-multiplied', {
          wrong: fracExpr(d.n * F.n, d.n * F.d),
          f: fracExpr(F.n, F.d),
          eq: right,
        })
      case 'frac.mul.whole.den-multiplied':
        return t.say('frac.mul.whole.feedback.den-multiplied', {
          n: d.n,
          f: fracExpr(F.n, F.d),
          eq: right,
        })
      case 'frac.mul.whole.whole-part-only':
        return t.say('frac.mul.whole.feedback.whole-part-only', {
          n: d.n,
          m: qExpr(d.f),
          eq: E.eq(qExpr(d.f), fracExpr(F.n, F.d)),
        })
      default:
        return undefined
    }
  },
})

/** Items of the level "result above 1 as a mixed number": the answer must be a mixed number. */
function isAboveOneItem(d: MulWholeData): boolean {
  return (
    d.form === 'times' &&
    isProper(d.f) &&
    gcd(d.n, d.f.d) === 1 &&
    R.compare(resultOf(d), R.ONE) > 0
  )
}
