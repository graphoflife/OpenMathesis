/**
 * Generators of geo.coordinates (theory.md).
 *
 * - geo.coord.read1.basic: first quadrant. Read a marked point (point answer); pick the labelled point
 *   with given coordinates (choice); points on an axis with the swapped pair as a distractor; extended:
 *   axes with step 2 (0–20) or step 5 (0–40).
 * - geo.coord.read4.basic: four quadrants, axes −6 to 6. Read a point; pick the labelled point; name
 *   the quadrant of a point without a picture (−10 to 10); reflect a point at an axis.
 * - geo.coord.shapes.basic: fourth corner of a rectangle (first quadrant); length of a side parallel to
 *   an axis, also across zero; fourth corner of a parallelogram or square in four quadrants; area of an
 *   axis-parallel rectangle from its corners.
 */
import { E, rat, type AnswerValue, type Rng } from '@openmathesis/core'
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

/** A point (x | y). */
export type Pt = readonly [number, number]

const LABELS = ['A', 'B', 'C', 'D', 'E'] as const
const pointValue = (p: Pt): AnswerValue => ({ kind: 'point', x: p[0], y: p[1] })
const same = (p: Pt, q: Pt) => p[0] === q[0] && p[1] === q[1]
const swap = (p: Pt): Pt => [p[1], p[0]]

/** A point as written in the locale: (3|5), with a label P(3|5). */
export function pt(t: Toolkit, p: Pt, label?: string): Said {
  return label
    ? t.say('geo.coord.pt-named', { label, x: p[0], y: p[1] })
    : t.say('geo.coord.pt', { x: p[0], y: p[1] })
}

type PlanePoint = NonNullable<PlaneScene['points']>[number]
type PlaneSegment = Extract<NonNullable<PlaneScene['lines']>[number], { kind: 'segment' }>

function segment(from: Pt, to: Pt, tone: 'a' | 'b' | 'c'): PlaneSegment[] {
  return same(from, to) ? [] : [{ kind: 'segment', from, to, tone }]
}

/** The way from O along the x-axis, then up or down to p (explanations of reading). */
function walkScene(
  range: { min: number; max: number; step: number },
  p: Pt,
  label: string,
  extra: readonly PlanePoint[] = [],
): PlaneScene {
  const foot: Pt = [p[0], 0]
  return {
    type: 'plane',
    x: [range.min, range.max],
    y: [range.min, range.max],
    ...(range.step !== 1 ? { step: range.step } : {}),
    points: [...extra, { x: p[0], y: p[1], label, tone: 'a' }],
    lines: [...segment([0, 0], foot, 'b'), ...segment(foot, p, 'c')],
  }
}

/** "Walk, then climb": the two steps of reading or placing p. */
function walkSteps(t: Toolkit, p: Pt, label: string, scene: PlaneScene): Step[] {
  const [x, y] = p
  const walk =
    x > 0
      ? t.say('geo.coord.step.walk-right', { x })
      : x < 0
        ? t.say('geo.coord.step.walk-left', { x })
        : t.say('geo.coord.step.walk-none', { label })
  const climb =
    y > 0
      ? t.say('geo.coord.step.climb-up', { y, label })
      : y < 0
        ? t.say('geo.coord.step.climb-down', { y, label })
        : t.say('geo.coord.step.climb-none', { label })
  return [walk, { ...climb, scene }]
}

/** Up to `count` points of the plane, distinct from each other and from `taken`. */
function fillPoints(rng: Rng, taken: readonly Pt[], count: number, make: () => Pt): Pt[] {
  const out = [...taken]
  for (let i = 0; i < 200 && out.length < taken.length + count; i++) {
    const p = make()
    if (!out.some((q) => same(p, q))) out.push(p)
  }
  return out.slice(taken.length)
}

/** Choice answer helpers for "which labelled point?". */
function indexOf(points: readonly Pt[], p: Pt): number {
  return points.findIndex((q) => same(p, q))
}

function choiceBug(tag: string, points: readonly Pt[], p: Pt | undefined): BugDef | undefined {
  if (!p) return undefined
  const i = indexOf(points, p)
  return i < 0 ? undefined : { tag, answer: { kind: 'choice', index: i } }
}

// geo.coord.read1 ----------------------------------------------------------------------

export interface Read1Data {
  readonly form: 'read' | 'pick'
  /** Grid step of both axes; the axes run from 0 to max. */
  readonly step: number
  readonly max: number
  /** The point to read or to find. */
  readonly target: Pt
  /** pick: the labelled points A, B, C, … (the target among them); read: empty. */
  readonly points: readonly Pt[]
}

interface Read1Level extends LevelDef {
  readonly stage: 'read' | 'pick' | 'axis' | 'step'
}

const READ1_LEVELS: readonly Read1Level[] = [
  {
    b: -1.2,
    stage: 'read',
    names: localized(
      'Punkt ablesen, bis 10',
      'Lire un point, jusqu’à 10',
      'Leggere un punto, fino a 10',
      'Reading a point, up to 10',
      'Leger in punct, fin 10',
    ),
  },
  {
    b: -0.4,
    stage: 'pick',
    names: localized(
      'Punkt finden',
      'Trouver un point',
      'Trovare un punto',
      'Finding a point',
      'Chattar in punct',
    ),
  },
  {
    b: 0.4,
    stage: 'axis',
    names: localized(
      'Punkte auf den Achsen, Reihenfolge',
      'Points sur les axes, ordre',
      'Punti sugli assi, ordine',
      'Points on the axes, order',
      'Puncts sin las axas, urden',
    ),
  },
  {
    b: 1.2,
    stage: 'step',
    extended: true,
    names: localized(
      'Achsen in Zweier- und Fünferschritten',
      'Axes graduées de 2 en 2 et de 5 en 5',
      'Assi a passi di 2 e di 5',
      'Axes in steps of 2 and 5',
      'Axas en pass da 2 e da 5',
    ),
  },
]

/** Five labelled points around the target: the swapped pair, the counted-lines point, others. */
function read1Points(rng: Rng, target: Pt, max: number, withSwap: boolean): Pt[] {
  const near: Pt[] = []
  if (withSwap && target[0] !== target[1]) near.push(swap(target))
  if (target[0] + 1 <= max && target[1] + 1 <= max) near.push([target[0] + 1, target[1] + 1])
  const others = fillPoints(rng, [target, ...near], 4 - near.length, () => [
    rng.int(0, max),
    rng.int(0, max),
  ])
  return rng.shuffle([target, ...near, ...others])
}

/** x ≠ y, both from 1 to 9. */
function distinctPair(rng: Rng, lo: number, hi: number): Pt {
  const x = rng.int(lo, hi)
  let y = rng.int(lo, hi - 1)
  if (y >= x) y++
  return [x, y]
}

export const geoCoordRead1Generator = defineGenerator({
  id: 'geo.coord.read1.basic',
  skill: 'geo.coord.read1',
  levels: READ1_LEVELS,
  generate(level, rng): Read1Data {
    switch (level.stage) {
      case 'read':
        return { form: 'read', step: 1, max: 10, target: distinctPair(rng, 1, 9), points: [] }
      case 'pick': {
        const target = distinctPair(rng, 1, 9)
        return {
          form: 'pick',
          step: 1,
          max: 10,
          target,
          points: read1Points(rng, target, 10, true),
        }
      }
      case 'axis': {
        const v = rng.int(1, 9)
        const target: Pt = rng.chance(0.5) ? [v, 0] : [0, v]
        if (rng.chance(0.5)) return { form: 'read', step: 1, max: 10, target, points: [] }
        return {
          form: 'pick',
          step: 1,
          max: 10,
          target,
          points: read1Points(rng, target, 10, true),
        }
      }
      case 'step': {
        const step = rng.pick([2, 5])
        const max = step === 2 ? 20 : 40
        const [x, y] = distinctPair(rng, 1, max / step - 1)
        return { form: 'read', step, max, target: [x * step, y * step], points: [] }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const [x, y] = d.target
    if (x < 0 || y < 0 || x > d.max || y > d.max) problems.push('target outside the plane')
    if (x === y) problems.push('x = y hides the order')
    if (x % d.step !== 0 || y % d.step !== 0) problems.push('target not on the grid')
    if (d.form === 'pick') {
      if (d.points.length !== 5) problems.push('five labelled points')
      if (indexOf(d.points, d.target) < 0) problems.push('target among the points')
      if (new Set(d.points.map((p) => `${p[0]}|${p[1]}`)).size !== d.points.length)
        problems.push('points must differ')
    }
    switch (level.stage) {
      case 'read':
      case 'pick':
        if (d.step !== 1 || d.max !== 10 || x === 0 || y === 0)
          problems.push('first quadrant to 10')
        if (level.stage !== d.form) problems.push('wrong form')
        break
      case 'axis':
        if ((x === 0) === (y === 0)) problems.push('exactly one coordinate is 0')
        if (d.form === 'pick' && indexOf(d.points, swap(d.target)) < 0)
          problems.push('the swapped pair is a distractor')
        break
      case 'step':
        if (d.step === 1 || d.form !== 'read') problems.push('axes with a step of 2 or 5')
        break
    }
    return problems
  },
  answer: (d) =>
    d.form === 'read'
      ? { kind: 'point', x: d.target[0], y: d.target[1] }
      : { kind: 'choice', count: d.points.length, correct: indexOf(d.points, d.target) },
  bugs(d) {
    const [x, y] = d.target
    const s = d.step
    if (d.form === 'pick') {
      return distinctBugs({ kind: 'choice', index: indexOf(d.points, d.target) }, [
        choiceBug('geo.coord.read1.swapped', d.points, swap(d.target)),
        choiceBug('geo.coord.read1.counted-lines', d.points, [x + 1, y + 1]),
      ])
    }
    return distinctBugs(pointValue(d.target), [
      { tag: 'geo.coord.read1.swapped', answer: pointValue(swap(d.target)) },
      { tag: 'geo.coord.read1.counted-lines', answer: pointValue([x + s, y + s]) },
      s !== 1
        ? { tag: 'geo.coord.read1.step-ignored', answer: pointValue([x / s, y / s]) }
        : undefined,
    ])
  },
  render(d, t) {
    const base = {
      type: 'plane' as const,
      x: [0, d.max] as const,
      y: [0, d.max] as const,
      ...(d.step !== 1 ? { step: d.step } : {}),
      conceal: true,
    }
    if (d.form === 'read') {
      return {
        ...t.say('geo.coord.read1.prompt.read'),
        scenes: [{ ...base, points: [{ x: d.target[0], y: d.target[1], label: 'P' }] }],
        input: { kind: 'point' },
      }
    }
    return {
      ...t.say('geo.coord.prompt.pick', { p: pt(t, d.target) }),
      scenes: [
        { ...base, points: d.points.map((p, i) => ({ x: p[0], y: p[1], label: LABELS[i]! })) },
      ],
      input: { kind: 'choice', options: d.points.map((_, i) => LABELS[i]!) },
    }
  },
  explain(d, t) {
    const range = { min: 0, max: d.max, step: d.step }
    const steps: Step[] = []
    if (d.step !== 1) steps.push(t.say('geo.coord.step.scale', { s: d.step }))
    if (d.form === 'read') {
      steps.push(...walkSteps(t, d.target, 'P', walkScene(range, d.target, 'P')))
      steps.push(t.say('common.result', { result: pt(t, d.target, 'P') }))
      return steps
    }
    const label = LABELS[indexOf(d.points, d.target)]!
    const others = d.points
      .filter((p) => !same(p, d.target))
      .map((p) => ({ x: p[0], y: p[1], label: LABELS[indexOf(d.points, p)]!, tone: 'b' as const }))
    steps.push(t.say('geo.coord.step.place', { p: pt(t, d.target) }))
    steps.push(...walkSteps(t, d.target, label, walkScene(range, d.target, label, others)))
    steps.push(t.say('geo.coord.step.found', { p: pt(t, d.target, label) }))
    return steps
  },
  hints(d, t) {
    return [
      t.say('geo.coord.hint.walk-climb'),
      d.step !== 1
        ? t.say('geo.coord.hint.scale', { s: d.step })
        : d.target[0] === 0
          ? t.say('geo.coord.hint.on-y-axis')
          : d.form === 'read'
            ? t.say('geo.coord.hint.read-x', { x: d.target[0] })
            : t.say('geo.coord.hint.place-x', { x: d.target[0] }),
    ]
  },
  feedback(tag, _d, t) {
    if (tag === 'geo.coord.read1.swapped') return t.say('geo.coord.feedback.swapped')
    if (tag === 'geo.coord.read1.counted-lines') return t.say('geo.coord.feedback.counted-lines')
    if (tag === 'geo.coord.read1.step-ignored') return t.say('geo.coord.feedback.step-ignored')
    return undefined
  },
})

// geo.coord.read4 ----------------------------------------------------------------------

export type Quadrant = 'I' | 'II' | 'III' | 'IV' | 'axis'
const QUADRANTS: readonly Quadrant[] = ['I', 'II', 'III', 'IV', 'axis']

export function quadrantOf(p: Pt): Quadrant {
  const [x, y] = p
  if (x === 0 || y === 0) return 'axis'
  if (x > 0) return y > 0 ? 'I' : 'IV'
  return y > 0 ? 'II' : 'III'
}

export interface Read4Data {
  readonly form: 'read' | 'pick' | 'quadrant' | 'reflect'
  /** The point to read, find, place in a quadrant or reflect. */
  readonly target: Pt
  /** pick: the labelled points A, B, C, …; otherwise empty. */
  readonly points: readonly Pt[]
  /** reflect: the axis of reflection. */
  readonly axis?: 'x' | 'y'
}

interface Read4Level extends LevelDef {
  readonly form: Read4Data['form']
}

const R4 = 6
const QUADRANT_MAX = 10

const READ4_LEVELS: readonly Read4Level[] = [
  {
    b: -1,
    form: 'read',
    names: localized(
      'Punkt ablesen, vier Quadranten',
      'Lire un point, quatre quadrants',
      'Leggere un punto, quattro quadranti',
      'Reading a point, four quadrants',
      'Leger in punct, quatter quadrants',
    ),
  },
  {
    b: -0.3,
    form: 'pick',
    names: localized(
      'Punkt finden, vier Quadranten',
      'Trouver un point, quatre quadrants',
      'Trovare un punto, quattro quadranti',
      'Finding a point, four quadrants',
      'Chattar in punct, quatter quadrants',
    ),
  },
  {
    b: 0.4,
    form: 'quadrant',
    names: localized(
      'Quadrant ohne Bild bestimmen',
      'Trouver le quadrant sans dessin',
      'Trovare il quadrante senza disegno',
      'Naming the quadrant without a picture',
      'Chattar il quadrant senza maletg',
    ),
  },
  {
    b: 1.2,
    form: 'reflect',
    names: localized(
      'An einer Achse spiegeln',
      'Symétrie par rapport à un axe',
      'Simmetria rispetto a un asse',
      'Reflecting at an axis',
      'Speglar vi d’ina axa',
    ),
  },
]

const nonZero = (rng: Rng, max: number) => (rng.chance(0.5) ? 1 : -1) * rng.int(1, max)

/** A point with no zero coordinate, |x| ≠ |y|, and at least one negative coordinate. */
function negativePoint(rng: Rng, max: number): Pt {
  for (;;) {
    const p: Pt = [nonZero(rng, max), nonZero(rng, max)]
    if (Math.abs(p[0]) !== Math.abs(p[1]) && (p[0] < 0 || p[1] < 0)) return p
  }
}

const reflect = (p: Pt, axis: 'x' | 'y'): Pt => (axis === 'x' ? [p[0], -p[1]] : [-p[0], p[1]])
const signLost = (p: Pt): Pt => [Math.abs(p[0]), Math.abs(p[1])]
const oneSign = (p: Pt): Pt | undefined =>
  p[0] < 0 !== p[1] < 0 && p[0] !== 0 && p[1] !== 0 ? [-p[0], -p[1]] : undefined

export const geoCoordRead4Generator = defineGenerator({
  id: 'geo.coord.read4.basic',
  skill: 'geo.coord.read4',
  levels: READ4_LEVELS,
  generate(level, rng): Read4Data {
    switch (level.form) {
      case 'read':
        return { form: 'read', target: negativePoint(rng, R4), points: [] }
      case 'pick': {
        const target = negativePoint(rng, R4)
        const near = [signLost(target), oneSign(target), swap(target)].filter(
          (p): p is Pt => p !== undefined,
        )
        const unique = near.filter((p, i) => !same(p, target) && indexOf(near, p) === i)
        const others = fillPoints(rng, [target, ...unique], 4 - unique.length, () => [
          nonZero(rng, R4),
          nonZero(rng, R4),
        ])
        return { form: 'pick', target, points: rng.shuffle([target, ...unique, ...others]) }
      }
      case 'quadrant': {
        if (rng.chance(0.15)) {
          const v = nonZero(rng, QUADRANT_MAX)
          return { form: 'quadrant', target: rng.chance(0.5) ? [v, 0] : [0, v], points: [] }
        }
        for (;;) {
          const p: Pt = [nonZero(rng, QUADRANT_MAX), nonZero(rng, QUADRANT_MAX)]
          if (Math.abs(p[0]) !== Math.abs(p[1])) return { form: 'quadrant', target: p, points: [] }
        }
      }
      case 'reflect': {
        for (;;) {
          const p: Pt = [nonZero(rng, R4), nonZero(rng, R4)]
          if (Math.abs(p[0]) !== Math.abs(p[1]))
            return { form: 'reflect', target: p, points: [], axis: rng.chance(0.5) ? 'x' : 'y' }
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const [x, y] = d.target
    if (d.form !== level.form) problems.push('wrong form')
    const max = d.form === 'quadrant' ? QUADRANT_MAX : R4
    if (Math.abs(x) > max || Math.abs(y) > max) problems.push('target outside the plane')
    if (Math.abs(x) === Math.abs(y)) problems.push('|x| = |y| hides the order')
    if (d.form === 'read' || d.form === 'pick') {
      if (x === 0 || y === 0) problems.push('no point on an axis')
      if (x > 0 && y > 0) problems.push('a negative coordinate')
    }
    if (d.form === 'pick') {
      if (d.points.length !== 5) problems.push('five labelled points')
      if (indexOf(d.points, d.target) < 0) problems.push('target among the points')
      if (d.points.some((p) => Math.abs(p[0]) > R4 || Math.abs(p[1]) > R4))
        problems.push('points inside the plane')
      if (new Set(d.points.map((p) => `${p[0]}|${p[1]}`)).size !== d.points.length)
        problems.push('points must differ')
    }
    if (d.form === 'reflect' && (x === 0 || y === 0 || !d.axis))
      problems.push('reflect a point off the axes')
    if (d.form === 'quadrant' && x === 0 && y === 0) problems.push('not the origin')
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'read':
        return { kind: 'point', x: d.target[0], y: d.target[1] }
      case 'reflect': {
        const image = reflect(d.target, d.axis!)
        return { kind: 'point', x: image[0], y: image[1] }
      }
      case 'pick':
        return { kind: 'choice', count: d.points.length, correct: indexOf(d.points, d.target) }
      case 'quadrant':
        return { kind: 'choice', count: 5, correct: QUADRANTS.indexOf(quadrantOf(d.target)) }
    }
  },
  bugs(d) {
    const p = d.target
    switch (d.form) {
      case 'read':
        return distinctBugs(pointValue(p), [
          { tag: 'geo.coord.read1.swapped', answer: pointValue(swap(p)) },
          { tag: 'geo.coord.read4.sign-lost', answer: pointValue(signLost(p)) },
          ...(oneSign(p)
            ? [{ tag: 'geo.coord.read4.one-sign', answer: pointValue(oneSign(p)!) }]
            : []),
        ])
      case 'pick':
        return distinctBugs({ kind: 'choice', index: indexOf(d.points, p) }, [
          choiceBug('geo.coord.read1.swapped', d.points, swap(p)),
          choiceBug('geo.coord.read4.sign-lost', d.points, signLost(p)),
          choiceBug('geo.coord.read4.one-sign', d.points, oneSign(p)),
        ])
      case 'quadrant': {
        const q = quadrantOf(p)
        if (q === 'axis') return []
        return distinctBugs({ kind: 'choice', index: QUADRANTS.indexOf(q) }, [
          {
            tag: 'geo.coord.read1.swapped',
            answer: { kind: 'choice', index: QUADRANTS.indexOf(quadrantOf(swap(p))) },
          },
          { tag: 'geo.coord.read4.sign-lost', answer: { kind: 'choice', index: 0 } },
        ])
      }
      case 'reflect': {
        const image = reflect(p, d.axis!)
        return distinctBugs(pointValue(image), [
          {
            tag: 'geo.coord.read4.mirror-wrong-axis',
            answer: pointValue(reflect(p, d.axis === 'x' ? 'y' : 'x')),
          },
          { tag: 'geo.coord.read1.swapped', answer: pointValue(swap(image)) },
        ])
      }
    }
  },
  render(d, t) {
    const plane = { type: 'plane' as const, x: [-R4, R4] as const, y: [-R4, R4] as const }
    switch (d.form) {
      case 'read':
        return {
          ...t.say('geo.coord.read4.prompt.read'),
          scenes: [
            { ...plane, conceal: true, points: [{ x: d.target[0], y: d.target[1], label: 'P' }] },
          ],
          input: { kind: 'point' },
        }
      case 'pick':
        return {
          ...t.say('geo.coord.prompt.pick', { p: pt(t, d.target) }),
          scenes: [
            {
              ...plane,
              conceal: true,
              points: d.points.map((p, i) => ({ x: p[0], y: p[1], label: LABELS[i]! })),
            },
          ],
          input: { kind: 'choice', options: d.points.map((_, i) => LABELS[i]!) },
        }
      case 'quadrant':
        return {
          ...t.say('geo.coord.read4.prompt.quadrant', { p: pt(t, d.target, 'P') }),
          input: {
            kind: 'choice',
            options: QUADRANTS.map((q) => t.msg(`geo.coord.quadrant.${q}`)),
          },
        }
      case 'reflect':
        return {
          ...t.say(`geo.coord.read4.prompt.reflect-${d.axis!}`, { p: pt(t, d.target, 'P') }),
          scenes: [{ ...plane, points: [{ x: d.target[0], y: d.target[1], label: 'P' }] }],
          input: { kind: 'point' },
        }
    }
  },
  explain(d, t) {
    const range = { min: -R4, max: R4, step: 1 }
    const p = d.target
    switch (d.form) {
      case 'read':
        return [
          ...walkSteps(t, p, 'P', walkScene(range, p, 'P')),
          t.say('common.result', { result: pt(t, p, 'P') }),
        ]
      case 'pick': {
        const label = LABELS[indexOf(d.points, p)]!
        const others = d.points
          .filter((q) => !same(q, p))
          .map((q) => ({
            x: q[0],
            y: q[1],
            label: LABELS[indexOf(d.points, q)]!,
            tone: 'b' as const,
          }))
        return [
          t.say('geo.coord.step.place', { p: pt(t, p) }),
          ...walkSteps(t, p, label, walkScene(range, p, label, others)),
          t.say('geo.coord.step.found', { p: pt(t, p, label) }),
        ]
      }
      case 'quadrant': {
        const [x, y] = p
        const q = quadrantOf(p)
        const sideX = x > 0 ? 'right' : x < 0 ? 'left' : 'on'
        const sideY = y > 0 ? 'above' : y < 0 ? 'below' : 'on'
        return [
          t.say('geo.coord.step.sign-x', { x, side: sideX }),
          t.say('geo.coord.step.sign-y', { y, side: sideY }),
          {
            ...t.say('geo.coord.step.quadrant', { q, quadrant: t.msg(`geo.coord.quadrant.${q}`) }),
            scene: {
              type: 'plane',
              x: [-QUADRANT_MAX, QUADRANT_MAX],
              y: [-QUADRANT_MAX, QUADRANT_MAX],
              labelEvery: 2,
              points: [{ x, y, label: 'P' }],
            },
          },
        ]
      }
      case 'reflect': {
        const axis = d.axis!
        const image = reflect(p, axis)
        return [
          t.say(`geo.coord.step.reflect-${axis}`),
          t.say(`geo.coord.step.reflect-${axis}-keep`, axis === 'x' ? { x: p[0] } : { y: p[1] }),
          {
            ...t.say(
              `geo.coord.step.reflect-${axis}-change`,
              axis === 'x' ? { y: p[1], y2: image[1] } : { x: p[0], x2: image[0] },
            ),
            scene: {
              ...{ type: 'plane' as const, x: [-R4, R4] as const, y: [-R4, R4] as const },
              points: [
                { x: p[0], y: p[1], label: 'P' },
                { x: image[0], y: image[1], label: 'P′', tone: 'b' },
              ],
              lines: [{ kind: 'segment', from: p, to: image, tone: 'c' }],
            },
          },
          t.say('common.result', { result: pt(t, image, 'P′') }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'read':
      case 'pick':
        return [t.say('geo.coord.hint.walk-climb'), t.say('geo.coord.hint.signs')]
      case 'quadrant':
        return [t.say('geo.coord.hint.quadrant-signs'), t.say('geo.coord.hint.quadrant-order')]
      case 'reflect':
        return [t.say('geo.coord.hint.reflect-draw'), t.say(`geo.coord.hint.reflect-${d.axis!}`)]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.coord.read1.swapped':
        return t.say('geo.coord.feedback.swapped')
      case 'geo.coord.read4.sign-lost':
        return t.say('geo.coord.feedback.sign-lost')
      case 'geo.coord.read4.one-sign':
        return t.say('geo.coord.feedback.one-sign')
      case 'geo.coord.read4.mirror-wrong-axis':
        return t.say(`geo.coord.feedback.mirror-wrong-axis-${d.axis ?? 'y'}`)
    }
    return undefined
  },
})

// geo.coord.shapes ---------------------------------------------------------------------

export interface ShapesData {
  readonly form: 'corner' | 'length' | 'area'
  readonly shape?: 'rectangle' | 'square' | 'parallelogram'
  /** corner: A, B, C (D is asked); length: A, B; area: A, B, C, D. */
  readonly corners: readonly Pt[]
  /** Both axes run from min to max. */
  readonly min: number
  readonly max: number
}

interface ShapesLevel extends LevelDef {
  readonly stage: 'rectangle' | 'length' | 'parallelogram' | 'area'
}

const SHAPES_LEVELS: readonly ShapesLevel[] = [
  {
    b: -1,
    stage: 'rectangle',
    names: localized(
      'Viertes Eck eines Rechtecks',
      'Quatrième sommet d’un rectangle',
      'Quarto vertice di un rettangolo',
      'Fourth corner of a rectangle',
      'Quart cantun d’in rectangul',
    ),
  },
  {
    b: -0.3,
    stage: 'length',
    names: localized(
      'Länge einer Seite, auch über null',
      'Longueur d’un côté, aussi à travers zéro',
      'Lunghezza di un lato, anche attraverso lo zero',
      'Length of a side, also across zero',
      'Lunghezza d’ina vart, era sur nulla',
    ),
  },
  {
    b: 0.5,
    stage: 'parallelogram',
    names: localized(
      'Parallelogramm und Quadrat, vier Quadranten',
      'Parallélogramme et carré, quatre quadrants',
      'Parallelogramma e quadrato, quattro quadranti',
      'Parallelogram and square, four quadrants',
      'Parallelogram e quadrat, quatter quadrants',
    ),
  },
  {
    b: 1.3,
    stage: 'area',
    names: localized(
      'Fläche eines Rechtecks aus den Ecken',
      'Aire d’un rectangle à partir des sommets',
      'Area di un rettangolo dai vertici',
      'Area of a rectangle from its corners',
      'Surfatscha d’in rectangul dals cantuns',
    ),
  },
]

const SHAPE_MAX = 6
const LENGTH_MAX = 8

/** The four corners in order, starting at a random corner, in either direction. */
function orderCorners(rng: Rng, ring: readonly Pt[]): Pt[] {
  const k = rng.int(0, ring.length - 1)
  const rotated = [...ring.slice(k), ...ring.slice(0, k)]
  return rng.chance(0.5) ? rotated : [rotated[0]!, ...rotated.slice(1).reverse()]
}

const addPt = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]]
const subPt = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]]
/** The fourth corner of the parallelogram ABCD: D = A + C − B. */
const fourth = (c: readonly Pt[]): Pt => addPt(c[0]!, subPt(c[2]!, c[1]!))

function rectangle(rng: Rng, lo: number, hi: number, minSide: number): Pt[] {
  const [x1, x2] = sortedPair(rng, lo, hi, minSide)
  const [y1, y2] = sortedPair(rng, lo, hi, minSide)
  return [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ]
}

/** a < b from [lo, hi] with b − a ≥ minGap. */
function sortedPair(rng: Rng, lo: number, hi: number, minGap: number): [number, number] {
  const a = rng.int(lo, hi - minGap)
  return [a, rng.int(a + minGap, hi)]
}

function parallelogram(rng: Rng): { shape: 'square' | 'parallelogram'; ring: Pt[] } {
  for (;;) {
    const shape = rng.chance(0.4) ? 'square' : 'parallelogram'
    let u: Pt
    let v: Pt
    if (shape === 'square') {
      const p = rng.int(1, 4)
      const q = rng.int(0, 3)
      u = [p, q]
      v = [-q, p]
    } else {
      u = [rng.int(2, 6), 0]
      v = [nonZero(rng, 3), rng.int(2, 5)]
      if (rng.chance(0.4)) {
        u = swap(u)
        v = swap(v)
      }
    }
    const a: Pt = [rng.int(-SHAPE_MAX, SHAPE_MAX), rng.int(-SHAPE_MAX, SHAPE_MAX)]
    const ring = [a, addPt(a, u), addPt(addPt(a, u), v), addPt(a, v)]
    const inside = ring.every((p) => Math.abs(p[0]) <= SHAPE_MAX && Math.abs(p[1]) <= SHAPE_MAX)
    const negative = ring.some((p) => p[0] < 0 || p[1] < 0)
    if (inside && negative) return { shape, ring }
  }
}

/** A number for a difference: negative numbers in brackets, 5 − (−3). */
const signed = (v: number) => (v < 0 ? E.group(E.num(v)) : E.num(v))

const sideLength = (a: Pt, b: Pt) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
/** The across-zero mistake for one side: | |x₂| − |x₁| |, when the side crosses 0. */
function acrossZero(a: number, b: number): number | undefined {
  return a * b < 0 ? Math.abs(Math.abs(b) - Math.abs(a)) : undefined
}

function shapeScene(d: ShapesData, corners: readonly Pt[], closed: boolean): PlaneScene {
  const points = corners.map((p, i) => ({ x: p[0], y: p[1], label: LABELS[i]! }))
  const lines: PlaneSegment[] = []
  for (let i = 0; i + 1 < corners.length; i++)
    lines.push({ kind: 'segment', from: corners[i]!, to: corners[i + 1]!, tone: 'a' })
  return {
    type: 'plane',
    x: [d.min, d.max],
    y: [d.min, d.max],
    points,
    ...(closed ? { polygons: [{ points: corners, tone: 'a', fill: true }] } : { lines }),
  }
}

function areaOf(c: readonly Pt[]): { w: number; h: number } {
  const xs = c.map((p) => p[0])
  const ys = c.map((p) => p[1])
  return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }
}

export const geoCoordShapesGenerator = defineGenerator({
  id: 'geo.coord.shapes.basic',
  skill: 'geo.coord.shapes',
  levels: SHAPES_LEVELS,
  generate(level, rng): ShapesData {
    switch (level.stage) {
      case 'rectangle': {
        const ring = orderCorners(rng, rectangle(rng, 0, 10, 2))
        return { form: 'corner', shape: 'rectangle', corners: ring.slice(0, 3), min: 0, max: 10 }
      }
      case 'parallelogram': {
        const { shape, ring } = parallelogram(rng)
        const corners = orderCorners(rng, ring).slice(0, 3)
        return { form: 'corner', shape, corners, min: -SHAPE_MAX, max: SHAPE_MAX }
      }
      case 'length': {
        const across = rng.chance(0.7)
        const [a, b] = across
          ? [-rng.int(1, LENGTH_MAX - 1), rng.int(1, LENGTH_MAX)]
          : sortedPair(rng, -LENGTH_MAX, LENGTH_MAX, 2)
        const [lo, hi] = rng.chance(0.5) ? [a, b] : [b, a]
        const other = rng.int(-LENGTH_MAX, LENGTH_MAX)
        const corners: Pt[] = rng.chance(0.5)
          ? [
              [lo, other],
              [hi, other],
            ]
          : [
              [other, lo],
              [other, hi],
            ]
        return { form: 'length', corners, min: -LENGTH_MAX, max: LENGTH_MAX }
      }
      case 'area': {
        for (;;) {
          const ring = rectangle(rng, -LENGTH_MAX, LENGTH_MAX, 2)
          const { w, h } = areaOf(ring)
          const crosses = ring[0]![0] * ring[1]![0] < 0 || ring[0]![1] * ring[2]![1] < 0
          if (w <= 9 && h <= 9 && crosses)
            return {
              form: 'area',
              corners: orderCorners(rng, ring),
              min: -LENGTH_MAX,
              max: LENGTH_MAX,
            }
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const inside = (p: Pt) => p.every((v) => v >= d.min && v <= d.max)
    if (!d.corners.every(inside)) problems.push('corners outside the plane')
    const c = d.corners
    switch (level.stage) {
      case 'rectangle':
      case 'parallelogram': {
        if (d.form !== 'corner' || c.length !== 3) problems.push('three corners given')
        const D = fourth(c)
        if (!inside(D)) problems.push('fourth corner outside the plane')
        const ab = subPt(c[1]!, c[0]!)
        const bc = subPt(c[2]!, c[1]!)
        if (ab[0] * bc[1] - ab[1] * bc[0] === 0) problems.push('corners must not lie on a line')
        const rightAngle = ab[0] * bc[0] + ab[1] * bc[1] === 0
        if (d.shape === 'rectangle' || d.shape === 'square') {
          if (!rightAngle) problems.push('right angle at B')
        }
        if (d.shape === 'square' && ab[0] ** 2 + ab[1] ** 2 !== bc[0] ** 2 + bc[1] ** 2)
          problems.push('square sides equal')
        if (level.stage === 'rectangle') {
          if (d.min !== 0 || d.shape !== 'rectangle')
            problems.push('rectangle in the first quadrant')
          if (ab[0] !== 0 && ab[1] !== 0) problems.push('sides parallel to the axes')
        } else if (![...c, D].some((p) => p[0] < 0 || p[1] < 0)) {
          problems.push('a negative coordinate')
        }
        break
      }
      case 'length': {
        const [a, b] = c as [Pt, Pt]
        if (d.form !== 'length' || c.length !== 2) problems.push('two points')
        if (a[0] !== b[0] && a[1] !== b[1]) problems.push('side parallel to an axis')
        if (sideLength(a, b) < 2) problems.push('length at least 2')
        break
      }
      case 'area': {
        const { w, h } = areaOf(c)
        if (d.form !== 'area' || c.length !== 4) problems.push('four corners')
        if (w < 2 || h < 2 || w > 9 || h > 9) problems.push('sides from 2 to 9')
        if (new Set(c.map((p) => p[0])).size !== 2 || new Set(c.map((p) => p[1])).size !== 2)
          problems.push('axis-parallel rectangle')
        break
      }
    }
    return problems
  },
  answer(d) {
    if (d.form === 'corner') {
      const D = fourth(d.corners)
      return { kind: 'point', x: D[0], y: D[1] }
    }
    if (d.form === 'length')
      return { kind: 'number', value: rat(sideLength(d.corners[0]!, d.corners[1]!)) }
    const { w, h } = areaOf(d.corners)
    return { kind: 'number', value: rat(w * h) }
  },
  bugs(d) {
    const c = d.corners
    if (d.form === 'corner') {
      const D = fourth(c)
      const wrongOrder = addPt(c[1]!, subPt(c[2]!, c[0]!))
      return distinctBugs(pointValue(D), [
        { tag: 'geo.coord.shapes.vertex-order', answer: pointValue(wrongOrder) },
        { tag: 'geo.coord.read1.swapped', answer: pointValue(swap(D)) },
      ])
    }
    if (d.form === 'length') {
      const [a, b] = c as [Pt, Pt]
      const len = sideLength(a, b)
      const across = a[1] === b[1] ? acrossZero(a[0], b[0]) : acrossZero(a[1], b[1])
      return distinctBugs(numberValue(len), [
        across !== undefined
          ? { tag: 'geo.coord.shapes.across-zero', answer: numberValue(across) }
          : undefined,
        { tag: 'geo.coord.shapes.count-points', answer: numberValue(len + 1) },
      ])
    }
    const { w, h } = areaOf(c)
    const xs = [...new Set(c.map((p) => p[0]))] as [number, number]
    const ys = [...new Set(c.map((p) => p[1]))] as [number, number]
    const w2 = acrossZero(xs[0], xs[1]) ?? w
    const h2 = acrossZero(ys[0], ys[1]) ?? h
    return distinctBugs(numberValue(w * h), [
      w2 * h2 > 0
        ? { tag: 'geo.coord.shapes.across-zero', answer: numberValue(w2 * h2) }
        : undefined,
      { tag: 'geo.coord.shapes.count-points', answer: numberValue((w + 1) * (h + 1)) },
    ])
  },
  render(d, t) {
    const c = d.corners
    if (d.form === 'corner') {
      return {
        ...t.say(`geo.coord.shapes.prompt.${d.shape!}`, {
          a: pt(t, c[0]!, 'A'),
          b: pt(t, c[1]!, 'B'),
          c: pt(t, c[2]!, 'C'),
        }),
        scenes: [shapeScene(d, c, false)],
        input: { kind: 'point' },
      }
    }
    if (d.form === 'length') {
      return {
        ...t.say('geo.coord.shapes.prompt.length', { a: pt(t, c[0]!, 'A'), b: pt(t, c[1]!, 'B') }),
        input: { kind: 'number', unit: { text: t.msg('geo.coord.unit.length') } },
      }
    }
    return {
      ...t.say('geo.coord.shapes.prompt.area', {
        a: pt(t, c[0]!, 'A'),
        b: pt(t, c[1]!, 'B'),
        c: pt(t, c[2]!, 'C'),
        d: pt(t, c[3]!, 'D'),
      }),
      input: { kind: 'number', unit: { text: t.msg('geo.coord.unit.area') } },
    }
  },
  explain(d, t) {
    const c = d.corners
    if (d.form === 'corner') {
      const D = fourth(c)
      const scene = shapeScene(d, [...c, D], true)
      if (d.shape === 'rectangle') {
        const [A, B, C] = c as [Pt, Pt, Pt]
        const horizontal = A[1] === B[1]
        return [
          t.say('geo.coord.step.rect-sides'),
          horizontal
            ? t.say('geo.coord.step.copy-x', { from: 'A', x: A[0] })
            : t.say('geo.coord.step.copy-x', { from: 'C', x: C[0] }),
          {
            ...(horizontal
              ? t.say('geo.coord.step.copy-y', { from: 'C', y: C[1] })
              : t.say('geo.coord.step.copy-y', { from: 'A', y: A[1] })),
            scene,
          },
          t.say('common.result', { result: pt(t, D, 'D') }),
        ]
      }
      const [A, B, C] = c as [Pt, Pt, Pt]
      const [dx, dy] = subPt(A, B)
      return [
        t.say('geo.coord.step.parallel', { shape: d.shape! }),
        t.say('geo.coord.step.move', { dx, dy }),
        {
          ...t.say('geo.coord.step.same-move', {
            ex: E.eq(E.add(E.num(C[0]), E.num(dx)), E.num(D[0])),
            ey: E.eq(E.add(E.num(C[1]), E.num(dy)), E.num(D[1])),
          }),
          scene,
        },
        t.say('common.result', { result: pt(t, D, 'D') }),
      ]
    }
    if (d.form === 'length') {
      const [a, b] = c as [Pt, Pt]
      const horizontal = a[1] === b[1]
      const i = horizontal ? 0 : 1
      const lo = Math.min(a[i], b[i])
      const hi = Math.max(a[i], b[i])
      const len = hi - lo
      const steps: Step[] = [
        horizontal
          ? t.say('geo.coord.step.same-y', { y: a[1] })
          : t.say('geo.coord.step.same-x', { x: a[0] }),
        {
          ...t.say(horizontal ? 'geo.coord.step.diff-x' : 'geo.coord.step.diff-y', {
            eq: E.eq(E.sub(E.num(hi), signed(lo)), E.num(len)),
          }),
          scene: shapeScene(d, c, false),
        },
      ]
      if (lo < 0 && hi > 0) steps.push(t.say('geo.coord.step.across', { lo, hi, a: -lo, len }))
      steps.push(t.say('geo.coord.step.length-result', { len }))
      return steps
    }
    const { w, h } = areaOf(c)
    const xs = c.map((p) => p[0])
    const ys = c.map((p) => p[1])
    const sub = (vs: number[]) =>
      E.eq(
        E.sub(E.num(Math.max(...vs)), signed(Math.min(...vs))),
        E.num(Math.max(...vs) - Math.min(...vs)),
      )
    return [
      t.say('geo.coord.step.width', { eq: sub(xs) }),
      t.say('geo.coord.step.height', { eq: sub(ys) }),
      {
        ...t.say('geo.coord.step.area', { eq: E.eq(E.mul(E.num(w), E.num(h)), E.num(w * h)) }),
        scene: shapeScene(d, c, true),
      },
    ]
  },
  hints(d, t) {
    if (d.form === 'corner')
      return d.shape === 'rectangle'
        ? [t.say('geo.coord.hint.draw-shape'), t.say('geo.coord.hint.rect-copy')]
        : [t.say('geo.coord.hint.draw-shape'), t.say('geo.coord.hint.move')]
    if (d.form === 'length')
      return [t.say('geo.coord.hint.same-coord'), t.say('geo.coord.hint.count-squares')]
    return [t.say('geo.coord.hint.area-sides'), t.say('geo.coord.hint.count-squares')]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'geo.coord.read1.swapped':
        return t.say('geo.coord.feedback.swapped')
      case 'geo.coord.shapes.vertex-order':
        return t.say('geo.coord.feedback.vertex-order')
      case 'geo.coord.shapes.across-zero':
        return t.say(`geo.coord.feedback.across-zero${d.form === 'area' ? '-area' : ''}`)
      case 'geo.coord.shapes.count-points':
        return t.say(`geo.coord.feedback.count-points${d.form === 'area' ? '-area' : ''}`)
    }
    return undefined
  },
})

export const generators = [geoCoordRead1Generator, geoCoordRead4Generator, geoCoordShapesGenerator]
