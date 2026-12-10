/**
 * Four quadrants, axes −6 to 6 (`geo.coord.read4`): read a point; pick the labelled point; name the
 * quadrant of a point without a picture (−10 to 10); reflect a point at an axis.
 */
import type { Rng } from '@openmathesis/core'
import { defineGenerator, distinctBugs, localized, type LevelDef } from '@openmathesis/pack-sdk'
import {
  choiceBug,
  fillPoints,
  indexOf,
  LABELS,
  nonZero,
  pointValue,
  type Pt,
  pt,
  same,
  swap,
  walkScene,
  walkSteps,
} from './common.ts'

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
