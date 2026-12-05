/**
 * Adding and subtracting fractions (theory.md). `frac.add.unlike.basic` is the
 * example of PLAN.md 7.3: its steps expand into num.lcm, frac.expand,
 * frac.add.like and frac.reduce. Subtraction and mixed numbers follow the same
 * pattern (sections 3 and 5).
 */
import { E, gcd, lcm, R, rat, type Expr, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  distinctBugs,
  fractionResult,
  fractionValue,
  fracExpr,
  reducedExpr,
} from '../../src/lib.ts'
import type { MixedData } from '../frac-basics/generators.ts'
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

/**
 * Hints for a/b ± c/d: the denominators differ, the common one, then the
 * expanded fractions (only the one that changes when the other is already
 * over D).
 */
function unlikeHints(x: AddUnlikeData, t: Toolkit): Said[] {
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
function denOnlyFeedback(x: AddUnlikeData, t: Toolkit): Said {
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

// Subtracting, like denominators ----------------------------------------------------

export type SubLikeForm = 'diff' | 'from-one' | 'missing' | 'three'

/**
 * 'diff': a/n − b/n. 'from-one': 1 − b/n (a = n). 'missing': b/n + □ = a/n.
 * 'three': a/n − b/n − c/n. `c` is 0 except in 'three'.
 */
export interface SubLikeData {
  readonly form: SubLikeForm
  readonly a: number
  readonly b: number
  readonly c: number
  readonly n: number
}

interface SubLikeLevel extends LevelDef {
  readonly forms: readonly SubLikeForm[]
  /** Whether the result can be reduced; undefined: either. */
  readonly reducible?: boolean
  readonly maxDen: number
}

const SUB_LIKE_LEVELS: readonly SubLikeLevel[] = [
  {
    b: -1,
    forms: ['diff'],
    reducible: false,
    maxDen: 10,
    names: same(
      'Mit Bild, Ergebnis schon gekürzt',
      'Avec une image, résultat déjà simplifié',
      'Con un’immagine, risultato già semplificato',
      'With a picture, result already reduced',
      'Cun in maletg, resultat gia scursanì',
    ),
  },
  {
    b: -0.4,
    forms: ['diff'],
    reducible: true,
    maxDen: 12,
    names: same(
      'Ergebnis kürzen',
      'Simplifier le résultat',
      'Semplificare il risultato',
      'Result to reduce',
      'Scursanir il resultat',
    ),
  },
  {
    b: 0.2,
    forms: ['from-one', 'missing'],
    maxDen: 12,
    names: same(
      'Von 1 subtrahieren, fehlender Bruch',
      'Soustraire de 1, fraction manquante',
      'Sottrarre da 1, frazione mancante',
      'Subtracting from 1, missing fraction',
      'Subtrahar dad 1, fracziun che manca',
    ),
  },
  {
    b: 1,
    extended: true,
    forms: ['three'],
    maxDen: 20,
    names: same(
      'Drei Brüche, Nenner bis 20',
      'Trois fractions, dénominateurs jusqu’à 20',
      'Tre frazioni, denominatori fino a 20',
      'Three fractions, denominators up to 20',
      'Trais fracziuns, numnaders fin 20',
    ),
  },
]

/** Numerator of the result over n. */
const subLikeRest = (d: SubLikeData) => d.a - d.b - d.c

function subLikeFits(d: SubLikeData, level: SubLikeLevel): boolean {
  if (!level.forms.includes(d.form) || d.n < 2 || d.n > level.maxDen || d.b < 1) return false
  if (d.form === 'three' ? d.c < 1 : d.c !== 0) return false
  if (d.form === 'from-one' ? d.a !== d.n : d.a >= d.n) return false
  const r = subLikeRest(d)
  if (r < 1) return false
  // Not the same number twice, which turns the item into halving.
  if (d.form !== 'from-one' && d.b === r && d.c === 0) return false
  const reducible = gcd(r, d.n) > 1
  return level.reducible === undefined || reducible === level.reducible
}

function subLikeBars(n: number, a: number, b: number): FractionBarsScene | undefined {
  // Improper fractions (after exchanging a whole) do not fit one bar.
  if (n > 24 || a > n) return undefined
  return {
    type: 'fraction-bars',
    bars: [
      { parts: n, shaded: a, tone: 'a' },
      { parts: n, shaded: b, tone: 'b' },
      { parts: n, shaded: a - b, tone: 'c' },
    ],
  }
}

/**
 * b/n + □ = a/n as math, with a box for the missing fraction. The prompt's
 * `.spoken` message says it in words, so the spoken part stays empty.
 */
function missingSum(t: Toolkit, d: SubLikeData): Said {
  return {
    text: `$${t.latex(fracExpr(d.b, d.n))} + \\square = ${t.latex(fracExpr(d.a, d.n))}$`,
    spoken: '',
  }
}

/** The minuend of a subtraction item as math: a/n, or 1 for 'from-one'. */
const minuend = (d: SubLikeData): Expr => (d.form === 'from-one' ? E.num(1) : fracExpr(d.a, d.n))

function subLikeLhs(d: SubLikeData): Expr {
  const terms = [minuend(d), E.neg(fracExpr(d.b, d.n))]
  if (d.c > 0) terms.push(E.neg(fracExpr(d.c, d.n)))
  return E.add(...terms)
}

export const subLikeGenerator = defineGenerator({
  id: 'frac.sub.like.basic',
  skill: 'frac.sub.like',
  levels: SUB_LIKE_LEVELS,
  generate(level, rng): SubLikeData {
    const form = rng.pick(level.forms)
    for (let i = 0; i < 200; i++) {
      const n = rng.int(level.maxDen > 12 ? 6 : 3, level.maxDen)
      const a = form === 'from-one' ? n : rng.int(2, n - 1)
      const b = rng.int(1, a - 1)
      const c = form === 'three' ? rng.int(1, Math.max(1, a - b - 1)) : 0
      const data = { form, a, b, c, n }
      if (subLikeFits(data, level)) return data
    }
    return form === 'three'
      ? { form, a: 11, b: 3, c: 2, n: 12 }
      : form === 'from-one'
        ? { form, a: 8, b: 3, c: 0, n: 8 }
        : { form, a: 7, b: level.reducible ? 1 : 2, c: 0, n: 8 }
  },
  check: (d, level) => (subLikeFits(d, level) ? [] : ['does not fit the level']),
  answer: (d) => ({
    kind: 'fraction',
    value: rat(subLikeRest(d), d.n),
    reduced: true,
    mixed: 'allow',
  }),
  bugs: (d) =>
    d.form === 'missing'
      ? distinctBugs(fractionValue(subLikeRest(d), d.n), [
          { tag: 'frac.sub.like.added', answer: fractionValue(d.a + d.b, d.n) },
        ])
      : [],
  render(d, t) {
    if (d.form === 'missing') {
      return {
        ...t.say('frac.sub.like.prompt.missing', {
          eq: missingSum(t, d),
          f: fracExpr(d.b, d.n),
          g: fracExpr(d.a, d.n),
        }),
        input: { kind: 'fraction' },
      }
    }
    const scene: FractionBarsScene = {
      type: 'fraction-bars',
      bars: [{ parts: d.n, shaded: d.a, tone: 'a' }],
    }
    return {
      ...t.say('common.calculate', { expr: subLikeLhs(d) }),
      // The first level: a picture of what is there before taking away.
      ...(d.form === 'diff' && d.n <= 10 && gcd(subLikeRest(d), d.n) === 1
        ? { scenes: [scene] }
        : {}),
      input: { kind: 'fraction' },
    }
  },
  explain(d, t) {
    const r = subLikeRest(d)
    const steps: Step[] = []
    const lhs =
      d.form === 'missing' ? E.add(fracExpr(d.a, d.n), E.neg(fracExpr(d.b, d.n))) : subLikeLhs(d)
    if (d.form === 'from-one') {
      steps.push(
        t.say('frac.sub.like.step.whole', { n: d.n, eq: E.eq(E.num(1), fracExpr(d.n, d.n)) }),
      )
    }
    if (d.form === 'missing') {
      steps.push(
        t.say('frac.sub.like.step.missing', { f: fracExpr(d.b, d.n), g: fracExpr(d.a, d.n) }),
      )
    }
    const counted =
      d.form === 'three'
        ? E.add(fracExpr(d.a, d.n), E.neg(fracExpr(d.b, d.n)), E.neg(fracExpr(d.c, d.n)))
        : E.add(fracExpr(d.a, d.n), E.neg(fracExpr(d.b, d.n)))
    const scene = d.form === 'three' ? undefined : subLikeBars(d.n, d.a, d.b)
    steps.push({
      ...t.say('frac.sub.like.step.sub', { eq: E.eq(counted, fracExpr(r, d.n)) }),
      ...(scene ? { scene } : {}),
    })
    if (gcd(r, d.n) > 1) {
      const sub: ReduceData = { n: r, d: d.n }
      steps.push({
        ...t.say('frac.add.like.step.reduce', { eq: E.eq(fracExpr(r, d.n), reducedExpr(r, d.n)) }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: sub },
      })
    }
    steps.push(fractionResult(t, lhs, r, d.n))
    return steps
  },
  hints(d, t) {
    const count = t.say('frac.sub.like.hint.count', {
      expr: E.add(E.num(d.a), E.neg(E.num(d.b)), ...(d.c > 0 ? [E.neg(E.num(d.c))] : [])),
      n: d.n,
    })
    switch (d.form) {
      case 'from-one':
        return [
          t.say('frac.sub.like.hint.whole', { eq: E.eq(E.num(1), fracExpr(d.n, d.n)) }),
          count,
        ]
      case 'missing':
        return [
          t.say('frac.sub.like.hint.missing', { f: fracExpr(d.b, d.n), g: fracExpr(d.a, d.n) }),
          count,
        ]
      default:
        return [t.say('frac.sub.like.hint.same'), count]
    }
  },
  feedback: (tag, d, t) =>
    tag === 'frac.sub.like.added'
      ? t.say('frac.sub.like.feedback.added', {
          f: fracExpr(d.b, d.n),
          g: fracExpr(d.a, d.n),
          expr: E.add(fracExpr(d.a, d.n), E.neg(fracExpr(d.b, d.n))),
        })
      : undefined,
})

// Subtracting, unlike denominators --------------------------------------------------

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
    names: same(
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
    names: same(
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
    names: same(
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

// Mixed numbers -----------------------------------------------------------------------

/** w n/d, with 0 < n < d and n/d fully reduced. */
export interface MixedTerm {
  readonly w: number
  readonly n: number
  readonly d: number
}

/** x + y or x − y with mixed numbers; the result is above 1 and not whole. */
export interface AddSubMixedData {
  readonly op: 'add' | 'sub'
  readonly x: MixedTerm
  readonly y: MixedTerm
}

type MixedDens = 'same' | 'related' | 'unrelated'

interface AddSubMixedLevel extends LevelDef {
  readonly dens: MixedDens
  /** Carrying (adding) or exchanging (subtracting) a whole; undefined: either. */
  readonly regroup?: boolean
}

const ADDSUB_MIXED_LEVELS: readonly AddSubMixedLevel[] = [
  {
    b: -0.5,
    dens: 'same',
    regroup: false,
    names: same(
      'Gleiche Nenner, ohne Übertrag',
      'Mêmes dénominateurs, sans retenue',
      'Stessi denominatori, senza riporto',
      'Same denominators, no carrying',
      'Medems numnaders, senza transport',
    ),
  },
  {
    b: 0.1,
    dens: 'same',
    regroup: true,
    names: same(
      'Gleiche Nenner, ein Ganzes übertragen oder umtauschen',
      'Mêmes dénominateurs, reporter ou échanger un entier',
      'Stessi denominatori, riportare o cambiare un intero',
      'Same denominators, carrying or exchanging a whole',
      'Medems numnaders, transportar u barattar in entir',
    ),
  },
  {
    b: 0.7,
    dens: 'related',
    names: same(
      'Ein Nenner ist ein Vielfaches des anderen',
      'Un dénominateur est un multiple de l’autre',
      'Un denominatore è multiplo dell’altro',
      'One denominator is a multiple of the other',
      'In numnader è in multipel da l’auter',
    ),
  },
  {
    b: 1.4,
    extended: true,
    dens: 'unrelated',
    names: same(
      'Beide Brüche erweitern',
      'Amplifier les deux fractions',
      'Amplificare entrambe le frazioni',
      'Expanding both fractions',
      'Extender omaduas fracziuns',
    ),
  },
]

const termValue = (m: MixedTerm): Rational => rat(m.w * m.d + m.n, m.d)
const termExpr = (m: MixedTerm): Expr => E.mixed(m.w, m.n, m.d)

function mixedValue(x: AddSubMixedData): Rational {
  return x.op === 'add'
    ? R.add(termValue(x.x), termValue(x.y))
    : R.sub(termValue(x.x), termValue(x.y))
}

/** Whether the fractions need a carry (adding) or an exchange (subtracting). */
function regroups(x: AddSubMixedData): boolean {
  const f = rat(x.x.n, x.x.d)
  const g = rat(x.y.n, x.y.d)
  return x.op === 'add' ? R.compare(R.add(f, g), R.ONE) > 0 : R.compare(f, g) < 0
}

function densOf(b: number, d: number): MixedDens {
  if (b === d) return 'same'
  return lcm(b, d) === Math.max(b, d) ? 'related' : 'unrelated'
}

function addSubMixedFits(x: AddSubMixedData, level: AddSubMixedLevel): boolean {
  for (const m of [x.x, x.y]) {
    if (m.w < 1 || m.w > 9 || m.d < 2 || m.d > 12 || m.n < 1 || m.n >= m.d) return false
    if (gcd(m.n, m.d) !== 1) return false
  }
  if (densOf(x.x.d, x.y.d) !== level.dens || lcm(x.x.d, x.y.d) > 24) return false
  if (level.regroup !== undefined && regroups(x) !== level.regroup) return false
  const value = mixedValue(x)
  // A whole-number result cannot be typed into the mixed-number boxes.
  return R.compare(value, R.ONE) > 0 && !R.isInteger(value)
}

const SAME_DENS = [2, 3, 4, 5, 6, 8, 10, 12]
const RELATED_DENS: readonly (readonly [number, number])[] = [
  [2, 4],
  [2, 6],
  [2, 8],
  [3, 6],
  [3, 12],
  [4, 8],
  [4, 12],
  [5, 10],
  [6, 12],
]
const UNRELATED_DENS: readonly (readonly [number, number])[] = [
  [2, 3],
  [2, 5],
  [3, 4],
  [3, 5],
  [4, 6],
  [3, 8],
  [6, 8],
  [4, 10],
]

const MIXED_FALLBACK: readonly AddSubMixedData[] = [
  { op: 'add', x: { w: 2, n: 1, d: 5 }, y: { w: 1, n: 2, d: 5 } },
  { op: 'sub', x: { w: 3, n: 1, d: 4 }, y: { w: 1, n: 3, d: 4 } },
  { op: 'add', x: { w: 1, n: 3, d: 4 }, y: { w: 2, n: 1, d: 2 } },
  { op: 'sub', x: { w: 4, n: 1, d: 3 }, y: { w: 1, n: 3, d: 4 } },
]

export const addSubMixedGenerator = defineGenerator({
  id: 'frac.addsub.mixed.basic',
  skill: 'frac.addsub.mixed',
  levels: ADDSUB_MIXED_LEVELS,
  generate(level, rng): AddSubMixedData {
    const op = rng.chance(0.5) ? 'add' : 'sub'
    for (let i = 0; i < 300; i++) {
      const one = rng.pick(SAME_DENS)
      const [b, d] =
        level.dens === 'same'
          ? [one, one]
          : (rng.shuffle(rng.pick(level.dens === 'related' ? RELATED_DENS : UNRELATED_DENS)) as [
              number,
              number,
            ])
      const w1 = op === 'add' ? rng.int(1, 6) : rng.int(3, 9)
      const w2 = op === 'add' ? rng.int(1, 6) : rng.int(1, w1 - 1)
      const data: AddSubMixedData = {
        op,
        x: { w: w1, n: rng.pick(numerators(b)), d: b },
        y: { w: w2, n: rng.pick(numerators(d)), d },
      }
      if (addSubMixedFits(data, level)) return data
    }
    return MIXED_FALLBACK[ADDSUB_MIXED_LEVELS.indexOf(level)] ?? MIXED_FALLBACK[0]!
  },
  check: (x, level) => (addSubMixedFits(x, level) ? [] : ['does not fit the level']),
  answer: (x) => ({ kind: 'fraction', value: mixedValue(x), reduced: true, mixed: 'require' }),
  bugs(x) {
    const D = lcm(x.x.d, x.y.d)
    const n1 = (x.x.n * D) / x.x.d
    const n2 = (x.y.n * D) / x.y.d
    const correct = { kind: 'fraction' as const, value: mixedValue(x) }
    if (!regroups(x)) return []
    if (x.op === 'add') {
      const dropped = R.sub(mixedValue(x), R.ONE)
      return distinctBugs(correct, [
        { tag: 'frac.addsub.mixed.drop-carry', answer: { kind: 'fraction', value: dropped } },
      ])
    }
    const swapped = R.add(rat(x.x.w - x.y.w), rat(n2 - n1, D))
    return distinctBugs(correct, [
      {
        tag: 'frac.addsub.mixed.smaller-from-larger',
        answer: { kind: 'fraction', value: swapped },
      },
    ])
  },
  render: (x, t) => ({
    ...t.say('common.calculate', {
      expr:
        x.op === 'add' ? E.add(termExpr(x.x), termExpr(x.y)) : E.sub(termExpr(x.x), termExpr(x.y)),
    }),
    input: { kind: 'fraction', mixed: true },
  }),
  explain(x, t) {
    const D = lcm(x.x.d, x.y.d)
    const k1 = D / x.x.d
    const k2 = D / x.y.d
    const first: MixedTerm = { w: x.x.w, n: x.x.n * k1, d: D }
    const second: MixedTerm = { w: x.y.w, n: x.y.n * k2, d: D }
    const lhs =
      x.op === 'add' ? E.add(termExpr(x.x), termExpr(x.y)) : E.sub(termExpr(x.x), termExpr(x.y))
    const steps: Step[] = []
    if (x.x.d !== x.y.d) {
      steps.push({
        ...t.say('frac.addsub.mixed.step.common', { D }),
        uses: 'num.lcm',
        sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a: x.x.d, b: x.y.d } },
      })
      for (const [m, k, to] of [
        [x.x, k1, first],
        [x.y, k2, second],
      ] as const) {
        if (k === 1) continue
        const sub: ExpandData = { n: m.n, d: m.d, k, missing: 'num' }
        steps.push({
          ...t.say('frac.addsub.mixed.step.expand', { eq: E.eq(termExpr(m), termExpr(to)) }),
          uses: 'frac.expand',
          sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
        })
      }
    }
    let top = first
    if (x.op === 'sub' && first.n < second.n) {
      top = { w: first.w - 1, n: first.n + D, d: D }
      steps.push(
        t.say('frac.addsub.mixed.step.exchange', {
          small: fracExpr(first.n, D),
          large: fracExpr(second.n, D),
          one: E.eq(E.num(1), fracExpr(D, D)),
          eq: E.eq(termExpr(first), termExpr(top)),
        }),
      )
    }
    const add = x.op === 'add'
    let W = add ? top.w + second.w : top.w - second.w
    let s = add ? top.n + second.n : top.n - second.n
    steps.push(
      t.say('frac.addsub.mixed.step.wholes', {
        eq: E.eq(
          add ? E.add(E.num(top.w), E.num(second.w)) : E.sub(E.num(top.w), E.num(second.w)),
          E.num(W),
        ),
      }),
    )
    const fractions = E.eq(
      add
        ? E.add(fracExpr(top.n, D), fracExpr(second.n, D))
        : E.sub(fracExpr(top.n, D), fracExpr(second.n, D)),
      fracExpr(s, D),
    )
    if (add) {
      const like: AddLikeData = { a: top.n, b: second.n, n: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.fractions', { eq: fractions }),
        uses: 'frac.add.like',
        sub: { skill: 'frac.add.like', generator: 'frac.add.like.basic', data: like },
      })
    } else {
      const like: SubLikeData = { form: 'diff', a: top.n, b: second.n, c: 0, n: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.fractions', { eq: fractions }),
        uses: 'frac.sub.like',
        sub: { skill: 'frac.sub.like', generator: 'frac.sub.like.basic', data: like },
      })
    }
    if (s > D) {
      const sub: MixedData = { form: 'to-mixed', n: s, b: D, picture: false, person: null }
      steps.push({
        ...t.say('frac.addsub.mixed.step.carry', {
          f: fracExpr(s, D),
          eq: E.eq(fracExpr(s, D), E.mixed(1, s - D, D)),
          total: E.eq(E.add(E.num(W), E.mixed(1, s - D, D)), E.mixed(W + 1, s - D, D)),
        }),
        uses: 'frac.mixed',
        sub: { skill: 'frac.mixed', generator: 'frac.mixed.basic', data: sub },
      })
      W += 1
      s -= D
    } else {
      steps.push(
        t.say('frac.addsub.mixed.step.together', {
          eq: E.eq(E.add(E.num(W), fracExpr(s, D)), E.mixed(W, s, D)),
        }),
      )
    }
    const g = gcd(s, D)
    if (g > 1) {
      const reduce: ReduceData = { n: s, d: D }
      steps.push({
        ...t.say('frac.addsub.mixed.step.reduce', {
          eq: E.eq(E.mixed(W, s, D), E.mixed(W, s / g, D / g)),
        }),
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: reduce },
      })
    }
    steps.push(t.say('common.result', { result: E.eq(lhs, E.mixedExpr(mixedValue(x))) }))
    return steps
  },
  hints(x, t) {
    const D = lcm(x.x.d, x.y.d)
    const hints: Said[] = []
    if (x.x.d !== x.y.d) hints.push(t.say('frac.add.unlike.hint.common', { D }))
    hints.push(t.say('frac.addsub.mixed.hint.parts'))
    if (regroups(x)) {
      hints.push(
        x.op === 'add'
          ? t.say('frac.addsub.mixed.hint.carry')
          : t.say('frac.addsub.mixed.hint.exchange', { one: E.eq(E.num(1), fracExpr(D, D)) }),
      )
    }
    return hints
  },
  feedback(tag, x, t) {
    const D = lcm(x.x.d, x.y.d)
    const n1 = (x.x.n * D) / x.x.d
    const n2 = (x.y.n * D) / x.y.d
    if (tag === 'frac.addsub.mixed.drop-carry') {
      const s = n1 + n2
      return t.say('frac.addsub.mixed.feedback.drop-carry', {
        f: fracExpr(s, D),
        eq: E.eq(fracExpr(s, D), E.mixed(1, s - D, D)),
      })
    }
    if (tag === 'frac.addsub.mixed.smaller-from-larger') {
      return t.say('frac.addsub.mixed.feedback.smaller-from-larger', {
        expr: E.sub(fracExpr(n1, D), fracExpr(n2, D)),
        small: fracExpr(n1, D),
        large: fracExpr(n2, D),
        one: E.eq(E.num(1), fracExpr(D, D)),
      })
    }
    return undefined
  },
})
