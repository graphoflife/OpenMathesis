/**
 * fn.equation.basic (theory.md section 3, fn.equation): the equation y = mx + q of a line, typed as
 * a term after "y =".
 *
 * L1 from a graph with whole m and q; L2 from a table with a column x = 0; L3 from the slope and one
 * point; L4 from two points (whole m); L5 (extended) two points with a fractional slope, or a story
 * (taxi fare, a candle burning down, savings).
 */
import { E, R, rat, toRappen, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type TableScene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  coef,
  factor,
  insertTerm,
  label,
  lineEq,
  lineTerm,
  linePlane,
  lineValue,
  pt,
  signedFrac,
  toNum,
  triangle,
  W,
} from './shared.ts'

type Form = 'graph' | 'table' | 'point' | 'two-points' | 'story'
type Story = 'taxi' | 'candle' | 'savings'

export interface FnEquationData {
  readonly form: Form
  /** m = r / d (d > 0). */
  readonly r: number
  readonly d: number
  readonly q: number
  /** The given point, the first of two points, or the table's first column. */
  readonly x1: number
  /** Second point (two-points) or the table's x step. */
  readonly x2: number
  readonly story?: Story
}

interface EquationLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly EquationLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Aus dem Graphen',
      'À partir du graphique',
      'Dal grafico',
      'From the graph',
      'Ord il grafic',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Aus der Wertetabelle',
      'À partir du tableau de valeurs',
      'Dalla tabella di valori',
      'From the table of values',
      'Ord la tabella da valurs',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Steigung und ein Punkt',
      'Pente et un point',
      'Pendenza e un punto',
      'Slope and one point',
      'Pendenza ed in punct',
    ),
  },
  {
    b: 0.9,
    stage: 4,
    names: localized(
      'Durch zwei Punkte',
      'Par deux points',
      'Per due punti',
      'Through two points',
      'Tras dus puncts',
    ),
  },
  {
    b: 1.5,
    extended: true,
    stage: 5,
    names: localized(
      'Steigung als Bruch oder aus einer Geschichte',
      'Pente fractionnaire ou à partir d’une histoire',
      'Pendenza frazionaria o da una storia',
      'Fractional slope or from a story',
      'Pendenza sco fracziun u ord ina istorgia',
    ),
  },
]

const slopeOf = (d: FnEquationData): Rational => rat(d.r, d.d)
const yOf = (d: FnEquationData, x0: number): Rational => R.add(R.mul(slopeOf(d), rat(x0)), rat(d.q))
const yNum = (d: FnEquationData, x0: number) => toNum(yOf(d, x0))

function candidate(stage: EquationLevel['stage'], rng: Rng): FnEquationData {
  switch (stage) {
    case 1:
      return {
        form: 'graph',
        r: rng.pick([-1, 1]) * rng.int(1, 3),
        d: 1,
        q: rng.pick([-1, 1]) * rng.int(1, 5),
        x1: 0,
        x2: 0,
      }
    case 2:
      return {
        form: 'table',
        r: rng.pick([-1, 1]) * rng.int(1, 5),
        d: 1,
        q: rng.pick([-1, 1]) * rng.int(1, 10),
        x1: rng.int(-2, 0),
        x2: rng.chance(0.3) ? 2 : 1,
      }
    case 3:
      return {
        form: 'point',
        r: rng.pick([-1, 1]) * rng.int(1, 5),
        d: 1,
        q: rng.int(-10, 10),
        x1: rng.pick([-1, 1]) * rng.int(1, 6),
        x2: 0,
      }
    case 4: {
      const x1 = rng.int(-5, 4)
      return {
        form: 'two-points',
        r: rng.pick([-1, 1]) * rng.int(1, 5),
        d: 1,
        q: rng.int(-10, 10),
        x1,
        x2: x1 + rng.int(1, 5),
      }
    }
    case 5: {
      if (rng.chance(0.5)) {
        const d = rng.int(2, 4)
        const m = rat(rng.pick([-1, 1]) * rng.int(1, 2 * d - 1), d)
        const x1 = d * rng.int(-2, 1)
        return {
          form: 'two-points',
          r: m.n,
          d: m.d,
          q: rng.int(-6, 6),
          x1,
          x2: x1 + d * rng.int(1, 2),
        }
      }
      const story = rng.pick(['taxi', 'candle', 'savings'] as const)
      switch (story) {
        case 'taxi': {
          const m = rat(rng.int(5, 9), 2)
          return { form: 'story', story, r: m.n, d: m.d, q: rng.int(5, 8), x1: 0, x2: 0 }
        }
        case 'candle':
          return { form: 'story', story, r: -rng.int(1, 3), d: 1, q: rng.int(15, 30), x1: 0, x2: 0 }
        case 'savings':
          return {
            form: 'story',
            story,
            r: 5 * rng.int(1, 4),
            d: 1,
            q: 10 * rng.int(2, 8),
            x1: 0,
            x2: 0,
          }
      }
    }
  }
}

/** The table's x values: four columns from x1 in steps of x2. */
const tableXs = (d: FnEquationData) => [0, 1, 2, 3].map((i) => d.x1 + i * d.x2)

function fits(d: FnEquationData, level: EquationLevel): string[] {
  const problems: string[] = []
  if (d.r === 0 || d.d < 1) problems.push('m ≠ 0')
  switch (level.stage) {
    case 1:
      if (d.form !== 'graph' || d.d !== 1 || d.q === 0) problems.push('whole m and q ≠ 0')
      if (Math.abs(d.q) > 5 || Math.abs(d.q + d.r) > W - 1) problems.push('in the window')
      break
    case 2: {
      const xs = tableXs(d)
      if (d.form !== 'table' || !xs.includes(0)) problems.push('a table with x = 0')
      if (xs.some((v) => Math.abs(yNum(d, v)) > 40)) problems.push('values to 40')
      if (d.q === 0) problems.push('q ≠ 0')
      break
    }
    case 3:
    case 4: {
      const want = level.stage === 3 ? 'point' : 'two-points'
      if (d.form !== want || d.d !== 1) problems.push(`${want}, whole m`)
      if (d.x1 === 0 || (level.stage === 4 && (d.x2 === 0 || d.x2 <= d.x1)))
        problems.push('points off the y-axis')
      const ys = [yNum(d, d.x1), ...(level.stage === 4 ? [yNum(d, d.x2)] : [])]
      if (ys.some((v) => Math.abs(v) > 30)) problems.push('coordinates to 30')
      if (ys[0] === d.q) problems.push('y1 ≠ q')
      break
    }
    case 5:
      if (d.form === 'two-points') {
        if (d.d === 1) problems.push('a fractional slope')
        const ys = [yOf(d, d.x1), yOf(d, d.x2)]
        if (ys.some((v) => v.d !== 1 || Math.abs(toNum(v)) > 20)) problems.push('whole coordinates')
        if (d.x1 === 0 || d.x2 === 0 || d.x2 <= d.x1) problems.push('points off the y-axis')
        if (d.q === 0) problems.push('q ≠ 0')
      } else if (d.form !== 'story' || !d.story) problems.push('two points or a story')
      break
  }
  return problems
}

const FALLBACK: Record<EquationLevel['stage'], FnEquationData> = {
  1: { form: 'graph', r: 2, d: 1, q: -3, x1: 0, x2: 0 },
  2: { form: 'table', r: 3, d: 1, q: 2, x1: -1, x2: 1 },
  3: { form: 'point', r: 2, d: 1, q: 3, x1: 1, x2: 0 },
  4: { form: 'two-points', r: 3, d: 1, q: -2, x1: 1, x2: 4 },
  5: { form: 'story', story: 'taxi', r: 7, d: 2, q: 6, x1: 0, x2: 0 },
}

const TAG = {
  swapped: 'fn.equation.m-q-swapped',
  qSign: 'fn.equation.q-sign',
  pointAsQ: 'fn.equation.point-as-q',
} as const

/** The point whose y a student may take as q, if it is not on the y-axis. */
function givenPoint(d: FnEquationData): number | undefined {
  if (d.form === 'point' || d.form === 'two-points') return d.x1
  if (d.form === 'table' && d.x1 !== 0) return d.x1
  return undefined
}

function bugList(d: FnEquationData): BugDef[] {
  const m = slopeOf(d)
  const q = rat(d.q)
  const p = givenPoint(d)
  const list: (BugDef | undefined)[] = [
    { tag: TAG.swapped, answer: lineValue(q, m) },
    d.q !== 0 ? { tag: TAG.qSign, answer: lineValue(m, R.neg(q)) } : undefined,
    p !== undefined ? { tag: TAG.pointAsQ, answer: lineValue(m, yOf(d, p)) } : undefined,
  ]
  return distinctBugs(lineValue(m, q), list)
}

function tableScene(d: FnEquationData): TableScene {
  const xs = tableXs(d)
  return {
    type: 'table',
    rows: [
      ['x', ...xs],
      ['y', ...xs.map((v) => yNum(d, v))],
    ],
    firstColumnHeader: true,
  }
}

function graphScene(d: FnEquationData, solved = false) {
  const m = slopeOf(d)
  return linePlane(
    m,
    d.q,
    solved
      ? {
          points: [
            { x: 0, y: d.q, label: 'Q', tone: 'a' },
            { x: 1, y: d.q + d.r, label: 'B', tone: 'a' },
          ],
          lines: triangle(0, d.q, 1, d.r),
        }
      : {},
  )
}

const pointP = (t: Toolkit, d: FnEquationData) => pt(t, 'P', d.x1, yNum(d, d.x1))
const pointQ = (t: Toolkit, d: FnEquationData) => pt(t, 'Q', d.x2, yNum(d, d.x2))

/** y1 = m · x1 + q, then q, with the one-step equation as a sub-solution. */
function solveQ(d: FnEquationData, t: Toolkit): Step[] {
  const m = slopeOf(d)
  const y1 = yNum(d, d.x1)
  const c = toNum(R.mul(m, rat(d.x1)))
  const mx = R.eq(m, R.ONE) ? factor(d.x1) : E.mul(coef(m), factor(d.x1))
  const solve: Step = {
    ...t.say('fn.equation.step.solve-q', {
      eq: E.eq(E.num(y1), E.add(E.num(c), E.v('q'))),
      q: E.eq(E.v('q'), E.num(d.q)),
    }),
    ...(c !== 0 && Number.isInteger(c)
      ? {
          sub: {
            skill: 'eq.onestep',
            generator: 'eq.onestep.basic',
            data: { op: c > 0 ? 'add' : 'sub', a: Math.abs(c), b: y1, flip: false },
          },
        }
      : {}),
  }
  return [
    t.say('fn.equation.step.insert', {
      p: pointP(t, d),
      eq: E.eq(E.num(y1), E.add(mx, E.v('q'))),
    }),
    solve,
  ]
}

function resultStep(d: FnEquationData, t: Toolkit): Step {
  return t.say('fn.equation.step.result', {
    eq: lineEq(slopeOf(d), rat(d.q), d.form === 'story'),
  })
}

function slopeFrom(d: FnEquationData, t: Toolkit, x2: number): Step {
  const dx = x2 - d.x1
  const dy = toNum(R.sub(yOf(d, x2), yOf(d, d.x1)))
  const m = slopeOf(d)
  const parts = [t.latex(E.v('m')), t.latex(signedFrac(dy, dx))]
  const value = t.latex(E.fractionExpr(m))
  if (value !== parts[1]) parts.push(value)
  if (parts.length === 3 && dx === 1) parts.splice(1, 1)
  return { ...t.say('fn.equation.step.slope', { dx, dy }), math: parts.join(' = ') }
}

function explainSteps(d: FnEquationData, t: Toolkit): Step[] {
  const m = slopeOf(d)
  switch (d.form) {
    case 'graph':
      return [
        t.say('fn.equation.step.graph-q', { q: d.q }),
        {
          ...t.say(`fn.equation.step.graph-m.${d.r < 0 ? 'down' : 'up'}`, {
            rise: Math.abs(d.r),
            m: d.r,
          }),
          scene: graphScene(d, true),
        },
        resultStep(d, t),
      ]
    case 'table':
      return [
        t.say('fn.equation.step.table-q', { q: d.q }),
        slopeFrom(d, t, d.x1 + d.x2),
        resultStep(d, t),
      ]
    case 'point':
      return [...solveQ(d, t), resultStep(d, t)]
    case 'two-points':
      return [slopeFrom(d, t, d.x2), ...solveQ(d, t), resultStep(d, t)]
    case 'story':
      return [
        t.say(`fn.equation.step.story-q.${d.story ?? 'taxi'}`, {
          q: d.q,
          amount: t.money(toRappen(Math.abs(d.q))),
        }),
        t.say(`fn.equation.step.story-m.${d.story ?? 'taxi'}`, {
          m,
          abs: R.abs(m),
          amount: t.money(toRappen(R.abs(m))),
        }),
        resultStep(d, t),
      ]
  }
}

function promptOf(d: FnEquationData, t: Toolkit): Said {
  const m = slopeOf(d)
  switch (d.form) {
    case 'graph':
      return t.say('fn.equation.prompt.graph')
    case 'table':
      return t.say('fn.equation.prompt.table')
    case 'point':
      return t.say('fn.equation.prompt.point', {
        m: E.eq(E.v('m'), E.fractionExpr(m)),
        p: pointP(t, d),
      })
    case 'two-points':
      return t.say('fn.equation.prompt.two-points', { p: pointP(t, d), q: pointQ(t, d) })
    case 'story':
      switch (d.story ?? 'taxi') {
        case 'taxi':
          return t.say('fn.equation.prompt.story.taxi', {
            base: t.money(toRappen(rat(d.q))),
            per: t.money(toRappen(m)),
          })
        case 'candle':
          return t.say('fn.equation.prompt.story.candle', { h: d.q, burn: -d.r })
        case 'savings':
          return t.say('fn.equation.prompt.story.savings', {
            start: t.money(toRappen(rat(d.q))),
            per: t.money(toRappen(m)),
          })
      }
  }
}

function hintsOf(d: FnEquationData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'graph':
      return [t.say('fn.equation.hint.graph-q'), t.say('fn.equation.hint.graph-m')]
    case 'table':
      return [t.say('fn.equation.hint.table-q'), t.say('fn.equation.hint.table-m')]
    case 'point':
      return [
        t.say('fn.equation.hint.point'),
        t.say('fn.equation.hint.insert', {
          eq: E.eq(E.num(yNum(d, d.x1)), E.add(insertTerm(slopeOf(d), 0, d.x1), E.v('q'))),
        }),
      ]
    case 'two-points':
      return [t.say('fn.equation.hint.two-points'), t.say('fn.equation.hint.then-q')]
    case 'story':
      return [
        t.say(`fn.equation.hint.story-q.${d.story ?? 'taxi'}`),
        t.say(`fn.equation.hint.story-m.${d.story ?? 'taxi'}`),
      ]
  }
}

export const fnEquationGenerator = defineGenerator({
  id: 'fn.equation.basic',
  skill: 'fn.equation',
  levels: LEVELS,
  generate(level, rng): FnEquationData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnEquationData, level) => fits(d, level),
  answer: (d) => ({
    kind: 'expression',
    value: lineTerm(slopeOf(d), rat(d.q), d.form === 'story'),
    collected: true,
  }),
  bugs: bugList,
  render(d, t) {
    const scenes = d.form === 'graph' ? [graphScene(d)] : d.form === 'table' ? [tableScene(d)] : []
    return {
      ...promptOf(d, t),
      ...(scenes.length ? { scenes } : {}),
      input: { kind: 'expression', variables: ['x'], before: label(t, 'y') },
    }
  },
  explain: explainSteps,
  hints: hintsOf,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.swapped:
        return t.say('fn.equation.feedback.m-q-swapped', { p: pt(t, 'Q', 0, d.q) })
      case TAG.qSign:
        return t.say('fn.equation.feedback.q-sign', { q: d.q })
      case TAG.pointAsQ: {
        const p = givenPoint(d) ?? d.x1
        const y1 = yOf(d, p)
        return t.say('fn.equation.feedback.point-as-q', {
          y1,
          x1: p,
          wrong: R.add(R.mul(slopeOf(d), rat(p)), y1),
        })
      }
      default:
        return undefined
    }
  },
})
