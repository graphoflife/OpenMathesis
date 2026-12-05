/** "Wozu?" cards of geo.solids (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const U = 'geo.solids.use'
const TOPIC = 'geo.solids'

export const uses = [
  defineUse({
    id: 'geo.solids.dice',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'games',
    card: (t) => ({
      who: t.say(`${U}.dice.who`),
      said: t.say(`${U}.dice.said`),
      scene: { type: 'solid', kind: 'cube', net: true },
    }),
  }),
  defineUse({
    id: 'geo.solids.pallet',
    topic: TOPIC,
    years: [3, 5],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${U}.pallet.who`),
      said: t.say(`${U}.pallet.said`, {
        eq: E.eq(E.mul(E.num(12), E.num(5)), E.num(60)),
      }),
      scene: {
        type: 'cubes',
        heights: [
          [5, 5, 5, 5],
          [5, 5, 5, 5],
          [5, 5, 5, 5],
        ],
      },
      model: {
        variable: 'n',
        label: t.say(`${U}.pallet.layers`),
        min: 1,
        max: 8,
        step: 1,
        start: 5,
        lines: [{ label: t.say(`${U}.pallet.boxes`), expr: '12 * n' }],
      },
    }),
  }),
  defineUse({
    id: 'geo.solids.packaging',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say(`${U}.packaging.who`),
      said: t.say(`${U}.packaging.said`),
      scene: { type: 'solid', kind: 'cuboid', net: true },
    }),
  }),
  defineUse({
    id: 'geo.solids.wall',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.wall.who`),
      said: t.say(`${U}.wall.said`, { eq: E.eq(E.mul(E.num(12), E.num(8)), E.num(96)) }),
    }),
  }),
]
