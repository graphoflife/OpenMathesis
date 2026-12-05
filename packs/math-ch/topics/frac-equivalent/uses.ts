/** "Wozu?" cards of frac.equivalent (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { relation } from './generators.ts'

export const uses = [
  defineUse({
    id: 'frac.equivalent.bus',
    topic: 'frac.equivalent',
    years: [5, 6],
    perspective: 'everyday',
    field: 'travel',
    card: (t) => ({
      who: t.say('frac.equivalent.use.everyday'),
      said: t.say('frac.equivalent.use.bus', { eq: E.eq(fracExpr(20, 60), fracExpr(1, 3)) }),
      scene: {
        type: 'fraction-bars',
        bars: [
          { parts: 3, shaded: 1, tone: 'a', label: '1 h' },
          { parts: 60, shaded: 20, tone: 'b', label: '60 min' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.equivalent.free-throws',
    topic: 'frac.equivalent',
    years: [5, 7],
    perspective: 'everyday',
    field: 'sport',
    card: (t) => ({
      who: t.say('frac.equivalent.use.everyday'),
      said: t.say('frac.equivalent.use.throws', {
        eq: E.eq(fracExpr(18, 24), fracExpr(15, 20)),
        rel: relation(t, fracExpr(15, 20), 'gt', fracExpr(14, 20)),
      }),
      scene: {
        type: 'fraction-bars',
        bars: [
          { parts: 20, shaded: 15, tone: 'a' },
          { parts: 20, shaded: 14, tone: 'b' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.equivalent.plan-scale',
    topic: 'frac.equivalent',
    years: [7, 9],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say('frac.equivalent.use.plan.who'),
      said: t.say('frac.equivalent.use.plan', {
        rel: relation(t, fracExpr(1, 50), 'gt', fracExpr(1, 100)),
      }),
      model: {
        variable: 'l',
        label: t.say('frac.equivalent.use.plan.slider'),
        min: 1,
        max: 20,
        step: 1,
        start: 4,
        lines: [
          { label: t.say('frac.equivalent.use.plan.l50'), expr: '2 * l', unit: 'cm' },
          { label: t.say('frac.equivalent.use.plan.l100'), expr: 'l', unit: 'cm' },
        ],
      },
    }),
  }),
  defineUse({
    id: 'frac.equivalent.video',
    topic: 'frac.equivalent',
    years: [8, 9],
    perspective: 'trade',
    field: 'computing',
    card: (t) => ({
      who: t.say('frac.equivalent.use.video.who'),
      said: t.say('frac.equivalent.use.video', {
        eq: E.eq(fracExpr(1920, 1080), fracExpr(16, 9)),
        f: fracExpr(1280, 720),
        eq2: E.eq(fracExpr(1024, 768), fracExpr(12, 9)),
        rel: relation(t, fracExpr(12, 9), 'lt', fracExpr(16, 9)),
      }),
      model: {
        variable: 'w',
        label: t.say('frac.equivalent.use.video.slider'),
        min: 320,
        max: 1920,
        step: 320,
        start: 1280,
        lines: [
          { label: t.say('frac.equivalent.use.video.height'), expr: '9 * w / 16', unit: 'px' },
        ],
      },
    }),
  }),
]
