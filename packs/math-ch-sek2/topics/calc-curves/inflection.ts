/**
 * calc.curve.inflection (theory.md sections 3 and 7): four levels.
 * 1. How many inflection points? f and f″ given: quadratic, cubic, ax⁴ + dx + c, x⁴ − 6k²x² (choice).
 * 2. x of the inflection point of a cubic.
 * 3. The inflection point W as a point: cubic, or the one with positive x of a(x⁴ − 6k²x²) + c.
 * 4. The slope of the inflecting tangent, or: saddle point, inflection point or neither (choice).
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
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
} from '@openmathesis/pack-sdk'
import {
  degree,
  eqOf,
  fEq,
  fnOf,
  fnTex,
  intRoots,
  maxAbs,
  num,
  polyAt,
  polyAtExpr,
  polyDiff,
  polyExpr,
  pointValue,
  powerPoly,
  x,
  type Poly,
} from './curve.ts'

export type InflectionData =
  /** f and f″ given: how many inflection points (0, 1, 2)? */
  | { readonly form: 'count'; readonly f: Poly }
  /** x of the inflection point of a cubic. */
  | { readonly form: 'x'; readonly f: Poly }
  /** The inflection point (the one with positive x for a quartic). */
  | { readonly form: 'point'; readonly f: Poly }
  /** The slope of the tangent at the inflection point of a cubic. */
  | { readonly form: 'slope'; readonly f: Poly }
  /** At x = at, f″(at) = 0: saddle point, inflection point with a sloped tangent, or none. */
  | { readonly form: 'saddle'; readonly f: Poly; readonly at: number }

type Stage = 'count' | 'x' | 'point' | 'top'

interface InflectionLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly InflectionLevel[] = [
  {
    b: -1.2,
    stage: 'count',
    names: localized(
      'Wie viele Wendepunkte?',
      'Combien de points d’inflexion ?',
      'Quanti punti di flesso?',
      'How many inflection points?',
      'Quants puncts da volta?',
    ),
  },
  {
    b: -0.4,
    stage: 'x',
    names: localized(
      'Die Wendestelle',
      'L’abscisse du point d’inflexion',
      'L’ascissa del punto di flesso',
      'Where the inflection is',
      'Il lieu dal punct da volta',
    ),
  },
  {
    b: 0.4,
    stage: 'point',
    names: localized(
      'Der Wendepunkt',
      'Le point d’inflexion',
      'Il punto di flesso',
      'The point of inflection',
      'Il punct da volta',
    ),
  },
  {
    b: 1.2,
    stage: 'top',
    names: localized(
      'Wendetangente und Terrassenpunkt',
      'Tangente d’inflexion et point selle',
      'Tangente di flesso e flesso a tangente orizzontale',
      'Inflecting tangent and saddle point',
      'Tangenta da volta e punct da sella',
    ),
  },
]

export const INFLECTION_TAG = {
  fPrimeZero: 'calc.curve.inflection.f-prime-zero',
  yFromF2: 'calc.curve.inflection.y-from-f-double-prime',
  zeroEnough: 'calc.curve.inflection.zero-enough',
} as const

const K = 'calc.curve.inflection'

/** Options of a count item. */
const COUNTS = [0, 1, 2] as const
/** Options of a saddle item. */
const SADDLE = ['saddle', 'plain', 'none'] as const

// The mathematics ------------------------------------------------------------------------

const f1 = (f: Poly): number[] => polyDiff(f)
const f2 = (f: Poly): number[] => polyDiff(polyDiff(f))

/** The x of the inflection points: zeros of f″ with a sign change (f″ of degree ≤ 2). */
export function inflections(f: Poly): number[] {
  const [c0 = 0, c1 = 0, c2 = 0] = f2(f)
  if (c2 !== 0) {
    const disc = c1 * c1 - 4 * c2 * c0
    if (disc <= 0) return []
    const r = Math.sqrt(disc)
    return [(-c1 - r) / (2 * c2), (-c1 + r) / (2 * c2)].sort((a, b) => a - b)
  }
  return c1 !== 0 ? [-c0 / c1] : []
}

/** The inflection point asked for: the only one, or the larger x. */
const asked = (f: Poly): number => {
  const w = inflections(f)
  return w[w.length - 1]!
}

/** The stationary point nearest the inflection (smaller one on a tie), if it is an integer. */
function nearestStationary(f: Poly, w: number): number | undefined {
  const s = intRoots(f1(f))
  let best: number | undefined
  for (const v of s) if (best === undefined || Math.abs(v - w) < Math.abs(best - w)) best = v
  return best
}

function saddleIndex(d: Extract<InflectionData, { form: 'saddle' }>): number {
  if (!inflections(d.f).includes(d.at)) return 2
  return polyAt(f1(d.f), d.at) === 0 ? 0 : 1
}

function answerOf(d: InflectionData): AnswerSpec {
  switch (d.form) {
    case 'count':
      return { kind: 'choice', count: 3, correct: inflections(d.f).length }
    case 'x':
      return { kind: 'number', value: rat(asked(d.f)) }
    case 'point': {
      const w = asked(d.f)
      return { kind: 'point', x: w, y: polyAt(d.f, w) }
    }
    case 'slope':
      return { kind: 'number', value: rat(polyAt(f1(d.f), asked(d.f))) }
    case 'saddle':
      return { kind: 'choice', count: 3, correct: saddleIndex(d) }
  }
}

function bugsOf(d: InflectionData): BugDef[] {
  switch (d.form) {
    case 'count': {
      // f″ = 0 without a sign change counted as an inflection point.
      const [c0 = 0, c1 = 0, c2 = 0] = f2(d.f)
      const touches = c2 !== 0 && c1 * c1 - 4 * c2 * c0 === 0
      return touches
        ? [{ tag: INFLECTION_TAG.zeroEnough, answer: { kind: 'choice', index: 1 } }]
        : []
    }
    case 'x': {
      const w = asked(d.f)
      const s = nearestStationary(d.f, w)
      return distinctBugs({ kind: 'number', value: rat(w) }, [
        s === undefined
          ? undefined
          : { tag: INFLECTION_TAG.fPrimeZero, answer: { kind: 'number', value: rat(s) } },
      ])
    }
    case 'point': {
      const w = asked(d.f)
      const s = nearestStationary(d.f, w)
      return distinctBugs(pointValue(w, polyAt(d.f, w)), [
        s === undefined
          ? undefined
          : { tag: INFLECTION_TAG.fPrimeZero, answer: pointValue(s, polyAt(d.f, s)) },
        { tag: INFLECTION_TAG.yFromF2, answer: pointValue(w, 0) },
      ])
    }
    case 'slope':
      return []
    case 'saddle':
      return saddleIndex(d) === 2
        ? [{ tag: INFLECTION_TAG.zeroEnough, answer: { kind: 'choice', index: 0 } }]
        : []
  }
}

// Generating -----------------------------------------------------------------------------

const sign = (rng: Rng): 1 | -1 => (rng.chance(0.5) ? 1 : -1)

/** a x³ − 3am x² + kx + c: inflection at m; k = 3a(m² − h²) gives stationary points m ± h. */
function randomCubic(rng: Rng, leads: readonly number[]): number[] {
  const a = rng.pick(leads)
  const m = rng.int(-3, 3)
  const k = rng.chance(0.5) ? 3 * a * (m * m - rng.int(1, 3) ** 2) : rng.int(-12, 12)
  return [rng.int(-6, 6), k, -3 * a * m, a].map((c) => (c === 0 ? 0 : c))
}

/** a(x⁴ − 6k²x²) + c: inflection points ±k. */
const quarticTwo = (a: number, k: number, c: number): number[] => [c, 0, -6 * a * k * k, 0, a]

function candidate(level: InflectionLevel, rng: Rng): InflectionData {
  switch (level.stage) {
    case 'count': {
      const family = rng.pick(['quad', 'cubic', 'flat', 'two'] as const)
      if (family === 'quad')
        return { form: 'count', f: [rng.int(-6, 6), rng.int(-6, 6), rng.pick([1, -1, 2, -2, 3])] }
      if (family === 'cubic') return { form: 'count', f: randomCubic(rng, [1, -1, 2]) }
      if (family === 'flat')
        return { form: 'count', f: [rng.int(-5, 5), rng.int(-4, 4), 0, 0, sign(rng)] }
      return { form: 'count', f: quarticTwo(sign(rng), rng.int(1, 2), rng.int(-5, 5)) }
    }
    case 'x':
      return { form: 'x', f: randomCubic(rng, [1, -1, 2, -2]) }
    case 'point':
      if (rng.chance(0.25)) return { form: 'point', f: quarticTwo(sign(rng), 1, rng.int(-5, 5)) }
      return { form: 'point', f: randomCubic(rng, [1, -1, 2, -2]) }
    case 'top': {
      if (rng.chance(0.4)) return { form: 'slope', f: randomCubic(rng, [1, -1, 2, -2]) }
      const kind = rng.pick(['saddle', 'plain', 'none'] as const)
      if (kind === 'none') {
        const u = rng.int(-1, 1)
        return { form: 'saddle', f: powerPoly(sign(rng), u, 4, rng.int(-4, 4)), at: u }
      }
      const a = rng.pick([1, -1, 2])
      const m = rng.int(-2, 2)
      const k = kind === 'saddle' ? 3 * a * m * m : 3 * a * m * m + sign(rng) * rng.int(1, 6)
      return {
        form: 'saddle',
        f: [rng.int(-4, 4), k, -3 * a * m, a].map((c) => (c === 0 ? 0 : c)),
        at: m,
      }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly InflectionData['form'][]>> = {
  count: ['count'],
  x: ['x'],
  point: ['point'],
  top: ['slope', 'saddle'],
}

function problems(d: InflectionData, level: InflectionLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  if (d.f.some((c) => !Number.isInteger(c))) out.push('integer coefficients')
  if (maxAbs(d.f) > 40) out.push('coefficients up to 40')
  const deg = degree(d.f)
  const w = inflections(d.f)
  if (w.some((v) => !Number.isInteger(v))) out.push('integer inflection points')
  switch (d.form) {
    case 'count':
      if (deg < 2 || deg > 4) out.push('degree 2 to 4')
      break
    case 'x':
    case 'slope':
      if (deg !== 3) out.push('a cubic')
      break
    case 'point':
      if (deg !== 3 && deg !== 4) out.push('a cubic or a quartic')
      if (w.length === 0) out.push('an inflection point')
      else if (Math.abs(polyAt(d.f, asked(d.f))) > 60) out.push('f(w) up to 60')
      break
    case 'saddle':
      if (polyAt(f2(d.f), d.at) !== 0) out.push('f″ = 0 at the point')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, InflectionData>> = {
  count: { form: 'count', f: [0, 0, 0, 0, 1] },
  x: { form: 'x', f: [1, 9, -6, 1] },
  point: { form: 'point', f: [1, 9, -6, 1] },
  top: { form: 'slope', f: [1, 9, -6, 1] },
}

// Writing --------------------------------------------------------------------------------

const fpp = (t: Toolkit): Said => fnOf(t, x, 2)

function render(d: InflectionData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'count':
      return {
        ...t.say(`${K}.prompt.count`, { f: fEq(t, d.f), fpp: fEq(t, f2(d.f), 2) }),
        input: { kind: 'choice', options: COUNTS.map((n) => t.msg(`${K}.option.count`, { n })) },
      }
    case 'x':
      return {
        ...t.say(`${K}.prompt.x`, { f: fEq(t, d.f) }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
      }
    case 'point':
      return {
        ...t.say(`${K}.prompt.point`, { f: fEq(t, d.f), many: degree(d.f) === 4 ? 'two' : 'one' }),
        input: { kind: 'point' },
      }
    case 'slope':
      return {
        ...t.say(`${K}.prompt.slope`, { f: fEq(t, d.f) }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('m'))} =` },
      }
    case 'saddle':
      return {
        ...t.say(`${K}.prompt.saddle`, {
          f: fEq(t, d.f),
          at: E.eq(x, num(d.at)),
          fpp: eqOf(t, fnOf(t, d.at, 2), 0),
        }),
        input: { kind: 'choice', options: SADDLE.map((v) => t.msg(`${K}.option.saddle`, { v })) },
      }
  }
}

/** f′, f″ and f″ = 0. */
function f2Steps(t: Toolkit, f: Poly, withF1 = true): Step[] {
  const steps: Step[] = []
  if (withF1)
    steps.push({
      ...t.say(`${K}.step.derive`),
      math: `${fnTex(t, x, 1)} = ${t.latex(polyExpr(f1(f)))}`,
    })
  steps.push({
    ...t.say(`${K}.step.derive2`),
    math: `${fnTex(t, x, 2)} = ${t.latex(polyExpr(f2(f)))}`,
  })
  const w = inflections(f)
  const eq = eqOf(t, fnOf(t, x, 2), 0)
  if (w.length === 2)
    steps.push(t.say(`${K}.step.zeros2`, { eq, p: E.eq(x, num(w[0]!)), q: E.eq(x, num(w[1]!)) }))
  else if (w.length === 1) steps.push(t.say(`${K}.step.zeros1`, { eq, p: E.eq(x, num(w[0]!)) }))
  return steps
}

/** The sign of f″ left and right of w. */
function changeStep(t: Toolkit, f: Poly, w: number): Step {
  const d2 = f2(f)
  return {
    ...t.say(`${K}.step.change`),
    math: `${fnTex(t, w - 1, 2)} = ${t.latex(num(polyAt(d2, w - 1)))}, \\quad ${fnTex(t, w + 1, 2)} = ${t.latex(num(polyAt(d2, w + 1)))}`,
  }
}

function explain(d: InflectionData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'count': {
      const [c0 = 0, c1 = 0, c2 = 0] = f2(d.f)
      const n = inflections(d.f).length
      const kind =
        c2 === 0 && c1 === 0
          ? 'const'
          : c2 === 0
            ? 'line'
            : n === 2
              ? 'two'
              : c1 * c1 - 4 * c2 * c0 === 0
                ? 'touch'
                : 'never'
      return [
        t.say(`${K}.step.count`, { kind, fpp: fpp(t) }),
        t.say(`${K}.step.count-result`, { n }),
      ]
    }
    case 'x': {
      const w = asked(d.f)
      return [
        ...f2Steps(t, d.f),
        changeStep(t, d.f, w),
        t.say('common.result', { result: E.eq(x, num(w)) }),
      ]
    }
    case 'point': {
      const w = asked(d.f)
      const y = polyAt(d.f, w)
      return [
        ...f2Steps(t, d.f),
        changeStep(t, d.f, w),
        {
          ...t.say(`${K}.step.y`),
          math: `${fnTex(t, w)} = ${t.latex(polyAtExpr(d.f, w))} = ${t.latex(num(y))}`,
        },
        t.say('common.result', { result: t.say(`${K}.point`, { x: w, y }) }),
      ]
    }
    case 'slope': {
      const w = asked(d.f)
      const m = polyAt(f1(d.f), w)
      return [
        ...f2Steps(t, d.f),
        {
          ...t.say(`${K}.step.slope`, { at: E.eq(x, num(w)) }),
          math: `${fnTex(t, w, 1)} = ${t.latex(polyAtExpr(f1(d.f), w))} = ${t.latex(num(m))}`,
        },
        t.say('common.result', { result: E.eq(E.v('m'), num(m)) }),
      ]
    }
    case 'saddle': {
      const v = SADDLE[saddleIndex(d)]!
      return [
        ...f2Steps(t, d.f),
        changeStep(t, d.f, d.at),
        {
          ...t.say(`${K}.step.f1-at`),
          math: `${fnTex(t, d.at, 1)} = ${t.latex(num(polyAt(f1(d.f), d.at)))}`,
        },
        t.say(`${K}.step.saddle`, { v }),
      ]
    }
  }
}

function hints(d: InflectionData, t: Toolkit): Said[] {
  const eq = eqOf(t, fnOf(t, x, 2), 0)
  switch (d.form) {
    case 'count':
      return [t.say(`${K}.hint.change`, { fpp: fpp(t) }), t.say(`${K}.hint.count`, { fpp: fpp(t) })]
    case 'x':
    case 'point':
      return [t.say(`${K}.hint.zero`, { eq }), t.say(`${K}.hint.twice`)]
    case 'slope':
      return [t.say(`${K}.hint.zero`, { eq }), t.say(`${K}.hint.slope`, { fp: fnOf(t, x, 1) })]
    case 'saddle':
      return [
        t.say(`${K}.hint.change`, { fpp: fpp(t) }),
        t.say(`${K}.hint.saddle`, { fp: fnOf(t, x, 1) }),
      ]
  }
}

function feedback(tag: string, d: InflectionData, t: Toolkit): Said | undefined {
  switch (tag) {
    case INFLECTION_TAG.fPrimeZero:
      return t.say(`${K}.feedback.f-prime-zero`, { eq: eqOf(t, fnOf(t, x, 2), 0) })
    case INFLECTION_TAG.yFromF2: {
      const w = asked(d.f)
      return t.say(`${K}.feedback.y-from-f-double-prime`, {
        y: eqOf(t, fnOf(t, w), polyAt(d.f, w)),
      })
    }
    case INFLECTION_TAG.zeroEnough:
      return t.say(`${K}.feedback.zero-enough`, { fpp: fpp(t) })
    default:
      return undefined
  }
}

export const calcCurveInflectionGenerator = defineGenerator({
  id: 'calc.curve.inflection.basic',
  skill: 'calc.curve.inflection',
  levels: LEVELS,
  generate(level, rng): InflectionData {
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length === 0) return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: answerOf,
  bugs: bugsOf,
  render,
  explain,
  hints,
  feedback,
})

/** f(x) = x³ − 6x² + 9x + 1: W(2 | 3) (lessons and the summary). */
export const W_EXAMPLE: InflectionData = { form: 'point', f: [1, 9, -6, 1] }
/** f(x) = x⁴: f″(0) = 0 but no inflection point. */
export const X4_EXAMPLE: InflectionData = { form: 'count', f: [0, 0, 0, 0, 1] }
