/** Theory to look at for geo.volume (PLAN.md section 12): cuboid, units, surface, prism, cylinder. */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { CylinderData, PrismData } from './generators.ts'
import { PI } from './helpers.ts'
import { LAYERS } from './lessons.ts'

const K = 'geo.volume.summary'

const v = (name: string) => E.v(name)

const word = (t: Toolkit, key: string) => ({
  word: t.say(`geo.volume.word.${key}`),
  meaning: t.say(`geo.volume.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'geo.volume',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-cuboid`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cuboid`),
      math: t.latex(E.eq(v('V'), E.mul(v('a'), v('b'), v('c')))),
    },
    { kind: 'picture', scene: LAYERS, said: t.say(`${K}.layers`) },
    {
      kind: 'rule',
      said: t.say(`${K}.units`),
      math: `1\\,\\text{dm}^3 = 1000\\,\\text{cm}^3 = 1\\,\\text{l}`,
    },
    { kind: 'heading', said: t.say(`${K}.h-surface`) },
    {
      kind: 'rule',
      said: t.say(`${K}.surface`),
      math: t.latex(
        E.eq(
          v('S'),
          E.mul(
            E.num(2),
            E.group(E.add(E.mul(v('a'), v('b')), E.mul(v('a'), v('c')), E.mul(v('b'), v('c')))),
          ),
        ),
      ),
    },
    {
      kind: 'picture',
      scene: { type: 'solid', kind: 'cuboid', net: true, labels: { a: 'a', b: 'b', c: 'c' } },
      said: t.say(`${K}.net`),
    },
    { kind: 'heading', said: t.say(`${K}.h-prism`) },
    {
      kind: 'rule',
      said: t.say(`${K}.prism`),
      math: t.latex(E.eq(v('V'), E.mul(v('G'), v('h')))),
    },
    {
      kind: 'example',
      generator: 'geo.prism.volume.basic',
      level: 0,
      seed: 'summary',
      data: { form: 'right', g: 6, hg: 4, l: 10 } satisfies PrismData,
    },
    { kind: 'heading', said: t.say(`${K}.h-cylinder`) },
    {
      kind: 'rule',
      said: t.say(`${K}.cylinder`, { pi: PI }),
      math: `${t.latex(E.eq(v('V'), E.mul(E.num(PI), E.pow(v('r'), 2), v('h'))))} \\qquad ${t.latex(E.eq(v('M'), E.mul(E.num(2), E.num(PI), v('r'), v('h'))))}`,
    },
    {
      kind: 'example',
      generator: 'geo.cylinder.basic',
      level: 0,
      seed: 'summary',
      data: { form: 'vol-r', r: 3, h: 10 } satisfies CylinderData,
    },
    {
      kind: 'words',
      items: [
        word(t, 'volume'),
        word(t, 'surface'),
        word(t, 'cuboid'),
        word(t, 'prism'),
        word(t, 'base'),
        word(t, 'mantle'),
        word(t, 'litre'),
      ],
    },
  ],
})
