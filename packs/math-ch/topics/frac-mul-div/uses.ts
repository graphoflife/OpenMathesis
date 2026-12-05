/** "Wozu?" cards of frac.mul-div (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { cellGrid, rectScene } from './shared.ts'

const jumps = (count: number, step: number) =>
  Array.from({ length: count }, (_, k) => ({ from: k * step, to: (k + 1) * step }))

export const uses = [
  defineUse({
    id: 'frac.mul-div.recipe',
    topic: 'frac.mul-div',
    years: [6, 7],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.mul-div.use.everyday'),
      said: t.say('frac.mul-div.use.recipe', {
        f: fracExpr(3, 4),
        eq: E.eq(E.divide(fracExpr(3, 4), E.num(2)), fracExpr(3, 8)),
      }),
      scene: {
        type: 'fraction-bars',
        bars: [
          { parts: 4, shaded: 3, tone: 'a', label: '3/4 l' },
          { parts: 8, shaded: 3, tone: 'b', label: '3/8 l' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.mul-div.glasses',
    topic: 'frac.mul-div',
    years: [6, 7],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('frac.mul-div.use.everyday'),
      said: t.say('frac.mul-div.use.glasses', {
        eq: E.eq(E.divide(E.mixed(1, 1, 2), fracExpr(1, 4)), E.num(6)),
      }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 2,
        tick: 0.25,
        labelEvery: 4,
        fractions: { den: 4, mixed: true },
        marks: [{ at: 1.5, tone: 'c' }],
        jumps: jumps(6, 0.25),
      },
    }),
  }),
  defineUse({
    id: 'frac.mul-div.tablets',
    topic: 'frac.mul-div',
    years: [7, 9],
    perspective: 'trade',
    field: 'health',
    card: (t) => ({
      who: t.say('frac.mul-div.use.tablets.who'),
      said: t.say('frac.mul-div.use.tablets', {
        eq: E.eq(E.mul(E.num(15), fracExpr(1, 2)), E.mixed(7, 1, 2)),
      }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 8,
        tick: 0.5,
        labelEvery: 2,
        fractions: { den: 2, mixed: true },
        marks: [{ at: 7.5, tone: 'c' }],
        jumps: jumps(15, 0.5),
      },
    }),
  }),
  defineUse({
    id: 'frac.mul-div.kitchen',
    topic: 'frac.mul-div',
    years: [7, 9],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.mul-div.use.kitchen.who'),
      said: t.say('frac.mul-div.use.kitchen', {
        f: fracExpr(2, 3),
        k: fracExpr(3, 4),
        eq: E.eq(E.mul(fracExpr(2, 3), fracExpr(3, 4)), fracExpr(1, 2)),
      }),
      scene: cellGrid({ n: 2, d: 3 }, { n: 3, d: 4 })!,
    }),
  }),
  defineUse({
    id: 'frac.mul-div.later',
    topic: 'frac.mul-div',
    years: [8, 9],
    perspective: 'study',
    field: 'science',
    card: (t) => ({
      who: t.say('frac.mul-div.use.later.who'),
      said: t.say('frac.mul-div.use.later', {
        h: fracExpr(1, 2),
        s: fracExpr(1, 3),
        eq: E.eq(E.mul(fracExpr(1, 2), fracExpr(1, 3)), fracExpr(1, 6)),
      }),
      scene: rectScene({ n: 1, d: 2 }, { n: 1, d: 3 }, '1/6'),
    }),
  }),
]
