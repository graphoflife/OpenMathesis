/**
 * trig.area.basic: the area from two sides and the included angle, acute and then obtuse; exactly at
 * 30°, 45°, 60°, 120°, 135°, 150°; backwards, the obtuse angle from the area and two sides; the
 * parallelogram, or three sides (angle first, then the area); the regular n-gon from its circumradius.
 */
import { E, rat, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type FigureScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degSaid,
  mDeg,
  mExpr,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mNum,
  mOp,
  mVar,
  round,
  type M,
} from '../geo-trig-right/trig.ts'
import {
  angleLabel,
  angleSaid,
  ANGLE_TOLERANCE,
  approxAngleLabel,
  AREA_TOLERANCE,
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
  dec,
} from './common.ts'
import {
  angleFacing,
  areaSaid,
  asinD,
  cosD,
  KG,
  mProd,
  rootTerm,
  sideSWS,
  sinD,
  triangleScene,
} from './geo.ts'

const K = `${KG}.area`

const EXACT_ANGLES = [30, 45, 60, 120, 135, 150] as const
type ExactAngle = (typeof EXACT_ANGLES)[number]

export type AreaData =
  /** a, b and the angle γ between them. */
  | {
      readonly form: 'sws'
      readonly a: number
      readonly b: number
      readonly gamma: number
      readonly mirror: boolean
    }
  | { readonly form: 'exact'; readonly a: number; readonly b: number; readonly gamma: ExactAngle }
  /** a, b and the area (one place); the obtuse γ asked. */
  | { readonly form: 'back'; readonly a: number; readonly b: number; readonly area: number }
  /** Parallelogram with sides a, b and the angle α between them. */
  | { readonly form: 'para'; readonly a: number; readonly b: number; readonly alpha: number }
  /** Three whole sides: γ first, then the area. */
  | {
      readonly form: 'sss'
      readonly a: number
      readonly b: number
      readonly c: number
      readonly mirror: boolean
    }
  /** Regular n-gon with circumradius r. */
  | { readonly form: 'ngon'; readonly n: number; readonly r: number }

type Kind = 'acute' | 'obtuse' | 'exact' | 'back' | 'para-sss' | 'ngon'

interface AreaLevel extends LevelDef {
  readonly kind: Kind
}

const LEVELS: readonly AreaLevel[] = [
  {
    b: -1.2,
    kind: 'acute',
    names: names(
      'Zwei Seiten und spitzer Winkel',
      'Deux côtés et un angle aigu',
      'Due lati e un angolo acuto',
      'Two sides and an acute angle',
      'Duas varts ed in angul acut',
    ),
  },
  {
    b: -0.6,
    kind: 'obtuse',
    names: names(
      'Mit stumpfem Winkel',
      'Avec un angle obtus',
      'Con un angolo ottuso',
      'With an obtuse angle',
      'Cun in angul obtus',
    ),
  },
  {
    b: 0,
    kind: 'exact',
    names: names(
      'Exakt bei 30°, 45°, 60°, …',
      'Exact à 30°, 45°, 60°, …',
      'Esatto a 30°, 45°, 60°, …',
      'Exact at 30°, 45°, 60°, …',
      'Exact tar 30°, 45°, 60°, …',
    ),
  },
  {
    b: 0.5,
    kind: 'back',
    names: names(
      'Rückwärts: der Winkel aus der Fläche',
      'À rebours : l’angle à partir de l’aire',
      'All’indietro: l’angolo dall’area',
      'Backwards: the angle from the area',
      'Enavos: l’angul da la surfatscha',
    ),
  },
  {
    b: 0.9,
    kind: 'para-sss',
    names: names(
      'Parallelogramm und drei Seiten',
      'Parallélogramme et trois côtés',
      'Parallelogramma e tre lati',
      'Parallelogram and three sides',
      'Parallelogram e trais varts',
    ),
  },
  {
    b: 1.3,
    kind: 'ngon',
    names: names(
      'Regelmässige Vielecke',
      'Polygones réguliers',
      'Poligoni regolari',
      'Regular polygons',
      'Poligons regulars',
    ),
  },
]

// Numbers ---------------------------------------------------------------------------------

const ROOT_OF: Readonly<Record<ExactAngle, 1 | 2 | 3>> = {
  30: 1,
  45: 2,
  60: 3,
  120: 3,
  135: 2,
  150: 1,
}

/** ½ · a · b · sin γ exactly: (ab/4) · √r. */
const exactArea = (d: { a: number; b: number; gamma: ExactAngle }) =>
  rootTerm(rat(d.a * d.b, 4), ROOT_OF[d.gamma])
const exactIsNumber = (g: ExactAngle) => g === 30 || g === 150

function areaOf(d: AreaData): number {
  switch (d.form) {
    case 'sws':
    case 'exact':
      return 0.5 * d.a * d.b * sinD(d.gamma)
    case 'para':
      return d.a * d.b * sinD(d.alpha)
    case 'sss':
      return 0.5 * d.a * d.b * sinD(angleFacing(d.c, d.a, d.b))
    case 'ngon':
      return (d.n / 2) * d.r * d.r * sinD(360 / d.n)
    case 'back':
      return d.area
  }
}
/** The angle of a back item: acute from sin⁻¹, the asked obtuse one. */
function backAngles(d: { a: number; b: number; area: number }) {
  const acute = asinD((2 * d.area) / (d.a * d.b))
  return { acute, obtuse: 180 - acute }
}

// Data ------------------------------------------------------------------------------------

function makeSws(rng: Rng, obtuse: boolean): AreaData {
  const a = rng.int(3, 30)
  const b = rng.int(3, 30)
  const gamma = obtuse ? rng.int(95, 150) : rng.int(20, 80)
  return { form: 'sws', a, b, gamma, mirror: rng.chance(0.5) }
}

function makeExact(rng: Rng): AreaData {
  const gamma = rng.pick(EXACT_ANGLES)
  if (exactIsNumber(gamma))
    return { form: 'exact', a: 2 * rng.int(1, 10), b: 2 * rng.int(1, 10), gamma }
  return { form: 'exact', a: rng.int(2, 20), b: rng.int(2, 20), gamma }
}

function makeBack(rng: Rng): AreaData {
  const a = rng.int(4, 30)
  const b = rng.int(4, 30)
  const gamma = rng.int(25, 75)
  return { form: 'back', a, b, area: round(0.5 * a * b * sinD(gamma), 1) }
}

function makeParaSss(rng: Rng): AreaData {
  if (rng.chance(0.5)) {
    const alpha = rng.chance(0.5) ? rng.int(30, 80) : rng.int(100, 150)
    return { form: 'para', a: rng.int(3, 30), b: rng.int(3, 30), alpha }
  }
  for (;;) {
    const a = rng.int(5, 20)
    const b = rng.int(5, 20)
    const c = rng.int(Math.abs(a - b) + 2, a + b - 2)
    if (Math.abs(angleFacing(c, a, b) - 90) >= 3)
      return { form: 'sss', a, b, c, mirror: rng.chance(0.5) }
  }
}

// Pictures --------------------------------------------------------------------------------

function triangleFigure(
  t: Toolkit,
  d: { a: number; b: number; gamma: number; mirror?: boolean },
  height: boolean,
) {
  return triangleScene(
    d.a,
    d.b,
    sideSWS(d.a, d.b, d.gamma),
    d.mirror ?? false,
    {
      a: sideLabel(t, 'a', d.a),
      b: sideLabel(t, 'b', d.b),
      c: null,
      gamma: angleLabel(t, d.gamma),
    },
    height ? { height: 'A' } : {},
  )
}

function parallelogram(t: Toolkit, d: { a: number; b: number; alpha: number }): FigureScene {
  const dx = d.b * cosD(d.alpha)
  const dy = d.b * sinD(d.alpha)
  const minX = Math.min(0, dx)
  const s = 12 / Math.max(d.a + Math.abs(dx), dy)
  const P = (x: number, y: number) => [round((x - minX) * s, 2), round(y * s, 2)] as const
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [P(0, 0), P(d.a, 0), P(d.a + dx, dy), P(dx, dy)],
        sideLabels: [sideLabel(t, 'a', d.a), sideLabel(t, 'b', d.b), null, null],
        angleLabels: [angleLabel(t, d.alpha)],
      },
    ],
  }
}

function ngonFigure(t: Toolkit, d: { n: number; r: number }): FigureScene {
  const pts = Array.from({ length: d.n }, (_, i) => {
    const phi = 90 + (360 / d.n) * i
    return [round(10 * cosD(phi), 2), round(10 * sinD(phi), 2)] as const
  })
  return {
    type: 'figure',
    items: [
      { kind: 'polygon', points: pts },
      {
        kind: 'angle',
        vertex: [0, 0],
        from: pts[0]!,
        to: pts[1]!,
        label: `360°/${d.n}`,
        tone: 'a',
      },
      { kind: 'segment', from: [0, 0], to: pts[0]!, label: `r = ${t.num(d.r)} cm` },
    ],
  }
}

// Words -----------------------------------------------------------------------------------

const half = (t: Toolkit): M => mFrac(t, mNum(t, 1), mNum(t, 2))
const sinM = (t: Toolkit, x: M) => mFn(t, 'sin', x)
const areaM = (t: Toolkit): M => mVar(t, 'A')

/** A = ½ · a · b · sin γ with letters. */
const formulaSaid = (t: Toolkit): Said =>
  chain(t, areaM(t), [
    '=',
    mProd(t, half(t), mVar(t, 'a'), mVar(t, 'b'), sinM(t, mGreek(t, 'gamma'))),
  ])

export const areaGenerator = defineGenerator({
  id: 'trig.area.basic',
  skill: 'trig.area',
  levels: LEVELS,
  generate(level, rng): AreaData {
    switch (level.kind) {
      case 'acute':
        return makeSws(rng, false)
      case 'obtuse':
        return makeSws(rng, true)
      case 'exact':
        return makeExact(rng)
      case 'back':
        return makeBack(rng)
      case 'para-sss':
        return makeParaSss(rng)
      case 'ngon':
        return { form: 'ngon', n: rng.int(5, 12), r: rng.int(2, 20) }
    }
  },
  check(d, level) {
    const out: string[] = []
    const forms: Readonly<Record<Kind, readonly AreaData['form'][]>> = {
      acute: ['sws'],
      obtuse: ['sws'],
      exact: ['exact'],
      back: ['back'],
      'para-sss': ['para', 'sss'],
      ngon: ['ngon'],
    }
    if (!forms[level.kind].includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'sws':
        if (level.kind === 'acute' && d.gamma >= 90) out.push('acute γ')
        if (level.kind === 'obtuse' && d.gamma <= 90) out.push('obtuse γ')
        break
      case 'exact':
        if (exactIsNumber(d.gamma) && (d.a * d.b) % 4 !== 0) out.push('whole area at 30° and 150°')
        break
      case 'back': {
        const q = (2 * d.area) / (d.a * d.b)
        if (q >= 0.97 || q <= 0.2) out.push('angle clearly acute or obtuse')
        break
      }
      case 'sss':
        if (d.a + d.b <= d.c || d.a + d.c <= d.b || d.b + d.c <= d.a)
          out.push('triangle inequality')
        break
      case 'para':
      case 'ngon':
        break
    }
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'exact':
        return exactIsNumber(d.gamma)
          ? { kind: 'number', value: rat(d.a * d.b, 4) }
          : { kind: 'expression', value: exactArea(d) }
      case 'back':
        return {
          kind: 'number',
          value: dec(backAngles(d).obtuse, 1),
          places: 1,
          tolerance: ANGLE_TOLERANCE,
        }
      case 'sss':
        return { kind: 'number', value: dec(areaOf(d), 2), places: 2, tolerance: AREA_TOLERANCE }
      default:
        return { kind: 'number', value: dec(areaOf(d), 2), places: 2, tolerance: LENGTH_TOLERANCE }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'sws':
        return farBugs(round(areaOf(d), 2), 0.01, [
          numBug('trig.area.no-half', d.a * d.b * sinD(d.gamma), 2),
          numBug('trig.area.cos', 0.5 * d.a * d.b * cosD(d.gamma), 2),
        ])
      case 'exact': {
        const ab = d.a * d.b
        const cos = 0.5 * ab * cosD(d.gamma)
        if (exactIsNumber(d.gamma)) {
          return distinctBugs({ kind: 'number', value: rat(ab, 4) }, [
            { tag: 'trig.area.no-half', answer: { kind: 'number', value: rat(ab, 2) } },
            cos > 0 ? numBug('trig.area.cos', cos, 2) : undefined,
          ])
        }
        const expr = (x: ReturnType<typeof rootTerm>): AnswerValue => ({
          kind: 'expression',
          value: x,
        })
        const r = ROOT_OF[d.gamma]
        return distinctBugs(expr(exactArea(d)), [
          { tag: 'trig.area.no-half', answer: expr(rootTerm(rat(ab, 2), r)) },
          cos > 0 && d.gamma === 60
            ? { tag: 'trig.area.cos', answer: expr(E.num(rat(ab, 4))) }
            : undefined,
        ])
      }
      case 'back': {
        const { acute, obtuse } = backAngles(d)
        return farBugs(round(obtuse, 1), 0.1, [numBug('trig.area.acute-only', acute, 1)])
      }
      case 'para':
        return farBugs(round(areaOf(d), 2), 0.01, [
          numBug('trig.area.cos', d.a * d.b * cosD(d.alpha), 2),
        ])
      case 'sss': {
        const g = angleFacing(d.c, d.a, d.b)
        return farBugs(round(areaOf(d), 2), 0.1, [
          numBug('trig.area.no-half', d.a * d.b * sinD(g), 2),
          numBug('trig.area.cos', 0.5 * d.a * d.b * cosD(g), 2),
        ])
      }
      case 'ngon': {
        const phi = 360 / d.n
        return farBugs(round(areaOf(d), 2), 0.01, [
          numBug('trig.area.no-half', d.n * d.r * d.r * sinD(phi), 2),
          numBug('trig.area.cos', (d.n / 2) * d.r * d.r * cosD(phi), 2),
        ])
      }
    }
  },
  render(d, t) {
    const unit = { text: t.msg(`${KG}.unit.cm2`) }
    const areaInput = { kind: 'number', keypad: 'decimal', before: '$A =$', unit } as const
    switch (d.form) {
      case 'sws':
        return {
          ...join(
            t.say(`${K}.prompt.sws`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: angleSaid(t, 'gamma', d.gamma),
            }),
            calculator(t),
            round2(t),
          ),
          scenes: [triangleFigure(t, d, false)],
          input: areaInput,
        }
      case 'exact':
        return {
          ...join(
            t.say(`${K}.prompt.sws`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: angleSaid(t, 'gamma', d.gamma),
            }),
            noCalculator(t),
          ),
          input: exactIsNumber(d.gamma)
            ? { kind: 'number', keypad: 'decimal', before: '$A =$', unit }
            : { kind: 'expression', variables: [], before: '$A =$' },
        }
      case 'back':
        return {
          ...join(
            t.say(`${K}.prompt.back`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              area: areaSaid(t, d.area),
            }),
            calculator(t),
            round1(t),
          ),
          input: { kind: 'number', keypad: 'decimal', before: '$\\gamma =$', unit: { text: '°' } },
        }
      case 'para':
        return {
          ...join(
            t.say(`${K}.prompt.para`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: angleSaid(t, 'alpha', d.alpha),
            }),
            calculator(t),
            round2(t),
          ),
          scenes: [parallelogram(t, d)],
          input: areaInput,
        }
      case 'sss':
        return {
          ...join(
            t.say(`${K}.prompt.sss`, {
              g1: sideSaid(t, 'a', d.a),
              g2: sideSaid(t, 'b', d.b),
              g3: sideSaid(t, 'c', d.c),
            }),
            calculator(t),
            t.say(`${K}.prompt.unrounded`),
            round2(t),
          ),
          scenes: [
            triangleScene(d.a, d.b, d.c, d.mirror, {
              a: sideLabel(t, 'a', d.a),
              b: sideLabel(t, 'b', d.b),
              c: sideLabel(t, 'c', d.c),
            }),
          ],
          input: areaInput,
        }
      case 'ngon':
        return {
          ...join(
            t.say(`${K}.prompt.ngon`, { n: d.n, r: sideSaid(t, 'r', d.r) }),
            calculator(t),
            round2(t),
          ),
          scenes: [ngonFigure(t, d)],
          input: areaInput,
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'sws': {
        const A = round(areaOf(d), 2)
        return [
          {
            ...t.say(`${K}.step.height`, { h: heightSaid(t, d.b, d.gamma) }),
            scene: triangleFigure(t, d, true),
          },
          t.say(`${K}.step.formula`, { formula: formulaSaid(t) }),
          ...(d.gamma > 90
            ? [
                t.say(`${K}.step.obtuse`, {
                  g: degSaid(t, d.gamma),
                  other: degSaid(t, 180 - d.gamma),
                }),
              ]
            : []),
          t.say(`${K}.step.insert`, {
            chain: chain(
              t,
              areaM(t),
              ['=', mProd(t, half(t), mNum(t, d.a), mNum(t, d.b), sinM(t, mDeg(t, d.gamma)))],
              ['≈', mNum(t, A)],
            ),
          }),
        ]
      }
      case 'exact': {
        const sinV = rootTerm(rat(1, 2), ROOT_OF[d.gamma])
        const result = exactIsNumber(d.gamma) ? mNum(t, (d.a * d.b) / 4) : mExpr(t, exactArea(d))
        return [
          t.say(`${K}.step.formula`, { formula: formulaSaid(t) }),
          t.say(`${K}.step.exact-value`, {
            eq: chain(t, sinM(t, mDeg(t, d.gamma)), ['=', mExpr(t, sinV)]),
          }),
          t.say(`${K}.step.insert`, {
            chain: chain(
              t,
              areaM(t),
              ['=', mProd(t, half(t), mNum(t, d.a), mNum(t, d.b), mExpr(t, sinV))],
              ['=', result],
            ),
          }),
        ]
      }
      case 'back': {
        const q = (2 * d.area) / (d.a * d.b)
        const { acute, obtuse } = backAngles(d)
        return [
          t.say(`${K}.step.back-solve`, {
            chain: chain(
              t,
              sinM(t, mGreek(t, 'gamma')),
              ['=', mFrac(t, mProd(t, mNum(t, 2), areaM(t)), mProd(t, mVar(t, 'a'), mVar(t, 'b')))],
              [
                '=',
                mFrac(
                  t,
                  mProd(t, mNum(t, 2), mNum(t, d.area)),
                  mProd(t, mNum(t, d.a), mNum(t, d.b)),
                ),
              ],
              ['≈', mNum(t, round(q, 4))],
            ),
          }),
          t.say(`${K}.step.back-acute`, {
            chain: chain(
              t,
              mGreek(t, 'gamma'),
              ['=', mInv(t, 'sin', mNum(t, round(q, 4)))],
              ['≈', mDeg(t, round(acute, 1))],
            ),
          }),
          {
            ...t.say(`${K}.step.back-obtuse`, {
              chain: chain(
                t,
                mGreek(t, 'gamma'),
                ['=', mOp(t, mDeg(t, 180), '-', mDeg(t, round(acute, 1)))],
                ['=', mDeg(t, round(obtuse, 1))],
              ),
            }),
            scene: triangleScene(
              d.a,
              d.b,
              sideSWS(d.a, d.b, obtuse),
              false,
              {
                a: sideLabel(t, 'a', d.a),
                b: sideLabel(t, 'b', d.b),
                c: null,
                gamma: approxAngleLabel(t, round(obtuse, 1)),
              },
              { height: 'A' },
            ),
          },
        ]
      }
      case 'para': {
        const A = round(areaOf(d), 2)
        return [
          { ...t.say(`${K}.step.para-split`), scene: parallelogram(t, d) },
          t.say(`${K}.step.insert`, {
            chain: chain(
              t,
              areaM(t),
              ['=', mProd(t, mNum(t, d.a), mNum(t, d.b), sinM(t, mDeg(t, d.alpha)))],
              ['≈', mNum(t, A)],
            ),
          }),
        ]
      }
      case 'sss': {
        const g = angleFacing(d.c, d.a, d.b)
        const q = (d.a * d.a + d.b * d.b - d.c * d.c) / (2 * d.a * d.b)
        return [
          t.say(`${K}.step.sss-angle`, {
            chain: chain(
              t,
              mFn(t, 'cos', mGreek(t, 'gamma')),
              [
                '=',
                mFrac(
                  t,
                  mOp(t, mOp(t, sq(t, d.a), '+', sq(t, d.b)), '-', sq(t, d.c)),
                  mProd(t, mNum(t, 2), mNum(t, d.a), mNum(t, d.b)),
                ),
              ],
              ['≈', mNum(t, round(q, 4))],
            ),
            gamma: degSaid(t, round(g, 2)),
          }),
          t.say(`${K}.step.insert`, {
            chain: chain(
              t,
              areaM(t),
              ['=', mProd(t, half(t), mNum(t, d.a), mNum(t, d.b), sinM(t, mGreek(t, 'gamma')))],
              ['≈', mNum(t, round(areaOf(d), 2))],
            ),
          }),
        ]
      }
      case 'ngon': {
        const phi = 360 / d.n
        const phiShown = Number.isInteger(phi) ? phi : round(phi, 2)
        const one = 0.5 * d.r * d.r * sinD(phi)
        return [
          {
            ...t.say(`${K}.step.ngon-split`, { n: d.n, phi: degSaid(t, phiShown) }),
            scene: ngonFigure(t, d),
          },
          t.say(`${K}.step.ngon-one`, {
            chain: chain(
              t,
              { latex: 'A_1', spoken: 'A 1' },
              ['=', mProd(t, half(t), mNum(t, d.r), mNum(t, d.r), sinM(t, mDeg(t, phiShown)))],
              ['≈', mNum(t, round(one, 4))],
            ),
          }),
          t.say(`${K}.step.ngon-all`, {
            chain: chain(
              t,
              areaM(t),
              ['=', mProd(t, mNum(t, d.n), { latex: 'A_1', spoken: 'A 1' })],
              ['≈', mNum(t, round(areaOf(d), 2))],
            ),
          }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'sws':
      case 'exact':
        return [t.say(`${K}.hint.height`), t.say(`${K}.hint.formula`)]
      case 'back':
        return [t.say(`${K}.hint.formula`), t.say(`${K}.hint.two-angles`)]
      case 'para':
        return [t.say(`${K}.hint.para`), t.say(`${K}.hint.formula`)]
      case 'sss':
        return [t.say(`${K}.hint.sss`), t.say(`${K}.hint.formula`)]
      case 'ngon':
        return [t.say(`${K}.hint.ngon`), t.say(`${K}.hint.formula`)]
    }
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.area.'.length)
    if (suffix === 'no-half' && d.form === 'para') return undefined
    if (suffix === 'no-half' && d.form === 'ngon') return t.say(`${K}.feedback.no-half-ngon`)
    return t.say(`${K}.feedback.${suffix}`)
  },
})

const sq = (t: Toolkit, x: number): M => ({
  latex: `${mNum(t, x).latex}^2`,
  spoken: `${mNum(t, x).spoken} ${t.say(`${KG}.squared`).spoken}`,
})

/** "b · sin γ" with the numbers. */
function heightSaid(t: Toolkit, b: number, gamma: number): Said {
  const m = mProd(t, mNum(t, b), sinM(t, mDeg(t, gamma)))
  return { text: `$${m.latex}$`, spoken: m.spoken }
}
