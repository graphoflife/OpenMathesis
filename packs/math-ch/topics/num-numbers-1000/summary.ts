import { E } from '@openmathesis/core'
import { defineSummary } from '@openmathesis/pack-sdk'
import type { OrderData } from './order.ts'
import type { PlaceData } from './place.ts'
import { blocks, partsExpr, table, zoomLine } from './shared.ts'

const WORD: PlaceData = { form: 'word', n: 708 }
const SIGN: OrderData = { form: 'sign', a: 98, b: 302 }

/** Theory to look at: places, the zero as a placeholder, order on the line, comparing. */
export const summary = defineSummary({
  topic: 'num.numbers-1000',
  blocks: (t) => [
    { kind: 'heading', said: t.say('num.numbers-1000.summary.places') },
    {
      kind: 'picture',
      scene: blocks(3, 4, 7),
      said: t.say('num.numbers-1000.summary.blocks', { eq: E.eq(E.num(347), partsExpr(347)) }),
    },
    {
      kind: 'rule',
      said: t.say('num.numbers-1000.summary.bundle'),
      math: `\\begin{aligned} ${t.latex(E.eq(E.mul(E.num(10), E.num(10)), E.num(100)))} \\\\ ${t.latex(
        E.eq(E.mul(E.num(10), E.num(100)), E.num(1000)),
      )} \\end{aligned}`,
    },
    { kind: 'heading', said: t.say('num.numbers-1000.summary.zero') },
    {
      kind: 'picture',
      scene: table([305], true),
      said: t.say('num.numbers-1000.summary.empty'),
    },
    {
      kind: 'rule',
      said: t.say('num.numbers-1000.summary.placeholder'),
      math: t.latex(E.eq(E.num(305), partsExpr(305))),
    },
    { kind: 'text', said: t.say('num.numbers-1000.summary.listen') },
    { kind: 'example', generator: 'num.place1000.basic', level: 3, seed: 'summary', data: WORD },
    { kind: 'heading', said: t.say('num.numbers-1000.summary.order') },
    {
      kind: 'picture',
      scene: zoomLine(300, 10, { marks: [{ at: 347, tone: 'a' }] }),
      said: t.say('num.numbers-1000.summary.line'),
    },
    {
      kind: 'rule',
      said: t.say('num.numbers-1000.summary.roll'),
      math: t.latex(E.eq(E.add(E.num(399), E.num(1)), E.num(400))),
    },
    {
      kind: 'rule',
      said: t.say('num.numbers-1000.summary.compare'),
      math: [347, 374, 437].map((x) => t.latex(E.num(x))).join(' < '),
    },
    { kind: 'example', generator: 'num.order1000.basic', level: 3, seed: 'summary', data: SIGN },
    {
      kind: 'words',
      items: (['place', 'table', 'placeholder', 'neighbour', 'thousand'] as const).map((w) => ({
        word: t.say(`num.numbers-1000.summary.word.${w}`),
        meaning: t.say(`num.numbers-1000.summary.meaning.${w}`),
      })),
    },
  ],
})
