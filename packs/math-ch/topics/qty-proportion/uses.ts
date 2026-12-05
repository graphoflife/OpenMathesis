/** "Wozu?" cards of qty.proportion (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { money } from './shared.ts'

export const uses = [
  defineUse({
    id: 'qty.proportion.market',
    topic: 'qty.proportion',
    years: [5, 6],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('qty.proportion.use.everyday'),
      said: t.say('qty.proportion.use.market', { k: money(t, 360), p: money(t, 540) }),
      model: {
        variable: 'm',
        label: t.say('qty.proportion.use.market.slider'),
        min: 0.5,
        max: 5,
        step: 0.5,
        start: 1.5,
        lines: [
          {
            label: t.say('qty.proportion.use.market.price'),
            expr: '3.6 * m',
            unit: t.msg('qty.prop.unit.fr'),
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.proportion.hike',
    topic: 'qty.proportion',
    years: [6, 8],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('qty.proportion.use.everyday'),
      said: t.say('qty.proportion.use.hike', {
        s: t.say('qty.scale.ratio', { n: 25000 }),
        a: 18,
        km: 4.5,
      }),
      model: {
        variable: 'c',
        label: t.say('qty.proportion.use.hike.slider'),
        min: 1,
        max: 40,
        step: 1,
        start: 18,
        lines: [{ label: t.say('qty.proportion.use.hike.km'), expr: 'c / 4', unit: 'km' }],
      },
    }),
  }),
  defineUse({
    id: 'qty.proportion.kitchen',
    topic: 'qty.proportion',
    years: [6, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('qty.proportion.use.kitchen.who'),
      said: t.say('qty.proportion.use.kitchen', { a: 300, b: 3750 }),
      model: {
        variable: 'p',
        label: t.say('qty.proportion.use.kitchen.slider'),
        min: 2,
        max: 100,
        step: 2,
        start: 50,
        lines: [
          {
            label: t.say('qty.proportion.use.kitchen.flour'),
            expr: '75 * p',
            unit: t.msg('qty.prop.unit.g'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'qty.proportion.plan',
    topic: 'qty.proportion',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('qty.proportion.use.plan.who'),
      said: t.say('qty.proportion.use.plan', {
        s: t.say('qty.scale.ratio', { n: 50 }),
        a: 9,
        m: 4.5,
      }),
      model: {
        variable: 'l',
        label: t.say('qty.proportion.use.plan.slider'),
        min: 1,
        max: 30,
        step: 1,
        start: 9,
        lines: [{ label: t.say('qty.proportion.use.plan.real'), expr: 'l / 2', unit: 'm' }],
      },
    }),
  }),
  defineUse({
    id: 'qty.proportion.hay',
    topic: 'qty.proportion',
    years: [8, 9],
    perspective: 'trade',
    field: 'farming',
    card: (t) => ({
      who: t.say('qty.proportion.use.hay.who'),
      said: t.say('qty.proportion.use.hay'),
      model: {
        variable: 'k',
        label: t.say('qty.proportion.use.hay.slider'),
        min: 6,
        max: 30,
        step: 1,
        start: 15,
        lines: [{ label: t.say('qty.proportion.use.hay.days'), expr: '360 / k', digits: 1 }],
      },
    }),
  }),
]
