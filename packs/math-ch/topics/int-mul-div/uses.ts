/**
 * "Wozu?" cards of int.mul-div (theory.md section 11). The temperatures of the week and the
 * cooling rate are marked *(check)* there, so they are given as examples; the mountain guide row
 * (air cooling with height) is left out.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineUse, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { productExpr, quotientExpr } from './generators.ts'

const TOPIC = 'int.mul-div'

const WEEK = [-12, -8, -5, -3, 0, 2, -2]

function numberList(t: Toolkit, nums: readonly number[]): Said {
  return {
    text: nums.map((n) => t.num(n)).join(', '),
    spoken: nums.map((n) => t.speak(n)).join(', '),
  }
}

const mathSaid = (t: Toolkit, e: Expr): Said => ({ text: t.math(e), spoken: t.speak(e) })

/** −3(x − 2) and −3x + 6. */
const BRACKET = E.mul(E.num(-3), E.group(E.add(E.v('x'), E.neg(E.num(2)))))
const EXPANDED = E.add(E.mul(E.num(-3), E.v('x')), E.num(6))

export const uses = [
  defineUse({
    id: 'int.mul-div.mean-temperature',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'everyday',
    field: 'nature',
    card: (t) => {
      const sum = WEEK.reduce((s, n) => s + n, 0)
      return {
        who: t.say('int.mul-div.use.week.who'),
        said: t.say('int.mul-div.use.week.said', {
          list: numberList(t, WEEK),
          sum,
          eq: E.eq(quotientExpr(sum, WEEK.length), E.num(sum / WEEK.length)),
        }),
        scene: {
          type: 'number-line',
          min: -15,
          max: 5,
          tick: 1,
          labelEvery: 5,
          marks: [
            ...WEEK.map((at) => ({ at, tone: 'a' as const })),
            { at: sum / WEEK.length, tone: 'c' as const },
          ],
        },
      }
    },
  }),
  defineUse({
    id: 'int.mul-div.cold-room',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('int.mul-div.use.cold.who'),
      said: t.say('int.mul-div.use.cold.said', {
        a: 6,
        rate: 3,
        h: 4,
        eq1: E.eq(E.add(E.num(6), productExpr([4, -3])), E.num(-6)),
        target: -18,
        eq2: E.eq(
          E.divide(E.group(E.add(E.num(-18), E.neg(E.num(6)))), E.group(E.num(-3))),
          E.num(8),
        ),
      }),
      model: {
        variable: 'h',
        label: t.say('int.mul-div.use.cold.slider'),
        min: 0,
        max: 8,
        step: 1,
        start: 4,
        lines: [{ label: t.say('int.mul-div.use.cold.line'), expr: '6 - 3*h', unit: '°C' }],
      },
    }),
  }),
  defineUse({
    id: 'int.mul-div.stock',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'retail',
    card: (t) => ({
      who: t.say('int.mul-div.use.stock.who'),
      said: t.say('int.mul-div.use.stock.said', {
        c: -24,
        d: 5,
        eq: E.eq(productExpr([5, -24]), E.num(-120)),
      }),
      model: {
        variable: 'd',
        label: t.say('int.mul-div.use.stock.slider'),
        min: 1,
        max: 20,
        step: 1,
        start: 5,
        lines: [{ label: t.say('int.mul-div.use.stock.line'), expr: '-24*d' }],
      },
    }),
  }),
  defineUse({
    id: 'int.mul-div.game',
    topic: TOPIC,
    years: [7, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say('int.mul-div.use.game.who'),
      said: t.say('int.mul-div.use.game.said', {
        v: -4,
        x0: 200,
        f: 15,
        eq: E.eq(E.add(E.num(200), productExpr([15, -4])), E.num(140)),
      }),
      model: {
        variable: 'b',
        label: t.say('int.mul-div.use.game.slider'),
        min: 0,
        max: 50,
        step: 1,
        start: 15,
        lines: [{ label: t.say('int.mul-div.use.game.line'), expr: '200 - 4*b' }],
      },
    }),
  }),
  defineUse({
    id: 'int.mul-div.later',
    topic: TOPIC,
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('int.mul-div.use.later.who'),
      said: t.say('int.mul-div.use.later.said', { eq: E.eq(BRACKET, EXPANDED) }),
      model: {
        variable: 'x',
        label: t.say('int.mul-div.use.later.slider', { x: E.v('x') }),
        min: -5,
        max: 5,
        step: 1,
        start: 4,
        lines: [
          { label: mathSaid(t, BRACKET), expr: '-3*(x - 2)' },
          { label: mathSaid(t, EXPANDED), expr: '-3*x + 6' },
        ],
      },
    }),
  }),
]
