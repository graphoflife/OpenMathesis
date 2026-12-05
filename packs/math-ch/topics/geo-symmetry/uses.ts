/** "Wozu?" cards of geo.symmetry (theory.md section 11). */
import { defineUse, type FigureScene } from '@openmathesis/pack-sdk'

const U = 'geo.symmetry.use'
const TOPIC = 'geo.symmetry'

/** Half a pattern on the fold, and the whole piece unfolded. */
const FOLD: FigureScene = {
  type: 'figure',
  grid: { width: 10, height: 6 },
  items: [
    {
      kind: 'polygon',
      points: [
        [5, 0],
        [8, 0],
        [9, 4],
        [7, 6],
        [5, 6],
        [3, 6],
        [1, 4],
        [2, 0],
      ],
      fill: true,
    },
    { kind: 'axis', from: [5, 0], to: [5, 6] },
  ],
}

export const uses = [
  defineUse({
    id: 'geo.symmetry.cutout',
    topic: TOPIC,
    years: [2, 4],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({ who: t.say(`${U}.cutout.who`), said: t.say(`${U}.cutout.said`) }),
  }),
  defineUse({
    id: 'geo.symmetry.tailor',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({ who: t.say(`${U}.tailor.who`), said: t.say(`${U}.tailor.said`), scene: FOLD }),
  }),
  defineUse({
    id: 'geo.symmetry.print',
    topic: TOPIC,
    years: [4, 5],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({ who: t.say(`${U}.print.who`), said: t.say(`${U}.print.said`) }),
  }),
  defineUse({
    id: 'geo.symmetry.later',
    topic: TOPIC,
    years: [4, 5],
    perspective: 'study',
    field: 'science',
    card: (t) => ({ who: t.say(`${U}.later.who`), said: t.say(`${U}.later.said`) }),
  }),
]
