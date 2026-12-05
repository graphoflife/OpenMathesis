/** "Wozu?" cards of frac.add-sub (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'

export const uses = [
  defineUse({
    id: 'frac.add-sub.afternoon',
    topic: 'frac.add-sub',
    years: [5, 6],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('frac.add-sub.use.everyday'),
      said: t.say('frac.add-sub.use.afternoon', {
        eq: E.eq(E.add(fracExpr(3, 4), fracExpr(1, 2)), E.mixed(1, 1, 4)),
      }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 2,
        tick: 0.25,
        labelEvery: 4,
        fractions: { den: 4, mixed: true },
        marks: [{ at: 1.25, tone: 'c' }],
        jumps: [
          { from: 0, to: 0.75, label: '3/4 h' },
          { from: 0.75, to: 1.25, label: '1/2 h' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.add-sub.gastronorm',
    topic: 'frac.add-sub',
    years: [6, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.add-sub.use.gastro.who'),
      said: t.say('frac.add-sub.use.gastro', {
        eq: E.eq(E.add(fracExpr(1, 3), fracExpr(1, 3), fracExpr(1, 6), fracExpr(1, 6)), E.num(1)),
        eq2: E.eq(E.add(fracExpr(1, 2), fracExpr(1, 4), fracExpr(1, 4)), E.num(1)),
        eq3: E.eq(E.add(fracExpr(1, 2), fracExpr(1, 3), fracExpr(1, 6)), E.num(1)),
      }),
      scene: {
        type: 'fraction-bars',
        bars: [
          { parts: 3, shaded: 1, tone: 'a', label: 'GN 1/3' },
          { parts: 3, shaded: 1, tone: 'a', label: 'GN 1/3' },
          { parts: 6, shaded: 1, tone: 'b', label: 'GN 1/6' },
          { parts: 6, shaded: 1, tone: 'b', label: 'GN 1/6' },
          { parts: 6, shaded: 6, tone: 'c', label: 'GN 1/1' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.add-sub.work-report',
    topic: 'frac.add-sub',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('frac.add-sub.use.report.who'),
      said: t.say('frac.add-sub.use.report', {
        eq: E.eq(E.add(E.mixed(1, 1, 2), fracExpr(3, 4), fracExpr(1, 4)), E.mixed(2, 1, 2)),
      }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 3,
        tick: 0.25,
        labelEvery: 4,
        fractions: { den: 4, mixed: true },
        marks: [{ at: 2.5, tone: 'c' }],
        jumps: [
          { from: 0, to: 1.5 },
          { from: 1.5, to: 2.25 },
          { from: 2.25, to: 2.5 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.add-sub.resistors',
    topic: 'frac.add-sub',
    years: [8, 9],
    perspective: 'trade',
    field: 'technical',
    card: (t) => ({
      who: t.say('frac.add-sub.use.resistors.who'),
      said: t.say('frac.add-sub.use.resistors', {
        eq: E.eq(E.add(fracExpr(1, 20), fracExpr(1, 30)), E.add(fracExpr(3, 60), fracExpr(2, 60))),
        res: E.eq(fracExpr(5, 60), fracExpr(1, 12)),
      }),
      model: {
        variable: 'r',
        label: t.say('frac.add-sub.use.resistors.slider'),
        min: 10,
        max: 100,
        step: 10,
        start: 30,
        lines: [
          {
            label: t.say('frac.add-sub.use.resistors.total'),
            expr: '20 * r / (20 + r)',
            unit: 'Ω',
            digits: 1,
          },
        ],
      },
    }),
  }),
]
