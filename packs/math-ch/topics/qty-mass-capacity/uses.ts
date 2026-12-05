/** "Wozu?" cards of qty.mass-capacity (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { BASE, unitTable } from './quantity.ts'

export const uses = [
  defineUse({
    id: 'qty.mass-capacity.baking',
    topic: 'qty.mass-capacity',
    years: [3, 5],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('qty.mass-capacity.use.baking.who'),
      said: t.say('qty.mass-capacity.use.baking'),
      model: {
        variable: 'n',
        label: t.say('qty.mass-capacity.use.baking.slider'),
        min: 1,
        max: 4,
        step: 1,
        start: 1,
        lines: [
          { label: t.say('qty.mass-capacity.use.baking.flour'), expr: '500 * n', unit: 'g' },
          { label: t.say('qty.mass-capacity.use.baking.milk'), expr: '3 * n', unit: 'dl' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.mass-capacity.school-trip',
    topic: 'qty.mass-capacity',
    years: [5, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.mass-capacity.use.trip.who'),
      said: t.say('qty.mass-capacity.use.trip'),
      scene: unitTable(t, 'kg', 'g', 2050 * BASE.g)!,
    }),
  }),
  defineUse({
    id: 'qty.mass-capacity.cook',
    topic: 'qty.mass-capacity',
    years: [4, 6],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('qty.mass-capacity.use.cook.who'),
      said: t.say('qty.mass-capacity.use.cook'),
      model: {
        variable: 'n',
        label: t.say('qty.mass-capacity.use.cook.slider'),
        min: 10,
        max: 60,
        step: 10,
        start: 30,
        lines: [
          { label: t.say('qty.mass-capacity.use.cook.dl'), expr: '4 * n / 10', unit: 'dl' },
          { label: t.say('qty.mass-capacity.use.cook.l'), expr: '4 * n / 100', unit: 'l' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.mass-capacity.pharmacy',
    topic: 'qty.mass-capacity',
    years: [4, 6],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('qty.mass-capacity.use.pharmacy.who'),
      said: t.say('qty.mass-capacity.use.pharmacy'),
    }),
  }),
]
