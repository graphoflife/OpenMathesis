/** Theory to look at for geo.perimeter-area (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { CompositeData } from './generators.ts'
import { gridRect, SAME_PERIMETER, TWO_TRIANGLES } from './lessons.ts'

const K = 'geo.perimeter-area.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.perimeter-area.word.${key}`),
  meaning: t.say(`geo.perimeter-area.word.${key}.meaning`),
})

const v = (name: string) => E.v(name)

export const summary = defineSummary({
  topic: 'geo.perimeter-area',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-perimeter`) },
    {
      kind: 'rule',
      said: t.say(`${K}.perimeter`),
      math: `${t.latex(E.eq(v('u'), E.add(v('a'), v('b'), v('a'), v('b'))))} = ${t.latex(E.mul(E.num(2), E.group(E.add(v('a'), v('b')))))}`,
    },
    { kind: 'picture', scene: gridRect(t, 5, 3), said: t.say(`${K}.perimeter-picture`) },
    { kind: 'heading', said: t.say(`${K}.h-area`) },
    {
      kind: 'rule',
      said: t.say(`${K}.area`),
      math: t.latex(E.eq(v('A'), E.mul(v('a'), v('b')))),
    },
    { kind: 'picture', scene: SAME_PERIMETER, said: t.say(`${K}.same-perimeter`) },
    { kind: 'heading', said: t.say(`${K}.h-composite`) },
    { kind: 'text', said: t.say(`${K}.composite`) },
    {
      kind: 'example',
      generator: 'geo.area.composite.basic',
      level: 0,
      seed: 'summary',
      data: {
        form: 'l-area',
        W: 12,
        H: 8,
        w: 4,
        h: 3,
        x: 0,
        y: 0,
        unit: 'm',
      } satisfies CompositeData,
    },
    { kind: 'heading', said: t.say(`${K}.h-triangle`) },
    {
      kind: 'rule',
      said: t.say(`${K}.triangle`),
      math: t.latex(E.eq(v('A'), E.divide(E.mul(v('g'), v('h')), E.num(2)))),
    },
    {
      kind: 'rule',
      said: t.say(`${K}.parallelogram`),
      math: t.latex(E.eq(v('A'), E.mul(v('g'), v('h')))),
    },
    { kind: 'picture', scene: TWO_TRIANGLES, said: t.say(`${K}.triangle-picture`) },
    {
      kind: 'words',
      items: [
        word(t, 'perimeter'),
        word(t, 'area'),
        word(t, 'cm2'),
        word(t, 'base'),
        word(t, 'height'),
        word(t, 'composite'),
      ],
    },
  ],
})
