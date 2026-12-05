/**
 * Pictures of geo.circle (theory.md section 4): `figure` scenes without a grid, drawn at a fixed
 * size; the labels carry the lengths. The figure scene draws polygons and whole circles only, so a
 * semicircle or a quarter circle is a polygon with 12 corners whose arc points lie on the circle.
 */
import type { FigureItem, FigureScene, Point } from '@openmathesis/pack-sdk'

const round3 = (x: number) => Math.round(x * 1000) / 1000

/** Points on the arc around `center` with radius `r`, from angle `from` to `to` (radians). */
function arc(center: Point, r: number, from: number, to: number, count: number): Point[] {
  const points: Point[] = []
  for (let i = 0; i < count; i++) {
    const a = from + ((to - from) * i) / (count - 1)
    points.push([round3(center[0] + r * Math.cos(a)), round3(center[1] + r * Math.sin(a))])
  }
  return points
}

/** A circle with its radius or diameter drawn and labelled ("d = 9 cm", "?"). */
export function circleFigure(line: 'radius' | 'diameter', label: string): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'circle',
        center: [5, 5],
        r: 4,
        fill: true,
        ...(line === 'radius' ? { radius: true } : { diameter: true }),
        label,
      },
    ],
  }
}

/** The circle between the square around it and the square inside it (theory.md 8B). */
export function squaresFigure(label: string): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [9, 1],
          [9, 9],
          [1, 9],
        ],
        tone: 'b',
      },
      { kind: 'circle', center: [5, 5], r: 4, fill: true, radius: true, label },
      {
        kind: 'polygon',
        points: [
          [5, 1],
          [9, 5],
          [5, 9],
          [1, 5],
        ],
        tone: 'c',
      },
    ],
  }
}

/** A semicircle on its diameter, the label on the diameter or on a radius drawn upwards. */
export function semicircleFigure(diameter: string | null, radius?: string): FigureScene {
  const points = arc([5, 1], 4, 0, Math.PI, 12)
  const sideLabels: (string | null)[] = points.map(() => null)
  sideLabels[11] = diameter
  const items: FigureItem[] = [{ kind: 'polygon', points, fill: true, sideLabels }]
  if (radius) items.push({ kind: 'segment', from: [5, 1], to: [5, 5], label: radius })
  return { type: 'figure', items }
}

/** A quarter circle with the right angle at the centre; `label` on the lower radius. */
export function quarterFigure(label: string): FigureScene {
  const centre: Point = [1, 1]
  const points = [centre, ...arc(centre, 7, 0, Math.PI / 2, 11)]
  const sideLabels: (string | null)[] = points.map(() => null)
  sideLabels[0] = label
  return {
    type: 'figure',
    items: [{ kind: 'polygon', points, fill: true, sideLabels, rightAngles: [0] }],
  }
}

/** A ring: the outer radius drawn upwards, the inner radius to the right. */
export function ringFigure(outer: string, inner: string, ratio: number): FigureScene {
  const items: FigureItem[] = [
    { kind: 'circle', center: [6, 6], r: 5, fill: true },
    {
      kind: 'circle',
      center: [6, 6],
      r: Math.max(1, Math.round(5 * ratio * 2) / 2),
      fill: true,
      tone: 'b',
      radius: true,
      label: inner,
    },
    { kind: 'segment', from: [6, 6], to: [6, 11], label: outer },
  ]
  return { type: 'figure', items }
}

/** A rectangle with a semicircle on top (a window, a gate); labels on the width and height. */
export function archFigure(width: string, height: string): FigureScene {
  const top = arc([5, 6], 4, 0, Math.PI, 12)
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [9, 1],
          [9, 6],
          [1, 6],
        ],
        fill: true,
        sideLabels: [width, height, null, null],
        rightAngles: [0, 1],
      },
      { kind: 'polygon', points: top, fill: true },
    ],
  }
}
