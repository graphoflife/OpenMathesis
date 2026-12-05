/**
 * Tally charts (`data.tally`, year 1, theory.md sections 3–6): L1 count one row up to 10, L2 one row
 * up to 20 with bundles of five, L3 count pictures and fill in the missing row, L4 which has the most
 * or the least (choice). Young-learner texts (docs/authoring/young-learners.md).
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type ChartScene,
  type LevelDef,
  localized,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  allDistinct,
  cat,
  catLabels,
  countList,
  extremeIndex,
  n,
  pickCats,
  valueList,
} from './common.ts'

export interface TallyData {
  readonly form: 'count' | 'complete' | 'most' | 'least'
  readonly context: 'fruit' | 'weather'
  /** Category ids (messages `data.charts.cat.<id>`). */
  readonly cats: readonly string[]
  readonly values: readonly number[]
  /** The asked row (count, complete). */
  readonly ask: number
}

interface TallyLevel extends LevelDef {
  readonly stage: 'ten' | 'twenty' | 'complete' | 'compare'
}

const LEVELS: readonly TallyLevel[] = [
  {
    b: -1.2,
    stage: 'ten',
    names: localized(
      'Striche zählen bis 10',
      'Compter les traits jusqu’à 10',
      'Contare le tacche fino a 10',
      'Counting strokes to 10',
      'Dumbrar strivlas fin 10',
    ),
  },
  {
    b: -0.4,
    stage: 'twenty',
    names: localized(
      'Fünferbündel bis 20',
      'Paquets de cinq jusqu’à 20',
      'Gruppi di cinque fino a 20',
      'Bundles of five to 20',
      'Pachets da tschintg fin 20',
    ),
  },
  {
    b: 0.4,
    stage: 'complete',
    names: localized(
      'Bilder zählen und eintragen',
      'Compter des images et noter',
      'Contare figure e segnare',
      'Count pictures and fill in',
      'Dumbrar maletgs e notar',
    ),
  },
  {
    b: 1.2,
    stage: 'compare',
    names: localized(
      'Am meisten, am wenigsten',
      'Le plus, le moins',
      'Il più, il meno',
      'The most, the least',
      'Il pli bler, il pli pauc',
    ),
  },
]

const bundles = (v: number) => Math.floor(v / 5)
const singles = (v: number) => v % 5

function pickValues(rng: Rng, k: number, lo: number, hi: number, distinct: boolean): number[] {
  if (distinct) return rng.sample(range(lo, hi), k)
  return Array.from({ length: k }, () => rng.int(lo, hi))
}

const range = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)

function generate(level: TallyLevel, rng: Rng): TallyData {
  const context = rng.pick(['fruit', 'weather'] as const)
  switch (level.stage) {
    case 'ten': {
      const cats = pickCats(rng, context, 3)
      const ask = rng.int(0, 2)
      const values = pickValues(rng, 3, 1, 10, false).map((v, i) =>
        i === ask ? rng.int(3, 10) : v,
      )
      return { form: 'count', context, cats, values, ask }
    }
    case 'twenty': {
      const k = rng.int(3, 4)
      const cats = pickCats(rng, context, k)
      const ask = rng.int(0, k - 1)
      const values = pickValues(rng, k, 2, 20, false).map((v, i) =>
        i === ask ? rng.int(11, 20) : v,
      )
      return { form: 'count', context, cats, values, ask }
    }
    case 'complete': {
      const cats = pickCats(rng, context, 3)
      return {
        form: 'complete',
        context,
        cats,
        values: pickValues(rng, 3, 3, 12, false),
        ask: rng.int(0, 2),
      }
    }
    case 'compare': {
      const k = rng.int(3, 4)
      return {
        form: rng.chance(0.5) ? 'most' : 'least',
        context,
        cats: pickCats(rng, context, k),
        values: pickValues(rng, k, 2, 20, true),
        ask: 0,
      }
    }
  }
}

function check(d: TallyData, level: TallyLevel): string[] {
  const problems: string[] = []
  const k = d.cats.length
  if (d.values.length !== k || k < 3 || k > 4) problems.push('3 or 4 rows, one value each')
  if (!d.values.every((v) => Number.isInteger(v) && v >= 1 && v <= 20)) problems.push('values 1–20')
  if (d.ask < 0 || d.ask >= k) problems.push('ask is a row')
  const asked = d.values[d.ask] ?? 0
  switch (level.stage) {
    case 'ten':
      if (d.form !== 'count' || k !== 3 || d.values.some((v) => v > 10) || asked < 3)
        problems.push('count a row of 3–10 strokes')
      break
    case 'twenty':
      if (d.form !== 'count' || asked < 11) problems.push('count a row of 11–20 strokes')
      break
    case 'complete':
      if (d.form !== 'complete' || k !== 3 || d.values.some((v) => v < 3 || v > 12))
        problems.push('3 rows of 3–12 pictures')
      break
    case 'compare':
      if ((d.form !== 'most' && d.form !== 'least') || !allDistinct(d.values))
        problems.push('most or least of distinct values')
      break
  }
  return problems
}

const extreme = (d: TallyData) => extremeIndex(d.values, d.form === 'most') ?? 0
const opposite = (d: TallyData) => extremeIndex(d.values, d.form !== 'most') ?? 0

function bugsOf(d: TallyData): BugDef[] {
  if (d.form === 'most' || d.form === 'least') {
    const wrong = opposite(d)
    return wrong === extreme(d)
      ? []
      : [{ tag: 'data.tally.least-for-most', answer: { kind: 'choice', index: wrong } }]
  }
  if (d.form === 'complete') return []
  const v = d.values[d.ask]!
  const b = bundles(v)
  const e = singles(v)
  return distinctBugs(numberValue(v), [
    b >= 1 ? { tag: 'data.tally.bundle-as-four', answer: numberValue(4 * b + e) } : undefined,
    b >= 2 ? { tag: 'data.tally.bundle-as-one', answer: numberValue(b + e) } : undefined,
  ])
}

function tallyScene(t: Toolkit, d: TallyData, ask?: number): ChartScene {
  return {
    type: 'chart',
    kind: 'tally',
    categories: catLabels(t, d.cats),
    values: d.values.map((v, i) => (i === ask ? 0 : v)),
    ...(ask === undefined ? {} : { ask }),
    conceal: true,
  }
}

/** The pictures to count: one symbol per object. */
function pictures(t: Toolkit, d: TallyData): ChartScene {
  return {
    type: 'chart',
    kind: 'pictogram',
    categories: catLabels(t, d.cats),
    values: d.values,
    perIcon: 1,
    tone: 'b',
    conceal: true,
  }
}

/** Counting one row: bundles in fives, then the single strokes. */
function countSteps(t: Toolkit, v: number): Step[] {
  const b = bundles(v)
  const e = singles(v)
  if (b === 0) return [t.say('data.tally.step.ones', { list: countList(t, 1, v), v })]
  const steps: Step[] = [
    t.say('data.tally.step.bundle'),
    t.say('data.tally.step.bundles', { b, list: countList(t, 5, 5 * b) }),
  ]
  steps.push(
    e === 0
      ? t.say('data.tally.step.no-singles', { v })
      : t.say('data.tally.step.singles', { e, eq: E.eq(E.add(n(5 * b), n(e)), n(v)) }),
  )
  return steps
}

export const tallyGenerator = defineGenerator({
  id: 'data.tally.basic',
  skill: 'data.tally',
  levels: LEVELS,
  generate,
  check,
  answer: (d: TallyData) =>
    d.form === 'most' || d.form === 'least'
      ? { kind: 'choice', count: d.cats.length, correct: extreme(d) }
      : { kind: 'number', value: rat(d.values[d.ask]!) },
  bugs: bugsOf,
  render(d, t) {
    const lead = t.say(`data.tally.lead.${d.context}`)
    if (d.form === 'most' || d.form === 'least') {
      return {
        ...t.say(`data.tally.prompt.${d.form}`, { lead }),
        scenes: [tallyScene(t, d)],
        input: { kind: 'choice', options: catLabels(t, d.cats) },
      }
    }
    const name = cat(t, d.cats[d.ask]!)
    if (d.form === 'complete') {
      return {
        ...t.say('data.tally.prompt.complete', { lead, cat: name }),
        scenes: [pictures(t, d), tallyScene(t, d, d.ask)],
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('data.tally.prompt.count', { lead, cat: name }),
      scenes: [tallyScene(t, d)],
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    if (d.form === 'most' || d.form === 'least') {
      const i = extreme(d)
      return [
        t.say('data.tally.step.compare', { list: valueList(t, d.cats, d.values) }),
        t.say(`data.tally.step.${d.form}`, { cat: cat(t, d.cats[i]!), v: d.values[i]! }),
      ]
    }
    const v = d.values[d.ask]!
    const name = cat(t, d.cats[d.ask]!)
    if (d.form === 'complete') {
      return [
        t.say('data.tally.step.pictures', { cat: name, v }),
        t.say('data.tally.step.draw', { v }),
      ]
    }
    return [t.say('data.tally.step.row', { cat: name }), ...countSteps(t, v)]
  },
  hints(d, t) {
    if (d.form === 'most' || d.form === 'least')
      return [t.say(`data.tally.hint.${d.form}`), t.say('data.tally.hint.compare')]
    if (d.form === 'complete')
      return [
        t.say('data.tally.hint.pictures', { cat: cat(t, d.cats[d.ask]!) }),
        t.say('data.tally.hint.one-each'),
      ]
    return bundles(d.values[d.ask]!) === 0
      ? [t.say('data.tally.hint.point'), t.say('data.tally.hint.ones')]
      : [t.say('data.tally.hint.bundles'), t.say('data.tally.hint.bundle-five')]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'data.tally.bundle-as-four':
        return t.say('data.tally.feedback.bundle-as-four')
      case 'data.tally.bundle-as-one':
        return t.say('data.tally.feedback.bundle-as-one')
      case 'data.tally.least-for-most':
        return t.say('data.tally.feedback.least-for-most', { asked: d.form })
      default:
        return undefined
    }
  },
})
