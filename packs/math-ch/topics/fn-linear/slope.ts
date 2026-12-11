/**
 * fn.slope.basic (theory.md section 3, fn.slope): slope m and intercept q.
 *
 * L1 m from a graph with a slope triangle of run 1; L2 q from a graph; L3 m from a slope triangle
 * with run 2, 3 or 4 (m = 2/3, −1/2); L4 m from a table or from two points; L5 m or q from an
 * equation written as y = q + mx or k·y = a·x + b.
 * Whole slopes are typed in a number box, fractional ones as a term (fraction boxes have no minus).
 */
import {
  E,
  R,
  rat,
  gcd,
  type AnswerSpec,
  type AnswerValue,
  type Rational,
  type Rng,
} from '@openmathesis/core'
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
  anyNegative,
  label,
  lineEq,
  lineTerm,
  lineTermSwapped,
  linePlane,
  pt,
  toNum,
  triangle,
  W,
  x,
  signedFrac,
  y,
} from './shared.ts'

/** y = mx + q with letters. */
const GENERAL = E.eq(y, E.add(E.mul(E.v('m'), x), E.v('q')))

type Form = 'm-graph' | 'q-graph' | 'm-table' | 'm-points' | 'read-eq'

export interface FnSlopeData {
  readonly form: Form
  /** Rise and run (run > 0): m = r / d. */
  readonly r: number
  readonly d: number
  readonly q: number
  /** Start of the slope triangle, the first table column or the first point. */
  readonly x1: number
  readonly y1: number
  /** read-eq: what is asked and how the equation is written (k·y = k·m·x + k·q when scaled). */
  readonly ask: 'm' | 'q'
  readonly eqForm?: 'swapped' | 'scaled'
  readonly k?: number
}

interface SlopeLevel extends LevelDef {
  readonly stage: 1 | 2 | 3 | 4 | 5
}

const LEVELS: readonly SlopeLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Steigung mit einem Schritt nach rechts',
      'Pente avec un pas vers la droite',
      'Pendenza con un passo a destra',
      'Slope with one step to the right',
      'Pendenza cun in pass a dretga',
    ),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'y-Achsenabschnitt ablesen',
      'Lire l’ordonnée à l’origine',
      'Leggere l’intercetta',
      'Read the y-intercept',
      'Leger l’intersecziun cun l’axa y',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Steigung als Bruch',
      'Pente sous forme de fraction',
      'Pendenza come frazione',
      'Slope as a fraction',
      'Pendenza sco fracziun',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Steigung aus Tabelle oder zwei Punkten',
      'Pente à partir d’un tableau ou de deux points',
      'Pendenza da una tabella o da due punti',
      'Slope from a table or two points',
      'Pendenza ord ina tabella u dus puncts',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'm und q aus der Gleichung',
      'Pente et ordonnée à partir de l’équation',
      'm e q dall’equazione',
      'm and q from the equation',
      'm e q ord l’equaziun',
    ),
  },
]

export const slopeOf = (d: FnSlopeData): Rational => rat(d.r, d.d)
const asksQ = (d: FnSlopeData) => d.form === 'q-graph' || (d.form === 'read-eq' && d.ask === 'q')
const answerValue = (d: FnSlopeData): Rational => (asksQ(d) ? rat(d.q) : slopeOf(d))

function candidate(stage: SlopeLevel['stage'], rng: Rng): FnSlopeData {
  const base = { ask: 'm' as const }
  switch (stage) {
    case 1: {
      const r = rng.pick([-1, 1]) * rng.int(1, 4)
      const q = rng.int(-4, 4)
      const x1 = rng.int(-4, 3)
      return { ...base, form: 'm-graph', r, d: 1, q, x1, y1: r * x1 + q }
    }
    case 2: {
      const r = rng.pick([-1, 1]) * rng.int(1, 3)
      const q = rng.chance(0.6)
        ? r * rng.pick([-1, 1]) * rng.int(1, 3)
        : rng.pick([-1, 1]) * rng.int(1, 6)
      return { form: 'q-graph', r, d: 1, q, x1: 0, y1: q, ask: 'q' }
    }
    case 3: {
      const d = rng.int(2, 4)
      const r = rng.pick([-1, 1]) * rng.int(1, 5)
      const q = rng.int(-4, 4)
      const x1 = d * rng.int(-2, 1)
      return { ...base, form: 'm-graph', r, d, q, x1, y1: (r * x1) / d + q }
    }
    case 4: {
      if (rng.chance(0.5)) {
        const d = rng.int(1, 3)
        const r = rng.pick([-1, 1]) * rng.int(1, 6)
        const x1 = rng.int(-3, 2)
        const y1 = rng.int(-10, 10)
        return { ...base, form: 'm-table', r, d, q: 0, x1, y1 }
      }
      const d = rng.int(2, 8)
      const r = rng.pick([-1, 1]) * rng.int(1, 8)
      const x1 = rng.int(-6, 3)
      const y1 = rng.int(-6, 6)
      return { ...base, form: 'm-points', r, d, q: 0, x1, y1 }
    }
    case 5: {
      const ask = rng.chance(0.5) ? 'm' : 'q'
      const q = rng.pick([-1, 1]) * rng.int(1, 9)
      if (rng.chance(0.5)) {
        const r = rng.pick([-1, 1]) * rng.int(1, 6)
        return { form: 'read-eq', r, d: 1, q, x1: 0, y1: q, ask, eqForm: 'swapped' }
      }
      const k = rng.int(2, 4)
      const a = rng.pick([-1, 1]) * rng.int(1, 9)
      const m = rat(a, k)
      return { form: 'read-eq', r: m.n, d: m.d, q, x1: 0, y1: q, ask, eqForm: 'scaled', k }
    }
  }
}

function fits(d: FnSlopeData, level: SlopeLevel): string[] {
  const problems: string[] = []
  const m = slopeOf(d)
  if (d.d < 1 || d.r === 0) problems.push('run > 0, rise ≠ 0')
  if (!Number.isInteger(d.y1)) problems.push('integer coordinates')
  const inside = (v: number) => Math.abs(v) <= W - 1
  switch (level.stage) {
    case 1:
    case 3:
      if (d.form !== 'm-graph') problems.push('slope from a graph')
      if (level.stage === 1 ? d.d !== 1 : d.d < 2 || gcd(d.r, d.d) !== 1)
        problems.push(level.stage === 1 ? 'run 1' : 'run 2–4, m not whole')
      if (![d.x1, d.y1, d.x1 + d.d, d.y1 + d.r, d.q].every(inside)) problems.push('in the window')
      break
    case 2:
      if (d.form !== 'q-graph' || d.d !== 1 || d.q === 0) problems.push('q ≠ 0 from a graph')
      if (!inside(d.q) || !inside(-d.q / d.r)) problems.push('both crossings in the window')
      break
    case 4:
      if (d.form === 'm-table') {
        const ys = [0, 1, 2, 3].map((i) => d.y1 + i * d.r)
        if (ys.some((v) => Math.abs(v) > 30)) problems.push('table values to 30')
      } else if (d.form === 'm-points') {
        if (![d.x1, d.y1, d.x1 + d.d, d.y1 + d.r].every((v) => Math.abs(v) <= 9))
          problems.push('coordinates from −9 to 9')
        if (d.x1 === 0 || d.y1 === 0) problems.push('no point on an axis')
      } else problems.push('table or two points')
      break
    case 5:
      if (d.form !== 'read-eq' || !d.eqForm) problems.push('read the equation')
      if (d.eqForm === 'scaled' && (!d.k || d.k < 2)) problems.push('a factor before y')
      if (d.eqForm === 'scaled' && d.k && !Number.isInteger(toNum(R.mul(m, rat(d.k)))))
        problems.push('whole coefficients')
      if (d.q === 0) problems.push('q ≠ 0')
      break
  }
  return problems
}

const FALLBACK: Record<SlopeLevel['stage'], FnSlopeData> = {
  1: { form: 'm-graph', r: 2, d: 1, q: -1, x1: 1, y1: 1, ask: 'm' },
  2: { form: 'q-graph', r: 2, d: 1, q: -4, x1: 0, y1: -4, ask: 'q' },
  3: { form: 'm-graph', r: 2, d: 3, q: 1, x1: 0, y1: 1, ask: 'm' },
  4: { form: 'm-points', r: 6, d: 4, q: 0, x1: -2, y1: 1, ask: 'm' },
  5: { form: 'read-eq', r: 3, d: 2, q: 3, x1: 0, y1: 3, ask: 'm', eqForm: 'scaled', k: 2 },
}

/** Whole values in a number box, fractions as a term. */
const asFraction = (d: FnSlopeData) => !asksQ(d) && slopeOf(d).d !== 1

function value(d: FnSlopeData, v: Rational): AnswerValue {
  return asFraction(d)
    ? { kind: 'expression', value: E.fractionExpr(v) }
    : { kind: 'number', value: v }
}

const TAG = {
  runOverRise: 'fn.slope.run-over-rise',
  signLost: 'fn.slope.sign-lost',
  riseOnly: 'fn.slope.rise-only',
  xIntercept: 'fn.slope.x-intercept',
} as const

function bugList(d: FnSlopeData): BugDef[] {
  const m = slopeOf(d)
  const list: (BugDef | undefined)[] = []
  if (asksQ(d)) {
    const xi = R.div(rat(-d.q), m)
    if (!R.eq(xi, rat(d.q))) list.push({ tag: TAG.xIntercept, answer: value(d, xi) })
  } else {
    // The rise and run the student sees: the triangle, the table step or the differences.
    const shown = d.form !== 'read-eq'
    if (shown) list.push({ tag: TAG.runOverRise, answer: value(d, rat(d.d, d.r)) })
    if (m.n < 0) list.push({ tag: TAG.signLost, answer: value(d, R.neg(m)) })
    if (shown && d.d !== 1) list.push({ tag: TAG.riseOnly, answer: value(d, rat(d.r)) })
  }
  return distinctBugs(value(d, answerValue(d)), list)
}

function answerSpec(d: FnSlopeData): AnswerSpec {
  const v = answerValue(d)
  return asFraction(d)
    ? { kind: 'expression', value: E.fractionExpr(v) }
    : { kind: 'number', value: v }
}

function graphScene(d: FnSlopeData, solved = false) {
  const m = slopeOf(d)
  if (d.form === 'q-graph') {
    return linePlane(m, d.q, solved ? { points: [{ x: 0, y: d.q, label: 'Q', tone: 'a' }] } : {})
  }
  return linePlane(m, d.q, {
    points: [
      { x: d.x1, y: d.y1, label: 'A', tone: 'a' },
      { x: d.x1 + d.d, y: d.y1 + d.r, label: 'B', tone: 'a' },
    ],
    lines: triangle(d.x1, d.y1, d.d, d.r),
  })
}

function tableScene(d: FnSlopeData): TableScene {
  const idx = [0, 1, 2, 3]
  return {
    type: 'table',
    rows: [
      ['x', ...idx.map((i) => d.x1 + i * d.d)],
      ['y', ...idx.map((i) => d.y1 + i * d.r)],
    ],
    firstColumnHeader: true,
  }
}

/** The equation as written in read-eq. */
function writtenEq(d: FnSlopeData) {
  const m = slopeOf(d)
  if (d.eqForm === 'scaled' && d.k) {
    const k = d.k
    return E.eq(E.mul(E.num(k), y), lineTerm(R.mul(m, rat(k)), rat(k * d.q)))
  }
  return E.eq(y, lineTermSwapped(m, rat(d.q)))
}

/** m = rise : run as math: m = 2/3 or m = 6/4 = 3/2. */
function slopeMath(t: Toolkit, rise: number, run: number): string {
  const m = rat(rise, run)
  const quotient = signedFrac(rise, run)
  const parts = [t.latex(E.v('m')), t.latex(quotient)]
  const value = t.latex(E.fractionExpr(m))
  if (value !== parts[1]) parts.push(value)
  if (parts.length === 3 && run === 1) parts.splice(1, 1)
  return parts.join(' = ')
}

function explainSteps(d: FnSlopeData, t: Toolkit): Step[] {
  const m = slopeOf(d)
  const dir = d.r < 0 ? 'down' : 'up'
  switch (d.form) {
    case 'm-graph':
      return [
        {
          ...t.say(`fn.slope.step.walk.${dir}`, { run: d.d, rise: Math.abs(d.r) }),
          scene: graphScene(d),
        },
        {
          ...t.say('fn.slope.step.rise-run', { rise: d.r, run: d.d }),
          math: slopeMath(t, d.r, d.d),
        },
      ]
    case 'q-graph':
      return [{ ...t.say('fn.slope.step.q-graph', { q: d.q }), scene: graphScene(d, true) }]
    case 'm-table':
      return [
        t.say(`fn.slope.step.table.${dir}`, { run: d.d, rise: Math.abs(d.r) }),
        {
          ...t.say('fn.slope.step.rise-run', { rise: d.r, run: d.d }),
          math: slopeMath(t, d.r, d.d),
        },
      ]
    case 'm-points': {
      const x2 = d.x1 + d.d
      const y2 = d.y1 + d.r
      return [
        t.say('fn.slope.step.points-run', {
          eq: E.eq(E.sub(E.num(x2), factorOf(d.x1)), E.num(d.d)),
        }),
        t.say('fn.slope.step.points-rise', {
          eq: E.eq(E.sub(E.num(y2), factorOf(d.y1)), E.num(d.r)),
        }),
        {
          ...t.say('fn.slope.step.rise-run', { rise: d.r, run: d.d }),
          math: slopeMath(t, d.r, d.d),
        },
      ]
    }
    case 'read-eq': {
      const steps: Step[] = []
      const normal = lineEq(m, rat(d.q))
      if (d.eqForm === 'scaled' && d.k)
        steps.push(t.say('fn.slope.step.divide', { k: d.k, eq: normal }))
      else steps.push(t.say('fn.slope.step.reorder', { eq: normal }))
      steps.push(
        d.ask === 'm'
          ? t.say('fn.slope.step.read-m', { m: E.eq(E.v('m'), E.fractionExpr(m)) })
          : t.say('fn.slope.step.read-q', { q: E.eq(E.v('q'), E.num(d.q)) }),
      )
      return steps
    }
  }
}

const factorOf = (v: number) => (v < 0 ? E.group(E.num(v)) : E.num(v))

function promptOf(d: FnSlopeData, t: Toolkit): Said {
  switch (d.form) {
    case 'm-graph':
      return t.say('fn.slope.prompt.m-graph')
    case 'q-graph':
      return t.say('fn.slope.prompt.q-graph')
    case 'm-table':
      return t.say('fn.slope.prompt.m-table')
    case 'm-points':
      return t.say('fn.slope.prompt.m-points', {
        p: pt(t, 'P', d.x1, d.y1),
        q: pt(t, 'Q', d.x1 + d.d, d.y1 + d.r),
      })
    case 'read-eq':
      return t.say(`fn.slope.prompt.read-${d.ask}`, { eq: writtenEq(d) })
  }
}

function hintsOf(d: FnSlopeData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'm-graph':
      return [t.say('fn.slope.hint.triangle'), t.say('fn.slope.hint.rise-run')]
    case 'q-graph':
      return [t.say('fn.slope.hint.q'), t.say('fn.slope.hint.q-axis')]
    case 'm-table':
      return [t.say('fn.slope.hint.table'), t.say('fn.slope.hint.rise-run')]
    case 'm-points':
      return [t.say('fn.slope.hint.points'), t.say('fn.slope.hint.rise-run')]
    case 'read-eq':
      return [
        t.say('fn.slope.hint.normal-form', { eq: GENERAL }),
        d.eqForm === 'scaled' && d.k
          ? t.say('fn.slope.hint.divide', { k: d.k })
          : t.say('fn.slope.hint.reorder'),
      ]
  }
}

export const fnSlopeGenerator = defineGenerator({
  id: 'fn.slope.basic',
  skill: 'fn.slope',
  levels: LEVELS,
  generate(level, rng): FnSlopeData {
    for (let attempt = 0; attempt < 300; attempt++) {
      const d = candidate(level.stage, rng)
      if (fits(d, level).length === 0) return d
    }
    return FALLBACK[level.stage]
  },
  check: (d: FnSlopeData, level) => fits(d, level),
  answer: answerSpec,
  bugs: bugList,
  render(d, t) {
    const scenes =
      d.form === 'm-graph' || d.form === 'q-graph'
        ? [graphScene(d)]
        : d.form === 'm-table'
          ? [tableScene(d)]
          : []
    const name = asksQ(d) ? 'q' : 'm'
    const input = asFraction(d)
      ? ({ kind: 'expression', variables: [], before: label(t, name) } as const)
      : ({
          kind: 'number',
          keypad: anyNegative(toNum(answerValue(d)), d.r, d.q, d.x1, d.y1) ? 'signed' : 'digits',
          before: label(t, name),
        } as const)
    return { ...promptOf(d, t), ...(scenes.length ? { scenes } : {}), input }
  },
  explain: explainSteps,
  hints: hintsOf,
  feedback(tag, d, t) {
    switch (tag) {
      case TAG.runOverRise:
        return t.say('fn.slope.feedback.run-over-rise', { rise: d.r, run: d.d })
      case TAG.signLost:
        return t.say('fn.slope.feedback.sign-lost')
      case TAG.riseOnly:
        return t.say('fn.slope.feedback.rise-only', { run: d.d })
      case TAG.xIntercept:
        return t.say('fn.slope.feedback.x-intercept', { q: d.q })
      default:
        return undefined
    }
  },
})
