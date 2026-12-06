/**
 * calc.curve.monotony (theory.md sections 3 and 7): four levels.
 * 1. Rising or falling at a point, with f and f′ given (choice).
 * 2. The stationary point of a quadratic, or the smaller or larger one of a cubic.
 * 3. Where f falls or rises: four intervals in words (choice), quadratic or cubic.
 * 4. The length or the end of the interval of a cubic, or the parameter k for which
 *    x³ + 3sx² + kx rises everywhere (or −x³ + … falls everywhere).
 */
import { E, rat, type AnswerSpec, type AnswerValue, type Rng } from '@openmathesis/core'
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
  cubicOf,
  degree,
  eqOf,
  factoredExpr,
  fEq,
  fnOf,
  fnTex,
  intRoots,
  maxAbs,
  num,
  numberBugs,
  polyAt,
  polyAtExpr,
  polyDiff,
  polyExpr,
  quadOf,
  rotate,
  shownIndex,
  valueOf,
  x,
  type Poly,
} from './curve.ts'

export type MonotonyData =
  /** f and f′ given: rising, falling or flat at x = at. */
  | { readonly form: 'sign'; readonly f: Poly; readonly at: number }
  /** The stationary point (quadratic) or the smaller or larger one (cubic). */
  | { readonly form: 'stationary'; readonly f: Poly; readonly which: 'only' | 'smaller' | 'larger' }
  /** Where f falls (or rises): four intervals in words, rotated by rot. */
  | { readonly form: 'interval'; readonly f: Poly; readonly ask: Dir; readonly rot: number }
  /** A cubic: the length or the right end of its bounded interval of falling (rising). */
  | { readonly form: 'length'; readonly f: Poly; readonly ask: 'length' | 'end' }
  /** x³ + 3sx² + kx (lead 1) rises everywhere for k ≥ 3s²; −x³ + 3sx² + kx falls for k ≤ −3s². */
  | { readonly form: 'param'; readonly lead: 1 | -1; readonly s: number }

export type Dir = 'up' | 'down'
type Stage = 'sign' | 'stationary' | 'interval' | 'top'

interface MonotonyLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly MonotonyLevel[] = [
  {
    b: -1.2,
    stage: 'sign',
    names: localized(
      'Das Vorzeichen von f′',
      'Le signe de f′',
      'Il segno di f′',
      'The sign of f′',
      'Il segn da f′',
    ),
  },
  {
    b: -0.4,
    stage: 'stationary',
    names: localized(
      'Stationäre Stellen',
      'Points stationnaires',
      'Punti stazionari',
      'Stationary points',
      'Puncts stazionars',
    ),
  },
  {
    b: 0.4,
    stage: 'interval',
    names: localized(
      'Wo steigt, wo fällt f?',
      'Où f croît-elle, où décroît-elle ?',
      'Dove sale e dove scende f?',
      'Where does f rise or fall?',
      'Nua crescha, nua sa sbassa f?',
    ),
  },
  {
    b: 1.2,
    stage: 'top',
    names: localized(
      'Intervalle und Parameter',
      'Intervalles et paramètres',
      'Intervalli e parametri',
      'Intervals and parameters',
      'Intervals e parameters',
    ),
  },
]

export const MONOTONY_TAG = {
  fSign: 'calc.curve.monotony.f-sign',
  signFlipped: 'calc.curve.monotony.sign-flipped',
  zerosOfF: 'calc.curve.monotony.zeros-of-f',
} as const

const K = 'calc.curve.monotony'

/** Options of a sign item: rising, falling, flat tangent. */
const SIGNS = ['up', 'down', 'flat'] as const
const signIndex = (v: number): number => (v > 0 ? 0 : v < 0 ? 1 : 2)

/** An interval in words: lo < x < hi, x < lo or x > hi, x < lo, x > lo. */
type Interval =
  | { readonly kind: 'between' | 'outside'; readonly lo: number; readonly hi: number }
  | { readonly kind: 'below' | 'above'; readonly lo: number }

// The mathematics ------------------------------------------------------------------------

/** Stationary points (integer zeros of f′), smallest first. */
export const stationary = (f: Poly): number[] => intRoots(polyDiff(f))

/** The direction of f between its two stationary points (cubic) or left of the vertex (quadratic). */
const innerDir = (f: Poly): Dir => (polyAt(polyDiff(f), middle(f)) < 0 ? 'down' : 'up')

/** A test point: the midpoint of the stationary points of a cubic, the vertex − 1 of a quadratic. */
function middle(f: Poly): number {
  const s = stationary(f)
  return degree(f) === 3 ? (s[0]! + s[1]!) / 2 : s[0]! - 1
}

/** The four options of an interval item before rotation; the correct one first. */
function intervalOptions(d: Extract<MonotonyData, { form: 'interval' }>): {
  options: Interval[]
  correct: number
  flipped: number
  fSign?: number
} {
  const s = stationary(d.f)
  if (degree(d.f) === 3) {
    const [p, q] = [s[0]!, s[1]!]
    const m = (p + q) / 2
    const options: Interval[] = [
      { kind: 'between', lo: p, hi: q },
      { kind: 'outside', lo: p, hi: q },
      { kind: 'below', lo: m },
      { kind: 'above', lo: m },
    ]
    const inner = innerDir(d.f) === d.ask
    return { options, correct: inner ? 0 : 1, flipped: inner ? 1 : 0 }
  }
  const u = s[0]!
  const [r1, r2] = intRoots(d.f) as [number, number]
  const options: Interval[] = [
    { kind: 'below', lo: u },
    { kind: 'above', lo: u },
    { kind: 'between', lo: r1, hi: r2 },
    { kind: 'outside', lo: r1, hi: r2 },
  ]
  const leftDir = innerDir(d.f)
  const correct = leftDir === d.ask ? 0 : 1
  // Where f is negative (asked: falling) or positive (asked: rising).
  const negBetween = polyAt(d.f, u) < 0
  const fSign = (d.ask === 'down') === negBetween ? 2 : 3
  return { options, correct, flipped: 1 - correct, fSign }
}

function answerOf(d: MonotonyData): AnswerSpec {
  switch (d.form) {
    case 'sign':
      return { kind: 'choice', count: 3, correct: signIndex(polyAt(polyDiff(d.f), d.at)) }
    case 'stationary': {
      const s = stationary(d.f)
      return { kind: 'number', value: rat(d.which === 'larger' ? s[1]! : s[0]!) }
    }
    case 'interval':
      return { kind: 'choice', count: 4, correct: shownIndex(intervalOptions(d).correct, d.rot, 4) }
    case 'length': {
      const [p, q] = stationary(d.f) as [number, number]
      return { kind: 'number', value: rat(d.ask === 'length' ? q - p : q) }
    }
    case 'param':
      return { kind: 'number', value: rat(d.lead * 3 * d.s * d.s) }
  }
}

function bugsOf(d: MonotonyData): BugDef[] {
  switch (d.form) {
    case 'sign': {
      const fv = polyAt(d.f, d.at)
      const correct: AnswerValue = {
        kind: 'choice',
        index: signIndex(polyAt(polyDiff(d.f), d.at)),
      }
      return distinctBugs(correct, [
        fv !== 0
          ? { tag: MONOTONY_TAG.fSign, answer: { kind: 'choice', index: signIndex(fv) } }
          : undefined,
      ])
    }
    case 'stationary': {
      const zeros = intRoots(d.f)
      const s = stationary(d.f)
      const correct = d.which === 'larger' ? s[1]! : s[0]!
      const wrong = d.which === 'larger' ? zeros[zeros.length - 1] : zeros[0]
      return numberBugs(rat(correct), undefined, [{ tag: MONOTONY_TAG.zerosOfF, value: wrong }])
    }
    case 'interval': {
      const o = intervalOptions(d)
      const bugs: BugDef[] = [
        {
          tag: MONOTONY_TAG.signFlipped,
          answer: { kind: 'choice', index: shownIndex(o.flipped, d.rot, 4) },
        },
      ]
      if (o.fSign !== undefined)
        bugs.push({
          tag: MONOTONY_TAG.fSign,
          answer: { kind: 'choice', index: shownIndex(o.fSign, d.rot, 4) },
        })
      return distinctBugs({ kind: 'choice', index: shownIndex(o.correct, d.rot, 4) }, bugs)
    }
    case 'length': {
      if (d.ask !== 'end') return []
      const zeros = intRoots(d.f)
      const [, q] = stationary(d.f) as [number, number]
      return numberBugs(rat(q), undefined, [
        { tag: MONOTONY_TAG.zerosOfF, value: zeros[zeros.length - 1] },
      ])
    }
    case 'param':
      return []
  }
}

// Generating -----------------------------------------------------------------------------

const sign = (rng: Rng): 1 | -1 => (rng.chance(0.5) ? 1 : -1)

/** A cubic with integer stationary points m ± h; c = 0 sometimes, so that f has the zero 0. */
function randomCubic(rng: Rng, maxH: number): number[] {
  const a = sign(rng)
  const m = rng.int(-2, 2)
  const h = rng.int(1, maxH)
  const c = rng.chance(0.4) ? 0 : rng.int(-6, 6)
  return cubicOf(a, m, h, c)
}

function candidate(level: MonotonyLevel, rng: Rng): MonotonyData {
  switch (level.stage) {
    case 'sign': {
      const f = rng.chance(0.65)
        ? randomCubic(rng, 2)
        : quadOf(rng.pick([1, -1, 2, -2]), rng.int(-3, 3), rng.int(-6, 6))
      const s = stationary(f)
      const at = rng.chance(0.2) && s.length > 0 ? rng.pick(s) : middle(f) + rng.int(-4, 4)
      return { form: 'sign', f, at }
    }
    case 'stationary': {
      if (rng.chance(0.4)) {
        const a = rng.pick([1, -1, 2, -2, 3, -3])
        const u = rng.int(-5, 5) || 4
        // Sometimes with integer zeros u ± w, so that the zeros of f are a tempting answer.
        const v = rng.chance(0.5) ? -a * rng.int(1, 3) ** 2 : rng.int(-9, 9)
        return { form: 'stationary', f: quadOf(a, u, v), which: 'only' }
      }
      return {
        form: 'stationary',
        f: randomCubic(rng, 3),
        which: rng.chance(0.5) ? 'smaller' : 'larger',
      }
    }
    case 'interval': {
      const ask: Dir = rng.chance(0.6) ? 'down' : 'up'
      const rot = rng.int(0, 3)
      if (rng.chance(0.5)) return { form: 'interval', f: randomCubic(rng, 3), ask, rot }
      const a = rng.pick([1, -1, 2, -2])
      const r1 = rng.int(-5, 3)
      const r2 = r1 + 2 * rng.int(1, 3)
      return {
        form: 'interval',
        f: [a * r1 * r2, -a * (r1 + r2), a].map((c) => (c === 0 ? 0 : c)),
        ask,
        rot,
      }
    }
    case 'top': {
      if (rng.chance(0.4))
        return { form: 'param', lead: sign(rng), s: rng.pick([-3, -2, -1, 1, 2, 3]) }
      return { form: 'length', f: randomCubic(rng, 4), ask: rng.chance(0.5) ? 'length' : 'end' }
    }
  }
}

const FORMS: Readonly<Record<Stage, readonly MonotonyData['form'][]>> = {
  sign: ['sign'],
  stationary: ['stationary'],
  interval: ['interval'],
  top: ['length', 'param'],
}

function problems(d: MonotonyData, level: MonotonyLevel): string[] {
  const out: string[] = []
  if (!FORMS[level.stage].includes(d.form)) out.push(`form ${d.form} not at this level`)
  if (d.form === 'param') {
    if (!Number.isInteger(d.s) || d.s === 0 || Math.abs(d.s) > 3) out.push('s in −3 … 3, not 0')
    return out
  }
  const deg = degree(d.f)
  if (deg !== 2 && deg !== 3) out.push('a quadratic or a cubic')
  if (d.f.some((c) => !Number.isInteger(c))) out.push('integer coefficients')
  if (maxAbs(d.f) > 40) out.push('coefficients up to 40')
  const s = stationary(d.f)
  if (s.length !== deg - 1) out.push('integer stationary points')
  switch (d.form) {
    case 'sign':
      if (Math.abs(polyAt(polyDiff(d.f), d.at)) > 80) out.push('f′ at the point up to 80')
      if (Math.abs(d.at) > 6) out.push('the point within −6 … 6')
      break
    case 'stationary':
      if ((deg === 2) !== (d.which === 'only'))
        out.push('one point for a quadratic, two for a cubic')
      break
    case 'interval':
      if (deg === 2 && intRoots(d.f).length !== 2) out.push('two integer zeros of the quadratic')
      if (!Number.isInteger(d.rot) || d.rot < 0 || d.rot > 3) out.push('rotation 0 … 3')
      break
    case 'length':
      if (deg !== 3) out.push('a cubic')
      break
  }
  return out
}

const FALLBACK: Readonly<Record<Stage, MonotonyData>> = {
  sign: { form: 'sign', f: [0, -3, 0, 1], at: 2 },
  stationary: { form: 'stationary', f: [1, 9, -6, 1], which: 'larger' },
  interval: { form: 'interval', f: [1, 9, -6, 1], ask: 'down', rot: 0 },
  top: { form: 'length', f: [1, 9, -6, 1], ask: 'length' },
}

// Writing --------------------------------------------------------------------------------

const fp = (t: Toolkit): Said => fnOf(t, x, 1)

/** f′(x) = 0. */
const fpZero = (t: Toolkit): Said => eqOf(t, fp(t), 0)

/** f′(at) = value. */
const fpAt = (t: Toolkit, f: Poly, at: number): Said =>
  eqOf(t, fnOf(t, at, 1), polyAt(polyDiff(f), at))

/** The parameter function x³ + 3sx² + kx (or −x³ + …). */
function paramExpr(lead: 1 | -1, s: number) {
  const cube = lead > 0 ? E.pow(x, 3) : E.neg(E.pow(x, 3))
  const sq = E.mul(E.num(Math.abs(3 * s)), E.pow(x, 2))
  return E.add(cube, s < 0 ? E.neg(sq) : sq, E.mul(E.v('k'), x))
}

function intervalSaid(t: Toolkit, i: Interval): Said {
  return i.kind === 'between' || i.kind === 'outside'
    ? t.say(`${K}.option.interval`, { kind: i.kind, lo: i.lo, hi: i.hi })
    : t.say(`${K}.option.interval`, { kind: i.kind, lo: i.lo, hi: 0 })
}

function render(d: MonotonyData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'sign':
      return {
        ...t.say(`${K}.prompt.sign`, {
          f: fEq(t, d.f),
          fp: fEq(t, polyDiff(d.f), 1),
          at: E.eq(x, num(d.at)),
        }),
        input: { kind: 'choice', options: SIGNS.map((s) => t.msg(`${K}.option.sign`, { s })) },
      }
    case 'stationary':
      return {
        ...t.say(`${K}.prompt.stationary`, { f: fEq(t, d.f), which: d.which }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
      }
    case 'interval': {
      const { options } = intervalOptions(d)
      return {
        ...t.say(`${K}.prompt.interval`, { f: fEq(t, d.f), ask: d.ask }),
        input: {
          kind: 'choice',
          options: rotate(options, d.rot).map((i) => intervalSaid(t, i).text),
        },
      }
    }
    case 'length':
      return {
        ...t.say(`${K}.prompt.length`, { f: fEq(t, d.f), dir: innerDir(d.f), ask: d.ask }),
        input:
          d.ask === 'length'
            ? { kind: 'number', keypad: 'digits' }
            : { kind: 'number', keypad: 'signed', before: `${t.math(x)} =` },
      }
    case 'param':
      return {
        ...t.say(`${K}.prompt.param`, {
          f: eqOf(t, fnOf(t, x), paramExpr(d.lead, d.s)),
          dir: d.lead > 0 ? 'up' : 'down',
        }),
        input: { kind: 'number', keypad: 'signed', before: `${t.math(E.v('k'))} =` },
      }
  }
}

/** f′(x) = … = 3(x − p)(x − q) = 0 and the stationary points. */
function solveSteps(t: Toolkit, f: Poly): Step[] {
  const d1 = polyDiff(f)
  const s = stationary(f)
  const lead = d1[d1.length - 1]!
  const factored = factoredExpr(lead, s)
  const steps: Step[] = [
    { ...t.say(`${K}.step.derive`), math: `${fnTex(t, x, 1)} = ${t.latex(polyExpr(d1))}` },
    {
      ...t.say(`${K}.step.solve`, { eq: fpZero(t) }),
      math:
        s.length === 2
          ? `${t.latex(polyExpr(d1))} = ${t.latex(factored)} = 0`
          : `${t.latex(polyExpr(d1))} = 0`,
    },
  ]
  steps.push(
    s.length === 2
      ? t.say(`${K}.step.roots2`, { p: E.eq(x, num(s[0]!)), q: E.eq(x, num(s[1]!)) })
      : t.say(`${K}.step.roots1`, { p: E.eq(x, num(s[0]!)) }),
  )
  return steps
}

/** Test values of f′ left of, between and right of the stationary points. */
function testStep(t: Toolkit, f: Poly): Step {
  const s = stationary(f)
  const d1 = polyDiff(f)
  const tests =
    s.length === 2 ? [s[0]! - 1, (s[0]! + s[1]!) / 2, s[1]! + 1] : [s[0]! - 1, s[0]! + 1]
  return {
    ...t.say(`${K}.step.test`),
    math: tests
      .map((v) => `${fnTex(t, num(v), 1)} = ${t.latex(num(polyAt(d1, v)))}`)
      .join(',\\quad '),
  }
}

function explain(d: MonotonyData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'sign': {
      const v = polyAt(polyDiff(d.f), d.at)
      return [
        {
          ...t.say(`${K}.step.insert`, { at: E.eq(x, num(d.at)) }),
          math: `${fnTex(t, d.at, 1)} = ${t.latex(polyAtExpr(polyDiff(d.f), d.at))} = ${t.latex(num(v))}`,
        },
        t.say(`${K}.step.sign`, { s: SIGNS[signIndex(v)]!, val: fpAt(t, d.f, d.at) }),
      ]
    }
    case 'stationary': {
      const s = stationary(d.f)
      const ans = d.which === 'larger' ? s[1]! : s[0]!
      return [...solveSteps(t, d.f), t.say('common.result', { result: E.eq(x, num(ans)) })]
    }
    case 'interval': {
      const o = intervalOptions(d)
      return [
        ...solveSteps(t, d.f),
        testStep(t, d.f),
        t.say(`${K}.step.conclude`, {
          ask: d.ask,
          where: intervalSaid(t, o.options[o.correct]!),
        }),
      ]
    }
    case 'length': {
      const [p, q] = stationary(d.f) as [number, number]
      const steps = [...solveSteps(t, d.f), testStep(t, d.f)]
      steps.push(t.say(`${K}.step.between`, { dir: innerDir(d.f), p, q }))
      if (d.ask === 'length')
        steps.push({
          ...t.say(`${K}.step.length`),
          math: `${t.latex(E.sub(num(q), valueOf(p)))} = ${t.latex(num(q - p))}`,
        })
      else steps.push(t.say('common.result', { result: E.eq(x, num(q)) }))
      return steps
    }
    case 'param': {
      const A = 3 * d.lead
      const B = 6 * d.s
      const k = d.lead * 3 * d.s * d.s
      const d1 = E.add(
        A > 0 ? E.mul(E.num(3), E.pow(x, 2)) : E.neg(E.mul(E.num(3), E.pow(x, 2))),
        B < 0 ? E.neg(E.mul(E.num(-B), x)) : E.mul(E.num(B), x),
        E.v('k'),
      )
      return [
        { ...t.say(`${K}.step.derive`), math: `${fnTex(t, x, 1)} = ${t.latex(d1)}` },
        t.say(`${K}.step.param-idea`, { dir: d.lead > 0 ? 'up' : 'down', fp: fp(t) }),
        {
          ...t.say(`${K}.step.param-disc`),
          math: `D = ${t.latex(E.pow(valueOf(B), 2))} - 4 \\cdot ${t.latex(valueOf(A))} \\cdot k = ${B * B} ${A > 0 ? '-' : '+'} 12k \\le 0`,
        },
        {
          ...t.say(`${K}.step.param-solve`, { dir: d.lead > 0 ? 'up' : 'down' }),
          math: `k ${d.lead > 0 ? '\\ge' : '\\le'} ${t.latex(num(k))}`,
        },
        t.say('common.result', { result: E.eq(E.v('k'), num(k)) }),
      ]
    }
  }
}

function hints(d: MonotonyData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'sign':
      return [
        t.say(`${K}.hint.sign`, { fp: fp(t), f: fnOf(t, x) }),
        t.say(`${K}.hint.insert`, { at: E.eq(x, num(d.at)), fp: fp(t) }),
      ]
    case 'stationary':
      return [t.say(`${K}.hint.flat`, { eq: fpZero(t) }), t.say(`${K}.hint.derive`)]
    case 'interval':
    case 'length':
      return [
        t.say(`${K}.hint.stationary-first`, { eq: fpZero(t) }),
        t.say(`${K}.hint.test`, { fp: fp(t) }),
      ]
    case 'param':
      return [
        t.say(`${K}.hint.param`, { fp: fp(t), dir: d.lead > 0 ? 'up' : 'down' }),
        t.say(`${K}.hint.disc`),
      ]
  }
}

function feedback(tag: string, d: MonotonyData, t: Toolkit): Said | undefined {
  switch (tag) {
    case MONOTONY_TAG.fSign:
      return t.say(`${K}.feedback.f-sign`, { fp: fp(t) })
    case MONOTONY_TAG.signFlipped: {
      if (d.form !== 'interval') return undefined
      const at = middle(d.f)
      return t.say(`${K}.feedback.sign-flipped`, { val: fpAt(t, d.f, at) })
    }
    case MONOTONY_TAG.zerosOfF:
      return t.say(`${K}.feedback.zeros-of-f`, { eq: fpZero(t) })
    default:
      return undefined
  }
}

export const calcCurveMonotonyGenerator = defineGenerator({
  id: 'calc.curve.monotony.basic',
  skill: 'calc.curve.monotony',
  levels: LEVELS,
  generate(level, rng): MonotonyData {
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

/** f(x) = x³ − 6x² + 9x + 1: where does it fall? (lessons and the summary) */
export const FALLS_EXAMPLE: MonotonyData = {
  form: 'interval',
  f: [1, 9, -6, 1],
  ask: 'down',
  rot: 0,
}
