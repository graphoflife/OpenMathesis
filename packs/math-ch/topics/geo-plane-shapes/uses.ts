/** "Wozu?" cards of geo.plane-shapes (theory.md section 11). */
import { defineUse, type FigureScene, type Point } from '@openmathesis/pack-sdk'

const TOPIC = 'geo.plane-shapes'

/** A regular polygon with n corners around a centre (radius r, first corner at `start` degrees). */
function regular(n: number, cx: number, cy: number, r: number, start = 0): Point[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 * i) / n) * Math.PI) / 180
    return [
      Math.round((cx + r * Math.cos(a)) * 1000) / 1000,
      Math.round((cy + r * Math.sin(a)) * 1000) / 1000,
    ] as const
  })
}

/** Road signs by shape: triangle (danger), circle (prohibition), octagon (stop). */
const signs: FigureScene = {
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0.5],
        [4, 0.5],
        [2, 4],
      ],
    },
    { kind: 'circle', center: [7, 2], r: 2 },
    { kind: 'polygon', points: regular(8, 12, 2, 2.1, 22.5), fill: true },
  ],
}

/** A frame of 80 × 60 cm with its diagonals of 100 cm. */
const frame = (labels: boolean): FigureScene => ({
  type: 'figure',
  items: [
    {
      kind: 'polygon',
      points: [
        [0, 0],
        [8, 0],
        [8, 6],
        [0, 6],
      ],
      rightAngles: [0, 1, 2, 3],
      ...(labels ? { sideLabels: ['80 cm', '60 cm', null, null] } : {}),
    },
    { kind: 'segment', from: [0, 0], to: [8, 6], label: '100 cm', dashed: true },
    { kind: 'segment', from: [0, 6], to: [8, 0], label: '100 cm', dashed: true },
  ],
})

/** Three hexagonal tiles meeting at one corner. */
const h = Math.sqrt(3)
const tiles: FigureScene = {
  type: 'figure',
  items: [
    { kind: 'polygon', points: regular(6, 2, 2 * h, 2), fill: true },
    { kind: 'polygon', points: regular(6, 5, 3 * h, 2), tone: 'b', fill: true },
    { kind: 'polygon', points: regular(6, 5, h, 2), tone: 'c', fill: true },
  ],
}

export const uses = [
  defineUse({
    id: 'geo.plane-shapes.signs',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('geo.plane-shapes.use.signs.who'),
      said: t.say('geo.plane-shapes.use.signs.said'),
      scene: signs,
    }),
  }),
  defineUse({
    id: 'geo.plane-shapes.shelf',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.plane-shapes.use.shelf.who'),
      said: t.say('geo.plane-shapes.use.shelf.said'),
      scene: frame(false),
    }),
  }),
  defineUse({
    id: 'geo.plane-shapes.tiles',
    topic: TOPIC,
    years: [3, 6],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.plane-shapes.use.tiles.who'),
      said: t.say('geo.plane-shapes.use.tiles.said'),
      scene: tiles,
    }),
  }),
  defineUse({
    id: 'geo.plane-shapes.carcass',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('geo.plane-shapes.use.carcass.who'),
      said: t.say('geo.plane-shapes.use.carcass.said'),
      scene: frame(true),
    }),
  }),
]
