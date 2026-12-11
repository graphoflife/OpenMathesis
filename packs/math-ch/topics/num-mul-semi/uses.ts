/** "Wozu?" cards of num.mul-semi (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { chain, product, rectangleScene, times } from './shared.ts'

const U = 'num.mul-semi.use'
const TOPIC = 'num.mul-semi'

export const uses = [
  defineUse({
    id: 'num.mul-semi.school-trip',
    topic: TOPIC,
    years: [4, 5],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.trip.who`),
      said: t.say(`${U}.trip.said`, { ...moneyArgs(t, [4500]), eq: product(23, 45) }),
      model: {
        variable: 'k',
        label: t.say(`${U}.trip.children`),
        min: 15,
        max: 28,
        step: 1,
        start: 23,
        lines: [
          { label: t.say(`${U}.trip.cost`), expr: 'k * 45', unit: t.unit('fr').text, digits: 0 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'num.mul-semi.baker',
    topic: TOPIC,
    years: [5, 7],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.baker.who`),
      said: t.say(`${U}.baker.said`, { eq: product(12, 24) }),
      model: {
        variable: 'b',
        label: t.say(`${U}.baker.trays`),
        min: 6,
        max: 20,
        step: 1,
        start: 12,
        lines: [{ label: t.say(`${U}.baker.croissants`), expr: 'b * 24', digits: 0 }],
      },
    }),
  }),
  defineUse({
    id: 'num.mul-semi.tiler',
    topic: TOPIC,
    years: [5, 7],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.tiler.who`),
      said: t.say(`${U}.tiler.said`, { eq: product(15, 24) }),
      scene: rectangleScene(t, 15, 24),
    }),
  }),
  defineUse({
    id: 'num.mul-semi.gardener',
    topic: TOPIC,
    years: [5, 7],
    perspective: 'trade',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${U}.gardener.who`),
      said: t.say(`${U}.gardener.said`, {
        chain: chain(t, [times(16, 25), times(8, 50), times(4, 100), E.num(400)]),
      }),
    }),
  }),
  defineUse({
    id: 'num.mul-semi.retail',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${U}.retail.who`),
      said: t.say(`${U}.retail.said`, { eq: product(36, 6) }),
    }),
  }),
]
