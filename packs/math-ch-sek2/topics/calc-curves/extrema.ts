/**
 * calc.curve.extrema (theory.md sections 3 and 7): six levels.
 * 1. Classify a stationary point with f″, with f, f′ and f″ given (choice; "f″ says nothing").
 * 2. x of the extremum of a quadratic, or of the maximum or minimum of a cubic.
 * 3. The Hochpunkt or Tiefpunkt of a cubic as a point.
 * 4. f′ = 0 and f″ = 0: a(x − u)ⁿ + c decided by the sign change of f′; x⁴ − 2k²x² as a contrast.
 * 5. The largest or smallest value on a closed interval, as a point (endpoints count).
 * 6. A parameter: x³ − 3kx + c or ±x² + kx + c with a given extremum: find k.
 */
import {
  E,
  UP,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Expr,
  type Rng,
} from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  numberValue,
} from '@openmathesis/pack-sdk'
import {
  cubicOf,
  degree,
  factoredExpr,
  fAt,
  fEq,
  intRoots,
  maxAbs,
  num,
  polyAt,
  polyDiff,
  powerExpr,
  powerPoly,
  pointValue,
  quadOf,
  up,
  valueOf,
  x,
  type Poly,
} from './curve.ts'

export type Kind = 'max' | 'min'

export type ExtremaData =
  /** f, f′, f″ given; x = at is stationary: maximum, minimum or no decision by f″. */
  | { readonly form: 'classify'; readonly f: Poly; readonly at: number }
  /** x of the extremum (quadratic: ask 'any') or of the maximum or minimum (cubic). */
  | { readonly form: 'x'; readonly f: Poly; readonly ask: Kind | 'any' }
  /** The maximum or minimum of a cubic as a point. */
  | { readonly form: 'point'; readonly f: Poly; readonly ask: Kind }
  /** f = a(x − u)ⁿ + c at x = u: f′ = f″ = 0. */
  | {
      readonly form: 'flat'
      readonly a: number
      readonly u: number
      readonly n: number
      readonly c: number
    }
  /** f = a(x⁴ − 2k²x²) + c at x = 0: f″(0) ≠ 0 decides. */
  | { readonly form: 'w'; readonly a: number; readonly k: number; readonly c: number }
  /** The largest (smallest) value of a cubic on [lo, hi], as a point. */
  | {
      readonly form: 'global'
      readonly f: Poly
      readonly lo: number
      readonly hi: number
      readonly ask: Kind
    }
  /** x³ − 3kx + c (cubic), x² + kx + c (quad-min) or −x² + kx + c (quad-max) with an extremum at s. */
  | {
      readonly form: 'param'
      readonly kind: 'cubic' | 'quad-min' | 'quad-max'
      readonly s: number
      readonly c: number
    }

type Stage = 'classify' | 'x' | 'point' | 'flat' | 'global' | 'param'

interface ExtremaLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly ExtremaLevel[] = [
  {
    b: -1.2,
    stage: 'classify',
    names: localized(
      'Hoch- oder Tiefpunkt mit f″',
      'Maximum ou minimum local avec f″',
      'Massimo o minimo relativo con f″',
      'Maximum or minimum with f″',
      'Maximum u minimum local cun f″',
    ),
  },
  {
    b: -0.6,
    stage: 'x',
    names: localized(
      'Die Extremstelle',
      'L’abscisse de l’extremum',
      'L’ascissa dell’estremo',
      'Where the extremum is',
      'Il lieu da l’extrem',
    ),
  },
  {
    b: 0,
    stage: 'point',
    names: localized(
      'Hoch- und Tiefpunkt als Punkt',
      'Maximum et minimum locaux comme point',
      'Massimo e minimo relativi come punto',
      'Maximum and minimum as a point',
      'Maximum e minimum local sco punct',
    ),
  },
  {
    b: 0.5,
    stage: 'flat',
    names: localized(
      'Wenn f″ nichts sagt',
      'Quand f″ ne dit rien',
      'Quando f″ non dice nulla',
      'When f″ says nothing',
      'Cura che f″ na di nagut',
    ),
  },
  {
    b: 1.0,
    stage: 'global',
    names: localized(
      'Grösster Wert im Intervall',
      'Plus grande valeur sur un intervalle',
      'Valore massimo in un intervallo',
      'Largest value on an interval',
      'La pli gronda valur en in interval',
    ),
  },
  {
    b: 1.4,
    stage: 'param',
    names: localized(
      'Funktionen mit Parameter',
      'Fonctions avec paramètre',
      'Funzioni con parametro',
      'Functions with a parameter',
      'Funcziuns cun parameter',
    ),
  },
]

export const EXTREMA_TAG = {
  swapped: 'calc.curve.extrema.max-min-swapped',
  yFromFPrime: 'calc.curve.extrema.y-from-f-prime',
  coordinatesSwapped: 'calc.curve.extrema.coordinates-swapped',
  stationaryIsExtremum: 'calc.curve.extrema.stationary-is-extremum',
  localIsGlobal: 'calc.curve.extrema.local-is-global',
} as const

const K = 'calc.curve.extrema'

/** Options of classify items. */
const VERDICTS = ['max', 'min', 'open'] as const
/** Options of flat items. */
const FLAT_VERDICTS = ['max', 'min', 'none'] as const

// The mathematics ------------------------------------------------------------------------

export const stationary = (f: Poly): number[] => intRoots(polyDiff(f))
const f2 = (f: Poly): number[] => polyDiff(polyDiff(f))

/** max, min or open from the sign of f″. */
const byF2 = (v: number): 0 | 1 | 2 => (v < 0 ? 0 : v > 0 ? 1 : 2)

/** The stationary point of kind `kind` (by f″). */
function extremumOf(f: Poly, kind: Kind): number {
  const s = stationary(f)
  return s.find((v) => byF2(polyAt(f2(f), v)) === (kind === 'max' ? 0 : 1))!
}

const flatPoly = (d: Extract<ExtremaData, { form: 'flat' }>) => powerPoly(d.a, d.u, d.n, d.c)
const wPoly = (d: Extract<ExtremaData, { form: 'w' }>): number[] => [
  d.c,
  0,
  -2 * d.a * d.k * d.k,
  0,
  d.a,
]

/** 0 max, 1 min, 2 no extremum. */
function flatAnswer(d: Extract<ExtremaData, { form: 'flat' | 'w' }>): number {
  if (d.form === 'w') return d.a > 0 ? 0 : 1
  if (d.n % 2 === 1) return 2
  return d.a > 0 ? 1 : 0
}

/** Candidates of a global item: endpoints and stationary points inside. */
function candidates(d: Extract<ExtremaData, { form: 'global' }>): number[] {
  return [d.lo, ...stationary(d.f).filter((v) => v > d.lo && v < d.hi), d.hi]
}

function globalBest(d: Extract<ExtremaData, { form: 'global' }>): number {
  const xs = candidates(d)
  const better = (a: number, b: number) => (d.ask === 'max' ? a > b : a < b)
  return xs.reduce((best, v) => (better(polyAt(d.f, v), polyAt(d.f, best)) ? v : best))
}

const paramK = (d: Extract<ExtremaData, { form: 'param' }>): number =>
  d.kind === 'cubic' ? d.s * d.s : d.kind === 'quad-min' ? -2 * d.s : 2 * d.s

function answerOf(d: ExtremaData): AnswerSpec {
  switch (d.form) {
    case 'classify':
      return { kind: 'choice', count: 3, correct: byF2(polyAt(f2(d.f), d.at)) }
    case 'x':
      return {
        kind: 'number',
        value: rat(d.ask === 'any' ? stationary(d.f)[0]! : extremumOf(d.f, d.ask)),
      }
    case 'point': {
      const v = extremumOf(d.f, d.ask)
      return { kind: 'point', x: v, y: polyAt(d.f, v) }
    }
    case 'flat':
    case 'w':
      return { kind: 'choice', count: 3, correct: flatAnswer(d) }
    case 'global': {
      const v = globalBest(d)
      return { kind: 'point', x: v, y: polyAt(d.f, v) }
    }
    case 'param':
      return { kind: 'number', value: rat(paramK(d)) }
  }
}

function bugsOf(d: ExtremaData): BugDef[] {
  const choice = (index: number): AnswerValue => ({ kind: 'choice', index })
  switch (d.form) {
    case 'classify': {
      const c = byF2(polyAt(f2(d.f), d.at))
      return c === 2 ? [] : [{ tag: EXTREMA_TAG.swapped, answer: choice(1 - c) }]
    }
    case 'x': {
      if (d.ask === 'any') return []
      const other = extremumOf(d.f, d.ask === 'max' ? 'min' : 'max')
      return distinctBugs(numberValue(extremumOf(d.f, d.ask)), [
        { tag: EXTREMA_TAG.swapped, answer: numberValue(other) },
      ])
    }
    case 'point': {
      const v = extremumOf(d.f, d.ask)
      const y = polyAt(d.f, v)
      const o = extremumOf(d.f, d.ask === 'max' ? 'min' : 'max')
      return distinctBugs(pointValue(v, y), [
        { tag: EXTREMA_TAG.swapped, answer: pointValue(o, polyAt(d.f, o)) },
        y !== 0 ? { tag: EXTREMA_TAG.yFromFPrime, answer: pointValue(v, 0) } : undefined,
        y !== v ? { tag: EXTREMA_TAG.coordinatesSwapped, answer: pointValue(y, v) } : undefined,
      ])
    }
    case 'flat':
    case 'w': {
      const c = flatAnswer(d)
      if (c === 2) {
        const a = d.a
        return [{ tag: EXTREMA_TAG.stationaryIsExtremum, answer: choice(a > 0 ? 1 : 0) }]
      }
      return [{ tag: EXTREMA_TAG.swapped, answer: choice(1 - c) }]
    }
    case 'global': {
      const best = globalBest(d)
      const local = extremumOf(d.f, d.ask)
      if (best === local || local <= d.lo || local >= d.hi) return []
      return distinctBugs(pointValue(best, polyAt(d.f, best)), [
        { tag: EXTREMA_TAG.localIsGlobal, answer: pointValue(local, polyAt(d.f, local)) },
      ])
    }
    case 'param':
      return []
  }
}

// Generating -----------------------------------------------------------------------------

function randomCubic(rng: Rng, leads: readonly number[], maxH: number): number[] {
  return cubicOf(rng.pick(leads), rng.int(-2, 2), rng.int(1, maxH), rng.int(-6, 6))
}

function candidate(level: ExtremaLevel, rng: Rng): ExtremaData {
  switch (level.stage) {
    case 'classify': {
      if (rng.chance(0.2)) {
        const u = rng.int(-1, 1)
        return {
          form: 'classify',
          f: powerPoly(rng.pick([1, -1] as const), u, 4, rng.int(-4, 4)),
          at: u,
        }
      }
      const f = randomCubic(rng, [1, -1, 2, -2], 2)
      return { form: 'classify', f, at: rng.pick(stationary(f)) }
    }
    case 'x':
      if (rng.chance(0.4))
        return {
          form: 'x',
          f: quadOf(rng.pick([1, -1, 2, -2, 3, -3]), rng.int(-5, 5), rng.int(-9, 9)),
          ask: 'any',
        }
      return {
        form: 'x',
        f: randomCubic(rng, [1, -1, 2, -2], 3),
        ask: rng.chance(0.5) ? 'max' : 'min',
      }
    case 'point':
      return {
        form: 'point',
        f: randomCubic(rng, [1, -1, 2, -2], 2),
        ask: rng.chance(0.5) ? 'max' : 'min',
      }
    case 'flat':
      if (rng.chance(0.2))
        return { form: 'w', a: rng.pick([1, -1] as const), k: rng.int(1, 2), c: rng.int(-5, 5) }
      return {
        form: 'flat',
        a: rng.pick([1, -1, 2, -2, 3]),
        u: rng.int(-3, 3),
        n: rng.pick([3, 4, 5, 6]),
        c: rng.int(-5, 5),
      }
    case 'global': {
      const f = randomCubic(rng, [1, -1], 2)
      const [p, q] = stationary(f) as [number, number]
      return {
        form: 'global',
        f,
        lo: p - rng.int(1, 3),
        hi: q + rng.int(1, 3),
        ask: rng.chance(0.5) ? 'max' : 'min',
      }
    }
    case 'param': {
      const kind = rng.pick(['cubic', 'cubic', 'quad-min', 'quad-max'] as const)
      const s =
        kind === 'cubic'
          ? rng.pick([1, -1] as const) * rng.int(1, 5)
          : rng.pick([-4, -3, -2, -1, 1, 2, 3, 4])
      return { form: 'param', kind, s, c: rng.int(-6, 6) }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly ExtremaData['form'][]>> = {
  classify: ['classify'],
  x: ['x'],
  point: ['point'],
  flat: ['flat', 'w'],
  global: ['global'],
  param: ['param'],
}

function problems(d: ExtremaData, level: ExtremaLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  switch (d.form) {
    case 'classify':
      if (polyAt(polyDiff(d.f), d.at) !== 0) out.push('a stationary point')
      if (maxAbs(d.f) > 40) out.push('coefficients up to 40')
      break
    case 'x':
    case 'point': {
      const deg = degree(d.f)
      if (stationary(d.f).length !== deg - 1) out.push('integer stationary points')
      if ((d.ask === 'any') !== (deg === 2)) out.push('any for a quadratic, max or min for a cubic')
      if (maxAbs(d.f) > 40) out.push('coefficients up to 40')
      if (d.form === 'point') {
        if (deg !== 3) out.push('a cubic')
        if (stationary(d.f).some((v) => Math.abs(polyAt(d.f, v)) > 60)) out.push('values up to 60')
      }
      break
    }
    case 'flat':
      if (d.n < 3 || d.n > 6) out.push('n from 3 to 6')
      if (Math.abs(d.u) > 3) out.push('u in −3 … 3')
      break
    case 'w':
      if (d.k < 1 || d.k > 2) out.push('k 1 or 2')
      break
    case 'global': {
      if (degree(d.f) !== 3 || stationary(d.f).length !== 2)
        out.push('a cubic with two stationary points')
      const xs = candidates(d)
      const vals = xs.map((v) => polyAt(d.f, v))
      const best = d.ask === 'max' ? Math.max(...vals) : Math.min(...vals)
      if (vals.filter((v) => v === best).length !== 1) out.push('one best candidate')
      if (vals.some((v) => Math.abs(v) > 99)) out.push('values up to 99')
      if (xs.length !== 4) out.push('both stationary points inside')
      break
    }
    case 'param':
      if (d.s === 0 || Math.abs(d.s) > 5) out.push('s in −5 … 5, not 0')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, ExtremaData>> = {
  classify: { form: 'classify', f: [1, 9, -6, 1], at: 1 },
  x: { form: 'x', f: [1, 9, -6, 1], ask: 'max' },
  point: { form: 'point', f: [1, 9, -6, 1], ask: 'max' },
  flat: { form: 'flat', a: 1, u: 0, n: 3, c: 0 },
  global: { form: 'global', f: [1, 9, -6, 1], lo: 0, hi: 6, ask: 'max' },
  param: { form: 'param', kind: 'cubic', s: 2, c: 0 },
}

// Writing --------------------------------------------------------------------------------

function givenPoly(d: ExtremaData): Poly {
  switch (d.form) {
    case 'flat':
      return flatPoly(d)
    case 'w':
      return wPoly(d)
    case 'param':
      return []
    default:
      return d.f
  }
}

function paramExpr(d: Extract<ExtremaData, { form: 'param' }>): Expr {
  const c = d.c === 0 ? [] : [E.num(d.c)]
  if (d.kind === 'cubic') return E.add(E.pow(x, 3), E.neg(E.mul(E.num(3), E.v('k'), x)), ...c)
  const sq = d.kind === 'quad-min' ? E.pow(x, 2) : E.neg(E.pow(x, 2))
  return E.add(sq, E.mul(E.v('k'), x), ...c)
}

const kindAt = (t: Toolkit, kind: Kind, v: number, y: number): Said =>
  t.say(`${K}.point`, { kind, x: v, y })

function render(d: ExtremaData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'classify':
      return {
        ...t.say(`${K}.prompt.classify`, {
          f: fEq(d.f),
          fp: fEq(polyDiff(d.f), 1),
          fpp: fEq(f2(d.f), 2),
          at: E.eq(x, num(d.at)),
        }),
        input: {
          kind: 'choice',
          options: VERDICTS.map((v) => t.msg(`${K}.option.verdict`, { v })),
        },
      }
    case 'x':
      return {
        ...t.say(`${K}.prompt.x`, { f: fEq(d.f), ask: d.ask }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
      }
    case 'point':
      return {
        ...t.say(`${K}.prompt.point`, { f: fEq(d.f), ask: d.ask }),
        input: { kind: 'point' },
      }
    case 'flat':
    case 'w': {
      const f = d.form === 'flat' ? powerExpr(d.a, d.u, d.n, d.c) : UP.toExpr(up(wPoly(d)))
      return {
        ...t.say(`${K}.prompt.flat`, {
          f: E.chain('=', fAt(x), f),
          at: E.eq(x, num(d.form === 'flat' ? d.u : 0)),
        }),
        input: {
          kind: 'choice',
          options: FLAT_VERDICTS.map((v) => t.msg(`${K}.option.flat`, { v })),
        },
      }
    }
    case 'global':
      return {
        ...t.say(`${K}.prompt.global`, { f: fEq(d.f), lo: d.lo, hi: d.hi, ask: d.ask }),
        input: { kind: 'point' },
      }
    case 'param':
      return {
        ...t.say(`${K}.prompt.param`, {
          f: E.chain('=', fAt(x), paramExpr(d)),
          at: E.eq(x, num(d.s)),
          kind: d.kind === 'quad-max' || (d.kind === 'cubic' && d.s < 0) ? 'max' : 'min',
        }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('k'))} =` },
      }
  }
}

/** f′, f′ = 0 and its solutions. */
function stationarySteps(t: Toolkit, f: Poly): Step[] {
  const d1 = polyDiff(f)
  const s = stationary(f)
  const lead = d1[d1.length - 1]!
  const d1e = UP.toExpr(up(d1))
  const zero = E.chain('=', s.length === 2 ? factoredExpr(lead, s) : d1e, E.num(0))
  // Core has no arrow and no "or" between equations: the step joins them here.
  const roots = s.map((v) => t.latex(E.eq(x, num(v)))).join(` \\text{ ${t.msg(`${K}.tex.or`)} } `)
  return [
    { ...t.say(`${K}.step.derive`), math: t.latex(E.chain('=', fAt(x, 1), d1e)) },
    {
      ...t.say(`${K}.step.solve`, { eq: E.chain('=', fAt(x, 1), E.num(0)) }),
      math: `${t.latex(zero)} \\quad\\Rightarrow\\quad ${roots}`,
    },
  ]
}

/** f″(v) and the verdict. */
function testSteps(t: Toolkit, f: Poly, v: number): Step[] {
  const d2 = f2(f)
  const value = polyAt(d2, v)
  return [
    {
      ...t.say(`${K}.step.f2`, { at: E.eq(x, num(v)) }),
      math: `${t.latex(E.chain('=', fAt(x, 2), UP.toExpr(up(d2))))}, \\quad ${t.latex(
        E.chain('=', fAt(v, 2), num(value)),
      )}`,
    },
    t.say(`${K}.step.verdict`, {
      v: VERDICTS[byF2(value)],
      val: E.chain('=', fAt(v, 2), num(value)),
    }),
  ]
}

/** y = f(v). */
const yStep = (t: Toolkit, f: Poly, v: number): Step => ({
  ...t.say(`${K}.step.y`),
  math: t.latex(E.chain('=', fAt(v), UP.atExpr(up(f), v), num(polyAt(f, v)))),
})

function explain(d: ExtremaData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'classify':
      return testSteps(t, d.f, d.at)
    case 'x': {
      const v = d.ask === 'any' ? stationary(d.f)[0]! : extremumOf(d.f, d.ask)
      const steps = [...stationarySteps(t, d.f)]
      if (d.ask === 'any') steps.push(...testSteps(t, d.f, v))
      else for (const s of stationary(d.f)) steps.push(testSteps(t, d.f, s)[1]!)
      steps.push(t.say('common.result', { result: E.eq(x, num(v)) }))
      return steps
    }
    case 'point': {
      const v = extremumOf(d.f, d.ask)
      const steps = [...stationarySteps(t, d.f)]
      for (const s of stationary(d.f)) steps.push(testSteps(t, d.f, s)[1]!)
      steps.push(yStep(t, d.f, v))
      steps.push(t.say('common.result', { result: kindAt(t, d.ask, v, polyAt(d.f, v)) }))
      return steps
    }
    case 'flat': {
      const p = flatPoly(d)
      const d1 = polyDiff(p)
      const fpE = powerExpr(d.a * d.n, d.u, d.n - 1, 0)
      const left = polyAt(d1, d.u - 1)
      const right = polyAt(d1, d.u + 1)
      return [
        { ...t.say(`${K}.step.derive`), math: t.latex(E.chain('=', fAt(x, 1), fpE)) },
        t.say(`${K}.step.both-zero`, {
          fp: E.chain('=', fAt(d.u, 1), E.num(0)),
          fpp: E.chain('=', fAt(d.u, 2), E.num(0)),
        }),
        {
          ...t.say(`${K}.step.sides`),
          math: `${t.latex(E.chain('=', fAt(d.u - 1, 1), num(left)))}, \\quad ${t.latex(
            E.chain('=', fAt(d.u + 1, 1), num(right)),
          )}`,
        },
        t.say(`${K}.step.change`, { v: FLAT_VERDICTS[flatAnswer(d)]! }),
      ]
    }
    case 'w':
      return [...stationarySteps(t, wPoly(d)).slice(0, 1), ...testSteps(t, wPoly(d), 0)]
    case 'global': {
      const best = globalBest(d)
      const xs = candidates(d)
      return [
        ...stationarySteps(t, d.f),
        t.say(`${K}.step.candidates`, { lo: d.lo, hi: d.hi }),
        {
          ...t.say(`${K}.step.values`),
          math: xs.map((v) => t.latex(E.chain('=', fAt(v), num(polyAt(d.f, v))))).join(',\\quad '),
        },
        t.say(`${K}.step.best`, {
          ask: d.ask,
          edge: best === d.lo || best === d.hi ? 'edge' : 'inside',
        }),
        t.say('common.result', {
          result: t.say(`${K}.point-plain`, { x: best, y: polyAt(d.f, best) }),
        }),
      ]
    }
    case 'param': {
      const k = paramK(d)
      const s = d.s
      const kv = E.v('k')
      const steps: Step[] = []
      // Core has no arrow between two equations: the steps join them here.
      const solved = (left: Expr) =>
        `${t.latex(E.chain('=', left, E.num(0)))} \\quad\\Rightarrow\\quad ${t.latex(E.eq(kv, num(k)))}`
      if (d.kind === 'cubic') {
        const threeK = E.mul(E.num(3), kv)
        steps.push({
          ...t.say(`${K}.step.derive`),
          math: t.latex(E.chain('=', fAt(x, 1), E.sub(E.mul(E.num(3), E.pow(x, 2)), threeK))),
        })
        steps.push({
          ...t.say(`${K}.step.param-insert`, { at: E.eq(x, num(s)) }),
          math: solved(E.sub(E.dotted(E.num(3), E.pow(valueOf(s), 2)), threeK)),
        })
        steps.push({
          ...t.say(`${K}.step.param-check`, { v: s > 0 ? 'min' : 'max' }),
          math: `${t.latex(E.chain('=', fAt(x, 2), E.mul(E.num(6), x)))}, \\quad ${t.latex(
            E.chain('=', fAt(s, 2), num(6 * s)),
          )}`,
        })
      } else {
        const a = d.kind === 'quad-min' ? 1 : -1
        steps.push({
          ...t.say(`${K}.step.derive`),
          math: t.latex(E.chain('=', fAt(x, 1), E.add(E.term(2 * a, x)!, kv))),
        })
        steps.push({
          ...t.say(`${K}.step.param-insert`, { at: E.eq(x, num(s)) }),
          math: solved(E.add(num(2 * a * s), kv)),
        })
        steps.push(t.say(`${K}.step.param-quad`, { v: a > 0 ? 'min' : 'max' }))
      }
      steps.push(t.say('common.result', { result: E.eq(kv, num(k)) }))
      return steps
    }
  }
}

function hints(d: ExtremaData, t: Toolkit): Said[] {
  const fpZero = E.chain('=', fAt(x, 1), E.num(0))
  switch (d.form) {
    case 'classify':
      return [
        t.say(`${K}.hint.f2`, { at: E.eq(x, num(d.at)), fpp: fAt(x, 2) }),
        t.say(`${K}.hint.bend`),
      ]
    case 'x':
    case 'point':
      return [
        t.say(`${K}.hint.solve`, { eq: fpZero }),
        t.say(`${K}.hint.decide`, { fpp: fAt(x, 2) }),
      ]
    case 'flat':
    case 'w':
      return [
        t.say(`${K}.hint.flat`, { fpp: fAt(x, 2) }),
        t.say(`${K}.hint.sides`, { fp: fAt(x, 1) }),
      ]
    case 'global':
      return [t.say(`${K}.hint.global`), t.say(`${K}.hint.compare`)]
    case 'param':
      return [
        t.say(`${K}.hint.param`, { eq: fpZero, at: E.eq(x, num(d.s)) }),
        t.say(`${K}.hint.param-solve`),
      ]
  }
}

function feedback(tag: string, d: ExtremaData, t: Toolkit): Said | undefined {
  const p = givenPoly(d)
  switch (tag) {
    case EXTREMA_TAG.swapped:
      return t.say(`${K}.feedback.max-min-swapped`)
    case EXTREMA_TAG.yFromFPrime: {
      if (d.form !== 'point') return undefined
      const v = extremumOf(d.f, d.ask)
      return t.say(`${K}.feedback.y-from-f-prime`, { y: E.chain('=', fAt(v), num(polyAt(p, v))) })
    }
    case EXTREMA_TAG.coordinatesSwapped:
      return t.say(`${K}.feedback.coordinates-swapped`)
    case EXTREMA_TAG.stationaryIsExtremum:
      return t.say(`${K}.feedback.stationary-is-extremum`, { fp: fAt(x, 1) })
    case EXTREMA_TAG.localIsGlobal:
      return d.form === 'global'
        ? t.say(`${K}.feedback.local-is-global`, { lo: d.lo, hi: d.hi })
        : undefined
    default:
      return undefined
  }
}

export const calcCurveExtremaGenerator = defineGenerator({
  id: 'calc.curve.extrema.basic',
  skill: 'calc.curve.extrema',
  levels: LEVELS,
  candidate,
  fallback: (level) => FALLBACK[level.stage],
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** f(x) = x³ − 6x² + 9x + 1: Hochpunkt H(1 | 5) (lessons and the summary). */
export const HIGH_POINT: ExtremaData = { form: 'point', f: [1, 9, -6, 1], ask: 'max' }
/** f(x) = x³ − 6x² + 9x + 1 at x = 3: f″(3) = 6 > 0. */
export const CLASSIFY_3: ExtremaData = { form: 'classify', f: [1, 9, -6, 1], at: 3 }
/** f(x) = x³ at 0: no extremum. */
export const SADDLE_X3: ExtremaData = { form: 'flat', a: 1, u: 0, n: 3, c: 0 }
/** f(x) = x³ − 6x² + 9x + 1 on [0, 6]: the largest value is at the endpoint 6. */
export const GLOBAL_06: ExtremaData = { form: 'global', f: [1, 9, -6, 1], lo: 0, hi: 6, ask: 'max' }
