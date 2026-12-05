/** "Wozu?" cards of geo.pythagoras (theory.md section 11). */
import { defineUse, type FigureScene, type Toolkit } from '@openmathesis/pack-sdk'

/** A rectangle w × h (drawn as W × H) with its diagonal; labels as given. */
function rectWithDiagonal(
  W: number,
  H: number,
  labels: readonly [string, string, string],
): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        sideLabels: [labels[0], labels[1], null, null],
        rightAngles: [0, 1, 2, 3],
      },
      { kind: 'segment', from: [0, 0], to: [W, H], label: labels[2], tone: 'a' },
    ],
  }
}

const cm = (t: Toolkit, x: number) => `${t.num(x)} cm`

export const uses = [
  defineUse({
    id: 'geo.pythagoras.tv',
    topic: 'geo.pythagoras',
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.pythagoras.use.everyday'),
      said: t.say('geo.pythagoras.use.tv'),
      scene: rectWithDiagonal(12, 6.75, [cm(t, 120), cm(t, 67.5), `≈ ${cm(t, 137.7)}`]),
    }),
  }),
  defineUse({
    id: 'geo.pythagoras.field',
    topic: 'geo.pythagoras',
    years: [8, 9],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('geo.pythagoras.use.everyday'),
      said: t.say('geo.pythagoras.use.field'),
      scene: rectWithDiagonal(8, 6, ['80 m', '60 m', '100 m']),
    }),
  }),
  defineUse({
    id: 'geo.pythagoras.rafter',
    topic: 'geo.pythagoras',
    years: [8, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say('geo.pythagoras.use.rafter.who'),
      said: t.say('geo.pythagoras.use.rafter'),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [8, 0],
              [8, 6],
            ],
            sideLabels: ['4 m', '3 m', '5 m'],
            rightAngles: [1],
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.pythagoras.mason',
    topic: 'geo.pythagoras',
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.pythagoras.use.mason.who'),
      said: t.say('geo.pythagoras.use.mason'),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [8, 0],
              [0, 6],
            ],
            sideLabels: ['4 m', '5 m', '3 m'],
            rightAngles: [0],
          },
        ],
      },
      model: {
        variable: 'k',
        label: t.say('geo.pythagoras.use.mason.slider'),
        min: 1,
        max: 5,
        step: 0.5,
        start: 1,
        lines: [
          { label: t.say('geo.pythagoras.use.mason.side1'), expr: '3 * k', unit: 'm' },
          { label: t.say('geo.pythagoras.use.mason.side2'), expr: '4 * k', unit: 'm' },
          { label: t.say('geo.pythagoras.use.mason.diag'), expr: '5 * k', unit: 'm' },
        ],
      },
    }),
  }),
]
