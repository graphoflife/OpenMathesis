/** Theory to look at for qty.area-volume-units (PLAN.md section 12). */
import { rat } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { AreaData } from './area.ts'
import type { VolumeData } from './volume.ts'
import type { HaData } from './ha.ts'
import { chainTable, gridPicture } from './lessons.ts'
import { unitTable } from './units.ts'

const K = 'qty.area-volume-units.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`${K}.word.${key}`),
  meaning: t.say(`${K}.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'qty.area-volume-units',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-area`) },
    {
      kind: 'rule',
      said: t.say(`${K}.area-rule`),
      math: '1\\,\\text{m}^2 = 10 \\cdot 10\\,\\text{dm}^2 = 100\\,\\text{dm}^2',
    },
    { kind: 'picture', scene: gridPicture(t, 'cm2'), said: t.say(`${K}.grid`) },
    { kind: 'picture', scene: unitTable(t, 'm2', 'dm2', 305)!, said: t.say(`${K}.table`) },
    {
      kind: 'example',
      generator: 'qty.area.units.basic',
      level: 3,
      seed: 'summary',
      data: { form: 'convert', v: rat(7, 2), from: 'm2', to: 'dm2' } satisfies AreaData,
    },
    { kind: 'heading', said: t.say(`${K}.h-land`) },
    {
      kind: 'rule',
      said: t.say(`${K}.land-rule`),
      math: '1\\,\\text{km}^2 = 100\\,\\text{ha}, \\quad 1\\,\\text{ha} = 100\\,\\text{a}, \\quad 1\\,\\text{a} = 100\\,\\text{m}^2',
    },
    {
      kind: 'example',
      generator: 'qty.area.ha.basic',
      level: 1,
      seed: 'summary',
      data: { form: 'convert', v: rat(5, 2), from: 'ha', to: 'm2' } satisfies HaData,
    },
    { kind: 'heading', said: t.say(`${K}.h-volume`) },
    {
      kind: 'rule',
      said: t.say(`${K}.volume-rule`),
      math: '1\\,\\text{dm}^3 = 10 \\cdot 10 \\cdot 10\\,\\text{cm}^3 = 1000\\,\\text{cm}^3',
    },
    {
      kind: 'picture',
      scene: chainTable(t, ['m3', 'dm3', 'cm3'], [1, 1000, 1000000]),
      said: t.say(`${K}.litre`),
    },
    {
      kind: 'example',
      generator: 'qty.volume.units.basic',
      level: 1,
      seed: 'summary',
      data: { v: rat(5, 2), from: 'l', to: 'cm3' } satisfies VolumeData,
    },
    {
      kind: 'words',
      items: [
        word(t, 'area'),
        word(t, 'square-metre'),
        word(t, 'hectare'),
        word(t, 'volume'),
        word(t, 'cubic-metre'),
        word(t, 'litre'),
      ],
    },
  ],
})
