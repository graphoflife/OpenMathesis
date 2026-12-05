/** "Wozu?" cards of num.times-tables (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const n = (v: number) => E.num(v)
const times = (a: number, b: number) => E.mul(n(a), n(b))
const U = 'num.times-tables.use'
const TOPIC = 'num.times-tables'

export const uses = [
  defineUse({
    id: 'num.times-tables.eggs',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.eggs.who`),
      said: t.say(`${U}.eggs.said`, { eq: E.eq(times(4, 6), n(24)) }),
      scene: { type: 'equal-groups', groups: 4, each: 6 },
      model: {
        variable: 'n',
        label: t.say(`${U}.eggs.boxes`),
        min: 1,
        max: 10,
        step: 1,
        start: 4,
        lines: [{ label: t.say(`${U}.eggs.eggs`), expr: '6 * n' }],
      },
    }),
  }),
  defineUse({
    id: 'num.times-tables.party',
    topic: TOPIC,
    years: [2, 3],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.party.who`),
      said: t.say(`${U}.party.said`, { eq: E.eq(E.divide(n(24), n(6)), n(4)) }),
      scene: { type: 'equal-groups', groups: 6, each: 4 },
    }),
  }),
  defineUse({
    id: 'num.times-tables.tiles',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.tiles.who`),
      said: t.say(`${U}.tiles.said`, { eq: E.eq(times(7, 8), n(56)) }),
      scene: { type: 'dot-field', rows: 7, cols: 8, squares: true },
      model: {
        variable: 'r',
        label: t.say(`${U}.tiles.rows`),
        min: 1,
        max: 12,
        step: 1,
        start: 7,
        lines: [{ label: t.say(`${U}.tiles.tiles`), expr: '8 * r' }],
      },
    }),
  }),
  defineUse({
    id: 'num.times-tables.gardener',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say(`${U}.gardener.who`),
      said: t.say(`${U}.gardener.said`, { eq: E.eq(times(6, 9), n(54)) }),
      scene: { type: 'dot-field', rows: 6, cols: 9 },
    }),
  }),
  defineUse({
    id: 'num.times-tables.cook',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.cook.who`),
      said: t.say(`${U}.cook.said`, { eq: E.eq(E.divide(n(48), n(6)), n(8)) }),
      scene: { type: 'equal-groups', groups: 6, each: 8 },
    }),
  }),
]
