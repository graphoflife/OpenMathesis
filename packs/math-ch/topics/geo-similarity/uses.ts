/** "Wozu?" cards of geo.similarity (theory.md section 11). */
import { E } from '@openmathesis/core'
import { defineUse, type Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr } from '../../src/lib.ts'
import { label, rectangle } from './figures.ts'

const rect = (t: Toolkit, x: number, w: number, h: number, tone: 'a' | 'b') => ({
  kind: 'polygon' as const,
  // Drawn at half size: the labels carry the real lengths.
  points: rectangle(x, 0, w / 2, h / 2),
  tone,
  fill: tone === 'a',
  sideLabels: [label(t, w, 'cm'), label(t, h, 'cm'), null, null],
  rightAngles: [0, 1, 2, 3],
})

export const uses = [
  defineUse({
    id: 'geo.similarity.photo',
    topic: 'geo.similarity',
    years: [8, 9],
    perspective: 'everyday',
    field: 'home',
    card: (t) => ({
      who: t.say('geo.similarity.use.photo.who'),
      said: t.say('geo.similarity.use.photo', {
        eq: E.eq(fracExpr(10, 15), fracExpr(2, 3)),
        f: fracExpr(13, 18),
      }),
      scene: { type: 'figure', items: [rect(t, 0, 15, 10, 'a'), rect(t, 9, 18, 13, 'b')] },
    }),
  }),
  defineUse({
    id: 'geo.similarity.cake',
    topic: 'geo.similarity',
    years: [8, 9],
    perspective: 'everyday',
    field: 'food',
    card: (t) => ({
      who: t.say('geo.similarity.use.cake.who'),
      said: t.say('geo.similarity.use.cake', { k: 1.5, k2: 2.25 }),
      model: {
        variable: 'd',
        label: t.say('geo.similarity.use.cake.slider'),
        min: 16,
        max: 32,
        step: 2,
        start: 30,
        lines: [
          { label: t.say('geo.similarity.use.cake.k'), expr: 'd / 20', digits: 2 },
          { label: t.say('geo.similarity.use.cake.dough'), expr: 'd * d / 400', digits: 2 },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.similarity.poster',
    topic: 'geo.similarity',
    years: [8, 9],
    perspective: 'trade',
    field: 'design',
    card: (t) => ({
      who: t.say('geo.similarity.use.poster.who'),
      said: t.say('geo.similarity.use.poster', { k: 1.41, w: 21, h: 29.7, H: 42 }),
      scene: {
        type: 'figure',
        items: [
          {
            kind: 'polygon',
            points: rectangle(0, 0, 10.5, 14.85),
            tone: 'a',
            fill: true,
            sideLabels: [label(t, 21, 'cm'), label(t, 29.7, 'cm'), null, null],
          },
          {
            kind: 'polygon',
            points: rectangle(12.5, 0, 14.85, 21),
            tone: 'b',
            sideLabels: [label(t, 29.7, 'cm'), label(t, 42, 'cm'), null, null],
          },
        ],
      },
    }),
  }),
  defineUse({
    id: 'geo.similarity.plan',
    topic: 'geo.similarity',
    years: [8, 9],
    perspective: 'trade',
    field: 'construction',
    card: (t) => ({
      who: t.say('geo.similarity.use.plan.who'),
      said: t.say('geo.similarity.use.plan'),
      model: {
        variable: 'l',
        label: t.say('geo.similarity.use.plan.slider'),
        min: 1,
        max: 10,
        step: 1,
        start: 4,
        lines: [
          { label: t.say('geo.similarity.use.plan.l50'), expr: '2 * l', unit: 'cm' },
          { label: t.say('geo.similarity.use.plan.l10'), expr: '10 * l', unit: 'cm' },
        ],
      },
    }),
  }),
]
