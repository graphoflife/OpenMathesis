/**
 * Theory to look at for num.round-estimate (PLAN.md section 12): rounding
 * whole numbers and large numbers, estimating, rounding decimals and money.
 */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { ESTIMATE_GENERATOR, type EstimateData } from './estimate.ts'
import { approxSaid, fixedLatex, mathPart, neighboursLine } from './shared.ts'

const K = 'num.round-estimate.summary'

/** Theory.md section 7: which result of 38 · 47 can be right? */
const JUDGE_38: EstimateData = { form: 'judge', op: 'mul', a: 38, b: 47, k: 0 }

const approx = (t: Toolkit, a: number, b: number) =>
  approxSaid(t, mathPart(t, E.num(a)), mathPart(t, E.num(b)))

/** LaTeX "a ≈ b" for whole numbers or decimals as written ([m, q]). */
const approxLatex = (t: Toolkit, a: [number, number], b: [number, number]) =>
  `${fixedLatex(t, a[0], a[1])} \\approx ${fixedLatex(t, b[0], b[1])}`

export const summary = defineSummary({
  topic: 'num.round-estimate',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-round`) },
    {
      kind: 'rule',
      said: t.say(`${K}.round`),
      math: `${approxLatex(t, [368, 0], [400, 0])} \\qquad ${approxLatex(t, [345, 0], [350, 0])}`,
    },
    {
      kind: 'picture',
      scene: neighboursLine(300, 100, [{ at: 368 }, { at: 350, tone: 'b' }]),
      said: t.say(`${K}.line`, { n: 368, low: 300, high: 400 }),
    },
    {
      kind: 'text',
      said: t.say(`${K}.once`, { right: approx(t, 349, 300), wrong: 400 }),
    },
    { kind: 'heading', said: t.say(`${K}.h-large`) },
    {
      kind: 'text',
      said: t.say(`${K}.large`, { approx: approx(t, 347_812, 350_000) }),
    },
    { kind: 'heading', said: t.say(`${K}.h-estimate`) },
    {
      kind: 'rule',
      said: t.say(`${K}.estimate`),
      math: `${t.latex(E.add(E.num(368), E.num(275)))} \\approx ${t.latex(E.eq(E.add(E.num(400), E.num(300)), E.num(700)))}`,
    },
    {
      kind: 'text',
      said: t.say(`${K}.zeros`, {
        mul: approxSaid(
          t,
          mathPart(t, E.mul(E.num(38), E.num(47))),
          mathPart(t, E.eq(E.mul(E.num(40), E.num(50)), E.num(2000))),
        ),
        div: approxSaid(
          t,
          mathPart(t, E.divide(E.num(4832), E.num(6))),
          mathPart(t, E.eq(E.divide(E.num(4800), E.num(6)), E.num(800))),
        ),
      }),
    },
    { kind: 'example', generator: ESTIMATE_GENERATOR, level: 2, seed: 'summary', data: JUDGE_38 },
    { kind: 'heading', said: t.say(`${K}.h-dec`) },
    {
      kind: 'rule',
      said: t.say(`${K}.dec`),
      math: `${approxLatex(t, [347, 2], [35, 1])} \\qquad ${approxLatex(t, [496, 2], [50, 1])}`,
    },
    {
      kind: 'text',
      said: t.say(`${K}.money`, {
        a: t.money(1243),
        b: t.money(1245),
        c: t.money(1242),
        d: t.money(1240),
      }),
    },
    {
      kind: 'words',
      items: [
        { word: t.say(`${K}.word.round`), meaning: t.say(`${K}.meaning.round`) },
        { word: t.say(`${K}.word.place`), meaning: t.say(`${K}.meaning.place`) },
        {
          word: t.say(`${K}.word.approx`),
          meaning: t.say(`${K}.meaning.approx`, { approx: approx(t, 2502, 2500) }),
        },
        { word: t.say(`${K}.word.estimate`), meaning: t.say(`${K}.meaning.estimate`) },
        { word: t.say(`${K}.word.fitting`), meaning: t.say(`${K}.meaning.fitting`) },
      ],
    },
  ],
})
