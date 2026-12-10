/** Theory to look at for geo.pythagoras (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { squaresFigure } from './common.ts'
import { HYP_EXAMPLE, LEG_EXAMPLE } from './lessons.ts'

const K = 'geo.pythagoras.summary'

const sq = (x: string) => E.pow(E.v(x), 2)

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.pythagoras.word.${key}`),
  meaning: t.say(`geo.pythagoras.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.pythagoras',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-theorem`) },
    {
      kind: 'rule',
      said: t.say(`${K}.theorem`),
      math: t.latex(E.eq(E.add(sq('a'), sq('b')), sq('c'))),
    },
    { kind: 'picture', scene: squaresFigure(3, 4, false), said: t.say(`${K}.squares`) },
    { kind: 'heading', said: t.say(`${K}.h-hyp`) },
    {
      kind: 'rule',
      said: t.say(`${K}.hyp`),
      math: t.latex(E.eq(E.v('c'), E.fn('sqrt', E.add(sq('a'), sq('b'))))),
    },
    {
      kind: 'example',
      generator: 'geo.pyth.hyp.basic',
      level: 1,
      seed: 'summary',
      data: HYP_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-leg`) },
    {
      kind: 'rule',
      said: t.say(`${K}.leg`),
      math: t.latex(E.eq(E.v('b'), E.fn('sqrt', E.sub(sq('c'), sq('a'))))),
    },
    {
      kind: 'example',
      generator: 'geo.pyth.leg.basic',
      level: 0,
      seed: 'summary',
      data: LEG_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-apply`) },
    { kind: 'text', said: t.say(`${K}.apply`) },
    { kind: 'rule', said: t.say(`${K}.converse`) },
    {
      kind: 'words',
      items: [
        word(t, 'hypotenuse'),
        word(t, 'leg'),
        word(t, 'right-angle'),
        word(t, 'root'),
        word(t, 'triple'),
        word(t, 'converse'),
      ],
    },
  ],
})
