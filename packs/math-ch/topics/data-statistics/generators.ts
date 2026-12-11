/**
 * Mean, median and range (theory.md).
 *
 * - data.mean.basic: evening out towers (column chart, whole mean); a list of 5–8 values with a mean
 *   of at most one decimal; values in a table or chart with zeros; a missing value from the mean;
 *   extended: decimals (jumps in m, times in s) and the mean of two groups combined.
 * - data.median.basic: median of a sorted odd list; of an unsorted odd list; of an even list (halfway
 *   between the two middle values); the range; which changes more after an outlier, mean or median
 *   (choice).
 *
 * Values are stored as whole numbers on a grid of 10^-dp (3.25 m with dp 2 is 325), so every sum and
 * mean is exact. Means are built to end after at most two decimals (one at L2–L3).
 */
import { E, R, rat, type Rational, type Rng } from '@openmathesis/core'
import {
  type BugDef,
  type ChartScene,
  defineGenerator,
  distinctBugs,
  type InputSpec,
  type LevelDef,
  localized,
  numberValue,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'

// Contexts ------------------------------------------------------------------------------

/** Situations of theory.md section 7. */
export type Ctx =
  | 'towers'
  | 'goals'
  | 'rain'
  | 'reading'
  | 'apples'
  | 'sunflowers'
  | 'points'
  | 'jump'
  | 'sprint'
  | 'temp'

type Category = 'letter' | 'day' | 'numbered'

interface CtxDef {
  readonly category: Category
  /** Unit key under data.statistics.unit (none for counts). */
  readonly unit?: 'cubes' | 'mm' | 'min' | 'cm' | 'm' | 's' | 'deg'
}

const CTX: Readonly<Record<Ctx, CtxDef>> = {
  towers: { category: 'letter', unit: 'cubes' },
  goals: { category: 'numbered' },
  rain: { category: 'day', unit: 'mm' },
  reading: { category: 'day', unit: 'min' },
  apples: { category: 'numbered' },
  sunflowers: { category: 'numbered', unit: 'cm' },
  points: { category: 'numbered' },
  jump: { category: 'numbered', unit: 'm' },
  sprint: { category: 'numbered', unit: 's' },
  temp: { category: 'day', unit: 'deg' },
}

const LETTERS = 'ABCDEFGHIJ'

/** Value of a grid number. */
const val = (v: number, dp: number): Rational => rat(v, 10 ** dp)
const sumOf = (vs: readonly number[]) => vs.reduce((s, v) => s + v, 0)
const sorted = (vs: readonly number[]) => [...vs].sort((a, b) => a - b)
const isSorted = (vs: readonly number[]) => vs.every((v, i) => i === 0 || vs[i - 1]! <= v)

/** Median of grid values (as a rational of real values). */
function medianOf(vs: readonly number[], dp: number): Rational {
  const s = sorted(vs)
  const m = s.length >> 1
  return s.length % 2 === 1 ? val(s[m]!, dp) : rat(s[m - 1]! + s[m]!, 2 * 10 ** dp)
}

/** Middle of a list as written (mean of the two middle ones for even length). */
function middleAsGiven(vs: readonly number[], dp: number): Rational {
  const m = vs.length >> 1
  return vs.length % 2 === 1 ? val(vs[m]!, dp) : rat(vs[m - 1]! + vs[m]!, 2 * 10 ** dp)
}

const meanOf = (vs: readonly number[], dp: number): Rational => rat(sumOf(vs), vs.length * 10 ** dp)

/** A bug only when its value ends after at most two decimals (no rounding is accepted). */
function bug(tag: string, value: Rational | undefined): BugDef | undefined {
  if (value === undefined) return undefined
  const places = R.decimalPlaces(value)
  return places !== undefined && places <= 2 ? { tag, answer: numberValue(value) } : undefined
}

/** Category labels of a context. */
function categories(t: Toolkit, ctx: Ctx, count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    switch (CTX[ctx].category) {
      case 'letter':
        return LETTERS[i]!
      case 'day':
        return t.msg('data.statistics.day', { i: String(i + 1) })
      case 'numbered':
        return t.msg('data.statistics.cat', { ctx, i: i + 1 })
    }
  })
}

/** The values as a list; `ask` is shown as "?". */
function listSaid(t: Toolkit, vs: readonly number[], dp: number, ask?: number): Said {
  const sep = t.msg('data.statistics.list-sep')
  return {
    text: vs.map((v, i) => (i === ask ? '?' : t.num(val(v, dp)))).join(sep),
    spoken: vs
      .map((v, i) => (i === ask ? t.msg('data.statistics.unknown') : t.speak(val(v, dp))))
      .join(', '),
  }
}

const dataSaid = (t: Toolkit, ctx: Ctx, vs: readonly number[], dp: number, ask?: number) =>
  t.say('data.statistics.data', { ctx, list: listSaid(t, vs, dp, ask) })

/** cm, min, … from core; °C and "cubes" from the topic. */
const unitText = (t: Toolkit, unit: NonNullable<(typeof CTX)[Ctx]['unit']>): string =>
  unit === 'deg' || unit === 'cubes' ? t.msg(`data.statistics.unit.${unit}`) : t.unit(unit).text

function chartScene(t: Toolkit, ctx: Ctx, vs: readonly number[], dp: number): ChartScene {
  const unit = CTX[ctx].unit
  return {
    type: 'chart',
    kind: 'column',
    categories: categories(t, ctx, vs.length),
    values: vs.map((v) => R.toNumber(val(v, dp))),
    ...(unit && unit !== 'cubes' ? { unit: unitText(t, unit) } : {}),
  }
}

function tableScene(
  t: Toolkit,
  ctx: Ctx,
  vs: readonly number[],
  dp: number,
  ask?: number,
): TableScene {
  return {
    type: 'table',
    rows: [
      [t.msg('data.statistics.head', { ctx }), ...categories(t, ctx, vs.length)],
      [
        t.msg('data.statistics.vhead', { ctx }),
        ...vs.map((v, i) => (i === ask ? '?' : R.toNumber(val(v, dp)))),
      ],
    ],
    firstColumnHeader: true,
  }
}

function numberInput(t: Toolkit, ctx: Ctx): InputSpec {
  const unit = CTX[ctx].unit
  return unit ? { kind: 'number', unit: { text: unitText(t, unit) } } : { kind: 'number' }
}

/**
 * n values in [lo, hi] whose sum passes `ok`: random values, then one value (not a fixed zero)
 * moved by the smallest step that makes the sum fit.
 */
function valuesWithSum(
  rng: Rng,
  count: number,
  lo: number,
  hi: number,
  ok: (sum: number) => boolean,
  zeros = 0,
): number[] | undefined {
  for (let attempt = 0; attempt < 50; attempt++) {
    const vs = Array.from({ length: count }, () => rng.int(Math.max(lo, 1), hi))
    for (const i of rng.sample(
      Array.from({ length: count }, (_, k) => k),
      zeros,
    ))
      vs[i] = 0
    const free = vs.findLastIndex((v) => v > 0)
    if (free < 0) continue
    const base = vs[free]!
    for (let step = 0; step <= 2 * count; step++) {
      const shift = step % 2 === 0 ? step / 2 : -(step + 1) / 2
      const v = base + shift
      if (v < Math.max(lo, 1) || v > hi) continue
      vs[free] = v
      if (ok(sumOf(vs)) && new Set(vs).size > 1) return vs
    }
  }
  return undefined
}

// Mean ----------------------------------------------------------------------------------

/**
 * 'list' bare list; 'chart' column chart (towers at L1); 'table' a table; 'missing' a list with
 * one value asked and the mean given; 'groups' two groups with their size and mean.
 */
export type MeanForm = 'list' | 'chart' | 'table' | 'missing' | 'groups'

export interface DataMeanData {
  readonly form: MeanForm
  readonly ctx: Ctx
  /** Decimals of the values: they are stored as whole numbers times 10^dp. */
  readonly dp: number
  readonly values: readonly number[]
  /** 'missing': index of the asked value (its true value stays in `values`). */
  readonly missing?: number
  /** 'groups': size and mean (on the grid) of each group. */
  readonly groups?: readonly { readonly count: number; readonly mean: number }[]
}

type MeanStage = 'even' | 'decimal' | 'zeros' | 'missing' | 'decimals'

interface MeanLevel extends LevelDef {
  readonly stage: MeanStage
}

const MEAN_LEVELS: readonly MeanLevel[] = [
  {
    b: -1.2,
    stage: 'even',
    names: localized(
      'Ausgleichen, 3 bis 5 Werte',
      'Égaliser, 3 à 5 valeurs',
      'Pareggiare, da 3 a 5 valori',
      'Evening out, 3 to 5 values',
      'Egualisar, 3 fin 5 valurs',
    ),
  },
  {
    b: -0.4,
    stage: 'decimal',
    names: localized(
      '5 bis 8 Werte, Ergebnis mit einer Dezimale',
      '5 à 8 valeurs, résultat à une décimale',
      'Da 5 a 8 valori, risultato con un decimale',
      '5 to 8 values, result with one decimal',
      '5 fin 8 valurs, resultat cun ina decimala',
    ),
  },
  {
    b: 0.2,
    stage: 'zeros',
    names: localized(
      'Aus Tabelle und Diagramm, mit Nullen',
      'Dans un tableau ou un diagramme, avec des zéros',
      'Da tabella e diagramma, con zeri',
      'From a table or chart, with zeros',
      'Da tabella e diagram, cun nullas',
    ),
  },
  {
    b: 0.8,
    stage: 'missing',
    names: localized(
      'Fehlender Wert',
      'Valeur manquante',
      'Valore mancante',
      'Missing value',
      'Valur che manca',
    ),
  },
  {
    b: 1.3,
    stage: 'decimals',
    extended: true,
    names: localized(
      'Dezimalzahlen, zwei Gruppen zusammen',
      'Nombres décimaux, deux groupes ensemble',
      'Numeri decimali, due gruppi insieme',
      'Decimals, two groups combined',
      'Dumbers decimals, duas gruppas ensemen',
    ),
  },
]

/** Value range (on the grid) per context and stage. */
const MEAN_RANGE: Readonly<Partial<Record<Ctx, readonly [number, number]>>> = {
  towers: [1, 9],
  points: [1, 20],
  apples: [20, 90],
  reading: [10, 60],
  sunflowers: [40, 100],
  goals: [0, 6],
  rain: [0, 25],
  jump: [250, 420],
  sprint: [80, 120],
}

const FALLBACK_MEAN: Readonly<Record<MeanStage, DataMeanData>> = {
  even: { form: 'chart', ctx: 'towers', dp: 0, values: [3, 5, 7] },
  decimal: { form: 'list', ctx: 'reading', dp: 0, values: [20, 35, 15, 40, 27] },
  zeros: { form: 'table', ctx: 'goals', dp: 0, values: [2, 0, 3, 0, 5] },
  missing: { form: 'missing', ctx: 'points', dp: 0, values: [4, 5, 9], missing: 2 },
  decimals: { form: 'list', ctx: 'jump', dp: 2, values: [310, 335, 325] },
}

function meanItem(stage: MeanStage, rng: Rng): DataMeanData | undefined {
  switch (stage) {
    case 'even': {
      const ctx = rng.pick(['towers', 'towers', 'points', 'apples'] as const)
      const count = rng.int(3, 5)
      const [lo, hi] = ctx === 'apples' ? [5, 20] : ctx === 'points' ? [1, 12] : MEAN_RANGE[ctx]!
      const values = valuesWithSum(rng, count, lo, hi, (s) => s % count === 0)
      return values && { form: 'chart', ctx, dp: 0, values }
    }
    case 'decimal': {
      const ctx = rng.pick(['reading', 'points', 'apples', 'sunflowers'] as const)
      const count = ctx === 'reading' ? rng.pick([5, 6]) : rng.pick([5, 6, 8])
      const [lo, hi] = MEAN_RANGE[ctx]!
      const values = valuesWithSum(rng, count, lo, hi, (s) => (10 * s) % count === 0)
      return values && { form: 'list', ctx, dp: 0, values }
    }
    case 'zeros': {
      const ctx = rng.pick(['goals', 'rain'] as const)
      const count = rng.int(5, 7)
      const [lo, hi] = MEAN_RANGE[ctx]!
      const values = valuesWithSum(rng, count, lo, hi, (s) => (10 * s) % count === 0, rng.int(1, 2))
      return values && { form: rng.chance(0.5) ? 'table' : 'chart', ctx, dp: 0, values }
    }
    case 'missing': {
      const ctx = rng.pick(['points', 'reading', 'apples', 'sunflowers'] as const)
      const count = rng.int(3, 6)
      const [lo, hi] = MEAN_RANGE[ctx]!
      for (let i = 0; i < 50; i++) {
        const mean = rng.int(lo + 2, hi - 2)
        const others = Array.from({ length: count - 1 }, () => rng.int(lo, hi))
        const rest = count * mean - sumOf(others)
        if (rest < lo || rest > hi || rest === mean) continue
        const missing = rng.int(0, count - 1)
        const values = [...others.slice(0, missing), rest, ...others.slice(missing)]
        return { form: 'missing', ctx, dp: 0, values, missing }
      }
      return undefined
    }
    case 'decimals': {
      if (rng.chance(0.4)) {
        const total = rng.pick([5, 10])
        const first = rng.int(2, total - 2)
        const [a, b] = rng.sample([26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38], 2)
        return {
          form: 'groups',
          ctx: 'jump',
          dp: 1,
          values: [],
          groups: [
            { count: first, mean: a! },
            { count: total - first, mean: b! },
          ],
        }
      }
      if (rng.chance(0.5)) {
        const count = rng.int(3, 5)
        const values = valuesWithSum(rng, count, 250, 420, (s) => s % count === 0)
        return values && { form: 'list', ctx: 'jump', dp: 2, values }
      }
      const count = rng.int(3, 6)
      const values = valuesWithSum(rng, count, 80, 120, (s) => (10 * s) % count === 0)
      return values && { form: 'list', ctx: 'sprint', dp: 1, values }
    }
  }
}

/** The asked value of a mean item. */
function meanAnswer(d: DataMeanData): Rational {
  if (d.form === 'missing') return val(d.values[d.missing!]!, d.dp)
  if (d.form === 'groups') {
    const gs = d.groups!
    const total = sumOf(gs.map((g) => g.count))
    return rat(sumOf(gs.map((g) => g.count * g.mean)), total * 10 ** d.dp)
  }
  return meanOf(d.values, d.dp)
}

const groupTotal = (d: DataMeanData) => sumOf(d.groups!.map((g) => g.count))

export const dataMeanGenerator = defineGenerator({
  id: 'data.mean.basic',
  skill: 'data.mean',
  levels: MEAN_LEVELS,
  generate(level, rng): DataMeanData {
    for (let i = 0; i < 20; i++) {
      const item = meanItem(level.stage, rng)
      if (item) return item
    }
    return FALLBACK_MEAN[level.stage]
  },
  check(d, level) {
    const problems: string[] = []
    const vs = d.values
    const count = vs.length
    const s = sumOf(vs)
    const places = R.decimalPlaces(meanAnswer(d))
    if (places === undefined || places > 2) problems.push('answer must end after two decimals')
    switch (level.stage) {
      case 'even':
        if (d.form !== 'chart' || count < 3 || count > 5) problems.push('3 to 5 values in a chart')
        if (s % count !== 0) problems.push('whole mean')
        break
      case 'decimal':
        if (d.form !== 'list' || count < 5 || count > 8) problems.push('5 to 8 values in a list')
        if ((10 * s) % count !== 0) problems.push('mean with at most one decimal')
        break
      case 'zeros':
        if (d.form !== 'table' && d.form !== 'chart') problems.push('table or chart')
        if (!vs.includes(0)) problems.push('at least one zero')
        if (count < 5 || count > 7) problems.push('5 to 7 values')
        if ((10 * s) % count !== 0) problems.push('mean with at most one decimal')
        break
      case 'missing':
        if (d.form !== 'missing' || d.missing === undefined || d.missing >= count)
          problems.push('one missing value')
        else if (s % count !== 0 || vs[d.missing] === s / count)
          problems.push('whole mean, missing value not the mean')
        break
      case 'decimals':
        if (d.form === 'groups') {
          if (d.groups?.length !== 2 || d.groups.some((g) => g.count < 1))
            problems.push('two groups')
        } else if (d.form !== 'list' || d.dp < 1) problems.push('a list of decimals')
        break
    }
    if (vs.some((v) => v < 0)) problems.push('no negative values')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: meanAnswer(d) }),
  bugs(d) {
    const correct = numberValue(meanAnswer(d))
    if (d.form === 'missing')
      return distinctBugs(correct, [bug('data.mean.missing-as-mean', meanOf(d.values, d.dp))])
    if (d.form === 'groups') {
      const gs = d.groups!
      return distinctBugs(correct, [
        bug('data.mean.mean-of-means', rat(sumOf(gs.map((g) => g.mean)), gs.length * 10 ** d.dp)),
      ])
    }
    const vs = d.values
    const s = sumOf(vs)
    const zeros = vs.filter((v) => v === 0).length
    const unit = 10 ** d.dp
    return distinctBugs(correct, [
      bug('data.mean.sum-only', rat(s, unit)),
      zeros > 0 ? bug('data.mean.zero-skipped', rat(s, (vs.length - zeros) * unit)) : undefined,
      bug('data.mean.wrong-count', rat(s, (vs.length - 1) * unit)),
      bug('data.mean.median-given', medianOf(vs, d.dp)),
    ])
  },
  render(d, t) {
    const input = numberInput(t, d.ctx)
    switch (d.form) {
      case 'groups': {
        const [a, b] = d.groups!
        return {
          ...t.say('data.mean.prompt.groups', {
            c1: a!.count,
            c2: b!.count,
            m1: val(a!.mean, d.dp),
            m2: val(b!.mean, d.dp),
            total: groupTotal(d),
          }),
          input,
        }
      }
      case 'missing':
        return {
          ...t.say('data.mean.prompt.missing', {
            data: dataSaid(t, d.ctx, d.values, d.dp, d.missing),
            mean: meanOf(d.values, d.dp),
          }),
          input,
        }
      case 'chart':
      case 'table': {
        const scene =
          d.form === 'chart'
            ? chartScene(t, d.ctx, d.values, d.dp)
            : tableScene(t, d.ctx, d.values, d.dp)
        const key =
          d.ctx === 'towers'
            ? 'data.mean.prompt.towers'
            : d.form === 'chart'
              ? 'data.mean.prompt.chart'
              : 'data.mean.prompt.table'
        return { ...t.say(key, { ctx: d.ctx }), scenes: [scene], input }
      }
      case 'list':
        return { ...t.say('data.mean.prompt', { data: dataSaid(t, d.ctx, d.values, d.dp) }), input }
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const unit = 10 ** d.dp
    const divUses = d.dp === 0 && d.form !== 'groups' ? 'num.div1.semi' : 'dec.div.whole'
    if (d.form === 'groups') {
      const gs = d.groups!
      gs.forEach((g, i) => {
        steps.push(
          t.say('data.mean.step.group', {
            g: LETTERS[i]!,
            eq: E.eq(
              E.mul(E.num(g.count), E.num(val(g.mean, d.dp))),
              E.num(rat(g.count * g.mean, unit)),
            ),
          }),
        )
      })
      const sums = gs.map((g) => rat(g.count * g.mean, unit))
      const total = rat(sumOf(gs.map((g) => g.count * g.mean)), unit)
      steps.push(
        t.say('data.mean.step.all', {
          total: groupTotal(d),
          eq: E.eq(E.add(...sums.map((v) => E.num(v))), E.num(total)),
        }),
      )
      steps.push({
        ...t.say('data.mean.step.divide', {
          eq: E.eq(E.divide(E.num(total), E.num(groupTotal(d))), E.num(meanAnswer(d))),
        }),
        uses: divUses,
      })
      return steps
    }
    const vs = d.values
    const count = vs.length
    if (d.form === 'missing') {
      const mean = meanOf(vs, d.dp)
      const total = rat(sumOf(vs), unit)
      const known = vs.filter((_, i) => i !== d.missing)
      const knownSum = rat(sumOf(known), unit)
      steps.push(
        t.say('data.mean.step.total', {
          n: count,
          mean,
          eq: E.eq(E.mul(E.num(count), E.num(mean)), E.num(total)),
        }),
      )
      steps.push(
        t.say('data.mean.step.known', {
          eq: E.eq(E.add(...known.map((v) => E.num(val(v, d.dp)))), E.num(knownSum)),
        }),
      )
      steps.push(
        t.say('data.mean.step.missing', {
          eq: E.eq(E.sub(E.num(total), E.num(knownSum)), E.num(meanAnswer(d))),
        }),
      )
      return steps
    }
    const s = rat(sumOf(vs), unit)
    const mean = meanAnswer(d)
    const zeros = vs.filter((v) => v === 0).length
    steps.push(
      t.say('data.mean.step.sum', {
        n: count,
        eq: E.eq(E.add(...vs.map((v) => E.num(val(v, d.dp)))), E.num(s)),
      }),
    )
    if (zeros > 0) steps.push(t.say('data.mean.step.zeros', { n: count }))
    const divide: Step = {
      ...t.say('data.mean.step.divide', {
        eq: E.eq(E.divide(E.num(s), E.num(count)), E.num(mean)),
      }),
      uses: divUses,
    }
    if (d.ctx === 'towers') {
      const level = R.toNumber(mean)
      steps.push({
        ...divide,
        scene: { ...chartScene(t, d.ctx, vs, d.dp), values: vs.map(() => level) },
      })
      steps.push(t.say('data.mean.step.evened', { mean }))
      return steps
    }
    steps.push(divide)
    const s2 = sorted(vs)
    steps.push(
      t.say('data.mean.step.check', {
        mean,
        min: val(s2[0]!, d.dp),
        max: val(s2[count - 1]!, d.dp),
      }),
    )
    return steps
  },
  hints(d, t) {
    if (d.form === 'groups') {
      const g = d.groups![0]!
      return [
        t.say('data.mean.hint.groups'),
        t.say('data.mean.hint.group', {
          c: g.count,
          m: val(g.mean, d.dp),
          s: rat(g.count * g.mean, 10 ** d.dp),
        }),
      ]
    }
    if (d.form === 'missing') {
      const count = d.values.length
      const mean = meanOf(d.values, d.dp)
      return [
        t.say('data.mean.hint.total'),
        t.say('data.mean.hint.total-value', {
          n: count,
          mean,
          total: rat(sumOf(d.values), 10 ** d.dp),
        }),
      ]
    }
    return [
      t.say(d.ctx === 'towers' ? 'data.mean.hint.towers' : 'data.mean.hint.rule'),
      t.say('data.mean.hint.sum', {
        n: d.values.length,
        sum: rat(sumOf(d.values), 10 ** d.dp),
      }),
    ]
  },
  feedback(tag, d, t) {
    const count = d.values.length
    const s = rat(sumOf(d.values), 10 ** d.dp)
    switch (tag) {
      case 'data.mean.sum-only':
        return t.say('data.mean.feedback.sum-only', { sum: s, n: count })
      case 'data.mean.zero-skipped':
        return t.say('data.mean.feedback.zero-skipped', { n: count })
      case 'data.mean.wrong-count':
        return t.say('data.mean.feedback.wrong-count', { n: count })
      case 'data.mean.median-given':
        return t.say('data.mean.feedback.median-given', { sum: s, n: count })
      case 'data.mean.missing-as-mean':
        return t.say('data.mean.feedback.missing-as-mean', {
          n: count,
          mean: meanOf(d.values, d.dp),
          total: s,
        })
      case 'data.mean.mean-of-means':
        return t.say('data.mean.feedback.mean-of-means')
      default:
        return undefined
    }
  },
})

// Median and range ----------------------------------------------------------------------

/** 'median' asks the median, 'range' the range, 'outlier' which changes more (choice). */
export type MedianForm = 'median' | 'range' | 'outlier'

export interface DataMedianData {
  readonly form: MedianForm
  readonly ctx: Ctx
  /** The values in the order given (whole numbers). */
  readonly values: readonly number[]
  /** 'range': shown as a column chart instead of a list. */
  readonly chart?: boolean
  /** 'outlier': the new value that replaces the largest one. */
  readonly outlier?: number
  /** 'outlier': rotation of the three options. */
  readonly rot?: number
}

type MedianStage = 'sorted' | 'unsorted' | 'even' | 'range' | 'outlier'

interface MedianLevel extends LevelDef {
  readonly stage: MedianStage
}

const MEDIAN_LEVELS: readonly MedianLevel[] = [
  {
    b: -1.2,
    stage: 'sorted',
    names: localized(
      'Ungerade Anzahl, schon geordnet',
      'Nombre impair de valeurs, déjà rangées',
      'Numero dispari di valori, già ordinati',
      'Odd number of values, already sorted',
      'Dumber impar da valurs, gia ordinadas',
    ),
  },
  {
    b: -0.5,
    stage: 'unsorted',
    names: localized(
      'Ungerade Anzahl, zuerst ordnen',
      'Nombre impair de valeurs, ranger d’abord',
      'Numero dispari di valori, prima ordinare',
      'Odd number of values, sort first',
      'Dumber impar da valurs, emprim ordinar',
    ),
  },
  {
    b: 0.2,
    stage: 'even',
    names: localized(
      'Gerade Anzahl: zwischen den zwei mittleren',
      'Nombre pair de valeurs : entre les deux du milieu',
      'Numero pari di valori: tra i due centrali',
      'Even number of values: between the two middle ones',
      'Dumber par da valurs: tranter las duas da mez',
    ),
  },
  {
    b: 0.7,
    stage: 'range',
    names: localized('Spannweite', 'Étendue', 'Campo di variazione', 'Range', 'Spanna'),
  },
  {
    b: 1.3,
    stage: 'outlier',
    names: localized(
      'Ausreisser: Mittelwert oder Median?',
      'Valeur extrême : moyenne ou médiane ?',
      'Valore anomalo: media o mediana?',
      'Outlier: mean or median?',
      'Valur extrema: media u median?',
    ),
  },
]

const MEDIAN_CTX = ['sunflowers', 'reading', 'apples', 'points', 'temp'] as const
const MEDIAN_RANGE: Readonly<Record<(typeof MEDIAN_CTX)[number], readonly [number, number]>> = {
  sunflowers: [40, 100],
  reading: [5, 60],
  apples: [20, 90],
  points: [1, 20],
  temp: [12, 30],
}

/** Days of the week carry day contexts: at most 7 values. */
const maxCount = (ctx: Ctx) => (CTX[ctx].category === 'day' ? 7 : 9)

const FALLBACK_MEDIAN: Readonly<Record<MedianStage, DataMedianData>> = {
  sorted: { form: 'median', ctx: 'sunflowers', values: [45, 52, 60, 71, 88] },
  unsorted: { form: 'median', ctx: 'apples', values: [70, 25, 90, 40, 55] },
  even: { form: 'median', ctx: 'points', values: [3, 20, 5, 8] },
  range: { form: 'range', ctx: 'temp', values: [18, 23, 15, 27, 21] },
  outlier: { form: 'outlier', ctx: 'reading', values: [20, 35, 25, 30, 40], outlier: 120, rot: 0 },
}

function medianItem(stage: MedianStage, rng: Rng): DataMedianData | undefined {
  const ctx = rng.pick(MEDIAN_CTX)
  const [lo, hi] = MEDIAN_RANGE[ctx]
  const draw = (count: number) => Array.from({ length: count }, () => rng.int(lo, hi))
  switch (stage) {
    case 'sorted': {
      const values = sorted(draw(rng.pick([5, 7])))
      return new Set(values).size > 2 ? { form: 'median', ctx, values } : undefined
    }
    case 'unsorted': {
      const count = rng.pick(maxCount(ctx) >= 9 ? [5, 7, 9] : [5, 7])
      const values = draw(count)
      return !isSorted(values) && !R.eq(middleAsGiven(values, 0), medianOf(values, 0))
        ? { form: 'median', ctx, values }
        : undefined
    }
    case 'even': {
      const count = rng.pick([4, 6])
      const values = draw(count)
      const s = sorted(values)
      const m = count >> 1
      if (s[m - 1] === s[m]) return undefined
      return { form: 'median', ctx, values: rng.chance(0.25) ? s : values }
    }
    case 'range': {
      const count = rng.int(5, Math.min(8, maxCount(ctx)))
      const values = draw(count)
      return isSorted(values) || new Set(values).size < 3
        ? undefined
        : { form: 'range', ctx, values, chart: rng.chance(0.4) }
    }
    case 'outlier': {
      const octx = rng.pick(['reading', 'apples'] as const)
      const [olo, ohi] = MEDIAN_RANGE[octx]
      const count = rng.pick([5, 7])
      const values = valuesWithSum(rng, count, olo, ohi, (s) => (10 * s) % count === 0)
      if (!values) return undefined
      const max = Math.max(...values)
      // The new value keeps the mean on one decimal: it differs from the largest by a multiple of n.
      const outlier =
        max + count * rng.int(Math.ceil((2 * ohi) / count), Math.ceil((4 * ohi) / count))
      return { form: 'outlier', ctx: octx, values, outlier, rot: rng.int(0, 2) }
    }
  }
}

/** The values after the largest one is replaced by the outlier. */
function withOutlier(d: DataMedianData): number[] {
  const at = d.values.indexOf(Math.max(...d.values))
  return d.values.map((v, i) => (i === at ? d.outlier! : v))
}

const OPTIONS = ['mean', 'median', 'same'] as const
const optionOrder = (rot: number) => OPTIONS.map((_, i) => OPTIONS[(i + rot) % 3]!)

function medianAnswer(d: DataMedianData): Rational {
  if (d.form === 'range') return rat(Math.max(...d.values) - Math.min(...d.values))
  return medianOf(d.values, 0)
}

/** "Sort: 2, 4, 5, 7, 9." or "already sorted". */
function sortStep(t: Toolkit, vs: readonly number[]): Step {
  return isSorted(vs)
    ? t.say('data.median.step.sorted-already')
    : t.say('data.median.step.sort', { list: listSaid(t, sorted(vs), 0) })
}

export const dataMedianGenerator = defineGenerator({
  id: 'data.median.basic',
  skill: 'data.median',
  levels: MEDIAN_LEVELS,
  generate(level, rng): DataMedianData {
    for (let i = 0; i < 50; i++) {
      const item = medianItem(level.stage, rng)
      if (item) return item
    }
    return FALLBACK_MEDIAN[level.stage]
  },
  check(d, level) {
    const problems: string[] = []
    const vs = d.values
    const count = vs.length
    if (count < 4 || count > 9) problems.push('4 to 9 values')
    if (count > maxCount(d.ctx)) problems.push('at most 7 days')
    switch (level.stage) {
      case 'sorted':
        if (d.form !== 'median' || count % 2 === 0 || !isSorted(vs))
          problems.push('odd number of sorted values')
        break
      case 'unsorted':
        if (d.form !== 'median' || count % 2 === 0 || isSorted(vs))
          problems.push('odd number of unsorted values')
        break
      case 'even': {
        const s = sorted(vs)
        if (d.form !== 'median' || count % 2 === 1 || s[count / 2 - 1] === s[count / 2])
          problems.push('even number of values, two different middle values')
        break
      }
      case 'range':
        if (d.form !== 'range') problems.push('range')
        break
      case 'outlier': {
        if (d.form !== 'outlier' || d.outlier === undefined || d.rot === undefined) {
          problems.push('outlier item')
          break
        }
        if (d.outlier <= 2 * Math.max(...vs)) problems.push('outlier far above the others')
        const after = meanOf(withOutlier(d), 0)
        const places = R.decimalPlaces(after)
        if (places === undefined || places > 1) problems.push('mean after with one decimal')
        break
      }
    }
    return problems
  },
  answer(d) {
    if (d.form === 'outlier')
      return { kind: 'choice', count: 3, correct: optionOrder(d.rot!).indexOf('mean') }
    return { kind: 'number', value: medianAnswer(d) }
  },
  bugs(d) {
    if (d.form === 'outlier') return []
    const vs = d.values
    const correct = numberValue(medianAnswer(d))
    if (d.form === 'range')
      return distinctBugs(correct, [bug('data.median.range-as-max', rat(Math.max(...vs)))])
    const s = sorted(vs)
    const count = vs.length
    const even = count % 2 === 0
    return distinctBugs(correct, [
      isSorted(vs) ? undefined : bug('data.median.unsorted', middleAsGiven(vs, 0)),
      even ? bug('data.median.even-one-middle', rat(s[count / 2 - 1]!)) : undefined,
      even ? bug('data.median.even-one-middle', rat(s[count / 2]!)) : undefined,
      bug('data.median.position', rat(count + 1, 2)),
      bug('data.median.mean-given', meanOf(vs, 0)),
    ])
  },
  render(d, t) {
    const data = dataSaid(t, d.ctx, d.values, 0)
    if (d.form === 'outlier') {
      return {
        ...t.say('data.median.prompt.outlier', {
          data,
          old: Math.max(...d.values),
          new: d.outlier!,
        }),
        input: {
          kind: 'choice',
          options: optionOrder(d.rot!).map((o) => t.msg(`data.median.option.${o}`)),
        },
      }
    }
    if (d.form === 'range') {
      return d.chart
        ? {
            ...t.say('data.median.prompt.range-chart', { ctx: d.ctx }),
            scenes: [chartScene(t, d.ctx, d.values, 0)],
            input: numberInput(t, d.ctx),
          }
        : { ...t.say('data.median.prompt.range', { data }), input: numberInput(t, d.ctx) }
    }
    return { ...t.say('data.median.prompt', { data }), input: numberInput(t, d.ctx) }
  },
  explain(d, t) {
    const vs = d.values
    const count = vs.length
    const s = sorted(vs)
    if (d.form === 'range') {
      const max = s[count - 1]!
      const min = s[0]!
      return [
        sortStep(t, vs),
        t.say('data.median.step.range', {
          eq: E.eq(E.sub(E.num(max), E.num(min)), E.num(max - min)),
        }),
      ]
    }
    if (d.form === 'outlier') {
      const after = withOutlier(d)
      const sumBefore = sumOf(vs)
      const sumAfter = sumOf(after)
      return [
        t.say('data.median.step.outlier-mean', {
          before: E.eq(E.divide(E.num(sumBefore), E.num(count)), E.num(meanOf(vs, 0))),
          after: E.eq(E.divide(E.num(sumAfter), E.num(count)), E.num(meanOf(after, 0))),
        }),
        t.say('data.median.step.outlier-median', {
          list: listSaid(t, sorted(after), 0),
          median: medianOf(vs, 0),
        }),
        t.say('data.median.step.outlier-result'),
      ]
    }
    const steps: Step[] = [sortStep(t, vs)]
    const m = count >> 1
    if (count % 2 === 1) {
      steps.push(t.say('data.median.step.odd', { n: count, k: m + 1, median: s[m]! }))
      return steps
    }
    const a = s[m - 1]!
    const b = s[m]!
    steps.push(t.say('data.median.step.even', { n: count, a, b }))
    steps.push(
      t.say('data.median.step.halfway', {
        eq: E.eq(E.divide(E.group(E.add(E.num(a), E.num(b))), E.num(2)), E.num(rat(a + b, 2))),
      }),
    )
    return steps
  },
  hints(d, t) {
    const count = d.values.length
    if (d.form === 'outlier')
      return [t.say('data.median.hint.outlier'), t.say('data.median.hint.outlier-middle')]
    if (d.form === 'range') {
      const s = sorted(d.values)
      return [
        t.say('data.median.hint.range'),
        t.say('data.median.hint.range-values', { max: s[count - 1]!, min: s[0]! }),
      ]
    }
    return [
      t.say('data.median.hint.sort'),
      count % 2 === 1
        ? t.say('data.median.hint.odd', { n: count, k: (count + 1) / 2 })
        : t.say('data.median.hint.even', { n: count, k: count / 2, k1: count / 2 + 1 }),
    ]
  },
  feedback(tag, d, t) {
    const count = d.values.length
    const s = sorted(d.values)
    switch (tag) {
      case 'data.median.unsorted':
        return t.say('data.median.feedback.unsorted', { list: listSaid(t, s, 0) })
      case 'data.median.even-one-middle': {
        const a = s[count / 2 - 1]!
        const b = s[count / 2]!
        return t.say('data.median.feedback.even-one-middle', { a, b, mid: rat(a + b, 2) })
      }
      case 'data.median.position':
        return t.say('data.median.feedback.position', { k: rat(count + 1, 2) })
      case 'data.median.range-as-max':
        return t.say('data.median.feedback.range-as-max')
      case 'data.median.mean-given':
        return t.say('data.median.feedback.mean-given')
      default:
        return undefined
    }
  },
})

export const generators = [dataMeanGenerator, dataMedianGenerator]
