/**
 * Adding fractions with like denominators (`frac.add.like`): L1 result below 1; L2 result to
 * reduce; L3 result above 1.
 */
import { E, gcd, rat } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
  type LevelDef,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionResult,
  fractionValue,
  fracExpr,
  reducedExpr,
} from '../../src/lib.ts'
import type { ReduceData } from '../frac-equivalent/generators.ts'

export interface AddLikeData {
  readonly a: number
  readonly b: number
  /** Common denominator. */
  readonly n: number
}

interface AddLikeLevel extends LevelDef {
  readonly result: 'below-one-reduced' | 'below-one-reducible' | 'above-one'
}

const ADD_LIKE_LEVELS: readonly AddLikeLevel[] = [
  {
    b: -1,
    result: 'below-one-reduced',
    names: localized(
      'Ergebnis kleiner als 1',
      'Résultat plus petit que 1',
      'Risultato minore di 1',
      'Result below 1',
      'Resultat pli pitschen che 1',
    ),
  },
  {
    b: -0.3,
    result: 'below-one-reducible',
    names: localized(
      'Ergebnis kürzen',
      'Simplifier le résultat',
      'Semplificare il risultato',
      'Result to reduce',
      'Scursanir il resultat',
    ),
  },
  {
    b: 0.4,
    result: 'above-one',
    names: localized(
      'Ergebnis grösser als 1',
      'Résultat plus grand que 1',
      'Risultato maggiore di 1',
      'Result above 1',
      'Resultat pli grond che 1',
    ),
  },
]

function addLikeFits(d: AddLikeData, level: AddLikeLevel): boolean {
  const s = d.a + d.b
  if (d.a === d.b || d.a < 1 || d.b < 1 || d.a >= d.n || d.b >= d.n) return false
  switch (level.result) {
    case 'below-one-reduced':
      return s < d.n && gcd(s, d.n) === 1
    case 'below-one-reducible':
      return s < d.n && gcd(s, d.n) > 1
    case 'above-one':
      return s > d.n
  }
}

function addLikeBars(d: AddLikeData): FractionBarsScene | undefined {
  if (d.n > 24) return undefined
  const s = d.a + d.b
  const bars: { parts: number; shaded: number; tone: 'a' | 'b' | 'c' }[] = [
    { parts: d.n, shaded: d.a, tone: 'a' },
    { parts: d.n, shaded: d.b, tone: 'b' },
  ]
  if (s <= d.n) bars.push({ parts: d.n, shaded: s, tone: 'c' })
  else bars.push({ parts: d.n, shaded: d.n, tone: 'c' }, { parts: d.n, shaded: s - d.n, tone: 'c' })
  return { type: 'fraction-bars', bars }
}

export const addLikeGenerator = defineGenerator({
  id: 'frac.add.like.basic',
  skill: 'frac.add.like',
  levels: ADD_LIKE_LEVELS,
  generate(level, rng): AddLikeData {
    for (let i = 0; i < 100; i++) {
      const n = rng.int(3, 12)
      const data = { a: rng.int(1, n - 1), b: rng.int(1, n - 1), n }
      if (addLikeFits(data, level)) return data
    }
    return level.result === 'above-one'
      ? { a: 5, b: 4, n: 6 }
      : { a: 1, b: 2, n: level.result === 'below-one-reduced' ? 5 : 6 }
  },
  check: (d, level) => (addLikeFits(d, level) ? [] : ['does not fit the level']),
  answer: (d) => ({ kind: 'fraction', value: rat(d.a + d.b, d.n), reduced: true, mixed: 'allow' }),
  bugs: (d) =>
    distinctBugs(fractionValue(d.a + d.b, d.n), [
      { tag: 'frac.add.like.den-added', answer: fractionValue(d.a + d.b, 2 * d.n) },
    ]),
  render: (d, t) => ({
    ...t.say('common.calculate', { expr: E.add(fracExpr(d.a, d.n), fracExpr(d.b, d.n)) }),
    input: { kind: 'fraction', mixed: d.a + d.b > d.n },
  }),
  explain(d, t) {
    const s = d.a + d.b
    const sum = E.add(fracExpr(d.a, d.n), fracExpr(d.b, d.n))
    const scene = addLikeBars(d)
    const steps: Step[] = [
      {
        ...t.say('frac.add.like.step.add', { eq: E.eq(sum, fracExpr(s, d.n)) }),
        ...(scene ? { scene } : {}),
      },
    ]
    if (gcd(s, d.n) > 1) {
      const sub: ReduceData = { n: s, d: d.n }
      steps.push({
        ...t.say('frac.add.like.step.reduce', { eq: E.eq(fracExpr(s, d.n), reducedExpr(s, d.n)) }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
      })
    }
    steps.push(fractionResult(t, sum, s, d.n))
    return steps
  },
  hints: (d, t) => [
    t.say('frac.add.like.hint.same'),
    t.say('frac.add.like.hint.count', { a: d.a, b: d.b, n: d.n }),
  ],
  feedback: (tag, d, t) =>
    tag === 'frac.add.like.den-added'
      ? t.say('frac.add.like.feedback.den-added', { n: d.n })
      : undefined,
})
