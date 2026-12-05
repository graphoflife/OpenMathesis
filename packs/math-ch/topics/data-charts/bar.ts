/**
 * Column, bar and pictogram charts (`data.bar.read`, theory.md sections 3–6): L1 value of one column,
 * scale step 1; L2 how many more, most or least; L3 scale step 2, 5 or 10 (bars may end halfway
 * between grid lines) and pictograms with a key of 2 or 10; L4 the asked column from the total;
 * L5 the total of all columns.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type ChartScene,
  type LevelDef,
  localized,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  allDistinct,
  cat,
  catLabels,
  diffEq,
  extremeIndex,
  n,
  pickCats,
  sum,
  sumEq,
  SURVEYS,
  type Survey,
  valueList,
} from './common.ts'

export interface BarData {
  readonly form: 'value' | 'more' | 'most' | 'least' | 'complete' | 'total'
  readonly kind: 'column' | 'bar' | 'pictogram'
  readonly survey: Survey
  /** Category ids (messages `data.charts.cat.<id>`). */
  readonly cats: readonly string[]
  readonly values: readonly number[]
  /** Distance between grid lines; for a pictogram, what one symbol stands for. */
  readonly step: number
  /** The asked category (value, complete) or the larger one (more). */
  readonly i: number
  /** The smaller category (more). */
  readonly j?: number
}

interface BarLevel extends LevelDef {
  readonly stage: 'value' | 'compare' | 'scale' | 'complete' | 'total'
}

const LEVELS: readonly BarLevel[] = [
  {
    b: -1.2,
    stage: 'value',
    names: localized(
      'Eine Säule ablesen',
      'Lire une colonne',
      'Leggere una colonna',
      'Reading one column',
      'Leger ina columna',
    ),
  },
  {
    b: -0.5,
    stage: 'compare',
    names: localized(
      'Vergleichen: wie viele mehr?',
      'Comparer : combien de plus ?',
      'Confrontare: quanti di più?',
      'Comparing: how many more?',
      'Cumparegliar: quants dapli?',
    ),
  },
  {
    b: 0.2,
    stage: 'scale',
    names: localized(
      'Achse in Schritten von 2, 5, 10',
      'Axe par pas de 2, 5, 10',
      'Asse a passi di 2, 5, 10',
      'Axis in steps of 2, 5, 10',
      'Axa en pass da 2, 5, 10',
    ),
  },
  {
    b: 0.8,
    stage: 'complete',
    names: localized(
      'Fehlende Säule aus dem Total',
      'Colonne manquante à partir du total',
      'Colonna mancante dal totale',
      'Missing column from the total',
      'Columna mancanta dal total',
    ),
  },
  {
    b: 1.3,
    stage: 'total',
    names: localized(
      'Alle zusammen',
      'Tous ensemble',
      'Tutti insieme',
      'All together',
      'Tuts ensemen',
    ),
  },
]

const range = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)

/** `k` values that are multiples of `step` from `step·lo` to `step·hi`. */
const multiples = (rng: Rng, k: number, step: number, lo: number, hi: number) =>
  Array.from({ length: k }, () => step * rng.int(lo, hi))

function generate(level: BarLevel, rng: Rng): BarData {
  const survey = rng.pick(SURVEYS)
  switch (level.stage) {
    case 'value': {
      const k = rng.int(3, 5)
      const values = Array.from({ length: k }, () => rng.int(1, 19))
      const i = rng.int(0, k - 1)
      const cats = pickCats(rng, survey, k)
      return { form: 'value', kind: 'column', survey, cats, values, step: 1, i }
    }
    case 'compare': {
      const k = rng.int(3, 4)
      const cats = pickCats(rng, survey, k)
      if (rng.chance(0.6)) {
        const values = Array.from({ length: k }, () => rng.int(1, 19))
        const [i, j] = rng.sample(range(0, k - 1), 2) as [number, number]
        // The asked difference is at least 2 (theory.md: up to 20).
        const small = rng.int(1, 16)
        const big = rng.int(small + 2, 19)
        const vs = values.map((v, x) => (x === i ? big : x === j ? small : v))
        const kind = rng.chance(0.3) ? 'bar' : 'column'
        return { form: 'more', kind, survey, cats, values: vs, step: 1, i, j }
      }
      const values = rng.sample(range(1, 19), k)
      const form = rng.chance(0.5) ? 'most' : 'least'
      return { form, kind: 'column', survey, cats, values, step: 1, i: 0 }
    }
    case 'scale': {
      const k = rng.int(3, 5)
      const cats = pickCats(rng, survey, k)
      const i = rng.int(0, k - 1)
      if (rng.chance(0.3)) {
        const step = rng.pick([2, 10])
        const values = multiples(rng, k, step, 1, step === 2 ? 15 : 10)
        return { form: 'value', kind: 'pictogram', survey, cats, values, step, i }
      }
      const step = rng.pick([2, 5, 10])
      const values = multiples(rng, k, step, 1, step === 2 ? 18 : 9)
      // Halfway between two grid lines (step 2 or 10), a third of the time.
      const half = step !== 5 && rng.chance(0.35)
      const vs = values.map((v, x) => (x === i && half ? step * rng.int(1, 8) + step / 2 : v))
      const kind = rng.chance(0.3) ? 'bar' : 'column'
      return { form: 'value', kind, survey, cats, values: vs, step, i }
    }
    case 'complete': {
      const k = rng.int(3, 4)
      const step = rng.pick([2, 5])
      const values = multiples(rng, k, step, 1, step === 2 ? 15 : 10)
      return {
        form: 'complete',
        kind: 'column',
        survey,
        cats: pickCats(rng, survey, k),
        values,
        step,
        i: rng.int(0, k - 1),
      }
    }
    case 'total': {
      const k = rng.int(3, 5)
      const step = rng.pick([2, 5, 10])
      const values = multiples(rng, k, step, 1, step === 2 ? 15 : step === 5 ? 10 : 8)
      const kind = rng.chance(0.3) ? 'bar' : 'column'
      return {
        form: 'total',
        kind,
        survey,
        cats: pickCats(rng, survey, k),
        values,
        step,
        i: 0,
      }
    }
  }
}

const isHalf = (v: number, g: number) => g > 1 && g % 2 === 0 && v % g === g / 2

function check(d: BarData, level: BarLevel): string[] {
  const problems: string[] = []
  const k = d.cats.length
  if (d.values.length !== k || k < 3 || k > 5) problems.push('3–5 categories, one value each')
  if (!d.values.every((v) => Number.isInteger(v) && v >= 1 && v <= 100))
    problems.push('values 1–100')
  if (d.i < 0 || d.i >= k) problems.push('i is a category')
  const onGrid = (v: number) => v % d.step === 0
  switch (level.stage) {
    case 'value':
      if (d.form !== 'value' || d.step !== 1 || d.values.some((v) => v > 19))
        problems.push('one value, step 1, up to 19')
      break
    case 'compare':
      if (d.step !== 1 || d.values.some((v) => v > 19)) problems.push('step 1, up to 19')
      if (d.form === 'more') {
        const j = d.j ?? -1
        if (j < 0 || j >= k || j === d.i || d.values[d.i]! - d.values[j]! < 2)
          problems.push('how many more: two categories, difference at least 2')
      } else if (d.form === 'most' || d.form === 'least') {
        if (k > 4 || !allDistinct(d.values)) problems.push('most or least of 3–4 distinct values')
      } else problems.push('compare')
      break
    case 'scale':
      if (d.form !== 'value' || ![2, 5, 10].includes(d.step)) problems.push('value, step 2, 5, 10')
      if (d.kind === 'pictogram') {
        if (d.step === 5 || !d.values.every(onGrid)) problems.push('pictogram key 2 or 10')
      } else if (!d.values.every((v, x) => onGrid(v) || (x === d.i && isHalf(v, d.step))))
        problems.push('bars on grid lines, the asked one may end halfway')
      break
    case 'complete':
      if (d.form !== 'complete' || ![2, 5].includes(d.step) || !d.values.every(onGrid))
        problems.push('complete, step 2 or 5')
      break
    case 'total':
      if (d.form !== 'total' || ![2, 5, 10].includes(d.step) || !d.values.every(onGrid))
        problems.push('total, step 2, 5 or 10')
      break
  }
  return problems
}

const extreme = (d: BarData) => extremeIndex(d.values, d.form === 'most') ?? 0

const answerOf = (d: BarData): number => {
  switch (d.form) {
    case 'more':
      return d.values[d.i]! - d.values[d.j ?? 0]!
    case 'total':
      return sum(d.values)
    default:
      return d.values[d.i]!
  }
}

function bugsOf(d: BarData): BugDef[] {
  const x = answerOf(d)
  const g = d.step
  switch (d.form) {
    case 'most':
    case 'least': {
      const wrong = extremeIndex(d.values, d.form !== 'most') ?? 0
      return [{ tag: 'data.tally.least-for-most', answer: { kind: 'choice', index: wrong } }]
    }
    case 'more': {
      const a = d.values[d.i]!
      const b = d.values[d.j ?? 0]!
      return distinctBugs(numberValue(x), [
        { tag: 'data.bar.read.difference-as-value', answer: numberValue(a) },
        { tag: 'data.bar.read.added-for-difference', answer: numberValue(a + b) },
      ])
    }
    case 'value': {
      if (d.kind === 'pictogram')
        return distinctBugs(numberValue(x), [
          { tag: 'data.bar.read.key-ignored', answer: numberValue(x / g) },
        ])
      return distinctBugs(numberValue(x), [
        g !== 1 && x % g === 0
          ? { tag: 'data.bar.read.grid-count', answer: numberValue(x / g) }
          : undefined,
        isHalf(x, g)
          ? { tag: 'data.bar.read.between-lines-lower', answer: numberValue(x - g / 2) }
          : undefined,
      ])
    }
    case 'complete': {
      const total = sum(d.values)
      const others = total - x
      return distinctBugs(numberValue(x), [
        { tag: 'data.table.read.missing-added', answer: numberValue(total + others) },
      ])
    }
    case 'total':
      return distinctBugs(numberValue(x), [
        { tag: 'data.bar.read.grid-count', answer: numberValue(x / g) },
      ])
  }
}

/** The chart of the item; the asked column is drawn as "?" in a completion item. */
function chart(t: Toolkit, d: BarData): ChartScene {
  const top = Math.max(...d.values)
  const base = {
    type: 'chart',
    categories: catLabels(t, d.cats),
    conceal: true,
  } as const
  if (d.kind === 'pictogram')
    return { ...base, kind: 'pictogram', values: d.values, perIcon: d.step }
  const ask = d.form === 'complete' ? d.i : undefined
  return {
    ...base,
    kind: d.kind,
    values: d.values,
    step: d.step,
    max: (Math.floor(top / d.step) + 1) * d.step,
    ...(ask === undefined ? {} : { ask }),
  }
}

/** Reading one value off the chart, by the kind of chart. */
function readSteps(t: Toolkit, d: BarData, x: number): Step[] {
  const name = cat(t, d.cats[d.i]!)
  const g = d.step
  if (d.kind === 'pictogram') {
    const m = x / g
    return [
      t.say('data.bar.read.step.key', { k: g }),
      t.say('data.bar.read.step.icons', {
        cat: name,
        m,
        eq: E.eq(E.mul(n(m), n(g)), n(x)),
      }),
    ]
  }
  const steps: Step[] = [t.say('data.bar.read.step.across', { cat: name, kind: d.kind })]
  if (g !== 1) steps.push(t.say('data.bar.read.step.axis', { g }))
  steps.push(
    isHalf(x, g)
      ? t.say('data.bar.read.step.half', { kind: d.kind, lo: x - g / 2, hi: x + g / 2, v: x })
      : t.say('data.bar.read.step.ends', { kind: d.kind, v: x }),
  )
  return steps
}

export const barGenerator = defineGenerator({
  id: 'data.bar.read.basic',
  skill: 'data.bar.read',
  levels: LEVELS,
  generate,
  check,
  answer: (d: BarData) =>
    d.form === 'most' || d.form === 'least'
      ? { kind: 'choice', count: d.cats.length, correct: extreme(d) }
      : { kind: 'number', value: rat(answerOf(d)) },
  bugs: bugsOf,
  render(d, t) {
    const lead = t.say(`data.bar.read.survey.${d.survey}`)
    const scenes = [chart(t, d)]
    const input = { kind: 'number' } as const
    switch (d.form) {
      case 'most':
      case 'least':
        return {
          ...t.say(`data.bar.read.prompt.${d.form}`, { lead }),
          scenes,
          input: { kind: 'choice', options: catLabels(t, d.cats) },
        }
      case 'more':
        return {
          ...t.say('data.bar.read.prompt.more', {
            lead,
            a: cat(t, d.cats[d.i]!),
            b: cat(t, d.cats[d.j ?? 0]!),
          }),
          scenes,
          input,
        }
      case 'complete':
        return {
          ...t.say('data.bar.read.prompt.complete', {
            lead,
            total: sum(d.values),
            cat: cat(t, d.cats[d.i]!),
          }),
          scenes,
          input,
        }
      case 'total':
        return { ...t.say('data.bar.read.prompt.total', { lead }), scenes, input }
      case 'value':
        return {
          ...t.say('data.bar.read.prompt.value', { lead, cat: cat(t, d.cats[d.i]!) }),
          scenes,
          input,
        }
    }
  },
  explain(d, t) {
    const x = answerOf(d)
    switch (d.form) {
      case 'most':
      case 'least': {
        const e = extreme(d)
        return [
          t.say('data.bar.read.step.compare', { list: valueList(t, d.cats, d.values) }),
          t.say(`data.bar.read.step.${d.form}`, { cat: cat(t, d.cats[e]!), v: d.values[e]! }),
        ]
      }
      case 'more': {
        const a = d.values[d.i]!
        const b = d.values[d.j ?? 0]!
        return [
          t.say('data.bar.read.step.both', {
            a: cat(t, d.cats[d.i]!),
            va: a,
            b: cat(t, d.cats[d.j ?? 0]!),
            vb: b,
          }),
          t.say('data.bar.read.step.gap', { eq: diffEq(a, b) }),
        ]
      }
      case 'complete': {
        const total = sum(d.values)
        const others = d.values.filter((_, k) => k !== d.i)
        return [
          t.say('data.bar.read.step.others', { eq: sumEq(others) }),
          t.say('data.bar.read.step.missing', {
            total,
            eq: diffEq(total, sum(others)),
            cat: cat(t, d.cats[d.i]!),
          }),
        ]
      }
      case 'total':
        return [
          t.say('data.bar.read.step.read-all', { list: valueList(t, d.cats, d.values) }),
          t.say('data.bar.read.step.add-all', { eq: sumEq(d.values) }),
        ]
      case 'value':
        return readSteps(t, d, x)
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'most':
      case 'least':
        return [t.say(`data.bar.read.hint.${d.form}`), t.say('data.bar.read.hint.compare')]
      case 'more':
        return [
          t.say('data.bar.read.hint.both'),
          t.say('data.bar.read.hint.minus', { a: d.values[d.i]!, b: d.values[d.j ?? 0]! }),
        ]
      case 'complete':
        return [
          t.say('data.bar.read.hint.others'),
          t.say('data.bar.read.hint.up-to', { total: sum(d.values) }),
        ]
      case 'total':
        return [t.say('data.bar.read.hint.read-all'), t.say('data.bar.read.hint.add-all')]
      case 'value':
        if (d.kind === 'pictogram')
          return [
            t.say('data.bar.read.hint.key', { k: d.step }),
            t.say('data.bar.read.hint.count-in', { k: d.step }),
          ]
        return [
          t.say('data.bar.read.hint.end', { kind: d.kind }),
          d.step === 1
            ? t.say('data.bar.read.hint.across')
            : t.say('data.bar.read.hint.axis', { g: d.step }),
        ]
    }
  },
  feedback(tag, d, t) {
    const x = answerOf(d)
    switch (tag) {
      case 'data.bar.read.grid-count':
        return t.say('data.bar.read.feedback.grid-count', { g: d.step })
      case 'data.bar.read.key-ignored':
        return t.say('data.bar.read.feedback.key-ignored', { k: d.step })
      case 'data.bar.read.between-lines-lower':
        return t.say('data.bar.read.feedback.between-lines-lower', {
          lo: x - d.step / 2,
          hi: x + d.step / 2,
        })
      case 'data.bar.read.difference-as-value':
        return t.say('data.bar.read.feedback.difference-as-value', { a: cat(t, d.cats[d.i]!) })
      case 'data.bar.read.added-for-difference':
        return t.say('data.bar.read.feedback.added-for-difference')
      case 'data.table.read.missing-added':
        return t.say('data.bar.read.feedback.missing-added', { total: sum(d.values) })
      case 'data.tally.least-for-most':
        return t.say('data.bar.read.feedback.least-for-most', { asked: d.form })
      default:
        return undefined
    }
  },
})
