/** "Wozu?" cards of int.add-sub (theory.md section 11; values marked *(check)* there are left out). */
import { E } from '@openmathesis/core'
import { defineUse, type Said, type Toolkit } from '@openmathesis/pack-sdk'

const TOPIC = 'int.add-sub'

/** a − (−b) = r, a − b = r or a + b = r with the bracket rules of the topic. */
function diffEq(a: number, b: number, r: number) {
  return E.eq(E.add(E.num(a), E.neg(b < 0 ? E.group(E.num(b)) : E.num(b))), E.num(r))
}

/** A decimal in metres with two places, as text and speech. */
function metres(t: Toolkit, v: number): Said {
  return { text: t.num(v, { minFractionDigits: 2 }), spoken: t.speak(v) }
}

export const uses = [
  defineUse({
    id: 'int.add-sub.weather',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => ({
      who: t.say('int.add-sub.use.weather.who'),
      said: t.say('int.add-sub.use.weather.said', {
        a: -15,
        b: -2,
        eq: diffEq(-2, -15, 13),
        d: 13,
      }),
      scene: {
        type: 'number-line',
        min: -20,
        max: 5,
        tick: 1,
        labelEvery: 5,
        marks: [
          { at: -15, tone: 'a' },
          { at: -2, tone: 'c' },
        ],
        jumps: [{ from: -15, to: -2, label: '+13' }],
      },
      model: {
        variable: 'm',
        label: t.say('int.add-sub.use.weather.slider'),
        min: -20,
        max: -2,
        step: 1,
        start: -15,
        lines: [
          { label: t.say('int.add-sub.use.weather.line', { b: -2 }), expr: '-2 - m', unit: '°C' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'int.add-sub.time-zones',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('int.add-sub.use.time.who'),
      said: t.say('int.add-sub.use.time.said', { eq: diffEq(1, -5, 6) }),
      model: {
        variable: 'z',
        label: t.say('int.add-sub.use.time.slider'),
        min: -10,
        max: 1,
        step: 1,
        start: -5,
        lines: [{ label: t.say('int.add-sub.use.time.line'), expr: '1 - z', unit: 'h' }],
      },
    }),
  }),
  defineUse({
    id: 'int.add-sub.bank-account',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'office',
    card: (t) => ({
      who: t.say('int.add-sub.use.account.who'),
      said: t.say('int.add-sub.use.account.said', {
        eq1: E.eq(E.add(E.num(2400), E.neg(E.num(3100))), E.num(-700)),
        eq2: E.eq(E.add(E.num(-700), E.num(1500)), E.num(800)),
      }),
      model: {
        variable: 'r',
        label: t.say('int.add-sub.use.account.slider'),
        min: 0,
        max: 5000,
        step: 100,
        start: 3100,
        lines: [
          {
            label: t.say('int.add-sub.use.account.line'),
            expr: '2400 - r',
            unit: t.unit('fr').text,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'int.add-sub.cold-room',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('int.add-sub.use.cold.who'),
      said: t.say('int.add-sub.use.cold.said', { a: 4, b: -18, eq: diffEq(4, -18, 22), d: 22 }),
      model: {
        variable: 'f',
        label: t.say('int.add-sub.use.cold.slider'),
        min: -30,
        max: -10,
        step: 1,
        start: -18,
        lines: [{ label: t.say('int.add-sub.use.cold.line'), expr: '4 - f', unit: '°C' }],
      },
    }),
  }),
  defineUse({
    id: 'int.add-sub.building-plan',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('int.add-sub.use.plan.who'),
      said: t.say('int.add-sub.use.plan.said', {
        cellar: metres(t, -2.8),
        roof: metres(t, 9.45),
        eq: diffEq(945, -280, 1225),
        h: metres(t, 12.25),
      }),
    }),
  }),
]
