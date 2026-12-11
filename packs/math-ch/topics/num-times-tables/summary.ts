/**
 * Theory to look at for num.times-tables (PLAN.md section 12): equal groups,
 * the swap rule, core facts and derived facts, sharing and grouping, division
 * as the inverse, tens facts.
 */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { FACTS_GENERATOR, type FactData } from './generators.ts'
import { repeatedSum } from './helpers.ts'

const times = (a: number, b: number) => E.mul(E.num(a), E.num(b))
const divided = (a: number, b: number) => E.divide(E.num(a), E.num(b))
const K = 'num.times-tables.summary'

/** 9 · 7 = 10 · 7 − 7 (theory.md section 8 B). */
const NINE_SEVEN: FactData = { a: 9, b: 7, missing: 'none' }

export const summary = defineSummary({
  topic: 'num.times-tables',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-idea`) },
    {
      kind: 'text',
      said: t.say(`${K}.idea`, {
        fact: times(4, 3),
        groups: 4,
        each: 3,
        sum: E.eq(repeatedSum(4, 3), E.num(12)),
      }),
    },
    {
      kind: 'picture',
      scene: { type: 'equal-groups', groups: 4, each: 3 },
      said: t.say(`${K}.idea-caption`, { groups: 4, each: 3, eq: E.eq(times(4, 3), E.num(12)) }),
    },
    { kind: 'heading', said: t.say(`${K}.h-facts`) },
    { kind: 'rule', said: t.say(`${K}.swap`), math: t.latex(E.eq(times(3, 8), times(8, 3))) },
    { kind: 'text', said: t.say(`${K}.core`, { square: E.eq(times(6, 6), E.num(36)) }) },
    {
      kind: 'picture',
      scene: {
        type: 'dot-field',
        rows: 7,
        cols: 8,
        splitRow: 5,
        fill: [
          { count: 40, tone: 'a' },
          { count: 16, tone: 'b' },
        ],
      },
      said: t.say(`${K}.derive`, {
        fact: times(7, 8),
        first: E.eq(times(5, 8), E.num(40)),
        second: E.eq(times(2, 8), E.num(16)),
        sum: E.eq(E.add(E.num(40), E.num(16)), E.num(56)),
      }),
    },
    { kind: 'example', generator: FACTS_GENERATOR, level: 2, seed: 'summary', data: NINE_SEVEN },
    { kind: 'heading', said: t.say(`${K}.h-div`) },
    {
      kind: 'text',
      said: t.say(`${K}.share-group`, { a: 12, d: 3, q: 4, div: E.eq(divided(12, 3), E.num(4)) }),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.inverse`, { div: divided(42, 7), mul: E.eq(times(6, 7), E.num(42)) }),
      math: t.latex(E.eq(divided(42, 7), E.num(6))),
    },
    { kind: 'heading', said: t.say(`${K}.h-tens`) },
    {
      kind: 'rule',
      said: t.say(`${K}.tens`, {
        T: 40,
        m: 4,
        k: 3,
        s: 12,
        p: 120,
        hidden: times(5, 40),
        hs: 20,
        hp: 200,
      }),
      math: t.latex(E.eq(times(3, 40), E.num(120))),
    },
    {
      kind: 'words',
      items: [
        {
          word: t.say(`${K}.word.factor`),
          meaning: t.say(`${K}.meaning.factor`, {
            eq: E.eq(times(7, 8), E.num(56)),
            a: 7,
            b: 8,
            p: 56,
          }),
        },
        { word: t.say(`${K}.word.core`), meaning: t.say(`${K}.meaning.core`) },
        {
          word: t.say(`${K}.word.swap`),
          meaning: t.say(`${K}.meaning.swap`, { a: times(3, 8), b: times(8, 3) }),
        },
        {
          word: t.say(`${K}.word.inverse`),
          meaning: t.say(`${K}.meaning.inverse`, {
            div: E.eq(divided(42, 7), E.num(6)),
            mul: E.eq(times(6, 7), E.num(42)),
          }),
        },
        { word: t.say(`${K}.word.share`), meaning: t.say(`${K}.meaning.share`) },
        { word: t.say(`${K}.word.group`), meaning: t.say(`${K}.meaning.group`) },
      ],
    },
  ],
})
