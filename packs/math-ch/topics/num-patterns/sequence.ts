/**
 * Number sequences (Zahlenfolgen, theory.md sections 1, 3, 5–8 C): the next or
 * a missing term of a sequence made by a rule from a small catalogue
 * (constant, alternating and growing steps; doubling, squares and triangular
 * numbers, extended). An item is kept only when no other catalogue rule fits
 * the shown terms with a different answer (section 7). `explain` writes the
 * jumps under the gaps.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type DotFieldScene,
  type LevelDef,
  type NumberLineScene,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { rowSaid, stepLabel } from './shared.ts'

export type SequenceRule =
  'constant' | 'alternating' | 'growing' | 'doubling' | 'squares' | 'triangular'

export interface SequenceData {
  readonly rule: SequenceRule
  /** All terms, the asked one included. */
  readonly terms: readonly number[]
  /** Index of the asked term: the last (next term) or one inside. */
  readonly ask: number
  /** House numbers on one side of a street (steps of 2). */
  readonly houses: boolean
}

type SequenceStage = 'steps' | 'any' | 'constant' | 'pattern' | 'special'

interface SequenceLevel extends LevelDef {
  readonly stage: SequenceStage
}

const SEQUENCE_LEVELS: readonly SequenceLevel[] = [
  {
    b: -1.2,
    stage: 'steps',
    names: localized(
      'In Schritten von 1, 2, 5, 10',
      'Par pas de 1, 2, 5, 10',
      'A passi di 1, 2, 5, 10',
      'In steps of 1, 2, 5, 10',
      'En pass da 1, 2, 5, 10',
    ),
  },
  {
    b: -0.5,
    stage: 'any',
    names: localized(
      'Vorwärts und rückwärts, Lücken',
      'En avant et en arrière, trous',
      'Avanti e indietro, buchi',
      'Forwards and backwards, gaps',
      'Enavant ed enavos, mancanzas',
    ),
  },
  {
    b: 0.2,
    stage: 'constant',
    names: localized(
      'Gleiche Sprünge von 3 bis 9',
      'Mêmes sauts de 3 à 9',
      'Salti uguali da 3 a 9',
      'Equal steps from 3 to 9',
      'Sigls eguals da 3 fin 9',
    ),
  },
  {
    b: 0.9,
    stage: 'pattern',
    names: localized(
      'Abwechselnde und wachsende Sprünge',
      'Sauts alternés et sauts qui grandissent',
      'Salti alternati e salti che crescono',
      'Alternating and growing steps',
      'Sigls che midan e sigls che creschan',
    ),
  },
  {
    b: 1.6,
    stage: 'special',
    extended: true,
    names: localized(
      'Verdoppeln, Quadrat- und Dreieckszahlen',
      'Doubles, nombres carrés et triangulaires',
      'Raddoppi, numeri quadrati e triangolari',
      'Doubling, square and triangular numbers',
      'Dublar, dumbers quadrats e triangulars',
    ),
  },
]

// Rules ---------------------------------------------------------------------------------

const diffs = (s: readonly number[]) => s.slice(1).map((x, i) => x - s[i]!)

/** The catalogue rules a full sequence fits (section 7). */
const FITS: readonly ((s: readonly number[]) => boolean)[] = [
  // Constant steps.
  (s) => diffs(s).every((d, _, all) => d === all[0]),
  // Two alternating steps.
  (s) => diffs(s).every((d, i, all) => i < 2 || d === all[i - 2]),
  // Growing steps (constant second differences; squares and triangular numbers too).
  (s) => diffs(diffs(s)).every((d, _, all) => d === all[0]),
  // Doubling.
  (s) => s[0]! > 0 && s.every((x, i) => i === 0 || x === 2 * s[i - 1]!),
]

/** True when only the intended answer fits any catalogue rule. */
function unambiguous(terms: readonly number[], ask: number): boolean {
  const max = Math.max(...terms) * 2 + 20
  for (let x = 0; x <= max; x++) {
    if (x === terms[ask]) continue
    const s = terms.map((v, i) => (i === ask ? x : v))
    if (FITS.some((fits) => fits(s))) return false
  }
  return true
}

// Generating ----------------------------------------------------------------------------

const constantTerms = (start: number, step: number, count: number) =>
  Array.from({ length: count }, (_, i) => start + i * step)

function askOf(rng: Rng, count: number, gapChance: number): number {
  return rng.chance(gapChance) ? rng.int(1, count - 2) : count - 1
}

function constantItem(rng: Rng, step: number, lo: number, hi: number, gap: number): SequenceData {
  const count = 5
  const span = 4 * Math.abs(step)
  const start = step > 0 ? rng.int(lo, hi - span) : rng.int(lo + span, hi)
  return {
    rule: 'constant',
    terms: constantTerms(start, step, count),
    ask: askOf(rng, count, gap),
    houses: false,
  }
}

function generateSequence(level: SequenceLevel, rng: Rng): SequenceData {
  switch (level.stage) {
    case 'steps': {
      const step = rng.pick([1, 2, 5, 10])
      const k = rng.int(0, Math.floor((100 - 4 * step) / step))
      return { rule: 'constant', terms: constantTerms(k * step, step, 5), ask: 4, houses: false }
    }
    case 'any': {
      if (rng.chance(0.15)) {
        const start = rng.int(1, 60)
        return { rule: 'constant', terms: constantTerms(start, 2, 5), ask: 4, houses: true }
      }
      const step = rng.pick([1, 2, 5, 10]) * (rng.chance(0.6) ? 1 : -1)
      return constantItem(rng, step, 0, 100, 0.45)
    }
    case 'constant': {
      if (rng.chance(0.2)) {
        const size = rng.weighted<number>([
          [25, 1],
          [50, 2],
          [100, 2],
        ])
        const step = size * (rng.chance(0.65) ? 1 : -1)
        const k = rng.int(0, Math.floor((1000 - 4 * size) / size))
        const terms = constantTerms(step > 0 ? k * size : 1000 - k * size, step, 5)
        return { rule: 'constant', terms, ask: askOf(rng, 5, 0.4), houses: false }
      }
      const step = rng.int(3, 9) * (rng.chance(0.6) ? 1 : -1)
      return constantItem(rng, step, 0, 100, 0.45)
    }
    case 'pattern': {
      const count = 6
      if (rng.chance(0.5)) {
        const up = rng.int(2, 10)
        const other = rng.pick(
          [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter((d) => d !== up && up + d > 0),
        )
        const [d1, d2] = rng.chance(0.5) ? [up, other] : [other, up]
        const start = rng.int(d1 < 0 ? -d1 : 0, 30)
        const terms = [start]
        for (let i = 1; i < count; i++) terms.push(terms[i - 1]! + (i % 2 === 1 ? d1 : d2))
        return { rule: 'alternating', terms, ask: askOf(rng, count, 0.25), houses: false }
      }
      const first = rng.int(1, 5)
      const start = rng.int(0, 30)
      const terms = [start]
      for (let i = 1; i < count; i++) terms.push(terms[i - 1]! + first + i - 1)
      return { rule: 'growing', terms, ask: askOf(rng, count, 0.25), houses: false }
    }
    case 'special': {
      const rule = rng.weighted<SequenceRule>([
        ['doubling', 35],
        ['squares', 30],
        ['triangular', 35],
      ])
      if (rule === 'doubling') {
        const start = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 25, 30])
        const terms = constantTerms(0, 1, 5).map((i) => start * 2 ** i)
        return { rule, terms, ask: askOf(rng, 5, 0.3), houses: false }
      }
      const from = rng.int(1, rule === 'squares' ? 7 : 9)
      const terms = constantTerms(from, 1, 6).map((k) =>
        rule === 'squares' ? k * k : (k * (k + 1)) / 2,
      )
      return { rule, terms, ask: askOf(rng, 6, 0.2), houses: false }
    }
  }
}

function sequenceProblems(d: SequenceData, level: SequenceLevel): string[] {
  const problems: string[] = []
  const s = d.terms
  const ds = diffs(s)
  const max = level.stage === 'special' || ds.some((x) => Math.abs(x) >= 25) ? 1000 : 100
  if (s.some((x) => !Number.isInteger(x) || x < 0 || x > max))
    problems.push(`terms must be 0–${max}`)
  if (d.ask < 1 || d.ask >= s.length) problems.push('the asked term must not be the first')
  const shown = s.length - 1
  const minShown = d.rule === 'constant' || d.rule === 'doubling' ? 4 : 5
  if (shown < minShown) problems.push(`show at least ${minShown} terms`)
  if (!unambiguous(s, d.ask)) problems.push('another rule fits the shown terms')
  const rules: Readonly<Record<SequenceStage, readonly SequenceRule[]>> = {
    steps: ['constant'],
    any: ['constant'],
    constant: ['constant'],
    pattern: ['alternating', 'growing'],
    special: ['doubling', 'squares', 'triangular'],
  }
  if (!rules[level.stage].includes(d.rule)) problems.push(`rule ${d.rule} not in the level`)
  if (d.rule === 'constant') {
    const step = ds[0]!
    const sizes: Readonly<Record<string, readonly number[]>> = {
      steps: [1, 2, 5, 10],
      any: [1, 2, 5, 10],
      constant: [3, 4, 5, 6, 7, 8, 9, 25, 50, 100],
    }
    if (!(sizes[level.stage] ?? []).includes(Math.abs(step)))
      problems.push('step size not in the level')
    if (level.stage === 'steps' && (step < 0 || s[0]! % step !== 0 || d.ask !== s.length - 1))
      problems.push('forwards from a multiple of the step, next term')
    if (d.houses && (step !== 2 || d.ask !== s.length - 1))
      problems.push('house numbers go in steps of 2')
  }
  return problems
}

// Explaining ----------------------------------------------------------------------------

/** The jump between terms i and i + 1, as "+5" with "plus 5" spoken. */
function jumpSaid(t: Toolkit, d: number): Said {
  return t.say('num.sequence.jump', { dir: d < 0 ? 'down' : 'up', k: Math.abs(d) })
}

/** The jumps between neighbouring shown terms. */
function knownJumps(d: SequenceData): number[] {
  return diffs(d.terms).filter((_, i) => i !== d.ask && i + 1 !== d.ask)
}

function jumpsSaid(t: Toolkit, jumps: readonly number[]): Said {
  const parts = jumps.map((j) => jumpSaid(t, j))
  return {
    text: parts.map((p) => p.text).join(', '),
    spoken: parts.map((p) => p.spoken).join(', '),
  }
}

/** The shown terms on an empty number line, with their jumps labelled. */
function jumpLine(d: SequenceData, withAnswer = false): NumberLineScene {
  const s = d.terms
  const visible = s.map((_, i) => withAnswer || i !== d.ask)
  const marks = s.flatMap((at, i) =>
    visible[i] ? [{ at, tone: i === d.ask ? ('b' as const) : ('a' as const) }] : [],
  )
  const jumps = s
    .slice(1)
    .flatMap((to, i) =>
      visible[i] && visible[i + 1] ? [{ from: s[i]!, to, label: stepLabel(to - s[i]!) }] : [],
    )
  return {
    type: 'number-line',
    min: Math.min(...s),
    max: Math.max(...s),
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks,
    jumps,
  }
}

const answerOf = (d: SequenceData) => d.terms[d.ask]!

/** The step that leads to the asked term: from the term before it. */
function finalStep(d: SequenceData, t: Toolkit): Step {
  const s = d.terms
  const prev = s[d.ask - 1]!
  const x = answerOf(d)
  const jump = x - prev
  const eq =
    d.rule === 'doubling'
      ? E.eq(E.add(E.num(prev), E.num(prev)), E.num(x))
      : E.eq(
          jump < 0 ? E.sub(E.num(prev), E.num(-jump)) : E.add(E.num(prev), E.num(jump)),
          E.num(x),
        )
  if (d.ask === s.length - 1) {
    return {
      ...t.say(d.rule === 'doubling' ? 'num.sequence.step.double-next' : 'num.sequence.step.next', {
        jump: jumpSaid(t, jump),
        prev,
        eq,
      }),
      scene: jumpLine(d, true),
    }
  }
  const next = s[d.ask + 1]!
  const out = next - x
  return {
    ...t.say(d.rule === 'doubling' ? 'num.sequence.step.double-gap' : 'num.sequence.step.gap', {
      jump: jumpSaid(t, jump),
      prev,
      eq,
      check: E.eq(
        d.rule === 'doubling'
          ? E.add(E.num(x), E.num(x))
          : out < 0
            ? E.sub(E.num(x), E.num(-out))
            : E.add(E.num(x), E.num(out)),
        E.num(next),
      ),
    }),
    scene: jumpLine(d, true),
  }
}

function ruleStep(d: SequenceData, t: Toolkit): Said {
  const ds = diffs(d.terms)
  switch (d.rule) {
    case 'constant':
      return t.say('num.sequence.step.constant', { jump: jumpSaid(t, ds[0]!) })
    case 'alternating':
      return t.say('num.sequence.step.alternating', {
        first: jumpSaid(t, ds[0]!),
        second: jumpSaid(t, ds[1]!),
      })
    case 'growing':
    case 'squares':
    case 'triangular':
      return t.say('num.sequence.step.growing', { k: ds[1]! - ds[0]! })
    case 'doubling':
      return t.say('num.sequence.step.doubling', {
        eq: E.eq(E.add(E.num(d.terms[0]!), E.num(d.terms[0]!)), E.num(d.terms[1]!)),
      })
  }
}

function squareScene(k: number): DotFieldScene {
  return { type: 'dot-field', rows: k, cols: k }
}

// The generator -------------------------------------------------------------------------

/** A problem of each stage that passes the checks, if sampling finds none. */
const SEQUENCE_FALLBACK: Readonly<Record<SequenceStage, SequenceData>> = {
  steps: { rule: 'constant', terms: [66, 67, 68, 69, 70], ask: 4, houses: false },
  any: { rule: 'constant', terms: [74, 72, 70, 68, 66], ask: 4, houses: false },
  constant: { rule: 'constant', terms: [9, 18, 27, 36, 45], ask: 2, houses: false },
  pattern: { rule: 'alternating', terms: [9, 12, 14, 17, 19, 22], ask: 5, houses: false },
  special: { rule: 'squares', terms: [36, 49, 64, 81, 100, 121], ask: 5, houses: false },
}

export const sequenceGenerator = defineGenerator({
  id: 'num.sequence.basic',
  skill: 'num.sequence',
  levels: SEQUENCE_LEVELS,
  candidate: generateSequence,
  fallback: (level) => SEQUENCE_FALLBACK[level.stage],
  attempts: 100,
  check: sequenceProblems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const s = d.terms
    const ds = diffs(s)
    const x = answerOf(d)
    const last = d.ask === s.length - 1
    if (d.rule === 'constant') {
      const step = ds[0]!
      if (Math.abs(step) < 3 || Math.abs(step) > 10) return []
      return distinctBugs(numberValue(x), [
        {
          tag: 'num.sequence.count-start',
          answer: numberValue(s[d.ask - 1]! + step - Math.sign(step)),
        },
      ])
    }
    if (!last) return []
    const prev = s[d.ask - 1]!
    return distinctBugs(numberValue(x), [
      { tag: 'num.sequence.repeat-last-step', answer: numberValue(prev + ds[d.ask - 2]!) },
      { tag: 'num.sequence.first-step', answer: numberValue(prev + ds[0]!) },
    ])
  },
  render(d, t) {
    const row = rowSaid(
      t,
      d.terms.map((x, i) => (i === d.ask ? null : x)),
    )
    if (d.houses)
      return { ...t.say('num.sequence.prompt.houses', { row }), input: { kind: 'number' } }
    return {
      ...t.say(
        d.ask === d.terms.length - 1 ? 'num.sequence.prompt.next' : 'num.sequence.prompt.gap',
        {
          row,
        },
      ),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const steps: Step[] = [
      {
        ...t.say('num.sequence.step.jumps', { jumps: jumpsSaid(t, knownJumps(d)) }),
        scene: jumpLine(d),
      },
      ruleStep(d, t),
    ]
    if (d.rule === 'triangular') steps.push(t.say('num.sequence.step.triangular'))
    steps.push(finalStep(d, t))
    if (d.rule === 'squares') {
      const k = Math.round(Math.sqrt(answerOf(d)))
      steps.push({
        ...t.say('num.sequence.step.squares', {
          eq: E.eq(E.mul(E.num(k), E.num(k)), E.num(k * k)),
        }),
        ...(k <= 20 ? { scene: squareScene(k) } : {}),
      })
    }
    return steps
  },
  hints(d, t) {
    const s = d.terms
    const i = d.ask >= 2 ? 0 : d.ask + 1
    const [a, b] = [s[i]!, s[i + 1]!]
    const first = t.say('num.sequence.hint.jumps')
    switch (d.rule) {
      case 'constant':
        return [first, t.say('num.sequence.hint.first-jump', { a, b, jump: jumpSaid(t, b - a) })]
      case 'alternating':
        return [first, t.say('num.sequence.hint.alternating')]
      case 'doubling':
        return [first, t.say('num.sequence.hint.doubling')]
      default:
        return [first, t.say('num.sequence.hint.growing')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.sequence.repeat-last-step':
        return t.say('num.sequence.feedback.repeat-last', { jumps: jumpsSaid(t, knownJumps(d)) })
      case 'num.sequence.first-step':
        return t.say('num.sequence.feedback.first-step', { jumps: jumpsSaid(t, knownJumps(d)) })
      case 'num.sequence.count-start':
        return t.say('num.sequence.feedback.count-start', {
          from: d.terms[d.ask - 1]!,
          jump: jumpSaid(t, d.terms[1]! - d.terms[0]!),
        })
      default:
        return undefined
    }
  },
})
