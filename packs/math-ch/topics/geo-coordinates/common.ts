/** Helpers shared by the generators of geo.coordinates: points, labels and the coordinate plane. */
import type { AnswerValue, Rng } from '@openmathesis/core'
import type { BugDef, PlaneScene, Said, Step, Toolkit } from '@openmathesis/pack-sdk'

/** A point (x | y). */
export type Pt = readonly [number, number]

export const LABELS = ['A', 'B', 'C', 'D', 'E'] as const
export const pointValue = (p: Pt): AnswerValue => ({ kind: 'point', x: p[0], y: p[1] })
export const same = (p: Pt, q: Pt) => p[0] === q[0] && p[1] === q[1]
export const swap = (p: Pt): Pt => [p[1], p[0]]

/** A point as written in the locale: (3|5), with a label P(3|5). */
export function pt(t: Toolkit, p: Pt, label?: string): Said {
  return label
    ? t.say('geo.coord.pt-named', { label, x: p[0], y: p[1] })
    : t.say('geo.coord.pt', { x: p[0], y: p[1] })
}

type PlanePoint = NonNullable<PlaneScene['points']>[number]
export type PlaneSegment = Extract<NonNullable<PlaneScene['lines']>[number], { kind: 'segment' }>

function segment(from: Pt, to: Pt, tone: 'a' | 'b' | 'c'): PlaneSegment[] {
  return same(from, to) ? [] : [{ kind: 'segment', from, to, tone }]
}

/** The way from O along the x-axis, then up or down to p (explanations of reading). */
export function walkScene(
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
export function walkSteps(t: Toolkit, p: Pt, label: string, scene: PlaneScene): Step[] {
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
export function fillPoints(rng: Rng, taken: readonly Pt[], count: number, make: () => Pt): Pt[] {
  const out = [...taken]
  for (let i = 0; i < 200 && out.length < taken.length + count; i++) {
    const p = make()
    if (!out.some((q) => same(p, q))) out.push(p)
  }
  return out.slice(taken.length)
}

/** Choice answer helpers for "which labelled point?". */
export function indexOf(points: readonly Pt[], p: Pt): number {
  return points.findIndex((q) => same(p, q))
}

export function choiceBug(
  tag: string,
  points: readonly Pt[],
  p: Pt | undefined,
): BugDef | undefined {
  if (!p) return undefined
  const i = indexOf(points, p)
  return i < 0 ? undefined : { tag, answer: { kind: 'choice', index: i } }
}

export const nonZero = (rng: Rng, max: number) => (rng.chance(0.5) ? 1 : -1) * rng.int(1, max)
