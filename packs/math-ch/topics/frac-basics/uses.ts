/** "Wozu?" cards of frac.basics (theory.md section 11). */
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i)

export const uses = [
  defineUse({
    id: 'frac.basics.clock',
    topic: 'frac.basics',
    years: [4, 5],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('frac.basics.use.everyday'),
      said: t.say('frac.basics.use.clock', { q: fracExpr(1, 4), tq: fracExpr(3, 4) }),
      scene: { type: 'fraction-shape', shape: 'circle', parts: 4, shaded: [0, 1, 2] },
      model: {
        variable: 'n',
        label: t.say('frac.basics.use.clock.slider'),
        min: 1,
        max: 8,
        step: 1,
        start: 3,
        lines: [{ label: t.say('frac.basics.use.clock.minutes'), expr: '15 * n', unit: 'min' }],
      },
    }),
  }),
  defineUse({
    id: 'frac.basics.half-price',
    topic: 'frac.basics',
    years: [4, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('frac.basics.use.everyday'),
      said: t.say('frac.basics.use.half-price', { h: fracExpr(1, 2) }),
      model: {
        variable: 'p',
        label: t.say('frac.basics.use.half-price.slider'),
        min: 4,
        max: 120,
        step: 2,
        start: 48,
        lines: [
          {
            label: t.say('frac.basics.use.half-price.half'),
            expr: 'p / 2',
            unit: t.msg('frac.of-quantity.after-chf'),
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.basics.kitchen',
    topic: 'frac.basics',
    years: [4, 6],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.basics.use.everyday'),
      said: t.say('frac.basics.use.kitchen', { h: fracExpr(1, 2), q: fracExpr(1, 4) }),
      model: {
        variable: 'n',
        label: t.say('frac.basics.use.kitchen.slider'),
        min: 1,
        max: 8,
        step: 1,
        start: 1,
        lines: [{ label: t.say('frac.basics.use.kitchen.grams'), expr: '250 * n', unit: 'g' }],
      },
    }),
  }),
  defineUse({
    id: 'frac.basics.cake',
    topic: 'frac.basics',
    years: [5, 6],
    perspective: 'trade',
    field: 'food',
    card: (t) => ({
      who: t.say('frac.basics.use.cake.who'),
      said: t.say('frac.basics.use.cake', { f: fracExpr(3, 4) }),
      scene: { type: 'fraction-shape', shape: 'circle', parts: 16, shaded: range(12) },
      model: {
        variable: 'n',
        label: t.say('frac.basics.use.cake.slider'),
        min: 8,
        max: 24,
        step: 4,
        start: 16,
        lines: [
          { label: t.say('frac.basics.use.cake.part', { f: fracExpr(3, 4) }), expr: '3 * n / 4' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.basics.thread',
    topic: 'frac.basics',
    years: [7, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('frac.basics.use.thread.who'),
      said: t.say('frac.basics.use.thread', { h: fracExpr(1, 2), tq: fracExpr(3, 4) }),
      scene: {
        type: 'number-line',
        min: 0,
        max: 1,
        tick: 1,
        labelEvery: 4,
        fractions: { den: 4 },
        marks: [
          { at: 0.5, tone: 'a', label: '1/2"' },
          { at: 0.75, tone: 'b', label: '3/4"' },
          { at: 1, tone: 'c', label: '1"' },
        ],
      },
    }),
  }),
]
