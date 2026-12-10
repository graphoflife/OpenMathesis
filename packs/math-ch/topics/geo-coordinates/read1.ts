/**
 * The first quadrant (`geo.coord.read1`): read a marked point (point answer); pick the labelled
 * point with given coordinates (choice); points on an axis with the swapped pair as a distractor;
 * extended: axes with step 2 (0–20) or step 5 (0–40).
 */
import type { Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type LevelDef,
  type Step,
} from '@openmathesis/pack-sdk'
import {
  choiceBug,
  fillPoints,
  indexOf,
  LABELS,
  pointValue,
  type Pt,
  pt,
  same,
  swap,
  walkScene,
  walkSteps,
} from './common.ts'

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
