/** Theory to look at for qty.proportion (PLAN.md section 12): tables, Dreisatz, scale, inverse. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { APPLES, applesTable, FENCE } from './lessons.ts'
import { money } from './shared.ts'
import type { ScaleData } from './scale.ts'

const K = 'qty.proportion.summary'

const word = (t: Toolkit, key: string) => ({
  word: t.say(`qty.proportion.word.${key}`),
  meaning: t.say(`qty.proportion.word.${key}.meaning`),
})

/** 18 cm on the Landeskarte 1 : 25 000 (theory note section 11). */
const HIKE: ScaleData = { form: 'to-real', n: 25000, mapMm: 180, realMm: 4500000, unit: 'km' }

export const summary = defineSummary({
  topic: 'qty.proportion',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-table`) },
    { kind: 'rule', said: t.say(`${K}.table-rule`) },
    {
      kind: 'picture',
      scene: applesTable(t),
      said: t.say(`${K}.table-picture`, { p1: money(t, 500), p2: money(t, 1500) }),
    },
    { kind: 'text', said: t.say(`${K}.not-proportional`) },
    { kind: 'heading', said: t.say(`${K}.h-rule3`) },
    { kind: 'rule', said: t.say(`${K}.rule3-rule`) },
    { kind: 'example', generator: 'qty.prop.rule3.basic', level: 1, seed: 'summary', data: APPLES },
    { kind: 'heading', said: t.say(`${K}.h-scale`) },
    { kind: 'rule', said: t.say(`${K}.scale-rule`, { n: 25000, m: 250 }) },
    { kind: 'example', generator: 'qty.scale.basic', level: 1, seed: 'summary', data: HIKE },
    { kind: 'heading', said: t.say(`${K}.h-inverse`) },
    { kind: 'rule', said: t.say(`${K}.inverse-rule`) },
    {
      kind: 'example',
      generator: 'qty.prop.inverse.basic',
      level: 1,
      seed: 'summary',
      data: FENCE,
    },
    {
      kind: 'words',
      items: [
        word(t, 'proportional'),
        word(t, 'inverse'),
        word(t, 'table'),
        word(t, 'rule3'),
        word(t, 'unit-value'),
        word(t, 'scale'),
      ],
    },
  ],
})
