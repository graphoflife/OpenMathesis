/**
 * Adding fractions (theory.md). `frac.add.unlike.basic` is the example of
 * PLAN.md 7.3: its steps expand into num.lcm, frac.expand, frac.add.like and
 * frac.reduce.
 */
import { E, gcd, lcm, R, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
  type LevelDef,
  type Step,
} from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionResult,
  fractionValue,
  fracExpr,
  reducedExpr,
} from '../../src/lib.ts'
import { equivalentBars, type ExpandData, type ReduceData } from '../frac-equivalent/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** Proper reduced numerators for a denominator. */
function numerators(d: number): number[] {
  const out: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1) out.push(n)
  return out
}

// Like denominators -----------------------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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

// Unlike denominators ---------------------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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
  hints(x, t) {
    const D = lcm(x.b, x.d)
    return [
      t.say('frac.add.unlike.hint.different'),
      t.say('frac.add.unlike.hint.common', { D }),
      t.say('frac.add.unlike.hint.expanded', {
        first: E.eq(fracExpr(x.a, x.b), fracExpr((x.a * D) / x.b, D)),
        second: E.eq(fracExpr(x.c, x.d), fracExpr((x.c * D) / x.d, D)),
      }),
    ]
  },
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
    if (tag === 'frac.expand.den-only') {
      const k = D / x.b
      return t.say('frac.add.unlike.feedback.den-only', {
        eq: E.eq(fracExpr(x.a, x.b), fracExpr(x.a * k, D)),
      })
    }
    if (tag === 'frac.expand.wrong-factor') {
      return t.say('frac.add.unlike.feedback.wrong-factor', {
        first: E.eq(E.divide(E.num(D), E.num(x.b)), E.num(D / x.b)),
        second: E.eq(E.divide(E.num(D), E.num(x.d)), E.num(D / x.d)),
      })
    }
    return undefined
  },
})
