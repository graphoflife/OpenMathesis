/**
 * "Wozu?" cards of stoch.combinatorics (theory.md section 11). The lottery card uses only the
 * mathematics of "6 out of 42"; the Swiss Lotto rules are marked (check) in the note and are not
 * stated.
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { binomSaid } from './count.ts'

const U = 'stoch.combinatorics.use'
const TOPIC = 'stoch.combinatorics'

export const uses = [
  defineUse({
    id: 'stoch.combinatorics.pin',
    topic: TOPIC,
    years: [10, 11],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say(`${U}.pin.who`),
      said: t.say(`${U}.pin.said`, { eq: E.eq(E.pow(E.num(10), 6), E.num(1000000)) }),
      model: {
        variable: 'k',
        label: t.say(`${U}.pin.digits`),
        min: 4,
        max: 8,
        step: 1,
        start: 6,
        lines: [{ label: t.say(`${U}.pin.codes`), expr: '10^k' }],
      },
    }),
  }),
  defineUse({
    id: 'stoch.combinatorics.lotto',
    topic: TOPIC,
    years: [11, 12],
    perspective: 'everyday',
    field: 'money',
    card: (t) => ({
      who: t.say(`${U}.lotto.who`),
      said: t.say(`${U}.lotto.said`, { b: binomSaid(t, 42, 6), total: 5245786 }),
    }),
  }),
  defineUse({
    id: 'stoch.combinatorics.menu',
    topic: TOPIC,
    years: [10, 11],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say(`${U}.menu.who`),
      said: t.say(`${U}.menu.said`, { eq: E.eq(E.mul(E.num(4), E.num(5), E.num(3)), E.num(60)) }),
    }),
  }),
  defineUse({
    id: 'stoch.combinatorics.password',
    topic: TOPIC,
    years: [11, 12],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say(`${U}.password.who`),
      said: t.say(`${U}.password.said`, { pow: E.pow(E.num(62), 8) }),
      model: {
        variable: 'l',
        label: t.say(`${U}.password.length`),
        min: 4,
        max: 8,
        step: 1,
        start: 6,
        lines: [{ label: t.say(`${U}.password.count`), expr: '62^l' }],
      },
    }),
  }),
  defineUse({
    id: 'stoch.combinatorics.dna',
    topic: TOPIC,
    years: [11, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say(`${U}.dna.who`),
      said: t.say(`${U}.dna.said`, { eq: E.eq(E.pow(E.num(4), 10), E.num(1048576)) }),
      model: {
        variable: 'n',
        label: t.say(`${U}.dna.length`),
        min: 1,
        max: 12,
        step: 1,
        start: 10,
        lines: [{ label: t.say(`${U}.dna.count`), expr: '4^n' }],
      },
    }),
  }),
]
