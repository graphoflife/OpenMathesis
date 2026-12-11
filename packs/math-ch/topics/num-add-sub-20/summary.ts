import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import { frame, jumpLabel, rechenstrich, twoRows } from './common.ts'
import type { Missing20Data } from './missing20.ts'

const SEVEN_PLUS_BOX: Missing20Data = {
  op: 'add',
  a: 7,
  b: 6,
  box: 'second',
  flip: false,
  picture: true,
}

/** Theory to look at, in teaching order: within 10, doubles and halves, the second ten, crossing ten, missing numbers. */
export const summary = defineSummary({
  topic: 'num.add-sub-20',
  blocks: (t) => {
    const latex = (...parts: Parameters<typeof t.latex>[0][]) =>
      parts.map((p) => t.latex(p)).join(' \\qquad ')
    return [
      { kind: 'heading', said: t.say('num.add-sub-20.summary.to-ten') },
      {
        kind: 'picture',
        scene: frame([
          [5, 'a'],
          [3, 'b'],
        ]),
        said: t.say('num.addsub10.lesson.explain', {
          eq: E.eq(E.add(E.num(5), E.num(3)), E.num(8)),
        }),
      },
      {
        kind: 'picture',
        scene: frame([
          [7, 'a'],
          [3, 'b'],
        ]),
        said: t.say('num.bonds10.lesson.explain', {
          eq: E.eq(E.add(E.num(7), E.num(3)), E.num(10)),
        }),
      },
      { kind: 'heading', said: t.say('num.add-sub-20.summary.doubles') },
      {
        kind: 'picture',
        scene: twoRows(7),
        said: t.say('num.add-sub-20.summary.double-half', {
          double: E.eq(E.add(E.num(7), E.num(7)), E.num(14)),
        }),
      },
      { kind: 'heading', said: t.say('num.add-sub-20.summary.second-ten') },
      {
        kind: 'rule',
        said: t.say('num.add-sub-20.summary.ten-stays'),
        math: latex(
          E.eq(E.add(E.num(3), E.num(4)), E.num(7)),
          E.eq(E.add(E.num(13), E.num(4)), E.num(17)),
          E.eq(E.sub(E.num(17), E.num(3)), E.num(14)),
        ),
      },
      { kind: 'heading', said: t.say('num.add-sub-20.summary.cross') },
      {
        kind: 'picture',
        scene: frame([
          [8, 'a'],
          [5, 'b'],
        ]),
        said: t.say('num.add-sub-20.summary.fill-ten', {
          first: E.eq(E.add(E.num(8), E.num(2)), E.num(10)),
          second: E.eq(E.add(E.num(10), E.num(3)), E.num(13)),
        }),
      },
      {
        kind: 'picture',
        scene: rechenstrich(
          [
            { at: 13, tone: 'a' },
            { at: 10, tone: 'b' },
            { at: 8, tone: 'a' },
          ],
          [
            { from: 13, to: 10, label: jumpLabel(-3) },
            { from: 10, to: 8, label: jumpLabel(-2) },
          ],
        ),
        said: t.say('num.add-sub-20.summary.down-ten', {
          first: E.eq(E.sub(E.num(13), E.num(3)), E.num(10)),
          second: E.eq(E.sub(E.num(10), E.num(2)), E.num(8)),
        }),
      },
      { kind: 'heading', said: t.say('num.add-sub-20.summary.missing') },
      {
        kind: 'example',
        generator: 'num.missing20.basic',
        level: 1,
        seed: 'summary',
        data: SEVEN_PLUS_BOX,
      },
      {
        kind: 'rule',
        said: t.say('num.add-sub-20.summary.inverse'),
        math: latex(
          E.eq(E.sub(E.num(13), E.num(5)), E.num(8)),
          E.eq(E.add(E.num(8), E.num(5)), E.num(13)),
        ),
      },
      {
        kind: 'words',
        items: [
          {
            word: t.say('num.add-sub-20.summary.word.cross'),
            meaning: t.say('num.add-sub-20.summary.meaning.cross'),
          },
          {
            word: t.say('num.add-sub-20.summary.word.swap'),
            meaning: t.say('num.add-sub-20.summary.meaning.swap', {
              eq: E.eq(E.add(E.num(3), E.num(9)), E.add(E.num(9), E.num(3))),
            }),
          },
          {
            word: t.say('num.add-sub-20.summary.word.inverse'),
            meaning: t.say('num.add-sub-20.summary.meaning.inverse', {
              minus: E.eq(E.sub(E.num(13), E.num(5)), E.num(8)),
              plus: E.eq(E.add(E.num(8), E.num(5)), E.num(13)),
            }),
          },
          {
            word: t.say('num.add-sub-20.summary.word.half'),
            meaning: t.say('num.add-sub-20.summary.meaning.half'),
          },
        ],
      },
    ]
  },
})
