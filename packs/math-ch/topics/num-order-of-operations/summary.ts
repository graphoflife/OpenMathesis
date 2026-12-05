/**
 * Theory to look at for num.order-of-operations (PLAN.md section 12): Punkt vor
 * Strich, same rank from left to right, brackets first (innermost first), the
 * three laws and calculating cleverly.
 */
import { E, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { BRACKETS_GENERATOR, type BracketsData } from './brackets.ts'
import { br, calcTree, n, seq } from './term.ts'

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
      math: chain(t, E.add(n(3), E.mul(n(4), n(5))), E.add(n(3), n(20)), n(23)),
    },
    {
      kind: 'rule',
      said: t.say(`${S}.same`),
      math: chain(t, E.add(n(20), E.neg(n(6)), n(4)), E.add(n(14), n(4)), n(18)),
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
      math: chain(t, E.mul(E.group(E.add(n(3), n(4))), n(5)), E.mul(n(7), n(5)), n(35)),
    },
    { kind: 'example', generator: BRACKETS_GENERATOR, level: 3, seed: 'summary', data: NESTED_100 },
    { kind: 'heading', said: t.say(`${S}.h-laws`) },
    {
      kind: 'rule',
      said: t.say(`${S}.laws`, {
        comm: E.eq(E.mul(n(25), n(7), n(4)), E.mul(n(25), n(4), n(7))),
        assoc: E.eq(
          E.add(E.group(E.add(n(47), n(38))), n(62)),
          E.add(n(47), E.group(E.add(n(38), n(62)))),
        ),
        dist: E.eq(E.mul(n(7), n(13)), E.add(E.mul(n(7), n(10)), E.mul(n(7), n(3)))),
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
      said: t.say(`${S}.area`, { eq: E.eq(E.add(n(70), n(21)), n(91)) }),
    },
    {
      kind: 'text',
      said: t.say(`${S}.clever`, {
        near: E.eq(E.mul(n(99), n(6)), E.sub(n(600), n(6))),
        gather: E.eq(E.add(E.mul(n(8), n(25)), E.mul(n(2), n(25))), E.mul(n(10), n(25))),
        wrong: E.eq(E.mul(n(4), E.group(E.mul(n(25), n(7)))), E.mul(n(100), n(7))),
        notThis: E.mul(n(100), n(28)),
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
