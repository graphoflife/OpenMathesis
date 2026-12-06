/**
 * trig.cosine-rule.basic: the third side from two sides and the angle between them, acute and then
 * obtuse; the largest angle from three sides (acute or obtuse in equal shares); exact items with 60°
 * and 120° from whole triangles (5-7-8, 3-5-7, 7-8-13, …); "which rule first?" (choice); an angle of
 * a whole triangle in two steps (cosine rule for c, then for α).
 */
import type { Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degSaid,
  greekSaid,
  lenSaid,
  mDeg,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mNum,
  mVar,
  Q,
  round,
  varSaid,
  type Greek,
  type M,
} from '../geo-trig-right/trig.ts'
import {
  angleLabel,
  angleSaid,
  ANGLE_TOLERANCE,
  approxAngleLabel,
  calculator,
  farBugs,
  join,
  LENGTH_TOLERANCE,
  names,
  noCalculator,
  numBug,
  round1,
  round2,
  sideLabel,
  sideSaid,
  UNIT,
  dec,
} from './common.ts'
import { angleFacing, cosD, KG, mProd, mRoot, mSq, mSum, sideSWS, triangleScene } from './geo.ts'

const K = `${KG}.cos`

/** Given data of a "which rule first?" item. */
export type WhichCase = 'sss' | 'sws' | 'pair' | 'unpaired' | 'ssw' | 'right'

export type CosineRuleData =
  /** a, b, γ given; c asked. `exact`: γ 60° or 120° and c whole. */
  | {
      readonly form: 'side'
      readonly a: number
      readonly b: number
      readonly gamma: number
      readonly exact: boolean
      readonly mirror: boolean
    }
  /** a, b, c given; γ (facing c, the largest side) asked. */
  | {
      readonly form: 'angle'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly exact: boolean
      readonly mirror: boolean
    }
  /** Three given values (meaning by case); which rule first? */
  | {
      readonly form: 'which'
      readonly case: WhichCase
      readonly v: readonly [number, number, number]
    }
  /** a < b and γ given; α asked (c first). */
  | {
      readonly form: 'two-step'
      readonly a: number
      readonly b: number
      readonly gamma: number
      readonly mirror: boolean
    }

type Kind = 'sws-acute' | 'sws-obtuse' | 'sss' | 'exact' | 'which' | 'two-step'

interface CosLevel extends LevelDef {
  readonly kind: Kind
}

const LEVELS: readonly CosLevel[] = [
  {
    b: -1.2,
    kind: 'sws-acute',
    names: names(
      'Dritte Seite, spitzer Winkel',
      'Troisième côté, angle aigu',
      'Terzo lato, angolo acuto',
      'Third side, acute angle',
      'Terza vart, angul acut',
    ),
  },
  {
    b: -0.6,
    kind: 'sws-obtuse',
    names: names(
      'Dritte Seite, stumpfer Winkel',
      'Troisième côté, angle obtus',
      'Terzo lato, angolo ottuso',
      'Third side, obtuse angle',
      'Terza vart, angul obtus',
    ),
  },
  {
    b: 0,
    kind: 'sss',
    names: names(
      'Winkel aus drei Seiten',
      'Un angle à partir de trois côtés',
      'Un angolo da tre lati',
      'An angle from three sides',
      'In angul da trais varts',
    ),
  },
  {
    b: 0.4,
    kind: 'exact',
    names: names(
      'Exakt mit 60° und 120°',
      'Exact avec 60° et 120°',
      'Esatto con 60° e 120°',
      'Exact with 60° and 120°',
      'Exact cun 60° e 120°',
    ),
  },
  {
    b: 0.9,
    kind: 'which',
    names: names(
      'Welcher Satz zuerst?',
      'Quel théorème d’abord ?',
      'Quale teorema prima?',
      'Which rule first?',
      'Tge sentenza l’emprim?',
    ),
  },
  {
    b: 1.3,
    kind: 'two-step',
    names: names(
      'Ganzes Dreieck in zwei Schritten',
      'Un triangle entier en deux étapes',
      'Un triangolo intero in due passi',
      'A whole triangle in two steps',
      'In triangel entir en dus pass',
    ),
  },
]

/** Whole triangles a, b, c with γ = 60° or 120° facing c. */
const T60: readonly (readonly [number, number, number])[] = [
  [3, 8, 7],
  [5, 8, 7],
  [7, 15, 13],
  [8, 15, 13],
]
const T120: readonly (readonly [number, number, number])[] = [
  [3, 5, 7],
  [7, 8, 13],
  [5, 16, 19],
]

const isWhole = (x: number) => Math.abs(x - Math.round(x)) < 1e-9

// Data ------------------------------------------------------------------------------------

function makeSide(rng: Rng, obtuse: boolean): CosineRuleData {
  const a = rng.int(3, 50)
  let b = rng.int(3, 50)
  if (b === a) b = a < 50 ? a + 1 : a - 1
  const gamma = obtuse ? rng.int(95, 150) : rng.int(30, 85)
  return { form: 'side', a, b, gamma, exact: false, mirror: rng.chance(0.5) }
}

function makeSss(rng: Rng): CosineRuleData {
  const obtuse = rng.chance(0.5)
  for (;;) {
    const a = rng.int(4, 30)
    const b = rng.int(4, 30)
    const gamma = obtuse ? rng.int(95, 140) : rng.int(62, 86)
    const c = round(sideSWS(a, b, gamma), 1)
    const g = angleFacing(c, a, b)
    if (c >= Math.max(a, b) + 0.5 && Math.abs(g - 90) >= 3 && g > 90 === obtuse && a + b > c + 1)
      return { form: 'angle', a, b, c, exact: false, mirror: rng.chance(0.5) }
  }
}

function makeExact(rng: Rng): CosineRuleData {
  const sixty = rng.chance(0.5)
  const base = rng.pick(sixty ? T60 : T120)
  const k = rng.int(1, 3)
  const flip = rng.chance(0.5)
  const a = (flip ? base[1] : base[0]) * k
  const b = (flip ? base[0] : base[1]) * k
  const c = base[2] * k
  const mirror = rng.chance(0.5)
  return rng.chance(0.5)
    ? { form: 'side', a, b, gamma: sixty ? 60 : 120, exact: true, mirror }
    : { form: 'angle', a, b, c, exact: true, mirror }
}

const WHICH_CASES: readonly WhichCase[] = ['sss', 'sws', 'pair', 'unpaired', 'ssw', 'right']
/** Choice index: sine rule, cosine rule, angle sum, Pythagoras. */
const WHICH_ANSWER: Readonly<Record<WhichCase, number>> = {
  sss: 1,
  sws: 1,
  pair: 0,
  unpaired: 2,
  ssw: 0,
  right: 3,
}

function makeWhich(rng: Rng): CosineRuleData {
  const which = rng.pick(WHICH_CASES)
  switch (which) {
    case 'sss': {
      const a = rng.int(4, 20)
      const b = rng.int(4, 20)
      const c = rng.int(Math.abs(a - b) + 2, a + b - 2)
      return { form: 'which', case: which, v: [a, b, c] }
    }
    case 'sws':
      return { form: 'which', case: which, v: [rng.int(4, 20), rng.int(4, 20), rng.int(30, 130)] }
    case 'right':
      return { form: 'which', case: which, v: [rng.int(3, 20), rng.int(3, 20), 90] }
    case 'ssw': {
      const b = rng.int(4, 15)
      return { form: 'which', case: which, v: [b + rng.int(1, 6), b, rng.int(30, 110)] }
    }
    default: {
      const alpha = rng.int(25, 80)
      const beta = rng.int(25, 150 - alpha)
      return { form: 'which', case: which, v: [alpha, beta, rng.int(3, 30)] }
    }
  }
}

function makeTwoStep(rng: Rng): CosineRuleData {
  const a = rng.int(4, 26)
  const b = a + rng.int(2, 12)
  let gamma = rng.int(30, 140)
  if (Math.abs(gamma - 90) < 5) gamma += 10
  return { form: 'two-step', a, b, gamma, mirror: rng.chance(0.5) }
}

// Numbers ---------------------------------------------------------------------------------

const sideResult = (d: { a: number; b: number; gamma: number }) => sideSWS(d.a, d.b, d.gamma)
const angleResult = (d: { a: number; b: number; c: number }) => angleFacing(d.c, d.a, d.b)
const twoStepResult = (d: { a: number; b: number; gamma: number }) =>
  angleFacing(d.a, d.b, sideSWS(d.a, d.b, d.gamma))

/** √ of x, or undefined below 0. */
const root = (x: number) => (x >= 0 ? Math.sqrt(x) : undefined)

/** α from a, b and a (wrong) third side, undefined when no triangle has these sides. */
function alphaWith(a: number, b: number, c: number | undefined) {
  if (c === undefined) return undefined
  const q = (b * b + c * c - a * a) / (2 * b * c)
  return Math.abs(q) <= 1 ? Math.acos(q) * (180 / Math.PI) : undefined
}

// Words -----------------------------------------------------------------------------------

const cosOf = (t: Toolkit, x: M) => mFn(t, 'cos', x)
const num = (t: Toolkit, x: number) => mNum(t, x)

/** c² = a² + b² − 2ab · cos γ with letters. */
function ruleSaid(t: Toolkit, x: string, y: string, z: string, g: Greek): Said {
  return chain(t, mSq(t, mVar(t, x)), [
    '=',
    mSum(
      t,
      mSq(t, mVar(t, y)),
      ['+', mSq(t, mVar(t, z))],
      ['-', mProd(t, num(t, 2), mVar(t, y), mVar(t, z), cosOf(t, mGreek(t, g)))],
    ),
  ])
}

function sideFigure(
  t: Toolkit,
  d: Extract<CosineRuleData, { form: 'side' | 'two-step' }>,
  solved: boolean,
) {
  const c = sideResult(d)
  const asked = d.form === 'side'
  return triangleScene(d.a, d.b, c, d.mirror, {
    a: sideLabel(t, 'a', d.a),
    b: sideLabel(t, 'b', d.b),
    c: asked
      ? solved
        ? sideLabel(t, 'c', round(c, 2))
        : 'c = ?'
      : solved
        ? sideLabel(t, 'c', round(c, 2))
        : null,
    gamma: angleLabel(t, d.gamma),
    ...(asked ? {} : { alpha: solved ? approxAngleLabel(t, round(twoStepResult(d), 1)) : 'α = ?' }),
  })
}

function angleFigure(t: Toolkit, d: Extract<CosineRuleData, { form: 'angle' }>, solved: boolean) {
  const g = angleResult(d)
  return triangleScene(d.a, d.b, d.c, d.mirror, {
    a: sideLabel(t, 'a', d.a),
    b: sideLabel(t, 'b', d.b),
    c: sideLabel(t, 'c', d.c),
    gamma: solved
      ? d.exact
        ? angleLabel(t, Math.round(g))
        : approxAngleLabel(t, round(g, 1))
      : 'γ = ?',
  })
}

/** Steps for c from a, b, γ: rule, numbers, c², c. */
function sideSteps(t: Toolkit, d: { a: number; b: number; gamma: number }, exact: boolean): Said[] {
  const c2 = d.a * d.a + d.b * d.b - 2 * d.a * d.b * cosD(d.gamma)
  const c = Math.sqrt(c2)
  const numbers = mSum(
    t,
    mSq(t, num(t, d.a)),
    ['+', mSq(t, num(t, d.b))],
    ['-', mProd(t, num(t, 2), num(t, d.a), num(t, d.b), cosOf(t, mDeg(t, d.gamma)))],
  )
  const rel = exact ? '=' : '≈'
  return [
    t.say(`${K}.step.rule`, { rule: ruleSaid(t, 'c', 'a', 'b', 'gamma') }),
    t.say(`${K}.step.insert`, {
      chain: chain(
        t,
        mSq(t, mVar(t, 'c')),
        ['=', numbers],
        [rel, num(t, exact ? Math.round(c2) : round(c2, 2))],
      ),
    }),
    t.say(`${K}.step.root`, {
      chain: chain(
        t,
        mVar(t, 'c'),
        ['=', mRoot(t, num(t, exact ? Math.round(c2) : round(c2, 2)))],
        [rel, num(t, exact ? Math.round(c) : round(c, 2))],
      ),
    }),
  ]
}

/** Steps for the angle facing x in a triangle x, y, z. */
function angleSteps(
  t: Toolkit,
  x: number,
  y: number,
  z: number,
  names3: readonly [string, string, string],
  g: Greek,
  exact: boolean,
  first: { readonly key: string; readonly c: Said; readonly zShown?: number } = {
    key: `${K}.step.solve-cos`,
    c: { text: '', spoken: '' },
  },
): Said[] {
  const q = (y * y + z * z - x * x) / (2 * y * z)
  const angle = Math.acos(q) * (180 / Math.PI)
  const [nx, ny, nz] = names3
  const letters = mFrac(
    t,
    mSum(t, mSq(t, mVar(t, ny)), ['+', mSq(t, mVar(t, nz))], ['-', mSq(t, mVar(t, nx))]),
    mProd(t, num(t, 2), mVar(t, ny), mVar(t, nz)),
  )
  const numbers = mFrac(
    t,
    mSum(t, mSq(t, num(t, y)), ['+', mSq(t, num(t, first.zShown ?? z))], ['-', mSq(t, num(t, x))]),
    mProd(t, num(t, 2), num(t, y), num(t, first.zShown ?? z)),
  )
  const qShown = exact ? num(t, round(q, 1)) : num(t, round(q, 4))
  return [
    t.say(first.key, {
      chain: chain(
        t,
        cosOf(t, mGreek(t, g)),
        ['=', letters],
        ['=', numbers],
        [exact ? '=' : '≈', qShown],
      ),
      c: first.c,
    }),
    t.say(q < 0 ? `${K}.step.sign-obtuse` : `${K}.step.sign-acute`),
    t.say(`${K}.step.inverse`, {
      chain: chain(
        t,
        mGreek(t, g),
        ['=', mInv(t, 'cos', qShown)],
        [exact ? '=' : '≈', mDeg(t, exact ? Math.round(angle) : round(angle, 1))],
      ),
    }),
  ]
}

/** The three given values of a "which" item as text. */
function whichGiven(t: Toolkit, d: Extract<CosineRuleData, { form: 'which' }>) {
  const [x, y, z] = d.v
  switch (d.case) {
    case 'sss':
      return {
        g1: sideSaid(t, 'a', x),
        g2: sideSaid(t, 'b', y),
        g3: sideSaid(t, 'c', z),
        x: greekSaid(t, 'gamma'),
      }
    case 'sws':
    case 'right':
      return {
        g1: sideSaid(t, 'a', x),
        g2: sideSaid(t, 'b', y),
        g3: angleSaid(t, 'gamma', z),
        x: varSaid(t, 'c'),
      }
    case 'ssw':
      return {
        g1: sideSaid(t, 'a', x),
        g2: sideSaid(t, 'b', y),
        g3: angleSaid(t, 'alpha', z),
        x: greekSaid(t, 'beta'),
      }
    case 'pair':
      return {
        g1: angleSaid(t, 'alpha', x),
        g2: angleSaid(t, 'beta', y),
        g3: sideSaid(t, 'a', z),
        x: varSaid(t, 'b'),
      }
    case 'unpaired':
      return {
        g1: angleSaid(t, 'alpha', x),
        g2: angleSaid(t, 'beta', y),
        g3: sideSaid(t, 'c', z),
        x: varSaid(t, 'a'),
      }
  }
}

export const cosineRuleGenerator = defineGenerator({
  id: 'trig.cosine-rule.basic',
  skill: 'trig.cosine-rule',
  levels: LEVELS,
  generate(level, rng): CosineRuleData {
    switch (level.kind) {
      case 'sws-acute':
        return makeSide(rng, false)
      case 'sws-obtuse':
        return makeSide(rng, true)
      case 'sss':
        return makeSss(rng)
      case 'exact':
        return makeExact(rng)
      case 'which':
        return makeWhich(rng)
      case 'two-step':
        return makeTwoStep(rng)
    }
  },
  check(d, level) {
    const out: string[] = []
    const form: Readonly<Record<Kind, CosineRuleData['form']>> = {
      'sws-acute': 'side',
      'sws-obtuse': 'side',
      sss: 'angle',
      exact: d.form === 'angle' ? 'angle' : 'side',
      which: 'which',
      'two-step': 'two-step',
    }
    if (form[level.kind] !== d.form) out.push('item form not in the level')
    switch (d.form) {
      case 'side':
        if (d.exact !== (level.kind === 'exact')) out.push('exact items only in the exact level')
        if (level.kind === 'sws-acute' && (d.gamma < 30 || d.gamma > 85)) out.push('γ 30°–85°')
        if (level.kind === 'sws-obtuse' && (d.gamma < 95 || d.gamma > 150)) out.push('γ 95°–150°')
        if (d.exact && !isWhole(round(sideResult(d), 9))) out.push('whole third side')
        break
      case 'angle': {
        if (d.exact !== (level.kind === 'exact')) out.push('exact items only in the exact level')
        if (d.a + d.b <= d.c || d.a + d.c <= d.b || d.b + d.c <= d.a)
          out.push('triangle inequality')
        const g = angleResult(d)
        if (d.exact && !isWhole(round(g, 9))) out.push('γ 60° or 120°')
        if (!d.exact && d.c < Math.max(d.a, d.b)) out.push('c is the largest side')
        break
      }
      case 'which':
        break
      case 'two-step':
        if (d.a >= d.b) out.push('α faces the shorter side')
        if (Math.abs(d.gamma - 90) < 5) out.push('γ not near 90°')
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'side':
        return d.exact
          ? { kind: 'number', value: Q(Math.round(sideResult(d))) }
          : { kind: 'number', value: dec(sideResult(d), 2), places: 2, tolerance: LENGTH_TOLERANCE }
      case 'angle':
        return d.exact
          ? { kind: 'number', value: Q(Math.round(angleResult(d))) }
          : { kind: 'number', value: dec(angleResult(d), 1), places: 1, tolerance: ANGLE_TOLERANCE }
      case 'which':
        return { kind: 'choice', count: 4, correct: WHICH_ANSWER[d.case] }
      case 'two-step':
        return {
          kind: 'number',
          value: dec(twoStepResult(d), 1),
          places: 1,
          tolerance: ANGLE_TOLERANCE,
        }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'side': {
        const { a, b, gamma } = d
        const cg = cosD(gamma)
        const correct = d.exact ? Math.round(sideResult(d)) : round(sideResult(d), 2)
        return farBugs(correct, d.exact ? 0 : 0.01, [
          numBug('trig.cosine-rule.plus-sign', root(a * a + b * b + 2 * a * b * cg), 2),
          numBug('trig.cosine-rule.pythagoras', Math.sqrt(a * a + b * b), 2),
          numBug('trig.cosine-rule.no-root', a * a + b * b - 2 * a * b * cg, 2),
          cg > 0 && a !== b
            ? numBug('trig.cosine-rule.left-to-right', root((a - b) ** 2 * cg), 2)
            : undefined,
        ])
      }
      case 'angle': {
        const g = angleResult(d)
        const correct = d.exact ? Math.round(g) : round(g, 1)
        return farBugs(correct, d.exact ? 0 : 0.1, [
          numBug('trig.cosine-rule.sign-flipped-angle', 180 - g, 1),
          numBug('trig.cosine-rule.wrong-opposite', angleFacing(d.a, d.b, d.c), 1),
        ])
      }
      case 'which': {
        if (d.case !== 'sss' && d.case !== 'sws') return []
        const bug: BugDef = {
          tag: 'trig.cosine-rule.pythagoras',
          answer: { kind: 'choice', index: 3 },
        }
        return [bug]
      }
      case 'two-step': {
        const { a, b, gamma } = d
        return farBugs(round(twoStepResult(d), 1), 0.1, [
          numBug('trig.cosine-rule.pythagoras', alphaWith(a, b, Math.sqrt(a * a + b * b)), 1),
          numBug(
            'trig.cosine-rule.plus-sign',
            alphaWith(a, b, root(a * a + b * b + 2 * a * b * cosD(gamma))),
            1,
          ),
        ])
      }
    }
  },
  render(d, t) {
    const unit = { text: t.msg(`geo.trig-right.unit.${UNIT}`) }
    switch (d.form) {
      case 'side':
        return {
          ...join(
            t.say(`${K}.prompt.side`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: angleSaid(t, 'gamma', d.gamma),
            }),
            d.exact ? noCalculator(t) : calculator(t),
            d.exact ? undefined : round2(t),
          ),
          scenes: [sideFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: '$c =$', unit },
        }
      case 'angle':
        return {
          ...join(
            t.say(`${K}.prompt.angle`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: sideSaid(t, 'c', d.c),
            }),
            d.exact ? noCalculator(t) : calculator(t),
            d.exact ? undefined : round1(t),
          ),
          scenes: [angleFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: '$\\gamma =$', unit: { text: '°' } },
        }
      case 'which':
        return {
          ...t.say(`${K}.prompt.which`, whichGiven(t, d)),
          input: {
            kind: 'choice',
            options: [
              t.msg(`${K}.which.sine`),
              t.msg(`${K}.which.cosine`),
              t.msg(`${K}.which.angle-sum`),
              t.msg(`${K}.which.pythagoras`),
            ],
          },
        }
      case 'two-step':
        return {
          ...join(
            t.say(`${K}.prompt.two-step`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: angleSaid(t, 'gamma', d.gamma),
            }),
            calculator(t),
            round1(t),
          ),
          scenes: [sideFigure(t, d, false)],
          input: { kind: 'number', keypad: 'decimal', before: '$\\alpha =$', unit: { text: '°' } },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'side': {
        const c = sideResult(d)
        const [first, ...rest] = sideSteps(t, d, d.exact)
        return [
          { ...first!, scene: sideFigure(t, d, false) },
          ...rest,
          {
            ...t.say(d.gamma < 90 ? `${K}.step.check-acute` : `${K}.step.check-obtuse`, {
              p: lenSaid(t, round(Math.sqrt(d.a * d.a + d.b * d.b), 2), UNIT),
              c: lenSaid(t, d.exact ? Math.round(c) : round(c, 2), UNIT),
            }),
            scene: sideFigure(t, d, true),
          },
        ]
      }
      case 'angle': {
        const steps = angleSteps(t, d.c, d.a, d.b, ['c', 'a', 'b'], 'gamma', d.exact)
        return [
          {
            ...t.say(d.exact ? `${K}.step.facing` : `${K}.step.largest`),
            scene: angleFigure(t, d, false),
          },
          ...steps.slice(0, -1),
          { ...steps[steps.length - 1]!, scene: angleFigure(t, d, true) },
        ]
      }
      case 'which':
        return [t.say(`${K}.step.which.${d.case}`), t.say(`${K}.step.which-result.${d.case}`)]
      case 'two-step': {
        const c = round(sideResult(d), 2)
        const steps = sideSteps(t, d, false)
        return [
          { ...t.say(`${K}.step.two-step-plan`), scene: sideFigure(t, d, false) },
          ...steps,
          ...angleSteps(t, d.a, d.b, sideResult(d), ['a', 'b', 'c'], 'alpha', false, {
            key: `${K}.step.second-angle`,
            c: lenSaid(t, c, UNIT),
            zShown: c,
          }),
          {
            ...t.say(`${K}.step.check-two-step`, { alpha: degSaid(t, round(twoStepResult(d), 1)) }),
            scene: sideFigure(t, d, true),
          },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'side':
        return [t.say(`${K}.hint.which-side`), t.say(`${K}.hint.rule`)]
      case 'angle':
        return [t.say(`${K}.hint.which-side`), t.say(`${K}.hint.solve-cos`)]
      case 'which':
        return [t.say(`${K}.hint.sort`), t.say(`${K}.hint.pair`)]
      case 'two-step':
        return [t.say(`${K}.hint.two-step`), t.say(`${K}.hint.solve-cos`)]
    }
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.feedback.${tag.slice('trig.cosine-rule.'.length)}`)
  },
})
