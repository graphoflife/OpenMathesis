/**
 * Subtracting fractions with like denominators (`frac.sub.like`): L1 with a picture, result already
 * reduced; L2 result to reduce; L3 subtracting from 1, missing fraction; L4 three fractions,
 * denominators up to 20 (extended).
 */
import { E, gcd, rat, type Expr } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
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
import type { ReduceData } from '../frac-equivalent/generators.ts'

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
    names: localized(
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
    names: localized(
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
    names: localized(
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
    names: localized(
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
