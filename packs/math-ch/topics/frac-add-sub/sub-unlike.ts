/**
 * Subtracting fractions with unlike denominators (`frac.sub.unlike`): L1 one denominator is a
 * multiple of the other; L2 expand both, denominators up to 12; L3 denominators up to 20
 * (extended).
 */
import { E, gcd, lcm, R, rat } from '@openmathesis/core'
import { defineGenerator, type LevelDef, type Step, localized } from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionResult,
  fractionValue,
  fracExpr,
  reducedExpr,
} from '../../src/lib.ts'
import { equivalentBars, type ExpandData, type ReduceData } from '../frac-equivalent/generators.ts'
import { numerators } from './common.ts'
import { type AddUnlikeData, denOnlyFeedback, unlikeHints } from './add-unlike.ts'
import type { SubLikeData } from './sub-like.ts'

/** a/b − c/d with a/b > c/d. */
export type SubUnlikeData = AddUnlikeData

interface SubUnlikeLevel extends LevelDef {
  /** One denominator a multiple of the other; undefined: either. */
  readonly related?: boolean
  readonly maxDen: number
  readonly maxCommon: number
  /** At least one denominator above this. */
  readonly minLargest: number
}

const SUB_UNLIKE_LEVELS: readonly SubUnlikeLevel[] = [
  {
    b: -0.6,
    related: true,
    maxDen: 10,
    maxCommon: 12,
    minLargest: 2,
    names: localized(
      'Ein Nenner ist ein Vielfaches des anderen',
      'Un dénominateur est un multiple de l’autre',
      'Un denominatore è multiplo dell’altro',
      'One denominator is a multiple of the other',
      'In numnader è in multipel da l’auter',
    ),
  },
  {
    b: 0.3,
    related: false,
    maxDen: 12,
    maxCommon: 36,
    minLargest: 2,
    names: localized(
      'Beide Brüche erweitern, Nenner bis 12',
      'Amplifier les deux fractions, dénominateurs jusqu’à 12',
      'Amplificare entrambe le frazioni, denominatori fino a 12',
      'Expand both fractions, denominators up to 12',
      'Extender omaduas fracziuns, numnaders fin 12',
    ),
  },
  {
    b: 1.3,
    extended: true,
    maxDen: 20,
    maxCommon: 60,
    minLargest: 12,
    names: localized(
      'Nenner bis 20',
      'Dénominateurs jusqu’à 20',
      'Denominatori fino a 20',
      'Denominators up to 20',
      'Numnaders fin 20',
    ),
  },
]

function subUnlikeFits(x: SubUnlikeData, level: SubUnlikeLevel): boolean {
  const { a, b, c, d } = x
  if (b === d || b < 2 || d < 2 || b > level.maxDen || d > level.maxDen) return false
  if (Math.max(b, d) <= level.minLargest && level.minLargest > 2) return false
  if (a < 1 || a >= b || gcd(a, b) !== 1 || c < 1 || c >= d || gcd(c, d) !== 1) return false
  const D = lcm(b, d)
  if (D > level.maxCommon) return false
  if (level.related !== undefined && (D === Math.max(b, d)) !== level.related) return false
  return R.compare(rat(a, b), rat(c, d)) > 0
}

const SUB_FALLBACK: readonly SubUnlikeData[] = [
  { a: 3, b: 4, c: 1, d: 2 },
  { a: 5, b: 6, c: 3, d: 8 },
  { a: 7, b: 15, c: 1, d: 6 },
]

/** The bugs of a − c over a common denominator, where they make sense. */
function subUnlikeBugs(x: SubUnlikeData) {
  const D = lcm(x.b, x.d)
  const k1 = D / x.b
  const out: { tag: string; answer: ReturnType<typeof fractionValue> }[] = []
  if (x.a > x.c && x.b > x.d)
    out.push({ tag: 'frac.sub.unlike.num-and-den', answer: fractionValue(x.a - x.c, x.b - x.d) })
  if (x.a > x.c) {
    out.push({ tag: 'frac.expand.den-only', answer: fractionValue(x.a - x.c, D) })
    out.push({ tag: 'frac.expand.wrong-factor', answer: fractionValue(k1 * (x.a - x.c), D) })
  }
  return distinctBugs({ kind: 'fraction', value: R.sub(rat(x.a, x.b), rat(x.c, x.d)) }, out)
}

export const subUnlikeGenerator = defineGenerator({
  id: 'frac.sub.unlike.basic',
  skill: 'frac.sub.unlike',
  levels: SUB_UNLIKE_LEVELS,
  generate(level, rng): SubUnlikeData {
    for (let i = 0; i < 300; i++) {
      const b = rng.int(2, level.maxDen)
      const d = rng.int(2, level.maxDen)
      if (b === d) continue
      const first = { a: rng.pick(numerators(b)), b }
      const second = { a: rng.pick(numerators(d)), b: d }
      const [x, y] =
        R.compare(rat(first.a, first.b), rat(second.a, second.b)) >= 0
          ? [first, second]
          : [second, first]
      const data = { a: x.a, b: x.b, c: y.a, d: y.b }
      if (subUnlikeFits(data, level)) return data
    }
    return SUB_FALLBACK[SUB_UNLIKE_LEVELS.indexOf(level)] ?? SUB_FALLBACK[1]!
  },
  check: (x, level) => (subUnlikeFits(x, level) ? [] : ['does not fit the level']),
  answer: (x) => ({
    kind: 'fraction',
    value: R.sub(rat(x.a, x.b), rat(x.c, x.d)),
    reduced: true,
    mixed: 'allow',
  }),
  bugs: subUnlikeBugs,
  render: (x, t) => ({
    ...t.say('common.calculate', { expr: E.sub(fracExpr(x.a, x.b), fracExpr(x.c, x.d)) }),
    input: { kind: 'fraction' },
  }),
  explain(x, t) {
    const D = lcm(x.b, x.d)
    const n1 = (x.a * D) / x.b
    const n2 = (x.c * D) / x.d
    const r = n1 - n2
    const steps: Step[] = [
      {
        ...t.say('frac.add.unlike.step.common', { b: x.b, d: x.d, D }),
        uses: 'num.lcm',
        sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a: x.b, b: x.d } },
      },
    ]
    for (const [n, den, m] of [
      [x.a, x.b, n1],
      [x.c, x.d, n2],
    ] as const) {
      if (den === D) continue
      const sub: ExpandData = { n, d: den, k: D / den, missing: 'num' }
      const scene = equivalentBars(n, den, m, D)
      steps.push({
        ...t.say('frac.add.unlike.step.expand', {
          f: fracExpr(n, den),
          k: D / den,
          eq: E.eq(fracExpr(n, den), fracExpr(m, D)),
        }),
        ...(scene ? { scene } : {}),
        uses: 'frac.expand',
        sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
      })
    }
    const like: SubLikeData = { form: 'diff', a: n1, b: n2, c: 0, n: D }
    steps.push({
      ...t.say('frac.sub.unlike.step.sub', {
        eq: E.eq(E.sub(fracExpr(n1, D), fracExpr(n2, D)), fracExpr(r, D)),
      }),
      uses: 'frac.sub.like',
      sub: { skill: 'frac.sub.like', generator: 'frac.sub.like.basic', data: like },
    })
    if (gcd(r, D) > 1) {
      const reduce: ReduceData = { n: r, d: D }
      steps.push({
        ...t.say('frac.add.unlike.step.reduce', { eq: E.eq(fracExpr(r, D), reducedExpr(r, D)) }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: reduce },
      })
    }
    steps.push(fractionResult(t, E.sub(fracExpr(x.a, x.b), fracExpr(x.c, x.d)), r, D))
    return steps
  },
  hints: unlikeHints,
  feedback(tag, x, t) {
    const D = lcm(x.b, x.d)
    if (tag === 'frac.sub.unlike.num-and-den') {
      return t.say('frac.sub.unlike.feedback.num-and-den', {
        wrong: fracExpr(x.a - x.c, x.b - x.d),
        first: fracExpr(x.a, x.b),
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
