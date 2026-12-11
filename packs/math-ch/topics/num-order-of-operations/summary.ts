/**
 * Theory to look at for num.order-of-operations (PLAN.md section 12): Punkt vor
 * Strich, same rank from left to right, brackets first (innermost first), the
 * three laws and calculating cleverly.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { BRACKETS_GENERATOR, type BracketsData } from './brackets.ts'
import { br, calcTree, seq } from './term.ts'

const S = 'num.order-of-operations.summary'

/** "a = b = c" as one line of display math. */
const chain = (t: Toolkit, ...parts: Expr[]) => parts.map((p) => t.latex(p)).join(' = ')

/** Section 3, stage 8: 100 − (36 − (12 + 8)) = 84. */
const NESTED_100: BracketsData = {
  form: 'calc',
  term: seq(100, '−', br(36, '−', br(12, '+', 8))),
}

export const summary = defineSummary({
  topic: 'num.order-of-operations',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${S}.h-order`) },
    {
      kind: 'rule',
      said: t.say(`${S}.order`),
      math: chain(
        t,
        E.add(E.num(3), E.mul(E.num(4), E.num(5))),
        E.add(E.num(3), E.num(20)),
        E.num(23),
      ),
    },
    {
      kind: 'rule',
      said: t.say(`${S}.same`),
      math: chain(
        t,
        E.add(E.num(20), E.neg(E.num(6)), E.num(4)),
        E.add(E.num(14), E.num(4)),
        E.num(18),
      ),
    },
    {
      kind: 'picture',
      scene: calcTree(t, seq(6, '·', 4, '+', 3, '·', 5), true)!,
      said: t.say(`${S}.tree`),
    },
    { kind: 'heading', said: t.say(`${S}.h-brackets`) },
    {
      kind: 'rule',
      said: t.say(`${S}.brackets`),
      math: chain(
        t,
        E.mul(E.group(E.add(E.num(3), E.num(4))), E.num(5)),
        E.mul(E.num(7), E.num(5)),
        E.num(35),
      ),
    },
    { kind: 'example', generator: BRACKETS_GENERATOR, level: 3, seed: 'summary', data: NESTED_100 },
    { kind: 'heading', said: t.say(`${S}.h-laws`) },
    {
      kind: 'rule',
      said: t.say(`${S}.laws`, {
        comm: E.eq(E.mul(E.num(25), E.num(7), E.num(4)), E.mul(E.num(25), E.num(4), E.num(7))),
        assoc: E.eq(
          E.add(E.group(E.add(E.num(47), E.num(38))), E.num(62)),
          E.add(E.num(47), E.group(E.add(E.num(38), E.num(62)))),
        ),
        dist: E.eq(
          E.mul(E.num(7), E.num(13)),
          E.add(E.mul(E.num(7), E.num(10)), E.mul(E.num(7), E.num(3))),
        ),
      }),
    },
    {
      kind: 'picture',
      scene: {
        type: 'area-model',
        rows: [t.num(7)],
        cols: [t.num(10), t.num(3)],
        colSizes: [10, 3],
        cells: [[t.num(70), t.num(21)]],
      },
      said: t.say(`${S}.area`, { eq: E.eq(E.add(E.num(70), E.num(21)), E.num(91)) }),
    },
    {
      kind: 'text',
      said: t.say(`${S}.clever`, {
        near: E.eq(E.mul(E.num(99), E.num(6)), E.sub(E.num(600), E.num(6))),
        gather: E.eq(
          E.add(E.mul(E.num(8), E.num(25)), E.mul(E.num(2), E.num(25))),
          E.mul(E.num(10), E.num(25)),
        ),
        wrong: E.eq(
          E.mul(E.num(4), E.group(E.mul(E.num(25), E.num(7)))),
          E.mul(E.num(100), E.num(7)),
        ),
        notThis: E.mul(E.num(100), E.num(28)),
      }),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${S}.word.term`), meaning: t.say(`${S}.meaning.term`) },
        { word: t.say(`${S}.word.dot`), meaning: t.say(`${S}.meaning.dot`) },
        { word: t.say(`${S}.word.bracket`), meaning: t.say(`${S}.meaning.bracket`) },
        { word: t.say(`${S}.word.comm`), meaning: t.say(`${S}.meaning.comm`) },
        { word: t.say(`${S}.word.assoc`), meaning: t.say(`${S}.meaning.assoc`) },
        { word: t.say(`${S}.word.dist`), meaning: t.say(`${S}.meaning.dist`) },
      ],
    },
  ],
})
