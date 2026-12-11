/**
 * "Wozu?" cards of eq.quadratic-formula (theory.md section 11). The stopping-distance card is left
 * out: its rule of thumb is marked (check) in the note.
 */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'

const x = E.v('x')
const tt = E.v('t')

export const uses = [
  defineUse({
    id: 'eq.quadratic-formula.path',
    topic: 'eq.quadratic-formula',
    years: [10, 10],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('eq.quadratic-formula.use.path.who'),
      said: t.say('eq.quadratic-formula.use.path.said', {
        eq: E.eq(E.add(E.mul(E.num(2), E.pow(x, 2)), E.mul(E.num(13), x), E.num(-15)), E.num(0)),
      }),
      model: {
        variable: 'x',
        label: t.say('eq.quadratic-formula.use.path.width'),
        min: 0.25,
        max: 2,
        step: 0.25,
        start: 1,
        lines: [
          {
            label: t.say('eq.quadratic-formula.use.path.gravel'),
            expr: '(8 + 2 * x) * (5 + 2 * x) - 40',
            unit: 'm2',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.quadratic-formula.shot-put',
    topic: 'eq.quadratic-formula',
    years: [10, 11],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('eq.quadratic-formula.use.shot-put.who'),
      said: t.say('eq.quadratic-formula.use.shot-put.said', {
        eq: E.eq(
          E.add(E.num(2), E.mul(E.num(8), tt), E.neg(E.mul(E.num(5), E.pow(tt, 2)))),
          E.num(0),
        ),
        t: 1.82,
      }),
      model: {
        variable: 't',
        label: t.say('eq.quadratic-formula.use.shot-put.time'),
        min: 0,
        max: 2,
        step: 0.1,
        start: 0.8,
        lines: [
          {
            label: t.say('eq.quadratic-formula.use.shot-put.height'),
            expr: '2 + 8 * t - 5 * t * t',
            unit: 'm',
            digits: 2,
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.quadratic-formula.later',
    topic: 'eq.quadratic-formula',
    years: [10, 12],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.quadratic-formula.use.later.who'),
      said: t.say('eq.quadratic-formula.use.later.said'),
    }),
  }),
]
