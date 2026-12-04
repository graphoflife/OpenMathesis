/**
 * Expanding and reducing fractions (theory.md). Expanding asks for the missing
 * part of an equivalent fraction (3/4 = □/20), because "expand 3/4 by 5" would
 * accept 3/4 itself as an answer of equal value.
 */
import { E, gcd, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr, numberValue } from '../../src/lib.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

type Bar = FractionBarsScene['bars'][number]

/** n/d as bars of d parts: one full bar per whole, then the rest. */
function barsOf(n: number, d: number, tone: Bar['tone']): Bar[] {
  const bars: Bar[] = []
  for (let left = n; left > 0; left -= d) bars.push({ parts: d, shaded: Math.min(left, d), tone })
  return bars.length > 0 ? bars : [{ parts: d, shaded: 0, tone }]
}

/** Bars for a/b and its equivalent c/d, when small enough to draw. */
export function equivalentBars(
  a: number,
  b: number,
  c: number,
  d: number,
): FractionBarsScene | undefined {
  if (Math.max(b, d) > 60 || a > 3 * b) return undefined
  return { type: 'fraction-bars', bars: [...barsOf(a, b, 'a'), ...barsOf(c, d, 'b')] }
}

/** A proper, reduced fraction n/d with the denominator from the list. */
function properFraction(rng: Rng, dens: readonly number[]): { n: number; d: number } {
  const d = rng.pick(dens)
  const options: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1) options.push(n)
  return { n: rng.pick(options), d }
}

// Expanding ---------------------------------------------------------------------------

export interface ExpandData {
  readonly n: number
  readonly d: number
  /** Expansion factor. */
  readonly k: number
  readonly missing: 'num' | 'den'
}

interface ExpandLevel extends LevelDef {
  readonly dens: readonly number[]
  readonly maxK: number
  readonly missing: 'num' | 'either'
  /** Expand to hundredths: k = 100 / d. */
  readonly hundredths?: boolean
}

const EXPAND_LEVELS: readonly ExpandLevel[] = [
  {
    b: -1.2,
    dens: [2, 3, 4, 5, 10],
    maxK: 5,
    missing: 'num',
    names: same(
      'Zähler ergänzen, Faktor bis 5',
      'Compléter le numérateur, facteur jusqu’à 5',
      'Completare il numeratore, fattore fino a 5',
      'Missing numerator, factor up to 5',
      'Cumplettar il dumbrader, factur fin 5',
    ),
  },
  {
    b: -0.4,
    dens: [2, 3, 4, 5, 6, 8, 10],
    maxK: 10,
    missing: 'either',
    names: same(
      'Zähler oder Nenner ergänzen',
      'Compléter le numérateur ou le dénominateur',
      'Completare il numeratore o il denominatore',
      'Missing numerator or denominator',
      'Cumplettar il dumbrader u il numnader',
    ),
  },
  {
    b: 0.3,
    dens: [2, 4, 5, 10, 20, 25, 50],
    maxK: 50,
    missing: 'num',
    hundredths: true,
    names: same(
      'Auf Hundertstel erweitern',
      'Amplifier en centièmes',
      'Amplificare in centesimi',
      'Expanding to hundredths',
      'Extender a tschientavels',
    ),
  },
  {
    b: 1,
    dens: [3, 6, 7, 8, 9, 11, 12],
    maxK: 10,
    missing: 'either',
    names: same(
      'Nenner bis 12, Faktor bis 10',
      'Dénominateurs jusqu’à 12, facteur jusqu’à 10',
      'Denominatori fino a 12, fattore fino a 10',
      'Denominators up to 12, factor up to 10',
      'Numnaders fin 12, factur fin 10',
    ),
  },
]

/** The equation with a box for the missing part, as rich text and spoken. */
function expandEquation(data: ExpandData, t: Toolkit): Said {
  const top = data.missing === 'num' ? '\\square' : t.latex(E.num(data.n * data.k))
  const bottom = data.missing === 'den' ? '\\square' : t.latex(E.num(data.d * data.k))
  return {
    text: `$${t.latex(fracExpr(data.n, data.d))} = \\frac{${top}}{${bottom}}$`,
    spoken: t.speak(fracExpr(data.n, data.d)),
  }
}

export const expandGenerator = defineGenerator({
  id: 'frac.expand.basic',
  skill: 'frac.expand',
  levels: EXPAND_LEVELS,
  generate(level, rng): ExpandData {
    const { n, d } = properFraction(rng, level.dens)
    const k = level.hundredths ? 100 / d : rng.int(2, level.maxK)
    const missing = level.missing === 'num' ? 'num' : rng.chance(0.5) ? 'num' : 'den'
    return { n, d, k, missing }
  },
  check(data, level) {
    const problems: string[] = []
    if (!level.dens.includes(data.d)) problems.push('denominator not in the level')
    if (data.n < 1 || data.n >= data.d || gcd(data.n, data.d) !== 1)
      problems.push('fraction must be proper and reduced')
    if (data.k < 2 || data.k > level.maxK) problems.push('factor out of range')
    if (level.hundredths && data.d * data.k !== 100) problems.push('must expand to hundredths')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.missing === 'num' ? d.n * d.k : d.d * d.k) }),
  bugs(d) {
    const N = d.d * d.k
    const M = d.n * d.k
    const correct = numberValue(d.missing === 'num' ? M : N)
    return d.missing === 'num'
      ? distinctBugs(correct, [
          { tag: 'frac.expand.den-only', answer: numberValue(d.n) },
          { tag: 'frac.expand.additive', answer: numberValue(d.n + (N - d.d)) },
        ])
      : distinctBugs(correct, [
          { tag: 'frac.expand.den-only', answer: numberValue(d.d) },
          { tag: 'frac.expand.additive', answer: numberValue(d.d + (M - d.n)) },
        ])
  },
  render(d, t) {
    const eq = expandEquation(d, t)
    const key = d.missing === 'num' ? 'frac.expand.prompt.num' : 'frac.expand.prompt.den'
    return {
      ...t.say(key, { eq, f: fracExpr(d.n, d.d), N: d.d * d.k, M: d.n * d.k }),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const N = d.d * d.k
    const M = d.n * d.k
    const factor =
      d.missing === 'num'
        ? t.say('frac.expand.step.factor', {
            from: d.d,
            to: N,
            k: d.k,
            eq: E.eq(E.mul(E.num(d.d), E.num(d.k)), E.num(N)),
          })
        : t.say('frac.expand.step.factor', {
            from: d.n,
            to: M,
            k: d.k,
            eq: E.eq(E.mul(E.num(d.n), E.num(d.k)), E.num(M)),
          })
    const scene = equivalentBars(d.n, d.d, M, N)
    return [
      factor,
      {
        ...t.say('frac.expand.step.multiply', {
          k: d.k,
          eq: E.eq(
            E.frac(E.mul(E.num(d.n), E.num(d.k)), E.mul(E.num(d.d), E.num(d.k))),
            fracExpr(M, N),
          ),
        }),
        ...(scene ? { scene } : {}),
      },
      t.say('common.result', { result: E.eq(fracExpr(d.n, d.d), fracExpr(M, N)) }),
    ]
  },
  hints(d, t) {
    return [
      t.say('frac.expand.hint.same'),
      d.missing === 'num'
        ? t.say('frac.expand.hint.factor', { from: d.d, to: d.d * d.k })
        : t.say('frac.expand.hint.factor', { from: d.n, to: d.n * d.k }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.expand.den-only') return t.say('frac.expand.feedback.den-only')
    if (tag === 'frac.expand.additive') {
      return d.missing === 'num'
        ? t.say('frac.expand.feedback.additive', { from: d.d, to: d.d * d.k })
        : t.say('frac.expand.feedback.additive', { from: d.n, to: d.n * d.k })
    }
    return undefined
  },
})

// Reducing ----------------------------------------------------------------------------

export interface ReduceData {
  /** The fraction to reduce, n/d (not in lowest terms). */
  readonly n: number
  readonly d: number
}

interface ReduceLevel extends LevelDef {
  readonly dens: readonly number[]
  readonly factors: readonly number[]
  readonly max: number
}

const REDUCE_LEVELS: readonly ReduceLevel[] = [
  {
    b: -1,
    dens: [2, 3, 4, 5],
    factors: [2, 3, 4, 5],
    max: 25,
    names: same(
      'Kleine Zahlen, ein Faktor bis 5',
      'Petits nombres, facteur jusqu’à 5',
      'Numeri piccoli, fattore fino a 5',
      'Small numbers, factor up to 5',
      'Dumbers pitschens, factur fin 5',
    ),
  },
  {
    b: -0.2,
    dens: [2, 3, 4, 5, 6, 8, 10],
    factors: [2, 3, 5, 7],
    max: 70,
    names: same(
      'Mit einer Primzahl kürzen',
      'Simplifier par un nombre premier',
      'Semplificare per un numero primo',
      'Reducing by a prime',
      'Scursanir tras in dumber primar',
    ),
  },
  {
    b: 0.6,
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    factors: [4, 6, 8, 9, 10, 12],
    max: 100,
    names: same(
      'Vollständig kürzen',
      'Simplifier complètement',
      'Semplificare completamente',
      'Reducing fully',
      'Scursanir dal tuttafatg',
    ),
  },
  {
    b: 1.3,
    dens: [5, 6, 7, 8, 9, 10, 11, 12],
    factors: [6, 8, 9, 12, 14, 15],
    max: 150,
    names: same(
      'Grössere Zahlen',
      'Nombres plus grands',
      'Numeri più grandi',
      'Larger numbers',
      'Dumbers pli gronds',
    ),
  },
]

/** a and b two-digit with exactly one common digit: that digit struck once from each. */
function cancelDigits(a: number, b: number): { n: number; d: number } | undefined {
  const sa = String(a)
  const sb = String(b)
  if (sa.length !== 2 || sb.length !== 2) return undefined
  const common = [...new Set(sa)].filter((c) => sb.includes(c))
  if (common.length !== 1) return undefined
  const digit = common[0]!
  const n = Number(sa.replace(digit, ''))
  const d = Number(sb.replace(digit, ''))
  return d > 0 && n > 0 ? { n, d } : undefined
}

export const reduceGenerator = defineGenerator({
  id: 'frac.reduce.basic',
  skill: 'frac.reduce',
  levels: REDUCE_LEVELS,
  generate(level, rng): ReduceData {
    for (let i = 0; i < 50; i++) {
      const { n, d } = properFraction(rng, level.dens)
      const k = rng.pick(level.factors)
      if (d * k <= level.max) return { n: n * k, d: d * k }
    }
    return { n: 6, d: 8 }
  },
  check(data, level) {
    const problems: string[] = []
    const g = gcd(data.n, data.d)
    if (g < 2) problems.push('fraction must be reducible')
    if (data.n >= data.d) problems.push('fraction must be proper')
    if (data.d > level.max) problems.push('denominator too large')
    return problems
  },
  answer: (d) => ({ kind: 'fraction', value: rat(d.n, d.d), reduced: true, mixed: 'forbid' }),
  bugs(d) {
    const g = gcd(d.n, d.d)
    const cancelled = cancelDigits(d.n, d.d)
    return distinctBugs(fractionValue(d.n, d.d), [
      { tag: 'frac.reduce.one-part-only', answer: fractionValue(d.n / g, d.d) },
      { tag: 'frac.reduce.one-part-only', answer: fractionValue(d.n, d.d / g) },
      cancelled
        ? { tag: 'frac.reduce.cancel-digits', answer: fractionValue(cancelled.n, cancelled.d) }
        : undefined,
    ])
  },
  render: (d, t) => ({
    ...t.say('frac.reduce.prompt', { f: fracExpr(d.n, d.d) }),
    input: { kind: 'fraction' },
  }),
  explain(d, t) {
    const g = gcd(d.n, d.d)
    const p = d.n / g
    const q = d.d / g
    const scene = equivalentBars(d.n, d.d, p, q)
    return [
      {
        ...t.say('frac.reduce.step.gcd', { n: d.n, d: d.d, g }),
        uses: 'num.gcd',
        sub: { skill: 'num.gcd', generator: 'num.gcd.basic', data: { a: d.n, b: d.d } },
      },
      {
        ...t.say('frac.reduce.step.divide', {
          g,
          eq: E.eq(
            E.frac(E.divide(E.num(d.n), E.num(g)), E.divide(E.num(d.d), E.num(g))),
            fracExpr(p, q),
          ),
        }),
        ...(scene ? { scene } : {}),
      },
      t.say('common.result', { result: E.eq(fracExpr(d.n, d.d), fracExpr(p, q)) }),
    ]
  },
  hints(d, t) {
    return [
      t.say('frac.reduce.hint.divide'),
      t.say('frac.reduce.hint.gcd', { n: d.n, d: d.d, g: gcd(d.n, d.d) }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.reduce.one-part-only') return t.say('frac.reduce.feedback.one-part-only')
    if (tag === 'frac.reduce.cancel-digits')
      return t.say('frac.reduce.feedback.cancel-digits', { n: d.n, d: d.d })
    return undefined
  },
})
