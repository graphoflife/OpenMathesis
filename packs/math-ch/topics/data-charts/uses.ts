/** "Wozu?" cards of data.charts (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { catLabels } from './common.ts'
import { BUS, linePicture, MAY_DAY } from './examples.ts'

const TOPIC = 'data.charts'
const K = 'data.charts.use'

export const uses = [
  defineUse({
    id: 'data.charts.school-trip',
    topic: TOPIC,
    years: [1, 3],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.school-trip.who`),
      said: t.say(`${K}.school-trip.said`),
      scene: {
        type: 'chart',
        kind: 'tally',
        categories: catLabels(t, ['zoo', 'lake', 'castle']),
        values: [9, 7, 6],
      },
    }),
  }),
  defineUse({
    id: 'data.charts.weather',
    topic: TOPIC,
    years: [3, 6],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say(`${K}.weather.who`),
      said: t.say(`${K}.weather.said`),
      scene: linePicture(t, MAY_DAY),
    }),
  }),
  defineUse({
    id: 'data.charts.bus',
    topic: TOPIC,
    years: [4, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${K}.bus.who`),
      said: t.say(`${K}.bus.said`),
      scene: {
        type: 'table',
        header: [t.msg('data.table.read.head.stop'), t.msg('data.table.read.head.time')],
        rows: BUS.stops.map((s, k) => [
          t.msg(`data.table.read.stop.${s}`),
          `07:${String(BUS.times[k]! - 420).padStart(2, '0')}`,
        ]),
      },
    }),
  }),
  defineUse({
    id: 'data.charts.care',
    topic: TOPIC,
    years: [5, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say(`${K}.care.who`),
      said: t.say(`${K}.care.said`),
    }),
  }),
  defineUse({
    id: 'data.charts.shop',
    topic: TOPIC,
    years: [6, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say(`${K}.shop.who`),
      said: t.say(`${K}.shop.said`),
      scene: {
        type: 'chart',
        kind: 'column',
        categories: ['mo', 'tu', 'we', 'th', 'fr', 'sa'].map((d) =>
          t.msg(`data.table.read.col.${d}`),
        ),
        values: [12, 9, 14, 11, 18, 31],
        step: 5,
        max: 35,
      },
    }),
  }),
  defineUse({
    id: 'data.charts.statistics',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'study',
    field: 'office',
    card: (t) => ({
      who: t.say(`${K}.statistics.who`),
      said: t.say(`${K}.statistics.said`),
    }),
  }),
]
