/**
 * fn.graph.read.basic (theory.md section 3, fn.graph.read): one line in the coordinate plane.
 *
 * L1 y at a given x, grid step 1; L2 x at a given y; L3 grid step 2 or 5, every second tick labelled;
 * L4 rising, falling or constant, from a graph or from the equation (choice); L5 which of three lines
 * belongs to a table of values (choice).
 */
import { E, R, rat, type AnswerSpec, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type PlaneScene,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  label,
  lineEq,
  lineTermSwapped,
  linePlane,
  pt,
  slope,
  toNum,
  W,
  y,
  yAt,
  type Slope,
} from './shared.ts'

type Form = 'y-at' | 'x-at' | 'trend' | 'match'

export interface GraphLine {
  readonly m: Slope
  readonly q: number
}

export interface FnGraphReadData {
  readonly form: Form
  readonly m: Slope
  readonly q: number
  /** Grid step of both axes. */
  readonly g: number
  /** The given x (y-at) or y (x-at). */
  readonly at: number
  /** Trend: shown as a graph or as an equation (swapped: y = q + mx). */
  readonly show?: 'graph' | 'equation'
  readonly swapped?: boolean
  /** Match: the three lines g, h, k in order, the correct one at `correct`; the table's x values. */
  readonly lines?: readonly GraphLine[]
  readonly correct?: number
  readonly xs?: readonly number[]
}

interface GraphLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly GraphLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'y-Wert ablesen',
      'Lire une valeur de y',
      'Leggere un valore di y',
      'Read a value of y',
      'Leger ina valur y',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'x-Wert ablesen',
      'Lire une valeur de x',
      'Leggere un valore di x',
      'Read a value of x',
      'Leger ina valur x',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'Achsen in Schritten von 2 oder 5',
      'Axes graduées de 2 en 2 ou de 5 en 5',
      'Assi con passo 2 o 5',
      'Axes in steps of 2 or 5',
      'Axas en pass da 2 u 5',
    ),
  },
  {
    b: 0.5,
    stage: 4,
    names: localized(
      'Steigend, fallend oder konstant',
      'Croissante, décroissante ou constante',
      'Crescente, decrescente o costante',
      'Rising, falling or constant',
      'Creschenta, sbassanta u constanta',
    ),
  },
  {
    b: 1.1,
    stage: 5,
    names: localized(
      'Welche Gerade passt zur Tabelle?',
      'Quelle droite correspond au tableau ?',
      'Quale retta corrisponde alla tabella?',
      'Which line fits the table?',
      'Tge lingia correspunda a la tabella?',
    ),
  },
]

const LABELS = ['g', 'h', 'k'] as const
const SLOPES: readonly Slope[] = [
  [1, 1],
  [2, 1],
  [3, 1],
  [-1, 1],
  [-2, 1],
  [1, 2],
  [-1, 2],
]

/** The window [−r, r] of a grid step. */
const range = (g: number): number => (g === 1 ? W : g === 2 ? 12 : 20)

const inWindow = (v: number | Rational, g: number) => {
  const n = typeof v === 'number' ? v : toNum(v)
  return Math.abs(n) <= range(g) - g
}

/** The x for a given y on the line, if the slope is not 0. */
const xAt = (m: Slope, q: number, y0: number): Rational => R.div(R.sub(rat(y0), rat(q)), slope(m))

/** The asked value of y-at and x-at. */
function readValue(d: FnGraphReadData): Rational {
  return d.form === 'x-at' ? xAt(d.m, d.q, d.at) : yAt(d.m, d.q, d.at)
}

const trendIndex = (m: Slope) => (m[0] > 0 ? 0 : m[0] < 0 ? 1 : 2)

function readCandidate(stage: 1 | 2 | 3, rng: Rng): FnGraphReadData {
  const g = stage === 3 ? rng.pick([2, 5]) : 1
  const m = rng.pick(SLOPES)
  const q = g * rng.int(-4, 4)
  const form = stage === 1 ? 'y-at' : stage === 2 ? 'x-at' : rng.pick(['y-at', 'x-at'] as const)
  const at = g * rng.pick([-1, 1]) * rng.int(1, Math.floor(range(g) / g) - 1)
  return { form, m, q, g, at }
}

function trendCandidate(rng: Rng): FnGraphReadData {
  const n = rng.chance(0.25) ? 0 : rng.pick([-1, 1]) * rng.int(1, 4)
  const show = rng.chance(0.4) ? 'graph' : 'equation'
  return {
    form: 'trend',
    m: [n, 1],
    q: rng.int(-6, 6),
    g: 1,
    at: 0,
    show,
    swapped: show === 'equation' && rng.chance(0.5),
  }
}

function matchCandidate(rng: Rng): FnGraphReadData {
  const m = rng.pick(SLOPES)
  const q = rng.pick([-1, 1]) * rng.int(1, 4)
  const pool: GraphLine[] = [
    { m, q: q + rng.pick([-1, 1]) * rng.int(1, 3) },
    { m: [-m[0], m[1]], q },
    ...(m[1] === 1 && Math.abs(q) <= 3 ? [{ m: [q, 1] as Slope, q: m[0] }] : []),
    { m: m[1] === 1 ? [m[0] + 1 || 2, 1] : [m[0], 1], q },
  ]
  const others = rng.sample(pool, 2)
  const correct = rng.int(0, 2)
  const lines = [...others]
  lines.splice(correct, 0, { m, q })
  const step = m[1]
  const start = rng.int(-2, 1) * step
  const xs = [start, start + step, start + 2 * step + (rng.chance(0.5) ? step : 0)]
  return { form: 'match', m, q, g: 1, at: 0, lines, correct, xs }
}

const sameLine = (a: GraphLine, b: GraphLine) => R.eq(slope(a.m), slope(b.m)) && a.q === b.q

function fits(d: FnGraphReadData, level: GraphLevel): string[] {
  const problems: string[] = []
  switch (level.stage) {
    case 1:
    case 2:
    case 3: {
      const want = level.stage === 1 ? 'y-at' : level.stage === 2 ? 'x-at' : d.form
      if (d.form !== want) problems.push(`form ${want}`)
      if (level.stage === 3 ? d.g === 1 : d.g !== 1) problems.push('grid step')
      if (d.m[0] === 0) problems.push('m ≠ 0')
      const v = readValue(d)
      if (!R.isInteger(v) || toNum(v) % d.g !== 0) problems.push('the value on a grid line')
      if (!inWindow(v, d.g) || !inWindow(d.at, d.g) || d.at === 0 || toNum(v) === 0)
        problems.push('inside the window, not 0')
      if (!inWindow(d.q, d.g)) problems.push('q inside the window')
      if (toNum(v) === d.at) problems.push('the value equals the given one')
      break
    }
    case 4:
      if (d.form !== 'trend' || !d.show) problems.push('trend')
      if (Math.abs(d.q) > 6 || Math.abs(d.m[0]) > 4 || d.m[1] !== 1) problems.push('small numbers')
      break
    case 5: {
      if (d.form !== 'match' || !d.lines || !d.xs || d.correct === undefined) {
        problems.push('match')
        break
      }
      const [a, b, c] = d.lines
      if (!a || !b || !c || sameLine(a, b) || sameLine(a, c) || sameLine(b, c))
        problems.push('three different lines')
      if (!sameLine(d.lines[d.correct]!, d)) problems.push('the correct line')
      for (const line of d.lines) {
        if (line.m[0] === 0 || Math.abs(line.q) > 6) problems.push('lines in the window')
        // Each wrong line misses at least two points of the table.
        if (!sameLine(line, d)) {
          const hits = d.xs.filter((v) => R.eq(yAt(line.m, line.q, v), yAt(d.m, d.q, v)))
          if (hits.length > 1) problems.push('a wrong line fits the table')
        }
      }
      for (const v of d.xs) {
        const yv = yAt(d.m, d.q, v)
        if (!R.isInteger(yv) || !inWindow(yv, 1) || !inWindow(v, 1)) problems.push('table values')
      }
      break
    }
  }
  return problems
}

const FALLBACK: Record<GraphLevel['stage'], FnGraphReadData> = {
  1: { form: 'y-at', m: [2, 1], q: -1, g: 1, at: 3 },
  2: { form: 'x-at', m: [1, 2], q: 1, g: 1, at: 3 },
  3: { form: 'y-at', m: [1, 1], q: 4, g: 2, at: 4 },
  4: { form: 'trend', m: [-2, 1], q: 3, g: 1, at: 0, show: 'graph', swapped: false },
  5: {
    form: 'match',
    m: [2, 1],
    q: -1,
    g: 1,
    at: 0,
    lines: [
      { m: [-2, 1], q: -1 },
      { m: [2, 1], q: -1 },
      { m: [2, 1], q: 2 },
    ],
    correct: 1,
    xs: [0, 1, 3],
  },
}

const TAG = {
  axesSwapped: 'fn.graph.read.axes-swapped',
  gridCount: 'fn.graph.read.grid-count',
} as const

function answerSpec(d: FnGraphReadData): AnswerSpec {
  if (d.form === 'trend') return { kind: 'choice', count: 3, correct: trendIndex(d.m) }
  if (d.form === 'match') return { kind: 'choice', count: 3, correct: d.correct ?? 0 }
  return { kind: 'number', value: readValue(d) }
}

function bugList(d: FnGraphReadData): BugDef[] {
  if (d.form !== 'y-at' && d.form !== 'x-at') return []
  const v = readValue(d)
  // The value read on the wrong axis: start at `at` on the other axis.
  const swapped = d.form === 'y-at' ? xAt(d.m, d.q, d.at) : yAt(d.m, d.q, d.at)
  return distinctBugs(numberValue(v), [
    R.isInteger(swapped) ? { tag: TAG.axesSwapped, answer: numberValue(swapped) } : undefined,
    d.g !== 1 ? { tag: TAG.gridCount, answer: numberValue(R.div(v, rat(d.g))) } : undefined,
  ])
}

function planeOf(d: FnGraphReadData, extra: Partial<PlaneScene> = {}): PlaneScene {
  const r = range(d.g)
  return linePlane(
    slope(d.m),
    d.q,
    { ...(d.g !== 1 ? { step: d.g, labelEvery: 2 } : {}), ...extra },
    [-r, r],
  )
}

function matchPlane(d: FnGraphReadData, points = false): PlaneScene {
  return {
    type: 'plane',
    x: [-W, W],
    y: [-W, W],
    conceal: true,
    lines: (d.lines ?? []).map((line, i) => ({
      kind: 'line' as const,
      m: toNum(slope(line.m)),
      q: line.q,
      tone: (['a', 'b', 'c'] as const)[i],
      label: LABELS[i],
    })),
    ...(points
      ? {
          points: (d.xs ?? []).map((v) => ({
            x: v,
            y: toNum(yAt(d.m, d.q, v)),
            tone: 'a' as const,
          })),
        }
      : {}),
  }
}

function matchTable(d: FnGraphReadData) {
  const xs = d.xs ?? []
  return {
    type: 'table' as const,
    rows: [
      ['x', ...xs],
      ['y', ...xs.map((v) => toNum(yAt(d.m, d.q, v)))],
    ],
    firstColumnHeader: true,
  }
}

const trendKey = (m: Slope) => (m[0] > 0 ? 'up' : m[0] < 0 ? 'down' : 'flat')

function trendEq(d: FnGraphReadData) {
  const m = slope(d.m)
  return d.swapped ? E.eq(y, lineTermSwapped(m, rat(d.q))) : lineEq(m, rat(d.q))
}

function readSteps(d: FnGraphReadData, t: Toolkit): Step[] {
  const v = toNum(readValue(d))
  const [px, py] = d.form === 'y-at' ? [d.at, v] : [v, d.at]
  const walk: PlaneScene['lines'] =
    d.form === 'y-at'
      ? [
          { kind: 'segment', from: [px, 0], to: [px, py], tone: 'b' },
          { kind: 'segment', from: [px, py], to: [0, py], tone: 'c' },
        ]
      : [
          { kind: 'segment', from: [0, py], to: [px, py], tone: 'b' },
          { kind: 'segment', from: [px, py], to: [px, 0], tone: 'c' },
        ]
  const steps: Step[] = []
  if (d.g !== 1) steps.push(t.say('fn.graph.read.step.grid', { g: d.g, twice: 2 * d.g }))
  steps.push(
    d.form === 'y-at'
      ? t.say('fn.graph.read.step.start-x', { x0: d.at })
      : t.say('fn.graph.read.step.start-y', { y0: d.at }),
  )
  steps.push({
    ...(d.form === 'y-at'
      ? t.say('fn.graph.read.step.read-y', { y0: v, p: pt(t, 'P', px, py) })
      : t.say('fn.graph.read.step.read-x', { x0: v, p: pt(t, 'P', px, py) })),
    scene: planeOf(d, { points: [{ x: px, y: py, label: 'P', tone: 'a' }], lines: walk }),
  })
  return steps
}

function explainSteps(d: FnGraphReadData, t: Toolkit): Step[] {
  if (d.form === 'trend') {
    const key = trendKey(d.m)
    if (d.show === 'graph') return [t.say(`fn.graph.read.step.trend-graph.${key}`)]
    return [
      t.say('fn.graph.read.step.trend-m', { eq: trendEq(d), m: d.m[0] }),
      t.say(`fn.graph.read.step.trend-eq.${key}`, {
        a: E.eq(E.v('x'), E.num(0)),
        ya: d.q,
        b: E.eq(E.v('x'), E.num(1)),
        yb: d.q + d.m[0],
      }),
    ]
  }
  if (d.form === 'match') {
    const xs = d.xs ?? []
    const points = xs.map((v, i) =>
      pt(t, (['A', 'B', 'C'] as const)[i]!, v, toNum(yAt(d.m, d.q, v))),
    )
    return [
      {
        ...t.say('fn.graph.read.step.points', {
          a: points[0]!,
          b: points[1]!,
          c: points[2]!,
        }),
        scene: matchPlane(d, true),
      },
      t.say('fn.graph.read.step.match', { label: LABELS[d.correct ?? 0]! }),
    ]
  }
  return readSteps(d, t)
}

function hintsOf(d: FnGraphReadData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'y-at':
      return [
        t.say('fn.graph.read.hint.start-x'),
        d.g === 1
          ? t.say('fn.graph.read.hint.walk-x', { x0: d.at })
          : t.say('fn.graph.read.hint.grid', { g: d.g }),
      ]
    case 'x-at':
      return [
        t.say('fn.graph.read.hint.start-y'),
        d.g === 1
          ? t.say('fn.graph.read.hint.walk-y', { y0: d.at })
          : t.say('fn.graph.read.hint.grid', { g: d.g }),
      ]
    case 'trend':
      return d.show === 'graph'
        ? [t.say('fn.graph.read.hint.left-right'), t.say('fn.graph.read.hint.follow')]
        : [
            t.say('fn.graph.read.hint.number-before-x'),
            t.say('fn.graph.read.hint.two-values', {
              a: E.eq(E.v('x'), E.num(0)),
              b: E.eq(E.v('x'), E.num(1)),
            }),
          ]
    case 'match': {
      const v = (d.xs ?? [0])[0]!
      return [
        t.say('fn.graph.read.hint.points'),
        t.say('fn.graph.read.hint.first-point', { p: pt(t, 'A', v, toNum(yAt(d.m, d.q, v))) }),
      ]
    }
  }
}

export const fnGraphReadGenerator = defineGenerator({
  id: 'fn.graph.read.basic',
  skill: 'fn.graph.read',
  levels: LEVELS,
  generate(level, rng): FnGraphReadData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d =
        level.stage <= 3
          ? readCandidate(level.stage as 1 | 2 | 3, rng)
          : level.stage === 4
            ? trendCandidate(rng)
            : matchCandidate(rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnGraphReadData, level) => fits(d, level),
  answer: answerSpec,
  bugs: bugList,
  render(d, t) {
    if (d.form === 'trend') {
      const options = ['up', 'down', 'flat'].map((k) => t.msg(`fn.graph.read.option.${k}`))
      return d.show === 'graph'
        ? {
            ...t.say('fn.graph.read.prompt.trend-graph'),
            scenes: [planeOf(d)],
            input: { kind: 'choice', options },
          }
        : {
            ...t.say('fn.graph.read.prompt.trend-eq', { eq: trendEq(d) }),
            input: { kind: 'choice', options },
          }
    }
    if (d.form === 'match') {
      return {
        ...t.say('fn.graph.read.prompt.match'),
        scenes: [matchPlane(d), matchTable(d)],
        input: {
          kind: 'choice',
          options: LABELS.map((l) => t.msg('fn.graph.read.option.line', { label: l })),
        },
      }
    }
    const v = toNum(readValue(d))
    return {
      ...(d.form === 'y-at'
        ? t.say('fn.graph.read.prompt.y-at', { x0: d.at })
        : t.say('fn.graph.read.prompt.x-at', { y0: d.at })),
      scenes: [planeOf(d)],
      input: {
        kind: 'number',
        keypad: v < 0 || d.at < 0 ? 'signed' : 'digits',
        before: label(t, d.form === 'y-at' ? 'y' : 'x'),
      },
    }
  },
  explain: explainSteps,
  hints: hintsOf,
  feedback(tag, d, t) {
    if (tag === TAG.axesSwapped) {
      return d.form === 'y-at'
        ? t.say('fn.graph.read.feedback.axes-swapped-y', { x0: d.at })
        : t.say('fn.graph.read.feedback.axes-swapped-x', { y0: d.at })
    }
    if (tag === TAG.gridCount) return t.say('fn.graph.read.feedback.grid-count', { g: d.g })
    return undefined
  },
})
