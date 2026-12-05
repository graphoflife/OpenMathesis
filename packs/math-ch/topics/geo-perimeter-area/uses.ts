/** "Wozu?" cards of geo.perimeter-area (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { lab, rectScene } from './generators.ts'

const U = 'geo.perimeter-area.use'

export const uses = [
  defineUse({
    id: 'geo.perimeter-area.garden-bed',
    topic: 'geo.perimeter-area',
    years: [3, 5],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.garden.who`),
      said: t.say(`${U}.garden`),
      scene: rectScene(6, 4, lab(t, 6, 'm'), lab(t, 4, 'm')),
      model: {
        variable: 'l',
        label: t.say(`${U}.garden.slider`),
        min: 2,
        max: 12,
        step: 1,
        start: 6,
        lines: [
          { label: t.say(`${U}.garden.fence`), expr: '2 * l + 8', unit: 'm' },
          { label: t.say(`${U}.garden.area`), expr: '4 * l', unit: 'm²' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.perimeter-area.parquet',
    topic: 'geo.perimeter-area',
    years: [4, 6],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.parquet.who`),
      said: t.say(`${U}.parquet`),
      scene: rectScene(5, 4, lab(t, 5, 'm'), lab(t, 4, 'm')),
      model: {
        variable: 'l',
        label: t.say(`${U}.parquet.slider`),
        min: 3,
        max: 10,
        step: 1,
        start: 5,
        lines: [{ label: t.say(`${U}.parquet.area`), expr: '4 * l', unit: 'm²' }],
      },
    }),
  }),
  defineUse({
    id: 'geo.perimeter-area.paint',
    topic: 'geo.perimeter-area',
    years: [5, 7],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.paint.who`),
      said: t.say(`${U}.paint`),
    }),
  }),
  defineUse({
    id: 'geo.perimeter-area.lawn',
    topic: 'geo.perimeter-area',
    years: [5, 7],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.lawn.who`),
      said: t.say(`${U}.lawn`),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [12, 0],
              [12, 5],
              [8, 5],
              [8, 8],
              [0, 8],
            ],
            fill: true,
            sideLabels: [
              lab(t, 12, 'm'),
              lab(t, 5, 'm'),
              lab(t, 4, 'm'),
              lab(t, 3, 'm'),
              lab(t, 8, 'm'),
              lab(t, 8, 'm'),
            ],
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.perimeter-area.gable',
    topic: 'geo.perimeter-area',
    years: [6, 7],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.gable.who`),
      said: t.say(`${U}.gable`),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [9, 0],
              [4.5, 4],
            ],
            fill: true,
            sideLabels: [lab(t, 9, 'm'), null, null],
          },
          { kind: 'segment', from: [4.5, 4], to: [4.5, 0], dashed: true, label: lab(t, 4, 'm') },
          { kind: 'angle', vertex: [4.5, 0], from: [9, 0], to: [4.5, 4], right: true },
        ],
      },
      model: {
        variable: 'h',
        label: t.say(`${U}.gable.slider`),
        min: 2,
        max: 8,
        step: 0.5,
        start: 4,
        lines: [{ label: t.say(`${U}.gable.area`), expr: '9 * h / 2', unit: 'm²', digits: 2 }],
      },
    }),
  }),
]
