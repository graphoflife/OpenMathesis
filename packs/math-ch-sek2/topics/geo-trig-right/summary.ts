/** Theory to look at for geo.trig-right (PLAN.md section 12). */
import { E, R } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { specialTriangle } from './generators.ts'
import { NAMED } from './lessons.ts'

const K = 'geo.trig-right.summary'

/** A decimal in the locale's notation, as LaTeX. */
const dec = (t: Toolkit, x: number) => t.latex(E.num(R.fromNumber(x)))

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.trig-right.word.${key}`),
  meaning: t.say(`geo.trig-right.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.trig-right',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-ratios`) },
    { kind: 'picture', scene: NAMED, said: t.say(`${K}.names`) },
    {
      kind: 'rule',
      said: t.say(`${K}.definitions`),
      math: '\\sin\\alpha = \\frac{a}{c} \\qquad \\cos\\alpha = \\frac{b}{c} \\qquad \\tan\\alpha = \\frac{a}{b}',
    },
    { kind: 'text', said: t.say(`${K}.similar`) },
    { kind: 'heading', said: t.say(`${K}.h-solve`) },
    {
      kind: 'rule',
      said: t.say(`${K}.recipe`),
      math: '\\sin 35^\\circ = \\frac{x}{12} \\Rightarrow x = 12 \\cdot \\sin 35^\\circ \\qquad \\sin 40^\\circ = \\frac{7}{x} \\Rightarrow x = \\frac{7}{\\sin 40^\\circ}',
    },
    { kind: 'example', generator: 'trig.solve-right.basic', level: 2, seed: 'summary' },
    {
      kind: 'rule',
      said: t.say(`${K}.angle`),
      math: `\\sin\\alpha = \\frac{5}{8} = ${dec(t, 0.625)} \\Rightarrow \\alpha = \\sin^{-1}(${dec(t, 0.625)}) \\approx ${dec(t, 38.7)}^\\circ`,
    },
    { kind: 'picture', scene: specialTriangle(30), said: t.say(`${K}.exact`) },
    { kind: 'heading', said: t.say(`${K}.h-apply`) },
    { kind: 'text', said: t.say(`${K}.slope`) },
    { kind: 'text', said: t.say(`${K}.horizontal`) },
    {
      kind: 'words',
      items: [
        word(t, 'hypotenuse'),
        word(t, 'opposite'),
        word(t, 'adjacent'),
        word(t, 'inverse'),
        word(t, 'elevation'),
        word(t, 'depression'),
        word(t, 'gradient'),
        word(t, 'deg'),
      ],
    },
  ],
})
