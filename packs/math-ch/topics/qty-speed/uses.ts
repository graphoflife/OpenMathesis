/** "Wozu?" cards of qty.speed (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { qty, time, unitText } from './common.ts'

export const uses = [
  defineUse({
    id: 'qty.speed.badi',
    topic: 'qty.speed',
    years: [7, 8],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.speed.use.everyday'),
      said: t.say('qty.speed.use.badi', {
        s: qty(t, 'km', 12),
        v: qty(t, 'kmh', 16),
        t: time(t, 45),
      }),
      model: {
        variable: 'v',
        label: t.say('qty.speed.use.badi.slider'),
        min: 10,
        max: 24,
        step: 2,
        start: 16,
        lines: [
          {
            label: t.say('qty.speed.use.badi.time'),
            expr: '12 * 60 / v',
            unit: unitText(t, 'min'),
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.speed.hike',
    topic: 'qty.speed',
    years: [7, 9],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('qty.speed.use.everyday'),
      said: t.say('qty.speed.use.hike', {
        s: qty(t, 'km', 10),
        v: qty(t, 'kmh', 4),
        t: time(t, 150),
      }),
      model: {
        variable: 'k',
        label: t.say('qty.speed.use.hike.slider'),
        min: 2,
        max: 20,
        step: 1,
        start: 10,
        lines: [
          {
            label: t.say('qty.speed.use.hike.time'),
            expr: 'k * 60 / 4',
            unit: unitText(t, 'min'),
            digits: 0,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.speed.train-driver',
    topic: 'qty.speed',
    years: [7, 9],
    perspective: 'trade',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.speed.use.train.who'),
      said: t.say('qty.speed.use.train', {
        s: qty(t, 'km', 30),
        v: qty(t, 'kmh', 120),
        t: time(t, 15),
      }),
      scene: {
        type: 'double-line',
        marks: [
          { at: 0, top: '0', bottom: '0' },
          { at: 0.25, top: t.num(30), bottom: time(t, 15).text, tone: 'a' },
          { at: 1, top: t.num(120), bottom: time(t, 60).text, tone: 'b' },
        ],
        topUnit: unitText(t, 'km'),
      },
    }),
  }),
  defineUse({
    id: 'qty.speed.truck',
    topic: 'qty.speed',
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('qty.speed.use.truck.who'),
      said: t.say('qty.speed.use.truck', {
        s: qty(t, 'km', 360),
        v: qty(t, 'kmh', 60),
        t: time(t, 360),
      }),
      model: {
        variable: 'v',
        label: t.say('qty.speed.use.truck.slider'),
        min: 40,
        max: 80,
        step: 5,
        start: 60,
        lines: [
          {
            label: t.say('qty.speed.use.truck.time'),
            expr: '360 / v',
            unit: unitText(t, 'h'),
            digits: 1,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.speed.wind',
    topic: 'qty.speed',
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('qty.speed.use.wind.who'),
      said: t.say('qty.speed.use.wind', { ms: qty(t, 'ms', 25), kmh: qty(t, 'kmh', 90) }),
      model: {
        variable: 'w',
        label: t.say('qty.speed.use.wind.slider'),
        min: 5,
        max: 40,
        step: 5,
        start: 25,
        lines: [
          { label: t.say('qty.speed.use.wind.kmh'), expr: '3.6 * w', unit: unitText(t, 'kmh') },
        ],
      },
    }),
  }),
]
