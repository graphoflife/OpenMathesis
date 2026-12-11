/**
 * fn.transform (theory.md sections 3, 5 and 7): g(x) = a·f(b(x − c)) + d for f(x) = x², x³ or 1/x.
 * A point (x | y) of f goes to (x/b + c | a·y + d). Level 1 shifts only (c, d), level 2 stretches or
 * mirrors only (a or b), level 3 has all four, level 4 reads the parameters from a term such as
 * −3(x − 2)³ + 1 (where does (0 | 0) or (1 | 1) go?), level 5 finds c or d from a point and its image.
 * Answers are points, level 5 a number.
 */
import { E, R, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type BugDef,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { powQ } from './power.ts'
import {
  bracketOf,
  isShort,
  nonzero,
  num,
  pointSaid,
  q,
  toNumber,
  valueOf,
  x,
  type Q,
} from './poly.ts'

export const TRANSFORM_TAG = {
  shiftSign: 'fn.transform.shift-sign',
  bMultiplied: 'fn.transform.b-multiplied',
  orderAd: 'fn.transform.order-ad',
  innerShift: 'fn.transform.inner-shift-unscaled',
} as const

export type TransformAsk = 'point' | 'read' | 'find-c' | 'find-d'

export interface FnTransformData {
  readonly ask: TransformAsk
  /** The exponent of f: x², x³ or x⁻¹ = 1/x. */
  readonly n: 2 | 3 | -1
  readonly a: Q
  readonly b: Q
  readonly c: number
  readonly d: number
  /** The point of f that is moved. */
  readonly px: number
}

type Stage = 1 | 2 | 3 | 4 | 5

interface TransformLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly TransformLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized('Verschieben', 'Translater', 'Traslare', 'Shifting', 'Spustar'),
  },
  {
    b: -0.5,
    stage: 2,
    names: localized(
      'Strecken und spiegeln',
      'Étirer et réfléchir',
      'Dilatare e riflettere',
      'Stretching and reflecting',
      'Stender e spievlar',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Alle vier zusammen',
      'Les quatre ensemble',
      'Tutti e quattro insieme',
      'All four together',
      'Tuts quatter ensemen',
    ),
  },
  {
    b: 0.8,
    stage: 4,
    names: localized(
      'Parameter aus dem Term',
      'Paramètres depuis le terme',
      'Parametri dal termine',
      'Parameters from the term',
      'Parameters ord il term',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    names: localized(
      'Den Term finden',
      'Trouver le terme',
      'Trovare il termine',
      'Finding the term',
      'Chattar il term',
    ),
  },
]

const K = 'fn.transform'
const ONE = q(1)
const FACTORS = [q(-3), q(-2), q(-1), q(2), q(3), q(1, 2), q(-1, 2)]

// The mathematics ------------------------------------------------------------------------

const fAt = (n: number, px: number | Q): Q => powQ(px, n)

const py = (d: FnTransformData): Q => fAt(d.n, d.px)

/** The image (x/b + c | a·y + d). */
export function image(d: FnTransformData): { x: Q; y: Q } {
  return {
    x: R.add(R.div(q(d.px), d.b), q(d.c)),
    y: R.add(R.mul(d.a, py(d)), q(d.d)),
  }
}

const isInt = (v: Q) => v.d === 1

// Generating -----------------------------------------------------------------------------

const pickN = (rng: Rng, withInverse: boolean): 2 | 3 | -1 =>
  rng.pick(withInverse ? ([2, 3, -1] as const) : ([2, 3] as const))

function pointFor(rng: Rng, n: number): number {
  if (n === -1) return rng.pick([-2, -1, 1, 2])
  return n === 2 ? rng.int(-3, 3) : rng.int(-2, 2)
}

function stage1(rng: Rng): FnTransformData {
  const n = pickN(rng, true)
  const which = rng.int(0, 2)
  const c = which === 1 ? 0 : nonzero(rng, 5)
  const d = which === 0 ? 0 : nonzero(rng, 5)
  return { ask: 'point', n, a: ONE, b: ONE, c, d, px: pointFor(rng, n) }
}

function stage2(rng: Rng): FnTransformData {
  const n = pickN(rng, true)
  const stretchA = rng.chance(0.5)
  const factor = rng.pick(FACTORS)
  return {
    ask: 'point',
    n,
    a: stretchA ? factor : ONE,
    b: stretchA ? ONE : factor,
    c: 0,
    d: 0,
    px: n === 2 ? rng.int(-4, 4) : pointFor(rng, n),
  }
}

function stage3(rng: Rng): FnTransformData {
  const n = pickN(rng, true)
  return {
    ask: 'point',
    n,
    a: rng.pick(FACTORS),
    b: rng.pick(FACTORS),
    c: nonzero(rng, 4),
    d: nonzero(rng, 4),
    px: n === 2 ? rng.int(-4, 4) : pointFor(rng, n),
  }
}

function stage4(rng: Rng): FnTransformData {
  const n = pickN(rng, true)
  return {
    ask: 'read',
    n,
    a: q(nonzero(rng, 3)),
    b: ONE,
    c: nonzero(rng, 5),
    d: rng.int(-5, 5),
    px: n === -1 || rng.chance(0.4) ? 1 : 0,
  }
}

function stage5(rng: Rng): FnTransformData {
  const n = pickN(rng, false)
  return {
    ask: rng.chance(0.6) ? 'find-c' : 'find-d',
    n,
    a: rng.pick([q(2), q(-2), q(3), q(-1), q(1, 2)]),
    b: rng.pick([ONE, ONE, q(2), q(-1)]),
    c: nonzero(rng, 5),
    d: nonzero(rng, 5),
    px: rng.pick([-2, -1, 1, 2]),
  }
}

const GENERATE: Record<Stage, (rng: Rng) => FnTransformData> = {
  1: stage1,
  2: stage2,
  3: stage3,
  4: stage4,
  5: stage5,
}

function fits(d: FnTransformData, level: TransformLevel): string[] {
  const problems: string[] = []
  const img = image(d)
  if (R.sign(d.a) === 0 || R.sign(d.b) === 0) problems.push('a and b not 0')
  if (d.n === -1 && d.px === 0) problems.push('1/x: x not 0')
  if (!isInt(img.x) || !isInt(img.y)) problems.push('integer image')
  if (Math.abs(toNumber(img.x)) > 20 || Math.abs(toNumber(img.y)) > 40) problems.push('small image')
  const shift = d.c !== 0 || d.d !== 0
  const stretch = !R.eq(d.a, ONE) || !R.eq(d.b, ONE)
  switch (level.stage) {
    case 1:
      if (d.ask !== 'point' || stretch || !shift) problems.push('a shift only')
      break
    case 2: {
      const both = !R.eq(d.a, ONE) && !R.eq(d.b, ONE)
      if (d.ask !== 'point' || shift || !stretch || both) problems.push('a or b only')
      if (d.px === 0) problems.push('a point other than (0 | 0)')
      break
    }
    case 3:
      if (d.ask !== 'point' || R.eq(d.a, ONE) || R.eq(d.b, ONE) || d.c === 0 || d.d === 0)
        problems.push('all four parameters')
      if (!isInt(py(d))) problems.push('integer point of f')
      break
    case 4:
      if (d.ask !== 'read' || !R.eq(d.b, ONE)) problems.push('read a, c, d from the term')
      if (d.px !== 0 && d.px !== 1) problems.push('(0 | 0) or (1 | 1)')
      break
    case 5:
      if (d.ask !== 'find-c' && d.ask !== 'find-d') problems.push('find c or d')
      if (!isInt(py(d)) || !isInt(R.div(q(d.px), d.b))) problems.push('integer steps')
      break
  }
  return problems
}

// Answers and bugs -----------------------------------------------------------------------

const point = (px: Q, pyv: Q): AnswerValue => ({
  kind: 'point',
  x: toNumber(px),
  y: toNumber(pyv),
})

function answerOf(d: FnTransformData): AnswerValue {
  if (d.ask === 'find-c') return numberValue(d.c)
  if (d.ask === 'find-d') return numberValue(d.d)
  const img = image(d)
  return point(img.x, img.y)
}

function transformBugs(d: FnTransformData): BugDef[] {
  const correct = answerOf(d)
  const img = image(d)
  const y0 = py(d)
  const px = q(d.px)
  const c = q(d.c)
  const bugs: (BugDef | undefined)[] = []
  const pt = (tag: string, bx: Q, by: Q): BugDef | undefined =>
    isShort(bx) && isShort(by) ? { tag, answer: point(bx, by) } : undefined
  const nb = (tag: string, v: Q): BugDef | undefined =>
    isShort(v) ? { tag, answer: numberValue(v) } : undefined
  const bOne = R.eq(d.b, ONE)
  const aOne = R.eq(d.a, ONE)
  if (d.ask === 'point' || d.ask === 'read') {
    if (d.c !== 0) bugs.push(pt(TRANSFORM_TAG.shiftSign, R.sub(R.div(px, d.b), c), img.y))
    if (!bOne) bugs.push(pt(TRANSFORM_TAG.bMultiplied, R.add(R.mul(d.b, px), c), img.y))
    if (d.d !== 0 && !aOne)
      bugs.push(pt(TRANSFORM_TAG.orderAd, img.x, R.mul(d.a, R.add(y0, q(d.d)))))
    if (!bOne && d.c !== 0) bugs.push(pt(TRANSFORM_TAG.innerShift, R.add(px, R.div(c, d.b)), img.y))
  } else if (d.ask === 'find-c') {
    bugs.push(nb(TRANSFORM_TAG.shiftSign, R.sub(R.div(px, d.b), img.x)))
    if (!bOne) {
      bugs.push(nb(TRANSFORM_TAG.bMultiplied, R.sub(img.x, R.mul(d.b, px))))
      bugs.push(nb(TRANSFORM_TAG.innerShift, R.mul(d.b, R.sub(img.x, px))))
    }
  } else if (!aOne) {
    bugs.push(nb(TRANSFORM_TAG.orderAd, R.sub(R.div(img.y, d.a), y0)))
  }
  return distinctBugs(correct, bugs)
}

// Writing --------------------------------------------------------------------------------

/** f(x) = x², x³ or 1/x. */
const fTerm = (n: number, arg: Expr = x): Expr =>
  n === -1 ? E.frac(1, arg) : E.pow(arg.t === 'var' ? arg : E.group(arg), n)

const fEq = (n: number) => E.eq(E.apply('f', x), fTerm(n))

/** The inside b(x − c), with letters where a parameter is asked. */
function inner(b: Q, c: number | 'c'): Expr {
  const br = c === 'c' ? E.add(x, E.neg(E.v('c'))) : bracketOf(c)
  const plain = c === 0
  if (R.eq(b, ONE)) return br
  if (R.eq(b, q(-1))) return E.neg(plain ? x : E.group(br))
  return E.mul(num(b), plain ? x : E.group(br))
}

const aTimes = (a: Q, body: Expr): Expr => E.term(a, body)!

const plusD = (body: Expr, d: number | 'd'): Expr =>
  d === 'd' ? E.add(body, E.v('d')) : d === 0 ? body : E.add(body, E.num(d))

/** g(x) = a·f(b(x − c)) + d with f written as f. */
function gEq(d: FnTransformData, unknown?: 'c' | 'd'): ReturnType<typeof E.eq> {
  const f = E.apply('f', inner(d.b, unknown === 'c' ? 'c' : d.c))
  return E.eq(E.apply('g', x), plusD(aTimes(d.a, f), unknown === 'd' ? 'd' : d.d))
}

/** g(x) = a(x − c)ⁿ + d or a/(x − c) + d, written out (level 4). */
function gTermEq(d: FnTransformData): ReturnType<typeof E.eq> {
  const body =
    d.n === -1 ? E.frac(num(d.a), bracketOf(d.c)) : aTimes(d.a, E.pow(E.group(bracketOf(d.c)), d.n))
  return E.eq(E.apply('g', x), plusD(body, d.d))
}

function paramsSaid(t: Toolkit, d: FnTransformData) {
  return t.say(`${K}.step.params`, {
    a: d.a,
    b: d.b,
    c: d.c,
    d: d.d,
  })
}

/** x : b, or x when b = 1. */
const dividedBy = (px: number, b: Q): Expr =>
  R.eq(b, ONE) ? num(px) : E.divide(valueOf(px), valueOf(b))

/** a · y, or y when a = 1. */
const timesA = (a: Q, y: Q): Expr => (R.eq(a, ONE) ? num(y) : E.mul(valueOf(a), valueOf(y)))

/** "x' = steps = result", without a repeated "= result" when nothing happens. */
function coordinate(t: Toolkit, name: string, work: Expr, result: Q): string {
  const done = num(result)
  const parts = t.latex(work) === t.latex(done) ? [done] : [work, done]
  return t.latex(E.chain('=', E.v(name), ...parts))
}

function xMath(t: Toolkit, d: FnTransformData): string {
  const divided = dividedBy(d.px, d.b)
  return coordinate(t, "x'", d.c === 0 ? divided : E.add(divided, num(d.c)), image(d).x)
}

function yMath(t: Toolkit, d: FnTransformData): string {
  const times = timesA(d.a, py(d))
  return coordinate(t, "y'", d.d === 0 ? times : E.add(times, num(d.d)), image(d).y)
}

function explainTransform(d: FnTransformData, t: Toolkit): Step[] {
  const img = image(d)
  const steps: Step[] = []
  if (d.ask === 'read') {
    steps.push(t.say(`${K}.step.read`, { g: gTermEq(d), f: fEq(d.n) }))
    steps.push(paramsSaid(t, d))
  } else if (d.ask === 'point') {
    steps.push(paramsSaid(t, d))
  }
  if (d.ask === 'point' || d.ask === 'read') {
    steps.push({ ...t.say(`${K}.step.x`), math: xMath(t, d) })
    steps.push({ ...t.say(`${K}.step.y`), math: yMath(t, d) })
    steps.push(t.say(`${K}.step.image`, { p: pointSaid(t, img.x, img.y) }))
    return steps
  }
  steps.push(t.say(`${K}.step.params-known`, { a: d.a, b: d.b }))
  if (d.ask === 'find-c') {
    const xb = R.div(q(d.px), d.b)
    steps.push({
      ...t.say(`${K}.step.find-c`),
      math: t.latex(E.eq(num(img.x), E.add(dividedBy(d.px, d.b), E.v('c')))),
    })
    steps.push(
      t.say(`${K}.step.solved`, {
        eq: E.eq(E.v('c'), E.add(num(img.x), num(R.neg(xb)))),
        value: E.eq(E.v('c'), E.num(d.c)),
      }),
    )
  } else {
    const ay = R.mul(d.a, py(d))
    steps.push({
      ...t.say(`${K}.step.find-d`),
      math: t.latex(
        E.chain('=', num(img.y), E.add(timesA(d.a, py(d)), E.v('d')), E.add(num(ay), E.v('d'))),
      ),
    })
    steps.push(
      t.say(`${K}.step.solved`, {
        eq: E.eq(E.v('d'), E.add(num(img.y), num(R.neg(ay)))),
        value: E.eq(E.v('d'), E.num(d.d)),
      }),
    )
  }
  return steps
}

/** One checked problem per stage, for when sampling finds none. */
const FALLBACK: Readonly<Record<(typeof LEVELS)[number]['stage'], FnTransformData>> = {
  1: { ask: 'point', n: 3, a: { n: 1, d: 1 }, b: { n: 1, d: 1 }, c: 5, d: 0, px: -2 },
  2: { ask: 'point', n: -1, a: { n: -2, d: 1 }, b: { n: 1, d: 1 }, c: 0, d: 0, px: -1 },
  3: { ask: 'point', n: 2, a: { n: 3, d: 1 }, b: { n: 1, d: 2 }, c: 2, d: -3, px: 1 },
  4: { ask: 'read', n: -1, a: { n: -2, d: 1 }, b: { n: 1, d: 1 }, c: -4, d: -1, px: 1 },
  5: { ask: 'find-c', n: 2, a: { n: 2, d: 1 }, b: { n: 2, d: 1 }, c: -5, d: 4, px: 2 },
}

export const fnTransformGenerator = defineGenerator({
  id: 'fn.transform.basic',
  skill: 'fn.transform',
  levels: LEVELS,
  candidate: (level, rng): FnTransformData => GENERATE[level.stage](rng),
  fallback: (level) => FALLBACK[level.stage],
  check: (d, level) => fits(d, level),
  answer(d) {
    const value = answerOf(d)
    if (value.kind === 'point') return { kind: 'point', x: value.x, y: value.y }
    return { kind: 'number', value: q(d.ask === 'find-c' ? d.c : d.d) }
  },
  bugs: transformBugs,
  render(d, t) {
    const p = pointSaid(t, d.px, py(d))
    switch (d.ask) {
      case 'point':
        return {
          ...t.say(`${K}.prompt.point`, { f: fEq(d.n), g: gEq(d), p }),
          input: { kind: 'point' },
        }
      case 'read':
        return {
          ...t.say(`${K}.prompt.read`, { g: gTermEq(d), f: fEq(d.n), p }),
          input: { kind: 'point' },
        }
      default: {
        const unknown = d.ask === 'find-c' ? 'c' : 'd'
        const img = image(d)
        return {
          ...t.say(`${K}.prompt.find`, {
            f: fEq(d.n),
            g: gEq(d, unknown),
            p,
            image: pointSaid(t, img.x, img.y),
            unknown,
          }),
          input: { kind: 'number', keypad: 'signed', before: `$${unknown} =$` },
        }
      }
    }
  },
  explain: explainTransform,
  hints(d, t) {
    if (d.ask === 'find-c' || d.ask === 'find-d')
      return [
        t.say(`${K}.hint.rule`),
        t.say(`${K}.hint.solve`, { unknown: d.ask === 'find-c' ? 'c' : 'd' }),
      ]
    if (d.ask === 'read') return [t.say(`${K}.hint.read`), t.say(`${K}.hint.rule`)]
    return [t.say(`${K}.hint.inside`), t.say(`${K}.hint.rule`)]
  },
  feedback(tag, _d, t) {
    switch (tag) {
      case TRANSFORM_TAG.shiftSign:
        return t.say(`${K}.feedback.shift-sign`)
      case TRANSFORM_TAG.bMultiplied:
        return t.say(`${K}.feedback.b-multiplied`)
      case TRANSFORM_TAG.orderAd:
        return t.say(`${K}.feedback.order-ad`)
      case TRANSFORM_TAG.innerShift:
        return t.say(`${K}.feedback.inner-shift-unscaled`)
      default:
        return undefined
    }
  },
})
