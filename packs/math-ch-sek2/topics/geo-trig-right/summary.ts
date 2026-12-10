/** Theory to look at for geo.trig-right (PLAN.md section 12). */
import { E, type Equation, type Expr } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { specialTriangle } from './common.ts'
import { NAMED } from './lessons.ts'
import { degE, greekE, numE } from './trig.ts'

const K = 'geo.trig-right.summary'

const alpha = greekE('alpha')
const x = E.v('x')
/** Formulas side by side. */
const side = (t: Toolkit, ...parts: readonly (Expr | Equation)[]) =>
  parts.map((p) => t.latex(p)).join(' \\qquad ')
/** One formula, therefore the next. */
const then = (t: Toolkit, a: Expr | Equation, b: Expr | Equation) =>
  `${t.latex(a)} \\Rightarrow ${t.latex(b)}`
const ratio = (fn: 'sin' | 'cos' | 'tan', num: string, den: string) =>
  E.eq(E.fn(fn, alpha), E.frac(E.v(num), E.v(den)))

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
      math: side(t, ratio('sin', 'a', 'c'), ratio('cos', 'b', 'c'), ratio('tan', 'a', 'b')),
    },
    { kind: 'text', said: t.say(`${K}.similar`) },
    { kind: 'heading', said: t.say(`${K}.h-solve`) },
    {
      kind: 'rule',
      said: t.say(`${K}.recipe`),
      math: [
        then(
          t,
          E.eq(E.fn('sin', degE(35)), E.frac(x, numE(12))),
          E.eq(x, E.dotted(numE(12), E.fn('sin', degE(35)))),
        ),
        then(
          t,
          E.eq(E.fn('sin', degE(40)), E.frac(numE(7), x)),
          E.eq(x, E.frac(numE(7), E.fn('sin', degE(40)))),
        ),
      ].join(' \\qquad '),
    },
    { kind: 'example', generator: 'trig.solve-right.basic', level: 2, seed: 'summary' },
    {
      kind: 'rule',
      said: t.say(`${K}.angle`),
      math: then(
        t,
        E.chain('=', E.fn('sin', alpha), E.frac(numE(5), numE(8)), numE(0.625)),
        E.rel(alpha, '=', E.apply('sin', numE(0.625), { inverse: true }), '≈', degE(38.7)),
      ),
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
