/** Theory to look at for qty.length (PLAN.md section 12). */
import { E } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { ConvertData } from './common.ts'
import type { KmData } from './km.ts'
import type { DecimalData } from './decimal.ts'
import { len, valueOf, type Len } from './length.ts'
import { STRIP_2_TO_9, TABLE_3M_5CM } from './lessons.ts'

const K = 'qty.length.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`qty.length.word.${key}`),
  meaning: t.say(`qty.length.word.${key}.meaning`),
})

/** A length in LaTeX: 1000\\,\\text{m}. */
const tex = (t: Toolkit, l: Len) => `${t.latex(E.num(valueOf(l)))}\\,\\text{${l.u}}`

/** 1 km = 1000 m, 1 m = 10 dm, 1 dm = 10 cm, 1 cm = 10 mm. */
function factors(t: Toolkit): string {
  const pairs = [
    [len(1, 'km'), len(1000, 'm')],
    [len(1, 'm'), len(10, 'dm')],
    [len(1, 'dm'), len(10, 'cm')],
    [len(1, 'cm'), len(10, 'mm')],
  ] as const
  return pairs.map(([a, b]) => `${tex(t, a)} = ${tex(t, b)}`).join('\\qquad ')
}

export const summary = defineSummary({
  topic: 'qty.length',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-measure`) },
    { kind: 'rule', said: t.say(`${K}.measure`) },
    { kind: 'picture', scene: STRIP_2_TO_9, said: t.say(`${K}.measure-picture`) },
    { kind: 'text', said: t.say(`${K}.benchmark`) },
    { kind: 'heading', said: t.say(`${K}.h-units`) },
    { kind: 'rule', said: t.say(`${K}.units`), math: factors(t) },
    { kind: 'picture', scene: TABLE_3M_5CM, said: t.say(`${K}.table-picture`) },
    {
      kind: 'example',
      generator: 'qty.length.units.basic',
      level: 2,
      seed: 'summary',
      data: { form: 'convert', from: [len(3, 'm'), len(5, 'cm')], to: 'cm' } satisfies ConvertData,
    },
    { kind: 'heading', said: t.say(`${K}.h-km`) },
    {
      kind: 'rule',
      said: t.say(`${K}.km`),
      math: `${tex(t, len(2, 'km'))}\\;${tex(t, len(50, 'm'))} = ${tex(t, len(2000, 'm'))} + ${tex(t, len(50, 'm'))} = ${tex(t, len(2050, 'm'))}`,
    },
    {
      kind: 'example',
      generator: 'qty.length.km.basic',
      level: 3,
      seed: 'summary',
      data: { form: 'split', from: len(2350, 'm'), into: ['km', 'm'] } satisfies KmData,
    },
    { kind: 'heading', said: t.say(`${K}.h-decimal`) },
    { kind: 'rule', said: t.say(`${K}.decimal`) },
    {
      kind: 'example',
      generator: 'qty.length.decimal.basic',
      level: 3,
      seed: 'summary',
      data: { form: 'convert', from: [len(2, 'm'), len(5, 'cm')], to: 'm' } satisfies DecimalData,
    },
    {
      kind: 'words',
      items: [
        word(t, 'length'),
        word(t, 'unit'),
        word(t, 'convert'),
        word(t, 'table'),
        word(t, 'estimate'),
      ],
    },
  ],
})
