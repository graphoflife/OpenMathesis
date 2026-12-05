/**
 * "Wozu?" cards of num.written-mul-div (theory.md section 11). At work a
 * calculator or a spreadsheet does products and quotients of this size; the
 * cards say so and show the estimate that catches a typing error.
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { n } from '../num-round-estimate/shared.ts'
import { withRest } from './div.ts'
import { divScene } from './long.ts'

const U = 'num.written-mul-div.use'
const TOPIC = 'num.written-mul-div'

const mul = (a: number, b: number) => E.mul(n(a), n(b))
const div = (a: number, b: number) => E.divide(n(a), n(b))

export const uses = [
  defineUse({
    id: 'num.written-mul-div.instalments',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.instalments.who`),
      said: t.say(`${U}.instalments.said`, {
        eq: E.eq(div(1476, 12), n(123)),
        check: E.eq(mul(123, 12), n(1476)),
      }),
    }),
  }),
  defineUse({
    id: 'num.written-mul-div.bus',
    topic: TOPIC,
    years: [5, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say(`${U}.bus.who`),
      said: t.say(`${U}.bus.said`, { eq: E.eq(div(1080, 24), n(45)) }),
      scene: divScene(1080, 24, 2),
    }),
  }),
  defineUse({
    id: 'num.written-mul-div.licence',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say(`${U}.licence.who`),
      said: t.say(`${U}.licence.said`, {
        eq: E.eq(div(4260, 12), n(355)),
        est: E.eq(div(3600, 12), n(300)),
      }),
    }),
  }),
  defineUse({
    id: 'num.written-mul-div.cable',
    topic: TOPIC,
    years: [6, 8],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say(`${U}.cable.who`),
      said: t.say(`${U}.cable.said`, { eq: withRest(t, 500, 24) }),
    }),
  }),
  defineUse({
    id: 'num.written-mul-div.rafters',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'wood-metal',
    card: (t) => ({
      who: t.say(`${U}.rafters.who`),
      said: t.say(`${U}.rafters.said`, { eq: E.eq(mul(24, 4350), n(104400)) }),
      model: {
        variable: 'k',
        label: t.say(`${U}.rafters.count`),
        min: 10,
        max: 40,
        step: 1,
        start: 24,
        lines: [
          { label: t.say(`${U}.rafters.total`), expr: '4350 * k', unit: 'mm', digits: 0 },
          { label: t.say(`${U}.rafters.metres`), expr: '4350 * k / 1000', unit: 'm', digits: 1 },
        ],
      },
    }),
  }),
]
