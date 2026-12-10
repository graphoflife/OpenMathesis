/**
 * Fractions on the number line (`frac.number-line`, theory.md sections 3 and 4): L1 halves,
 * quarters, fifths, tenths between 0 and 1; L2 thirds, sixths, eighths; L3 beyond 1; L4 finding the
 * right point (extended).
 */
import { E, rat, type AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type NumberLineScene,
  type Step,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr } from '../../src/lib.ts'
import { byValue, range } from './common.ts'

/**
 * A point a/b on a line from 0 to L. 'read' asks for the fraction at the
 * point; 'choose' names a/b and asks which of the points A, B, C it is
 * (`points`: positions in steps of 1/b, left to right).
 */
export interface NumberLineData {
  readonly form: 'read' | 'choose'
  readonly a: number
  readonly b: number
  readonly L: number
  readonly points: readonly number[]
}

interface LineLevel extends LevelDef {
  readonly form: 'read' | 'choose'
  readonly dens: readonly number[]
  readonly lengths: readonly number[]
}

const LINE_LEVELS: readonly LineLevel[] = [
  {
    b: -1,
    form: 'read',
    dens: [2, 4, 5, 10],
    lengths: [1],
    names: localized(
      'Halbe, Viertel, Fünftel, Zehntel zwischen 0 und 1',
      'Demis, quarts, cinquièmes, dixièmes entre 0 et 1',
      'Mezzi, quarti, quinti, decimi tra 0 e 1',
      'Halves, quarters, fifths, tenths between 0 and 1',
      'Mezs, quarts, tschintgavels, diesavels tranter 0 ed 1',
    ),
  },
  {
    b: -0.3,
    form: 'read',
    dens: [3, 6, 8],
    lengths: [1],
    names: localized(
      'Drittel, Sechstel, Achtel',
      'Tiers, sixièmes, huitièmes',
      'Terzi, sesti, ottavi',
      'Thirds, sixths, eighths',
      'Terzs, sisavels, otgavels',
    ),
  },
  {
    b: 0.5,
    form: 'read',
    dens: [2, 3, 4, 5, 6],
    lengths: [2, 3],
    names: localized('Über 1 hinaus', 'Au-delà de 1', 'Oltre 1', 'Beyond 1', 'Sur 1 ora'),
  },
  {
    b: 1.2,
    form: 'choose',
    dens: [3, 4, 5, 6, 8],
    lengths: [2, 3],
    extended: true,
    names: localized(
      'Den richtigen Punkt finden',
      'Trouver le bon point',
      'Trovare il punto giusto',
      'Finding the right point',
      'Chattar il dretg punct',
    ),
  },
]

const LETTERS = ['A', 'B', 'C'] as const

/** Where a mistake puts a/b, in steps of 1/b, with its tag. */
function misplaced(a: number, b: number, L: number): { at: number; tag: string | null }[] {
  const out: { at: number; tag: string | null }[] = []
  if (a < b && L >= 2) out.push({ at: a * L, tag: 'frac.number-line.whole-line-as-unit' })
  if (a > b) out.push({ at: a % b, tag: 'frac.number-line.whole-ignored' })
  out.push({ at: a - 1, tag: 'frac.number-line.count-ticks' })
  // Other points near a/b, nearest first, for when the mistakes fall on whole numbers.
  for (let k = 1; k <= L * b; k++) out.push({ at: a + k, tag: null }, { at: a - k, tag: null })
  return out
}

/** Two wrong points: inside the line, not on a whole number, different from a/b and each other. */
function distractors(a: number, b: number, L: number): number[] {
  const chosen: number[] = []
  for (const { at } of misplaced(a, b, L)) {
    if (chosen.length === 2) break
    if (at <= 0 || at >= L * b || at % b === 0 || at === a || chosen.includes(at)) continue
    chosen.push(at)
  }
  return chosen
}

function lineScene(
  d: NumberLineData,
  labelled: boolean,
  marks: NumberLineScene['marks'],
): NumberLineScene {
  return {
    type: 'number-line',
    min: 0,
    max: d.L,
    tick: 1,
    labelEvery: labelled && d.L * d.b <= 12 ? 1 : d.b,
    fractions: { den: d.b },
    marks,
  }
}

export const numberLineGenerator = defineGenerator({
  id: 'frac.number-line.basic',
  skill: 'frac.number-line',
  levels: LINE_LEVELS,
  generate(level, rng): NumberLineData {
    const b = rng.pick(level.dens)
    const L = rng.pick(level.lengths)
    const inner = range(L * b).filter((k) => k > 0 && k % b !== 0)
    // On longer lines most points lie above 1, some below (the whole is still 0 to 1).
    const above = inner.filter((k) => k > b)
    const a =
      L > 1 && above.length > 0 && rng.chance(0.7)
        ? rng.pick(above)
        : rng.pick(inner.filter((k) => L === 1 || k < b))
    if (level.form === 'read') return { form: 'read', a, b, L, points: [] }
    return { form: 'choose', a, b, L, points: [a, ...distractors(a, b, L)].sort(byValue) }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form || !level.dens.includes(d.b) || !level.lengths.includes(d.L))
      problems.push('does not fit the level')
    if (d.a <= 0 || d.a >= d.L * d.b || d.a % d.b === 0)
      problems.push('the point must lie between whole numbers')
    if (d.form === 'choose') {
      if (d.points.length !== 3 || new Set(d.points).size !== 3 || !d.points.includes(d.a))
        problems.push('three different points, one of them a/b')
      if (d.points.some((p) => p <= 0 || p >= d.L * d.b || p % d.b === 0))
        problems.push('points between whole numbers')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'choose') return { kind: 'choice', count: 3, correct: d.points.indexOf(d.a) }
    return { kind: 'fraction', value: rat(d.a, d.b), mixed: 'allow' }
  },
  bugs(d) {
    const { a, b, L } = d
    if (d.form === 'choose') {
      // Each wrong point once, with the first mistake that puts a/b there.
      const seen = new Set<number>()
      const bugs: { tag: string; answer: AnswerValue }[] = []
      for (const { at, tag } of misplaced(a, b, L)) {
        const index = d.points.indexOf(at)
        if (!tag || index < 0 || at === a || seen.has(index)) continue
        seen.add(index)
        bugs.push({ tag, answer: { kind: 'choice', index } })
      }
      return bugs
    }
    return distinctBugs(fractionValue(a, b), [
      { tag: 'frac.number-line.count-ticks', answer: fractionValue(a, b + 1) },
      a < b - 1
        ? { tag: 'frac.number-line.count-ticks', answer: fractionValue(a, b - 1) }
        : undefined,
      L >= 2
        ? { tag: 'frac.number-line.whole-line-as-unit', answer: fractionValue(a, b * L) }
        : undefined,
      a > b
        ? { tag: 'frac.number-line.whole-ignored', answer: fractionValue(a % b, b) }
        : undefined,
    ])
  },
  render(d, t) {
    if (d.form === 'choose') {
      return {
        ...t.say('frac.number-line.prompt.choose', { f: fracExpr(d.a, d.b) }),
        scenes: [
          lineScene(
            d,
            false,
            d.points.map((p, i) => ({ at: p / d.b, label: LETTERS[i]! })),
          ),
        ],
        input: { kind: 'choice', options: [...LETTERS] },
      }
    }
    return {
      ...t.say('frac.number-line.prompt.read'),
      scenes: [lineScene(d, false, [{ at: d.a / d.b, label: '?' }])],
      input: { kind: 'fraction' },
    }
  },
  explain(d, t) {
    const { a, b } = d
    const f = fracExpr(a, b)
    const jumps = range(a).map((k) => ({ from: k / b, to: (k + 1) / b }))
    const steps: Step[] = [
      {
        ...t.say('frac.number-line.step.steps', { b, u: fracExpr(1, b) }),
        scene: lineScene(d, true, []),
      },
    ]
    if (a > b)
      steps.push(t.say('frac.number-line.step.past-one', { b, eq: E.eq(fracExpr(b, b), E.num(1)) }))
    const marked = lineScene(d, true, [{ at: a / b, tone: 'a' }])
    if (d.form === 'choose') {
      steps.push(
        { ...t.say('frac.number-line.step.count-to', { a, f }), scene: { ...marked, jumps } },
        t.say('frac.number-line.step.chosen', { p: LETTERS[d.points.indexOf(a)]!, f }),
      )
      return steps
    }
    steps.push({ ...t.say('frac.number-line.step.point', { a, f }), scene: { ...marked, jumps } })
    const value = rat(a, b)
    if (value.d !== b)
      steps.push(t.say('frac.number-line.step.same', { f, g: fracExpr(value.n, value.d) }))
    return steps
  },
  hints(d, t) {
    return [
      t.say('frac.number-line.hint.spaces'),
      d.form === 'choose'
        ? t.say('frac.number-line.hint.count', { b: d.b, a: d.a })
        : t.say('frac.number-line.hint.step', { u: fracExpr(1, d.b) }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.number-line.count-ticks')
      return t.say('frac.number-line.feedback.count-ticks', { b: d.b })
    if (tag === 'frac.number-line.whole-line-as-unit')
      return t.say('frac.number-line.feedback.whole-line', { b: d.b })
    if (tag === 'frac.number-line.whole-ignored')
      return t.say('frac.number-line.feedback.whole-ignored', { b: d.b })
    return undefined
  },
})
