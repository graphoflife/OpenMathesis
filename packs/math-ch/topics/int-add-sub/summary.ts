/** Theory to look at for int.add-sub (PLAN.md section 12): order, moves, the opposite, the sign rule. */
import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { exprOf, moveScene, type IntAddSubData } from './generators.ts'
import { subtractionPattern } from './lessons.ts'

const WARMER: IntAddSubData = { first: -7, moves: [{ op: 'add', n: 3 }] }
const ADD_NEGATIVE: IntAddSubData = { first: 6, moves: [{ op: 'add', n: -9 }] }
const SUB_NEGATIVE: IntAddSubData = { first: 4, moves: [{ op: 'sub', n: -3 }] }
const SAME_SIGNS: IntAddSubData = { first: -3, moves: [{ op: 'add', n: -4 }] }

const eqOf = (d: IntAddSubData, r: number) => E.eq(exprOf(d), E.num(r))

export const summary = defineSummary({
  topic: 'int.add-sub',
  blocks: (t) => [
    { kind: 'heading', said: t.say('int.add-sub.summary.h-order') },
    { kind: 'text', said: t.say('int.add-sub.summary.line', { a: -7, m: 7 }) },
    {
      kind: 'picture',
      scene: {
        type: 'number-line',
        min: -10,
        max: 10,
        tick: 1,
        labelEvery: 5,
        marks: [
          { at: -7, tone: 'a' },
          { at: 7, tone: 'b' },
        ],
      },
      said: t.say('int.add-sub.summary.opposite', { a: -7, m: 7 }),
    },
    {
      kind: 'rule',
      said: t.say('int.add-sub.summary.order'),
      math: `${t.latex(E.num(-8))} < ${t.latex(E.num(-3))} < 0 < ${t.latex(E.num(3))}`,
    },
    { kind: 'heading', said: t.say('int.add-sub.summary.h-calc') },
    {
      kind: 'rule',
      said: t.say('int.add-sub.summary.move'),
      math: `${t.latex(eqOf(WARMER, -4))} \\qquad ${t.latex(eqOf(ADD_NEGATIVE, -3))}`,
    },
    {
      kind: 'picture',
      scene: moveScene(t, -7, 3),
      said: t.say('int.add-sub.summary.thermometer', { a: -7, m: 3, eq: eqOf(WARMER, -4) }),
    },
    {
      kind: 'rule',
      said: t.say('int.add-sub.summary.opposite-rule'),
      math: `${t.latex(E.eq(exprOf(SUB_NEGATIVE), E.add(E.num(4), E.num(3))))} = 7`,
    },
    { kind: 'text', said: t.say('int.add-sub.summary.pattern', { list: subtractionPattern(t) }) },
    {
      kind: 'rule',
      said: t.say('int.add-sub.summary.signs'),
      math: `${t.latex(eqOf(SAME_SIGNS, -7))} \\qquad ${t.latex(eqOf(WARMER, -4))}`,
    },
    { kind: 'example', generator: 'int.addsub.basic', level: 3, seed: 'summary' },
    { kind: 'text', said: t.say('int.add-sub.summary.chain') },
    { kind: 'example', generator: 'int.addsub.basic', level: 4, seed: 'summary' },
    {
      kind: 'words',
      items: [
        {
          word: t.say('int.add-sub.word.integer'),
          meaning: t.say('int.add-sub.word.integer.meaning'),
        },
        {
          word: t.say('int.add-sub.word.sign'),
          meaning: t.say('int.add-sub.word.sign.meaning', { n: -5 }),
        },
        {
          word: t.say('int.add-sub.word.operation'),
          meaning: t.say('int.add-sub.word.operation.meaning'),
        },
        {
          word: t.say('int.add-sub.word.opposite'),
          meaning: t.say('int.add-sub.word.opposite.meaning', { m: 4, n: -4 }),
        },
        {
          word: t.say('int.add-sub.word.abs'),
          meaning: t.say('int.add-sub.word.abs.meaning', { n: -4, m: 4 }),
        },
        { word: t.say('int.add-sub.word.line'), meaning: t.say('int.add-sub.word.line.meaning') },
      ],
    },
  ],
})
