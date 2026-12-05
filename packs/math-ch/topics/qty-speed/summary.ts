/** Theory to look at for qty.speed (PLAN.md section 12, theory.md sections 1, 5 and 9). */
import { E, rat } from '@openmathesis/core'
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import type { CalcData } from './calc.ts'
import type { ConvertData } from './convert.ts'
import { factorLine, MINUTE_EXAMPLE, perHourLine, quarterLine } from './lessons.ts'

const K = 'qty.speed.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`qty.speed.word.${key}`),
  meaning: t.say(`qty.speed.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'qty.speed',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-speed`) },
    { kind: 'text', said: t.say(`${K}.speed`) },
    { kind: 'picture', scene: perHourLine(t), said: t.say(`${K}.speed-picture`) },
    {
      kind: 'rule',
      said: t.say(`${K}.formulas`),
      math: `s = v \\cdot t \\qquad v = s : t \\qquad t = s : v`,
    },
    {
      kind: 'example',
      generator: 'qty.speed.calc.basic',
      level: 1,
      seed: 'summary',
      data: { ask: 'distance', ctx: 'train', v: 120, T: 90 } satisfies CalcData,
    },
    { kind: 'heading', said: t.say(`${K}.h-minutes`) },
    { kind: 'rule', said: t.say(`${K}.minutes`) },
    { kind: 'picture', scene: quarterLine(t) },
    {
      kind: 'example',
      generator: 'qty.speed.calc.basic',
      level: 2,
      seed: 'summary',
      data: MINUTE_EXAMPLE,
    },
    { kind: 'heading', said: t.say(`${K}.h-convert`) },
    {
      kind: 'rule',
      said: t.say(`${K}.convert`),
      math: `1\\,\\text{m/s} = ${t.latex(E.num(rat(18, 5)))}\\,\\text{km/h}`,
    },
    { kind: 'picture', scene: factorLine(t) },
    {
      kind: 'example',
      generator: 'qty.speed.convert.basic',
      level: 1,
      seed: 'summary',
      data: { form: 'kmh-ms', x: 90 } satisfies ConvertData,
    },
    { kind: 'text', said: t.say(`${K}.estimate`) },
    {
      kind: 'words',
      items: [
        word(t, 'speed'),
        word(t, 'average'),
        word(t, 'distance'),
        word(t, 'time'),
        word(t, 'kmh'),
        word(t, 'ms'),
        word(t, 'convert'),
      ],
    },
  ],
})
