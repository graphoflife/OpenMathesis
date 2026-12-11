/**
 * "Wozu?" cards of num.add-sub-1000 (theory.md section 11). The hike is left
 * out until its altitudes are checked; the recipe and the cable drum give
 * their numbers as examples only.
 */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { rechenstrich } from '../num-add-sub-100/generators.ts'

const TOPIC = 'num.add-sub-1000'

export const uses = [
  defineUse({
    id: 'num.add-sub-1000.bike',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.add-sub-1000.use.bike.who'),
      said: t.say('num.add-sub-1000.use.bike.said', {
        eq: E.eq(E.add(E.num(450), E.num(70)), E.num(520)),
      }),
      scene: rechenstrich([
        [450, 500],
        [500, 520],
      ]),
    }),
  }),
  defineUse({
    id: 'num.add-sub-1000.camp',
    topic: TOPIC,
    years: [3, 4],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say('num.add-sub-1000.use.camp.who'),
      said: t.say('num.add-sub-1000.use.camp.said', {
        ...moneyArgs(t, [27500, 36800]),
        eq: E.eq(E.add(E.num(368), E.num(275)), E.num(643)),
      }),
      scene: rechenstrich([
        [368, 568],
        [568, 638],
        [638, 643],
      ]),
    }),
  }),
  defineUse({
    id: 'num.add-sub-1000.baker',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('num.add-sub-1000.use.baker.who'),
      said: t.say('num.add-sub-1000.use.baker.said', {
        eq: E.eq(E.add(E.num(500), E.num(250), E.num(225)), E.num(975)),
      }),
    }),
  }),
  defineUse({
    id: 'num.add-sub-1000.warehouse',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('num.add-sub-1000.use.warehouse.who'),
      said: t.say('num.add-sub-1000.use.warehouse.said', {
        first: E.eq(E.sub(E.num(640), E.num(275)), E.num(365)),
        second: E.eq(E.add(E.num(365), E.num(200)), E.num(565)),
      }),
      scene: rechenstrich([
        [640, 365],
        [365, 565],
      ]),
    }),
  }),
  defineUse({
    id: 'num.add-sub-1000.electrician',
    topic: TOPIC,
    years: [4, 4],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('num.add-sub-1000.use.electrician.who'),
      said: t.say('num.add-sub-1000.use.electrician.said', {
        eq: E.eq(E.sub(E.sub(E.num(500), E.num(230)), E.num(140)), E.num(130)),
      }),
      scene: rechenstrich([
        [500, 270],
        [270, 130],
      ]),
    }),
  }),
]
