/** "Wozu?" cards of qty.time (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { clock, time } from './common.ts'
import { timeLine } from './duration.ts'

const TOPIC = 'qty.time'

export const uses = [
  defineUse({
    id: 'qty.time.school',
    topic: TOPIC,
    years: [1, 2],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('qty.time.use.school.who'),
      said: t.say('qty.time.use.school.said'),
      scene: clock(7, 15),
    }),
  }),
  defineUse({
    id: 'qty.time.station',
    topic: TOPIC,
    years: [2, 4],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.time.use.station.who'),
      said: t.say('qty.time.use.station.said', {
        start: time(t, 14, 52),
        end: time(t, 15, 31),
      }),
      scene: timeLine(t, 14 * 60 + 52, 39),
    }),
  }),
  defineUse({
    id: 'qty.time.match',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('qty.time.use.match.who'),
      said: t.say('qty.time.use.match.said', {
        start: time(t, 17, 30),
        end: time(t, 19, 15),
      }),
      scene: clock(19, 15, { digital: true }),
    }),
  }),
  defineUse({
    id: 'qty.time.kita',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('qty.time.use.kita.who'),
      said: t.say('qty.time.use.kita.said', {
        start: time(t, 13, 0),
        end: time(t, 14, 30),
        snack: time(t, 15, 15),
      }),
      scene: timeLine(t, 13 * 60, 90),
    }),
  }),
  defineUse({
    id: 'qty.time.hairdresser',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'beauty',
    card: (t) => ({
      who: t.say('qty.time.use.hairdresser.who'),
      said: t.say('qty.time.use.hairdresser.said', {
        start: time(t, 8, 0),
        end: time(t, 12, 0),
      }),
      model: {
        variable: 'n',
        label: t.say('qty.time.use.hairdresser.count'),
        min: 0,
        max: 8,
        step: 1,
        start: 4,
        lines: [
          { label: t.say('qty.time.use.hairdresser.booked'), expr: '30 * n', unit: 'min' },
          { label: t.say('qty.time.use.hairdresser.free'), expr: '240 - 30 * n', unit: 'min' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.time.care',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('qty.time.use.care.who'),
      said: t.say('qty.time.use.care.said', {
        first: time(t, 6, 0),
        second: time(t, 14, 0),
        third: time(t, 22, 0),
      }),
      scene: clock(14, 0, { digital: true }),
    }),
  }),
]
