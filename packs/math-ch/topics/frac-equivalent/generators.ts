/**
 * Expanding, reducing and comparing fractions (theory.md). Expanding asks for
 * the missing part of an equivalent fraction (3/4 = □/20), because "expand 3/4
 * by 5" would accept 3/4 itself as an answer of equal value. Comparing is a
 * choice: the true relation, the larger or the largest fraction.
 */
import { E, gcd, lcm, rat, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type FractionBarsScene,
  type LevelDef,
  type Said,
  type Step,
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

// Comparing ---------------------------------------------------------------------------

export interface Frac {
  readonly n: number
  readonly d: number
}

export type CompareMethod = 'den' | 'num' | 'common' | 'benchmark'

/**
 * Two or three fractions to compare. 'relation' asks which of a < b, a = b,
 * a > b is true; 'larger' which of two is larger; 'largest' which of three is
 * the largest. `method` is the way the explanation takes (theory.md section 5).
 */
export interface CompareData {
  readonly form: 'relation' | 'larger' | 'largest'
  readonly fractions: readonly Frac[]
  readonly method: CompareMethod
}

type CompareStage = 'same' | 'related' | 'unrelated' | 'mixed'

interface CompareLevel extends LevelDef {
  readonly stage: CompareStage
}

const COMPARE_LEVELS: readonly CompareLevel[] = [
  {
    b: -1,
    stage: 'same',
    names: same(
      'Gleicher Nenner oder gleicher Zähler',
      'Même dénominateur ou même numérateur',
      'Stesso denominatore o stesso numeratore',
      'Same denominator or same numerator',
      'Medem numnader u medem dumbrader',
    ),
  },
  {
    b: -0.3,
    stage: 'related',
    names: same(
      'Ein Nenner ist ein Vielfaches des anderen',
      'Un dénominateur est un multiple de l’autre',
      'Un denominatore è un multiplo dell’altro',
      'One denominator is a multiple of the other',
      'In numnader è in multipel da l’auter',
    ),
  },
  {
    b: 0.4,
    stage: 'unrelated',
    names: same(
      'Gemeinsamen Nenner suchen',
      'Chercher un dénominateur commun',
      'Cercare un denominatore comune',
      'Finding a common denominator',
      'Tschertgar in numnader cuminaivel',
    ),
  },
  {
    b: 1.1,
    stage: 'mixed',
    extended: true,
    names: same(
      'Mit einem Halb vergleichen, gleichwertige Brüche, drei Brüche',
      'Comparer avec un demi, fractions équivalentes, trois fractions',
      'Confrontare con un mezzo, frazioni equivalenti, tre frazioni',
      'Comparing with a half, equivalent fractions, three fractions',
      'Cumparegliar cun in mez, fracziuns equivalentas, trais fracziuns',
    ),
  },
]

/** Pairs of denominators where one is a multiple of the other. */
const RELATED_DENS: readonly (readonly [number, number])[] = [
  [2, 4],
  [2, 6],
  [2, 8],
  [2, 10],
  [3, 6],
  [3, 9],
  [3, 12],
  [4, 8],
  [4, 12],
  [5, 10],
  [6, 12],
]

const sign = (x: number) => (x < 0 ? -1 : x > 0 ? 1 : 0)
/** −1, 0 or 1: how x compares with y, exactly. */
const cmp = (x: Frac, y: Frac) => sign(x.n * y.d - y.n * x.d)
const RELS = ['lt', 'eq', 'gt'] as const
export type Rel = (typeof RELS)[number]
const relOf = (s: number): Rel => RELS[s + 1]!
const TONES = ['a', 'b', 'c'] as const

/** A proper, reduced fraction with this denominator whose numerator passes `filter`. */
function fractionWith(rng: Rng, d: number, filter: (n: number) => boolean = () => true): Frac {
  const options: number[] = []
  for (let n = 1; n < d; n++) if (gcd(n, d) === 1 && filter(n)) options.push(n)
  return { n: rng.pick(options), d }
}

function pairItem(rng: Rng, stage: CompareStage): CompareData {
  const form = rng.chance(0.5) ? 'relation' : 'larger'
  if (stage === 'same') {
    if (rng.chance(0.5)) {
      const d = rng.pick([3, 4, 5, 6, 8, 10])
      const numerators = Array.from({ length: d - 1 }, (_, i) => i + 1)
      const [a, c] = rng.sample(numerators, 2) as [number, number]
      return {
        form,
        fractions: [
          { n: a, d },
          { n: c, d },
        ],
        method: 'den',
      }
    }
    const n = rng.pick([1, 2, 3])
    const dens = [2, 3, 4, 5, 6, 8, 10].filter((d) => d > n)
    const [b, d] = rng.sample(dens, 2) as [number, number]
    return {
      form,
      fractions: [
        { n, d: b },
        { n, d },
      ],
      method: 'num',
    }
  }
  if (stage === 'related') {
    const [b, d] = rng.shuffle(rng.pick(RELATED_DENS)) as [number, number]
    for (let i = 0; i < 100; i++) {
      const x = fractionWith(rng, b)
      const y = fractionWith(rng, d)
      if (cmp(x, y) !== 0 && x.n !== y.n) return { form, fractions: [x, y], method: 'common' }
    }
    return {
      form,
      fractions: [
        { n: 1, d: 2 },
        { n: 3, d: 4 },
      ],
      method: 'common',
    }
  }
  const dens = [2, 3, 4, 5, 6, 8, 10]
  for (let i = 0; i < 100; i++) {
    const [b, d] = rng.sample(dens, 2) as [number, number]
    if (b % d === 0 || d % b === 0) continue
    const x = fractionWith(rng, b)
    const y = fractionWith(rng, d)
    if (x.n !== y.n) return { form, fractions: [x, y], method: 'common' }
  }
  return {
    form,
    fractions: [
      { n: 2, d: 3 },
      { n: 3, d: 4 },
    ],
    method: 'common',
  }
}

function extendedItem(rng: Rng): CompareData {
  const kind = rng.pick(['benchmark', 'equal', 'three'] as const)
  if (kind === 'benchmark') {
    // Even denominators, so that a half is a whole number of parts.
    const evens = [6, 8, 10, 12, 14, 16]
    let [b, d] = rng.sample(evens, 2) as [number, number]
    while (b % d === 0 || d % b === 0) [b, d] = rng.sample(evens, 2) as [number, number]
    const below = fractionWith(rng, b, (n) => 2 * n < b)
    const above = fractionWith(rng, d, (n) => 2 * n > d)
    const fractions = rng.chance(0.5) ? [below, above] : [above, below]
    return { form: rng.chance(0.5) ? 'relation' : 'larger', fractions, method: 'benchmark' }
  }
  if (kind === 'equal') {
    const q = rng.pick([2, 3, 4, 5])
    const p = fractionWith(rng, q).n
    const factors = [2, 3, 4, 5, 6].filter((k) => q * k <= 24)
    const [k1, k2] = rng.sample(factors, 2) as [number, number]
    return {
      form: 'relation',
      fractions: [
        { n: p * k1, d: q * k1 },
        { n: p * k2, d: q * k2 },
      ],
      method: 'common',
    }
  }
  for (;;) {
    const fractions = rng.sample([2, 3, 4, 6, 8, 12], 3).map((d) => fractionWith(rng, d))
    if (new Set(fractions.map((f) => f.n * (24 / f.d))).size === 3)
      return { form: 'largest', fractions, method: 'common' }
  }
}

/** Index of the largest fraction. */
function largestIndex(fs: readonly Frac[]): number {
  let best = 0
  fs.forEach((f, i) => {
    if (cmp(f, fs[best]!) > 0) best = i
  })
  return best
}

/** What larger-den-larger picks: the fraction with the largest denominator, if only one has it. */
function largestDenIndex(fs: readonly Frac[]): number | undefined {
  const max = Math.max(...fs.map((f) => f.d))
  const at = fs.flatMap((f, i) => (f.d === max ? [i] : []))
  return at.length === 1 ? at[0] : undefined
}

const SYMBOL: Readonly<Record<Rel, string>> = { lt: '<', eq: '=', gt: '>' }

/** "x < y" as one piece of math, spoken in words. */
export function relation(t: Toolkit, x: Expr, rel: Rel, y: Expr): Said {
  return {
    text: `$${t.latex(x)} ${SYMBOL[rel]} ${t.latex(y)}$`,
    spoken: t.say('frac.compare.relation', { a: x, rel, b: y }).spoken,
  }
}

const fx = (f: Frac) => fracExpr(f.n, f.d)
const commonDen = (fs: readonly Frac[]) => fs.reduce((m, f) => lcm(m, f.d), 1)

export const compareGenerator = defineGenerator({
  id: 'frac.compare.basic',
  skill: 'frac.compare',
  levels: COMPARE_LEVELS,
  generate: (level, rng): CompareData =>
    level.stage === 'mixed' ? extendedItem(rng) : pairItem(rng, level.stage),
  check(data, level) {
    const problems: string[] = []
    const fs = data.fractions
    if (fs.some((f) => f.n < 1 || f.n >= f.d)) problems.push('fractions must be proper')
    if ((data.form === 'largest') !== (fs.length === 3))
      problems.push('three fractions for largest')
    if (data.form !== 'relation' && fs.some((f, i) => fs.some((g, j) => i < j && cmp(f, g) === 0)))
      problems.push('values must differ')
    const [x, y] = fs as [Frac, Frac]
    switch (level.stage) {
      case 'same':
        if (data.method === 'den' ? x.d !== y.d : x.n !== y.n || x.d === y.d)
          problems.push('same denominator or same numerator')
        break
      case 'related':
        if (x.d % y.d !== 0 && y.d % x.d !== 0) problems.push('related denominators')
        if (x.d === y.d || cmp(x, y) === 0) problems.push('different denominators and values')
        break
      case 'unrelated':
        if (x.d % y.d === 0 || y.d % x.d === 0) problems.push('unrelated denominators')
        break
      case 'mixed':
        if (data.method === 'benchmark' && (2 * x.n - x.d) * (2 * y.n - y.d) >= 0)
          problems.push('one fraction below and one above a half')
        break
    }
    return problems
  },
  answer(data) {
    const fs = data.fractions
    if (data.form === 'relation')
      return { kind: 'choice', count: 3, correct: cmp(fs[0]!, fs[1]!) + 1 }
    return { kind: 'choice', count: fs.length, correct: largestIndex(fs) }
  },
  bugs(data) {
    const fs = data.fractions
    const tag = 'frac.compare.larger-den-larger'
    if (data.form === 'relation') {
      const [x, y] = fs as [Frac, Frac]
      const wrong = sign(x.d - y.d) + 1
      return x.d === y.d || wrong === cmp(x, y) + 1
        ? []
        : [{ tag, answer: { kind: 'choice', index: wrong } }]
    }
    const wrong = largestDenIndex(fs)
    return wrong === undefined || wrong === largestIndex(fs)
      ? []
      : [{ tag, answer: { kind: 'choice', index: wrong } }]
  },
  render(data, t) {
    const fs = data.fractions
    if (data.form === 'relation') {
      const [x, y] = fs.map(fx) as [Expr, Expr]
      return {
        ...t.say('frac.compare.prompt.relation', { f: x, g: y }),
        input: { kind: 'choice', options: RELS.map((r) => relation(t, x, r, y).text) },
      }
    }
    const options = fs.map((f) => t.math(fx(f)))
    if (data.form === 'largest')
      return { ...t.say('frac.compare.prompt.largest'), input: { kind: 'choice', options } }
    return {
      ...t.say('frac.compare.prompt.larger', { f: fx(fs[0]!), g: fx(fs[1]!) }),
      input: { kind: 'choice', options },
    }
  },
  explain(data, t) {
    const fs = data.fractions
    const steps: Step[] = []
    const bars: FractionBarsScene = {
      type: 'fraction-bars',
      bars: fs.map((f, i) => ({ parts: f.d, shaded: f.n, tone: TONES[i] })),
    }
    // What the last step lists for three fractions: the expanded ones.
    let shown: readonly Expr[] = fs.map(fx)
    const [x, y] = fs as [Frac, Frac]
    switch (data.method) {
      case 'den':
        steps.push({ ...t.say('frac.compare.step.same-den', { d: x.d }), scene: bars })
        steps.push(
          t.say('frac.compare.step.numerators', {
            rel: relation(t, E.num(x.n), relOf(cmp(x, y)), E.num(y.n)),
          }),
        )
        break
      case 'num':
        steps.push({ ...t.say('frac.compare.step.same-num', { a: x.n }), scene: bars })
        steps.push(
          t.say('frac.compare.step.unit', {
            rel: relation(t, fracExpr(1, x.d), relOf(sign(y.d - x.d)), fracExpr(1, y.d)),
          }),
        )
        break
      case 'benchmark':
        steps.push({ ...t.say('frac.compare.step.half'), scene: bars })
        for (const f of fs) {
          const key =
            2 * f.n < f.d ? 'frac.compare.step.below-half' : 'frac.compare.step.above-half'
          steps.push(t.say(key, { f: fx(f), h: f.d / 2, b: f.d, a: f.n }))
        }
        break
      case 'common': {
        const N = commonDen(fs)
        const common = t.say('frac.compare.step.common', { N })
        steps.push(
          fs.length === 2
            ? {
                ...common,
                uses: 'num.lcm',
                sub: { skill: 'num.lcm', generator: 'num.lcm.basic', data: { a: x.d, b: y.d } },
              }
            : { ...common, uses: 'num.lcm' },
        )
        for (const f of fs) {
          const k = N / f.d
          if (k === 1) continue
          const sub: ExpandData = { n: f.n, d: f.d, k, missing: 'num' }
          steps.push({
            ...t.say('frac.compare.step.expand', { eq: E.eq(fx(f), fracExpr(f.n * k, N)) }),
            uses: 'frac.expand',
            sub: { skill: 'frac.expand', generator: 'frac.expand.basic', data: sub },
          })
        }
        const nums = fs.map((f) => f.n * (N / f.d))
        shown = nums.map((n) => fracExpr(n, N))
        if (fs.length === 2) {
          steps.push({
            ...t.say('frac.compare.step.numerators', {
              rel: relation(t, E.num(nums[0]!), relOf(cmp(x, y)), E.num(nums[1]!)),
            }),
            ...(N <= 60
              ? {
                  scene: {
                    type: 'fraction-bars',
                    bars: nums.map((n, i) => ({ parts: N, shaded: n, tone: TONES[i] })),
                  },
                }
              : {}),
          })
        }
        break
      }
    }
    if (data.form === 'largest') {
      steps.push(
        t.say('frac.compare.step.largest', {
          list: {
            text: shown.map((e) => t.math(e)).join(', '),
            spoken: shown.map((e) => t.speak(e)).join(', '),
          },
          f: fx(fs[largestIndex(fs)]!),
        }),
      )
      return steps
    }
    const rel = relation(t, fx(x), relOf(cmp(x, y)), fx(y))
    steps.push(
      data.form === 'relation'
        ? t.say('frac.compare.step.result', { rel })
        : t.say('frac.compare.step.larger', { rel, f: fx(cmp(x, y) > 0 ? x : y) }),
    )
    return steps
  },
  hints(data, t) {
    const [x, y] = data.fractions as [Frac, Frac]
    switch (data.method) {
      case 'den':
        return [
          t.say('frac.compare.hint.same-den'),
          t.say('frac.compare.hint.numerators', { a: x.n, c: y.n }),
        ]
      case 'num':
        return [t.say('frac.compare.hint.same-num'), t.say('frac.compare.hint.pieces')]
      case 'benchmark':
        return [
          t.say('frac.compare.hint.half'),
          t.say('frac.compare.hint.halves', { f: fx(x), h: x.d / 2, b: x.d }),
        ]
      case 'common':
        return [
          t.say('frac.compare.hint.common'),
          t.say('frac.compare.hint.common-den', { N: commonDen(data.fractions) }),
        ]
    }
  },
  feedback(tag, _data, t) {
    if (tag === 'frac.compare.larger-den-larger')
      return t.say('frac.compare.feedback.larger-den-larger')
    return undefined
  },
})
