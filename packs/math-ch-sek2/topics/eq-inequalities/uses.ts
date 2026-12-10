/**
 * "Wozu?" cards of eq.inequalities (theory.md section 11). The ski prices are
 * marked (check) in the note: the card says they are an example. The fuse
 * rating is given as an example circuit (10 A at 230 V), not as a rule. The
 * stopping distance uses the driving-school rule of thumb (reaction distance
 * 3·v/10, braking distance (v/10)²), stated as a rule of thumb.
 */
import { E } from '@openmathesis/core'
import { defineUse, moneyArgs } from '@openmathesis/pack-sdk'
import { relSaid } from './sets.ts'

const x = E.v('x')
const n = E.v('n')
const u = E.v('u')

export const uses = [
  defineUse({
    id: 'eq.inequalities.marks',
    topic: 'eq.inequalities',
    years: [10, 13],
    perspective: 'everyday',
    field: 'office',
    card: (t) => ({
      who: t.say('eq.ineq.use.marks.who'),
      said: t.say('eq.ineq.use.marks.said', {
        ineq: relSaid(t, [E.frac(E.add(E.num(11), x), E.num(4)), 'ge', E.num(4)]),
        sol: relSaid(t, [x, 'ge', E.num(5)]),
      }),
    }),
  }),
  defineUse({
    id: 'eq.inequalities.ski-pass',
    topic: 'eq.inequalities',
    years: [10, 13],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('eq.ineq.use.ski.who'),
      said: t.say('eq.ineq.use.ski.said', {
        ...moneyArgs(t, [6500, 48000]),
        ineq: relSaid(t, [E.mul(E.num(65), n), 'gt', E.num(480)]),
      }),
      model: {
        variable: 'n',
        label: t.say('eq.ineq.use.ski.days'),
        min: 1,
        max: 15,
        step: 1,
        start: 5,
        lines: [
          { label: t.say('eq.ineq.use.ski.day-passes'), expr: '65 * n', unit: t.unit('fr').text },
          { label: t.say('eq.ineq.use.ski.season-pass'), expr: '480', unit: t.unit('fr').text },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.inequalities.heaters',
    topic: 'eq.inequalities',
    years: [10, 13],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('eq.ineq.use.heaters.who'),
      said: t.say('eq.ineq.use.heaters.said', {
        ineq: relSaid(t, [E.mul(E.num(600), n), 'le', E.num(2300)]),
        sol: relSaid(t, [n, 'le', E.num(3)]),
      }),
      model: {
        variable: 'n',
        label: t.say('eq.ineq.use.heaters.count'),
        min: 1,
        max: 6,
        step: 1,
        start: 2,
        lines: [{ label: t.say('eq.ineq.use.heaters.power'), expr: '600 * n', unit: 'W' }],
      },
    }),
  }),
  defineUse({
    id: 'eq.inequalities.stopping',
    topic: 'eq.inequalities',
    years: [10, 13],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('eq.ineq.use.stopping.who'),
      said: t.say('eq.ineq.use.stopping.said', {
        term: E.add(E.mul(E.num(3), u), E.pow(u, 2)),
        u,
        ineq: relSaid(t, [E.add(E.mul(E.num(3), u), E.pow(u, 2)), 'le', E.num(40)]),
        sol: relSaid(t, [u, 'le', E.num(5)]),
      }),
      model: {
        variable: 'v',
        label: t.say('eq.ineq.use.stopping.speed'),
        min: 20,
        max: 120,
        step: 10,
        start: 50,
        lines: [
          {
            label: t.say('eq.ineq.use.stopping.distance'),
            expr: '3 * v / 10 + (v / 10) * (v / 10)',
            unit: 'm',
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'eq.inequalities.later',
    topic: 'eq.inequalities',
    years: [10, 13],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('eq.ineq.use.later.who'),
      said: t.say('eq.ineq.use.later.said', {
        root: E.fn('sqrt', E.add(E.num(6), E.neg(E.mul(E.num(2), x)))),
        ineq: relSaid(t, [E.add(E.num(6), E.neg(E.mul(E.num(2), x))), 'ge', E.num(0)]),
      }),
    }),
  }),
]
