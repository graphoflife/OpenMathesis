/** "Wozu?" cards of geo.trig-right (theory.md section 11). */
import { defineUse, type FigureScene } from '@openmathesis/pack-sdk'

const U = 'geo.trig-right.use'

/** A right triangle on the ground: run, rise, slant side and the angle at the foot. */
function slopeTriangle(
  run: number,
  rise: number,
  labels: readonly [string | null, string | null, string | null, string],
): FigureScene {
  return {
    type: 'figure',
    items: [
      {
        kind: 'polygon',
        points: [
          [run, 0],
          [run, rise],
          [0, 0],
        ],
        sideLabels: [labels[1], labels[2], labels[0]],
        rightAngles: [0],
        angleLabels: [null, null, labels[3]],
      },
    ],
  }
}

export const uses = [
  defineUse({
    id: 'geo.trig-right.pass-road',
    topic: 'geo.trig-right',
    years: [10, 13],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say(`${U}.cyclist.who`),
      said: t.say(`${U}.cyclist`),
      scene: slopeTriangle(12, 1.08, ['100 m', '9 m', null, `≈ ${t.num(5.1)}°`]),
      model: {
        variable: 'p',
        label: t.say(`${U}.cyclist.slider`),
        min: 1,
        max: 15,
        step: 1,
        start: 9,
        lines: [{ label: t.say(`${U}.cyclist.rise`), expr: '10 * p', unit: 'm' }],
      },
    }),
  }),
  defineUse({
    id: 'geo.trig-right.ski-slope',
    topic: 'geo.trig-right',
    years: [10, 13],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say(`${U}.ski.who`),
      said: t.say(`${U}.ski`),
      scene: slopeTriangle(12, 4, ['900 m', '300 m', null, `≈ ${t.num(18.4)}°`]),
    }),
  }),
  defineUse({
    id: 'geo.trig-right.rafter',
    topic: 'geo.trig-right',
    years: [10, 13],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.rafter.who`),
      said: t.say(`${U}.rafter`),
      scene: slopeTriangle(10, 7, [`${t.num(4.5)} m`, null, `≈ ${t.num(5.49)} m`, '35°']),
    }),
  }),
  defineUse({
    id: 'geo.trig-right.tree',
    topic: 'geo.trig-right',
    years: [10, 13],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.tree.who`),
      said: t.say(`${U}.tree`),
      scene: slopeTriangle(12, 10.07, ['25 m', null, null, '40°']),
    }),
  }),
  defineUse({
    id: 'geo.trig-right.survey',
    topic: 'geo.trig-right',
    years: [10, 13],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say(`${U}.survey.who`),
      said: t.say(`${U}.survey`),
      scene: slopeTriangle(12, 2.55, [`≈ ${t.num(117.4)} m`, null, '120 m', '12°']),
    }),
  }),
]
