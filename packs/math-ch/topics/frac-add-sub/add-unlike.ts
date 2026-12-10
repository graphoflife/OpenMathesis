/**
 * Adding fractions with unlike denominators (`frac.add.unlike`, the example of PLAN.md 7.3: its
 * steps expand into num.lcm, frac.expand, frac.add.like and frac.reduce): L1 one denominator is a
 * multiple of the other; L2 expand both, denominators up to 12; L3 denominators up to 20, result
 * above 1.
 */
import { E, gcd, lcm, R, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionResult,
  fractionValue,
  fracExpr,
  reducedExpr,
} from '../../src/lib.ts'
import { equivalentBars, type ExpandData, type ReduceData } from '../frac-equivalent/generators.ts'
import { numerators } from './common.ts'
import type { AddLikeData } from './add-like.ts'

export interface AddUnlikeData {
  /** a/b + c/d */
  readonly a: number
  readonly b: number
  readonly c: number
  readonly d: number
}

interface AddUnlikeLevel extends LevelDef {
  readonly related: boolean
  readonly maxDen: number
  readonly maxCommon: number
  readonly aboveOne: boolean
}

const ADD_UNLIKE_LEVELS: readonly AddUnlikeLevel[] = [
  {
    b: -1,
    related: true,
    maxDen: 10,
    maxCommon: 10,
    aboveOne: false,
    names: localized(
      'Ein Nenner ist ein Vielfaches des anderen',
      'Un dénominateur est un multiple de l’autre',
      'Un denominatore è multiplo dell’altro',
      'One denominator is a multiple of the other',
      'In numnader è in multipel da l’auter',
    ),
  },
  {
    b: 0,
    related: false,
    maxDen: 12,
    maxCommon: 36,
    aboveOne: false,
    names: localized(
      'Beide Brüche erweitern, Nenner bis 12',
      'Amplifier les deux fractions, dénominateurs jusqu’à 12',
      'Amplificare entrambe le frazioni, denominatori fino a 12',
      'Expand both fractions, denominators up to 12',
      'Extender omaduas fracziuns, numnaders fin 12',
    ),
  },
  {
    b: 1.2,
    related: false,
    maxDen: 20,
    maxCommon: 60,
    aboveOne: true,
    names: localized(
      'Nenner bis 20, Ergebnis über 1',
      'Dénominateurs jusqu’à 20, résultat plus grand que 1',
      'Denominatori fino a 20, risultato maggiore di 1',
      'Denominators up to 20, result above 1',
      'Numnaders fin 20, resultat pli grond che 1',
    ),
  },
]

function unlikeFits(x: AddUnlikeData, level: AddUnlikeLevel): boolean {
  const { a, b, c, d } = x
  if (b === d || b < 2 || d < 2 || b > level.maxDen || d > level.maxDen) return false
  if (a < 1 || a >= b || gcd(a, b) !== 1 || c < 1 || c >= d || gcd(c, d) !== 1) return false
  const D = lcm(b, d)
  const related = D === Math.max(b, d)
  if (related !== level.related || D > level.maxCommon) return false
  const sum = R.add(rat(a, b), rat(c, d))
  const aboveOne = R.compare(sum, R.ONE) > 0
  if (level.aboveOne !== aboveOne) return false
  // Avoid a result of exactly 1.
  return !R.eq(sum, R.ONE)
}

function pickUnlike(level: AddUnlikeLevel, rng: Rng): AddUnlikeData | undefined {
  for (let i = 0; i < 200; i++) {
    const b = rng.int(2, level.maxDen)
    const d = rng.int(2, level.maxDen)
    if (b === d) continue
    const data = { a: rng.pick(numerators(b)), b, c: rng.pick(numerators(d)), d }
    if (unlikeFits(data, level)) return data
  }
  return undefined
}

/**
 * Hints for a/b ± c/d: the denominators differ, the common one, then the
 * expanded fractions (only the one that changes when the other is already
 * over D).
 */
export function unlikeHints(x: AddUnlikeData, t: Toolkit): Said[] {
  const D = lcm(x.b, x.d)
  const first = E.eq(fracExpr(x.a, x.b), fracExpr((x.a * D) / x.b, D))
  const second = E.eq(fracExpr(x.c, x.d), fracExpr((x.c * D) / x.d, D))
  return [
    t.say('frac.add.unlike.hint.different'),
    t.say('frac.add.unlike.hint.common', { D }),
    x.b === D
      ? t.say('frac.add.unlike.hint.expand-one', { eq: second })
      : x.d === D
        ? t.say('frac.add.unlike.hint.expand-one', { eq: first })
        : t.say('frac.add.unlike.hint.expanded', { first, second }),
  ]
}

/** "Expand the numerator too", shown on a fraction that really needs expanding. */
export function denOnlyFeedback(x: AddUnlikeData, t: Toolkit): Said {
  const D = lcm(x.b, x.d)
  const [n, den] = D !== x.b ? [x.a, x.b] : [x.c, x.d]
  return t.say('frac.add.unlike.feedback.den-only', {
    eq: E.eq(fracExpr(n, den), fracExpr((n * D) / den, D)),
  })
}

const FALLBACK: readonly AddUnlikeData[] = [
  { a: 1, b: 2, c: 1, d: 4 },
  { a: 1, b: 4, c: 1, d: 6 },
  { a: 3, b: 4, c: 5, d: 6 },
]

export const addUnlikeGenerator = defineGenerator({
  id: 'frac.add.unlike.basic',
  skill: 'frac.add.unlike',
  levels: ADD_UNLIKE_LEVELS,
  generate(level, rng): AddUnlikeData {
    return pickUnlike(level, rng) ?? FALLBACK[ADD_UNLIKE_LEVELS.indexOf(level)] ?? FALLBACK[1]!
  },
  check: (x, level) => (unlikeFits(x, level) ? [] : ['does not fit the level']),
  answer: (x) => ({
    kind: 'fraction',
    value: R.add(rat(x.a, x.b), rat(x.c, x.d)),
    reduced: true,
    mixed: 'allow',
  }),
  bugs(x) {
    const D = lcm(x.b, x.d)
    const k1 = D / x.b
    return distinctBugs({ kind: 'fraction', value: R.add(rat(x.a, x.b), rat(x.c, x.d)) }, [
      { tag: 'frac.add.unlike.num-and-den', answer: fractionValue(x.a + x.c, x.b + x.d) },
      { tag: 'frac.expand.den-only', answer: fractionValue(x.a + x.c, D) },
      { tag: 'frac.expand.wrong-factor', answer: fractionValue(x.a * k1 + x.c * k1, D) },
    ])
  },
  render: (x, t) => ({
    ...t.say('common.calculate', { expr: E.add(fracExpr(x.a, x.b), fracExpr(x.c, x.d)) }),
    input: { kind: 'fraction', mixed: R.compare(R.add(rat(x.a, x.b), rat(x.c, x.d)), R.ONE) > 0 },
  }),
  explain(x, t) {
    const D = lcm(x.b, x.d)
    const k1 = D / x.b
    const k2 = D / x.d
    const n1 = x.a * k1
    const n2 = x.c * k2
    const s = n1 + n2
    const steps: Step[] = [
      {
        ...t.say('frac.add.unlike.step.common', { b: x.b, d: x.d, D }),
        uses: 'num.lcm',
        sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a: x.b, b: x.d } },
      },
    ]
    for (const [n, den, k, m] of [
      [x.a, x.b, k1, n1],
      [x.c, x.d, k2, n2],
    ] as const) {
      if (k === 1) continue
      const sub: ExpandData = { n, d: den, k, missing: 'num' }
      const scene = equivalentBars(n, den, m, D)
      steps.push({
        ...t.say('frac.add.unlike.step.expand', {
          f: fracExpr(n, den),
          k,
          eq: E.eq(fracExpr(n, den), fracExpr(m, D)),
        }),
        ...(scene ? { scene } : {}),
        uses: 'frac.expand',
        sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
      })
    }
    const like: AddLikeData = { a: n1, b: n2, n: D }
    steps.push({
      ...t.say('frac.add.unlike.step.add', {
        eq: E.eq(E.add(fracExpr(n1, D), fracExpr(n2, D)), fracExpr(s, D)),
      }),
      uses: 'frac.add.like',
      sub: { skill: 'frac.add.like', generator: 'frac.add.like.basic', data: like },
    })
    if (gcd(s, D) > 1) {
      const reduce: ReduceData = { n: s, d: D }
      steps.push({
        ...t.say('frac.add.unlike.step.reduce', { eq: E.eq(fracExpr(s, D), reducedExpr(s, D)) }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: reduce },
      })
    }
    steps.push(fractionResult(t, E.add(fracExpr(x.a, x.b), fracExpr(x.c, x.d)), s, D))
    return steps
  },
  hints: unlikeHints,
  feedback(tag, x, t) {
    const D = lcm(x.b, x.d)
    if (tag === 'frac.add.unlike.num-and-den') {
      const first = rat(x.a, x.b)
      const second = rat(x.c, x.d)
      const larger = R.compare(first, second) >= 0 ? [x.a, x.b] : [x.c, x.d]
      return t.say('frac.add.unlike.feedback.num-and-den', {
        wrong: fracExpr(x.a + x.c, x.b + x.d),
        larger: fracExpr(larger[0]!, larger[1]!),
      })
    }
    if (tag === 'frac.expand.den-only') return denOnlyFeedback(x, t)
    if (tag === 'frac.expand.wrong-factor') {
      return t.say('frac.add.unlike.feedback.wrong-factor', {
        first: E.eq(E.divide(E.num(D), E.num(x.b)), E.num(D / x.b)),
        second: E.eq(E.divide(E.num(D), E.num(x.d)), E.num(D / x.d)),
      })
    }
    return undefined
  },
})
