import { E, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { rechenstrich } from '../num-add-sub-100/generators.ts'
import type { Sub1000Data } from './sub1000.ts'

const n = (x: number) => E.num(x)
const NEAR: Sub1000Data = { m: 643, s: 298, missing: 'diff' }

/** Lines of true equations, one below the other. */
const lines = (t: Toolkit, rows: readonly [Expr, number][]) =>
  `\\begin{aligned} ${rows.map(([left, right]) => t.latex(E.eq(left, n(right)))).join(' \\\\ ')} \\end{aligned}`

/** Theory to look at: mental steps, semi-written addition and subtraction, estimating. */
export const summary = defineSummary({
  topic: 'num.add-sub-1000',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.add-sub-1000.summary.mental') },
    {
      kind: 'rule',
      said: t.say('num.add-sub-1000.summary.like'),
      math: lines(t, [
        [E.add(n(3), n(2)), 5],
        [E.add(n(340), n(200)), 540],
      ]),
    },
    {
      kind: 'picture',
      scene: rechenstrich([
        [450, 500],
        [500, 520],
      ]),
      said: t.say('num.add-sub-1000.summary.through', { task: E.add(n(450), n(70)) }),
    },
    { kind: 'heading', said: t.say('num.add-sub-1000.summary.add') },
    {
      kind: 'picture',
      scene: {
        type: 'base-ten-blocks',
        groups: [
          { hundreds: 3, tens: 6, ones: 8, tone: 'a' },
          { hundreds: 2, tens: 7, ones: 5, tone: 'b' },
        ],
      },
      said: t.say('num.add-sub-1000.summary.places', {
        eq: E.eq(E.add(n(500), n(130), n(13)), n(643)),
      }),
    },
    {
      kind: 'rule',
      said: t.say('num.add-sub-1000.summary.stepwise'),
      math: lines(t, [
        [E.add(n(368), n(200)), 568],
        [E.add(n(568), n(70)), 638],
        [E.add(n(638), n(5)), 643],
      ]),
    },
    {
      kind: 'rule',
      said: t.say('num.add-sub-1000.summary.compensate'),
      math: lines(t, [
        [E.add(n(368), n(300)), 668],
        [E.sub(n(668), n(3)), 665],
      ]),
    },
    { kind: 'heading', said: t.say('num.add-sub-1000.summary.sub') },
    {
      kind: 'picture',
      scene: rechenstrich([
        [643, 443],
        [443, 373],
        [373, 368],
      ]),
      said: t.say('num.add-sub-1000.summary.take-away', { task: E.sub(n(643), n(275)) }),
    },
    {
      kind: 'text',
      said: t.say('num.add-sub-1000.summary.count-up', {
        eq: E.eq(E.sub(n(612), n(587)), n(25)),
      }),
    },
    { kind: 'example', generator: 'num.sub1000.semi.basic', level: 3, seed: 'summary', data: NEAR },
    {
      kind: 'rule',
      said: t.say('num.add-sub-1000.summary.estimate'),
      math: t.latex(E.eq(E.add(n(370), n(280)), n(650))),
    },
    {
      kind: 'words',
      items: (['path', 'partial', 'crossing', 'estimate', 'compensate'] as const).map((w) => ({
        word: t.say(`num.add-sub-1000.summary.word.${w}`),
        meaning: t.say(`num.add-sub-1000.summary.meaning.${w}`),
      })),
    },
  ],
})
