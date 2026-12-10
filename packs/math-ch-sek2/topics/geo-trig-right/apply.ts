/**
 * Applications (`trig.apply`): slope in percent and degrees; ladder and Höhenwinkel; Tiefenwinkel
 * and the eye height; isosceles triangles (roof, compasses) and rafters; two Höhenwinkel (two
 * steps).
 */
import { rat } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  type FigureItem,
  type FigureScene,
  type LevelDef,
  type Point,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  chain,
  degLabel,
  degSaid,
  type Fn,
  inverse,
  lenLabel,
  lenSaid,
  mDeg,
  mFn,
  mFrac,
  mGreek,
  mInv,
  mMul,
  mNum,
  mOp,
  mParen,
  mVar,
  Q,
  RAD,
  round,
  trig,
  val,
} from './trig.ts'
import {
  ANGLE_TOLERANCE,
  calculatorSaid,
  farBugs,
  join,
  K,
  LENGTH_TOLERANCE,
  roundSaid,
} from './common.ts'

export type ApplyData =
  | { readonly form: 'slope-angle'; readonly p: number }
  | { readonly form: 'slope-percent'; readonly alpha: number }
  | {
      readonly form: 'ladder'
      readonly len: number
      readonly alpha: number
      readonly ask: 'height' | 'foot'
    }
  | {
      readonly form: 'elevation'
      readonly d: number
      readonly eps: number
      /** Eye height in m; 0: measured from the ground. */
      readonly eye: number
      readonly thing: 'tower' | 'tree'
    }
  | {
      readonly form: 'depression'
      readonly h: number
      readonly delta: number
      readonly place: 'summit' | 'bridge' | 'plane'
    }
  | {
      readonly form: 'iso'
      readonly s: number
      readonly gamma: number
      readonly ctx: 'gable' | 'compass'
    }
  | { readonly form: 'rafter'; readonly w: number; readonly alpha: number }
  | {
      readonly form: 'twostep'
      readonly d: number
      /** Höhenwinkel at the far point, then at the near point. */
      readonly a1: number
      readonly a2: number
    }

type ApplyForm = ApplyData['form']

interface ApplyLevel extends LevelDef {
  readonly forms: readonly ApplyForm[]
  readonly eye: boolean
}

const APPLY_LEVELS: readonly ApplyLevel[] = [
  {
    b: -1.2,
    forms: ['slope-angle', 'slope-percent'],
    eye: false,
    names: localized(
      'Steigung in Prozent und Grad',
      'Pente en pour cent et en degrés',
      'Pendenza in percento e in gradi',
      'Gradient in percent and degrees',
      'Pendenza en pertschient ed en grads',
    ),
  },
  {
    b: -0.6,
    forms: ['ladder', 'elevation'],
    eye: false,
    names: localized(
      'Leiter und Höhenwinkel',
      'Échelle et angle d’élévation',
      'Scala e angolo di elevazione',
      'Ladder and angle of elevation',
      'Stgala ed angul d’elevaziun',
    ),
  },
  {
    b: 0,
    forms: ['depression', 'elevation'],
    eye: true,
    names: localized(
      'Tiefenwinkel und Augenhöhe',
      'Angle de dépression et hauteur des yeux',
      'Angolo di depressione e altezza degli occhi',
      'Angle of depression and eye height',
      'Angul da depressiun ed autezza dals egls',
    ),
  },
  {
    b: 0.6,
    forms: ['iso', 'rafter'],
    eye: false,
    names: localized(
      'Gleichschenklige Dreiecke und Dächer',
      'Triangles isocèles et toits',
      'Triangoli isosceli e tetti',
      'Isosceles triangles and roofs',
      'Triangels isoscels e tetgs',
    ),
  },
  {
    b: 1.2,
    forms: ['twostep'],
    eye: false,
    names: localized(
      'Zwei Höhenwinkel: in zwei Schritten',
      'Deux angles d’élévation : en deux étapes',
      'Due angoli di elevazione: in due passi',
      'Two angles of elevation: in two steps',
      'Dus anguls d’elevaziun: en dus pass',
    ),
  },
]

type ApplyUnit = 'm' | 'cm'
const applyUnit = (d: ApplyData): ApplyUnit =>
  d.form === 'iso' && d.ctx === 'compass' ? 'cm' : 'm'

function applyExact(d: ApplyData): number {
  switch (d.form) {
    case 'slope-angle':
      return inverse('tan', d.p / 100)
    case 'slope-percent':
      return 100 * trig('tan', d.alpha)
    case 'ladder':
      return d.len * trig(d.ask === 'height' ? 'sin' : 'cos', d.alpha)
    case 'elevation':
      return d.d * trig('tan', d.eps) + d.eye
    case 'depression':
      return d.h / trig('tan', d.delta)
    case 'iso':
      return 2 * d.s * trig('sin', d.gamma / 2)
    case 'rafter':
      return d.w / trig('cos', d.alpha)
    case 'twostep': {
      const t1 = trig('tan', d.a1)
      const t2 = trig('tan', d.a2)
      return (d.d * t1 * t2) / (t2 - t1)
    }
  }
}
const isAngleLike = (d: ApplyData) => d.form === 'slope-angle' || d.form === 'slope-percent'
const applyAnswer = (d: ApplyData) => round(applyExact(d), isAngleLike(d) ? 1 : 2)

/** Horizontal distance of the near point in a two-step item. */
const twostepNear = (d: { d: number; a1: number; a2: number }) => {
  const t1 = trig('tan', d.a1)
  const t2 = trig('tan', d.a2)
  return (d.d * t1) / (t2 - t1)
}

// Pictures of the applications --------------------------------------------------------------

/** Scales points so the larger extent is `size` and rounds them. */
function fit(points: readonly Point[], size = 12): Point[] {
  const maxX = Math.max(...points.map((p) => p[0]))
  const maxY = Math.max(...points.map((p) => p[1]))
  const s = size / Math.max(maxX, maxY)
  return points.map((p) => [round(p[0] * s, 2), round(p[1] * s, 2)])
}

/** A right triangle lying on the ground: foot A at the left, right angle at C below the top B. */
function groundTriangle(
  run: number,
  rise: number,
  labels: { run: string | null; rise: string | null; slant: string | null; angle: string },
): FigureScene {
  const [A, C, B] = fit([
    [0, 0],
    [run, 0],
    [run, rise],
  ]) as [Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [C, B, A],
        sideLabels: [labels.rise, labels.slant, labels.run],
        rightAngles: [0],
        angleLabels: [null, null, labels.angle],
      },
    ],
  }
}

function eyeFigure(
  d: number,
  eps: number,
  eye: number,
  labels: { d: string; eye: string; eps: string; h: string },
): FigureScene {
  const top = d * trig('tan', eps) + eye
  // The eye is drawn at least a little above the ground so it can be seen.
  const s = 12 / Math.max(d, top)
  const e = Math.max(eye * s, 0.8)
  const W = round(d * s, 2)
  const H = round(Math.max(top * s, e + 1), 2)
  const items: FigureItem[] = [
    { kind: 'segment', from: [0, 0], to: [W, 0], label: labels.d },
    { kind: 'segment', from: [0, 0], to: [0, round(e, 2)], label: labels.eye },
    { kind: 'segment', from: [0, round(e, 2)], to: [W, round(e, 2)], dashed: true },
    { kind: 'segment', from: [W, 0], to: [W, H], label: labels.h },
    { kind: 'segment', from: [0, round(e, 2)], to: [W, H], dashed: true },
    {
      kind: 'angle',
      vertex: [0, round(e, 2)],
      from: [W, round(e, 2)],
      to: [W, H],
      label: labels.eps,
    },
    { kind: 'angle', vertex: [W, 0], from: [W, H], to: [0, 0], right: true },
  ]
  return { type: 'figure', items }
}

function depressionFigure(
  h: number,
  dist: number,
  labels: { h: string; dist: string; delta: string },
): FigureScene {
  const [F, T, S, X] = fit([
    [0, 0],
    [dist, 0],
    [0, h],
    [dist, h],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [F, T, S],
        sideLabels: [labels.dist, null, labels.h],
        rightAngles: [0],
      },
      { kind: 'segment', from: S, to: X, dashed: true },
      { kind: 'angle', vertex: S, from: X, to: T, label: labels.delta },
    ],
  }
}

function isoFigure(
  s: number,
  gamma: number,
  labels: { base: string; leg: string; gamma: string | null; baseAngle?: string },
): FigureScene {
  const half = s * trig('sin', gamma / 2)
  const h = s * trig('cos', gamma / 2)
  const [L, Rt, P, M] = fit([
    [0, 0],
    [2 * half, 0],
    [half, h],
    [half, 0],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [L, Rt, P],
        sideLabels: [labels.base, labels.leg, labels.leg],
        angleLabels: [labels.baseAngle ?? null, null, labels.gamma],
      },
      { kind: 'segment', from: P, to: M, dashed: true },
      { kind: 'angle', vertex: M, from: Rt, to: P, right: true },
    ],
  }
}

function rafterFigure(
  w: number,
  alpha: number,
  labels: { w: string; rafter: string; alpha: string },
): FigureScene {
  const h = w * trig('tan', alpha)
  const [L, M, P, Rt] = fit([
    [0, 0],
    [w, 0],
    [w, h],
    [2 * w, 0],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [M, L, P],
        sideLabels: [labels.w, labels.rafter, null],
        rightAngles: [0],
        angleLabels: [null, labels.alpha, null],
      },
      { kind: 'segment', from: P, to: Rt },
      { kind: 'segment', from: M, to: Rt },
    ],
  }
}

function twostepFigure(
  d: { d: number; a1: number; a2: number },
  labels: { d: string; a1: string; a2: string; h: string },
): FigureScene {
  const x = twostepNear(d)
  const h = x * trig('tan', d.a2)
  const [P, Qp, F, T] = fit([
    [0, 0],
    [d.d, 0],
    [d.d + x, 0],
    [d.d + x, h],
  ]) as [Point, Point, Point, Point]
  return {
    type: 'figure',
    items: [
      { kind: 'segment', from: P, to: Qp, label: labels.d },
      { kind: 'segment', from: Qp, to: F },
      { kind: 'segment', from: F, to: T, label: labels.h },
      { kind: 'segment', from: P, to: T, dashed: true },
      { kind: 'segment', from: Qp, to: T, dashed: true },
      { kind: 'angle', vertex: P, from: F, to: T, label: labels.a1 },
      { kind: 'angle', vertex: Qp, from: F, to: T, label: labels.a2 },
      { kind: 'angle', vertex: F, from: T, to: P, right: true },
    ],
  }
}

function applyFigure(t: Toolkit, d: ApplyData, solved: boolean): FigureScene {
  const u = applyUnit(d)
  const L = (x: number) => lenLabel(t, x, u)
  const ans = applyAnswer(d)
  const q = (text: string) => (solved ? text : '?')
  switch (d.form) {
    case 'slope-angle':
      return groundTriangle(100, d.p, {
        run: L(100),
        rise: L(d.p),
        slant: null,
        angle: solved ? `α ≈ ${degLabel(t, ans)}` : 'α = ?',
      })
    case 'slope-percent':
      return groundTriangle(100, 100 * trig('tan', d.alpha), {
        run: L(100),
        rise: q(`≈ ${L(ans)}`),
        slant: null,
        angle: degLabel(t, d.alpha),
      })
    case 'ladder': {
      const run = d.len * trig('cos', d.alpha)
      const rise = d.len * trig('sin', d.alpha)
      return groundTriangle(run, rise, {
        run: d.ask === 'foot' ? q(`≈ ${L(ans)}`) : null,
        rise: d.ask === 'height' ? q(`≈ ${L(ans)}`) : null,
        slant: L(d.len),
        angle: degLabel(t, d.alpha),
      })
    }
    case 'elevation':
      if (d.eye === 0)
        return groundTriangle(d.d, d.d * trig('tan', d.eps), {
          run: L(d.d),
          rise: q(`≈ ${L(ans)}`),
          slant: null,
          angle: `ε = ${degLabel(t, d.eps)}`,
        })
      return eyeFigure(d.d, d.eps, d.eye, {
        d: L(d.d),
        eye: L(d.eye),
        eps: `ε = ${degLabel(t, d.eps)}`,
        h: q(`≈ ${L(ans)}`),
      })
    case 'depression':
      return depressionFigure(d.h, applyExact(d), {
        h: L(d.h),
        dist: q(`≈ ${L(ans)}`),
        delta: `δ = ${degLabel(t, d.delta)}`,
      })
    case 'iso':
      return isoFigure(d.s, d.gamma, {
        base: q(`≈ ${L(ans)}`),
        leg: L(d.s),
        gamma: `γ = ${degLabel(t, d.gamma)}`,
      })
    case 'rafter':
      return rafterFigure(d.w, d.alpha, {
        w: L(d.w),
        rafter: q(`≈ ${L(ans)}`),
        alpha: degLabel(t, d.alpha),
      })
    case 'twostep':
      return twostepFigure(d, {
        d: L(d.d),
        a1: degLabel(t, d.a1),
        a2: degLabel(t, d.a2),
        h: q(`≈ ${L(ans)}`),
      })
  }
}

export const applyGenerator = defineGenerator({
  id: 'trig.apply.basic',
  skill: 'trig.apply',
  levels: APPLY_LEVELS,
  generate(level, rng): ApplyData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'slope-angle':
        return { form, p: rng.int(4, 30) }
      case 'slope-percent':
        return { form, alpha: rng.int(2, 20) }
      case 'ladder':
        return {
          form,
          len: rng.int(6, 24) / 2,
          alpha: rng.int(60, 80),
          ask: rng.pick(['height', 'foot'] as const),
        }
      case 'elevation':
        return {
          form,
          d: rng.int(20, 200),
          eps: rng.int(10, 60),
          eye: level.eye ? rng.int(15, 18) / 10 : 0,
          thing: rng.pick(['tower', 'tree'] as const),
        }
      case 'depression': {
        const place = rng.pick(['summit', 'bridge', 'plane'] as const)
        const h =
          place === 'bridge'
            ? rng.int(5, 15) * 10
            : place === 'summit'
              ? rng.int(10, 80) * 25
              : rng.int(10, 40) * 50
        // The horizontal distance stays below 5000 m.
        const minDelta = Math.max(3, Math.ceil(Math.atan(h / 5000) / RAD))
        return { form, h, delta: rng.int(minDelta, 30), place }
      }
      case 'iso': {
        const ctx = rng.pick(['gable', 'compass'] as const)
        return ctx === 'gable'
          ? { form, ctx, s: rng.int(8, 24) / 2, gamma: rng.int(70, 140) }
          : { form, ctx, s: rng.int(8, 16), gamma: rng.int(20, 100) }
      }
      case 'rafter':
        return { form, w: rng.int(30, 80) / 10, alpha: rng.int(20, 50) }
      case 'twostep': {
        const a1 = rng.int(25, 45)
        return { form, d: rng.int(4, 20) * 5, a1, a2: rng.int(a1 + 8, 55) }
      }
    }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    switch (d.form) {
      case 'slope-angle':
        if (d.p < 4 || d.p > 30) out.push('4 %–30 %')
        break
      case 'slope-percent':
        if (d.alpha < 2 || d.alpha > 20) out.push('2°–20°')
        break
      case 'ladder':
        if (d.len < 3 || d.len > 12 || d.alpha < 60 || d.alpha > 80)
          out.push('ladder 3–12 m, 60°–80°')
        break
      case 'elevation':
        if (d.d < 20 || d.d > 200 || d.eps < 10 || d.eps > 60)
          out.push('distance 20–200 m, 10°–60°')
        if (level.eye !== d.eye > 0) out.push('eye height from level 3 on')
        if (d.eye > 0 && (d.eye < 1.5 || d.eye > 1.8)) out.push('eye 1.5–1.8 m')
        break
      case 'depression': {
        if (d.h < 50 || d.h > 2000 || d.delta < 3 || d.delta > 30)
          out.push('height 50–2000 m, 3°–30°')
        if (applyExact(d) > 5000) out.push('distance at most 5000 m')
        break
      }
      case 'iso':
        if (d.gamma < 20 || d.gamma > 140) out.push('apex 20°–140°')
        break
      case 'rafter':
        if (d.alpha < 20 || d.alpha > 50) out.push('pitch 20°–50°')
        break
      case 'twostep':
        if (d.a1 < 25 || d.a2 > 55 || d.a2 - d.a1 < 8) out.push('angles 25°–55°, 8° apart')
        if (d.d < 20 || d.d > 100) out.push('distance 20–100 m')
        break
    }
    const a = applyAnswer(d)
    if (!isAngleLike(d) && (a < 0.5 || a > 5000)) out.push('result 0.5–5000 m')
    return out
  },
  answer(d) {
    const a = applyAnswer(d)
    if (isAngleLike(d))
      return { kind: 'number', value: Q(a), places: 1, tolerance: ANGLE_TOLERANCE }
    // Two steps: rounding the middle result may move the last digit a little more.
    const tolerance = d.form === 'twostep' ? rat(5, 100) : LENGTH_TOLERANCE
    return { kind: 'number', value: Q(a), places: 2, tolerance }
  },
  bugs(d) {
    const correct = applyAnswer(d)
    const tol = isAngleLike(d) ? 0.1 : d.form === 'twostep' ? 0.05 : 0.01
    switch (d.form) {
      case 'slope-angle':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.percent-as-degrees', answer: val(d.p) },
          { tag: 'trig.apply.percent-sin', answer: val(round(inverse('sin', d.p / 100), 1)) },
        ])
      case 'slope-percent':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.percent-as-degrees', answer: val(d.alpha) },
        ])
      case 'elevation':
        if (d.eye === 0) return []
        return farBugs(correct, tol, [
          {
            tag: 'trig.apply.eye-height-forgotten',
            answer: val(round(d.d * trig('tan', d.eps), 2)),
          },
        ])
      case 'depression':
        return farBugs(correct, tol, [
          {
            tag: 'trig.apply.depression-from-vertical',
            answer: val(round(d.h * trig('tan', d.delta), 2)),
          },
        ])
      case 'iso':
        return farBugs(correct, tol, [
          { tag: 'trig.apply.not-doubled', answer: val(round(d.s * trig('sin', d.gamma / 2), 2)) },
          d.gamma < 90
            ? {
                tag: 'trig.apply.half-angle-missed',
                answer: val(round(2 * d.s * trig('sin', d.gamma), 2)),
              }
            : undefined,
        ])
      default:
        return []
    }
  },
  render(d, t) {
    const u = applyUnit(d)
    const L = (x: number) => lenSaid(t, x, u)
    const unit = { text: t.msg(`${K}.unit.${u}`) }
    const scenes = [applyFigure(t, d, false)]
    const lengthInput = { kind: 'number' as const, keypad: 'decimal' as const, unit }
    const tail = (places: 1 | 2) => join(calculatorSaid(t), roundSaid(t, places))
    switch (d.form) {
      case 'slope-angle':
        return {
          ...join(t.say(`${K}.apply.prompt.slope-angle`, { p: d.p }), tail(1)),
          scenes,
          input: { kind: 'number', keypad: 'decimal', unit: { text: '°' } },
        }
      case 'slope-percent':
        return {
          ...join(
            t.say(`${K}.apply.prompt.slope-percent`, { alpha: degSaid(t, d.alpha) }),
            tail(1),
          ),
          scenes,
          input: { kind: 'number', keypad: 'decimal', unit: { text: '%' } },
        }
      case 'ladder':
        return {
          ...join(
            t.say(`${K}.apply.prompt.ladder-${d.ask}`, {
              len: L(d.len),
              alpha: degSaid(t, d.alpha),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'elevation':
        return {
          ...join(
            t.say(`${K}.apply.prompt.elevation-${d.thing}`, { d: L(d.d), eps: degSaid(t, d.eps) }),
            d.eye > 0 ? t.say(`${K}.apply.prompt.eye`, { eye: L(d.eye) }) : undefined,
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'depression':
        return {
          ...join(
            t.say(`${K}.apply.prompt.depression-${d.place}`, {
              h: L(d.h),
              delta: degSaid(t, d.delta),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'iso':
        return {
          ...join(
            t.say(`${K}.apply.prompt.iso-${d.ctx}`, { s: L(d.s), gamma: degSaid(t, d.gamma) }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'rafter':
        return {
          ...join(
            t.say(`${K}.apply.prompt.rafter`, { w: L(d.w), alpha: degSaid(t, d.alpha) }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
      case 'twostep':
        return {
          ...join(
            t.say(`${K}.apply.prompt.twostep`, {
              d: L(d.d),
              a1: degSaid(t, d.a1),
              a2: degSaid(t, d.a2),
            }),
            tail(2),
          ),
          scenes,
          input: lengthInput,
        }
    }
  },
  explain(d, t): Step[] {
    const u = applyUnit(d)
    const ans = applyAnswer(d)
    const res = mNum(t, ans)
    const n = (x: number) => mNum(t, x)
    const deg = (x: number) => mDeg(t, x)
    const solvedScene = applyFigure(t, d, true)
    const v = (name: string) => mVar(t, name)
    switch (d.form) {
      case 'slope-angle':
        return [
          t.say(`${K}.apply.step.slope-meaning`, { p: d.p }),
          t.say(`${K}.apply.step.slope-tan`, {
            chain: chain(
              t,
              mFn(t, 'tan', mGreek(t, 'alpha')),
              ['=', mFrac(t, n(d.p), n(100))],
              ['=', n(d.p / 100)],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.slope-angle`, {
              chain: chain(
                t,
                mGreek(t, 'alpha'),
                ['=', mInv(t, 'tan', n(d.p / 100))],
                ['≈', deg(ans)],
              ),
            }),
            scene: solvedScene,
          },
        ]
      case 'slope-percent':
        return [
          t.say(`${K}.apply.step.slope-meaning-percent`),
          t.say(`${K}.apply.step.slope-rise`, {
            chain: chain(
              t,
              v('h'),
              ['=', mMul(t, n(100), mFn(t, 'tan', deg(d.alpha)))],
              ['≈', res],
            ),
          }),
          { ...t.say(`${K}.apply.step.slope-percent`, { p: ans }), scene: solvedScene },
        ]
      case 'ladder': {
        const fn: Fn = d.ask === 'height' ? 'sin' : 'cos'
        return [
          t.say(`${K}.apply.step.ladder-${d.ask}`),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v(d.ask === 'height' ? 'h' : 'x'),
                ['=', mMul(t, n(d.len), mFn(t, fn, deg(d.alpha)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
      case 'elevation': {
        const above = round(d.d * trig('tan', d.eps), 2)
        const steps: Step[] = [
          t.say(d.eye > 0 ? `${K}.apply.step.elevation-eye` : `${K}.apply.step.elevation`),
          t.say(`${K}.apply.step.elevation-tan`, {
            chain: chain(
              t,
              v(d.eye > 0 ? 'x' : 'h'),
              ['=', mMul(t, n(d.d), mFn(t, 'tan', deg(d.eps)))],
              ['≈', n(above)],
            ),
          }),
        ]
        if (d.eye > 0)
          steps.push(
            t.say(`${K}.apply.step.add-eye`, {
              chain: chain(t, v('h'), ['≈', mOp(t, n(above), '+', n(d.eye))], ['≈', res]),
            }),
          )
        steps.push({
          ...t.say(`${K}.apply.step.answer`, { res: lenSaid(t, ans, u) }),
          scene: solvedScene,
        })
        return steps
      }
      case 'depression':
        return [
          t.say(`${K}.apply.step.depression`, { delta: degSaid(t, d.delta) }),
          t.say(`${K}.apply.step.depression-tan`, {
            chain: chain(t, mFn(t, 'tan', deg(d.delta)), ['=', mFrac(t, n(d.h), v('x'))]),
          }),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v('x'),
                ['=', mFrac(t, n(d.h), mFn(t, 'tan', deg(d.delta)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      case 'iso': {
        const half = round(d.s * trig('sin', d.gamma / 2), 2)
        return [
          t.say(`${K}.apply.step.iso-split`, { half: degSaid(t, d.gamma / 2) }),
          t.say(`${K}.apply.step.iso-half`, {
            chain: chain(
              t,
              v('x'),
              ['=', mMul(t, n(d.s), mFn(t, 'sin', deg(d.gamma / 2)))],
              ['≈', n(half)],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.iso-double`, {
              chain: chain(
                t,
                v('g'),
                ['=', mMul(t, n(2), mMul(t, n(d.s), mFn(t, 'sin', deg(d.gamma / 2))))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
      case 'rafter':
        return [
          t.say(`${K}.apply.step.rafter`),
          t.say(`${K}.apply.step.rafter-cos`, {
            chain: chain(t, mFn(t, 'cos', deg(d.alpha)), ['=', mFrac(t, n(d.w), v('s'))]),
          }),
          {
            ...t.say(`${K}.apply.step.result`, {
              chain: chain(
                t,
                v('s'),
                ['=', mFrac(t, n(d.w), mFn(t, 'cos', deg(d.alpha)))],
                ['≈', res],
              ),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      case 'twostep': {
        const x = twostepNear(d)
        const t1 = mFn(t, 'tan', deg(d.a1))
        const t2 = mFn(t, 'tan', deg(d.a2))
        return [
          t.say(`${K}.apply.step.twostep-unknowns`),
          t.say(`${K}.apply.step.twostep-equations`, {
            near: chain(t, v('h'), ['=', mMul(t, v('x'), t2)]),
            far: chain(t, v('h'), ['=', mMul(t, mParen(mOp(t, v('x'), '+', n(d.d))), t1)]),
          }),
          t.say(`${K}.apply.step.twostep-x`, {
            chain: chain(
              t,
              v('x'),
              ['=', mFrac(t, mMul(t, n(d.d), t1), mOp(t, t2, '-', t1))],
              ['≈', n(round(x, 2))],
            ),
          }),
          {
            ...t.say(`${K}.apply.step.twostep-h`, {
              chain: chain(t, v('h'), ['=', mMul(t, v('x'), t2)], ['≈', res]),
              unit: t.say(`${K}.unit.${u}`),
            }),
            scene: solvedScene,
          },
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'slope-angle':
      case 'slope-percent':
        return [t.say(`${K}.apply.hint.slope`), t.say(`${K}.apply.hint.slope-tan`)]
      case 'depression':
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.depression`)]
      case 'elevation':
        return [
          t.say(`${K}.apply.hint.sketch`),
          t.say(d.eye > 0 ? `${K}.apply.hint.eye` : `${K}.apply.hint.elevation`),
        ]
      case 'iso':
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.iso`)]
      case 'twostep':
        return [t.say(`${K}.apply.hint.twostep`), t.say(`${K}.apply.hint.twostep-equations`)]
      default:
        return [t.say(`${K}.apply.hint.sketch`), t.say(`${K}.apply.hint.pick`)]
    }
  },
  feedback(tag, _d, t) {
    return t.say(`${K}.apply.feedback.${tag.slice('trig.apply.'.length)}`)
  },
})
