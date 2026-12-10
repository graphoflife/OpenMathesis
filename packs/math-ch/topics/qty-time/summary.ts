/**
 * Theory to look at for qty.time (PLAN.md section 12), in teaching order:
 * reading the clock, the 24-hour clock, durations, units.
 */
import { E } from '@openmathesis/core'
import { defineSummary, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import type { DurationData } from './duration.ts'
import { clock } from './common.ts'
import type { UnitsData } from './units.ts'

const K = 'qty.time.summary'
const n = E.num

const SWIM: DurationData = { form: 'span', context: 'swim', start: 9 * 60 + 45, d: 30, shift: 0 }
const TWO_FIFTEEN: UnitsData = { form: 'hm-min', a: 2, b: 15 }

const word = (t: Toolkit, key: string): { word: Said; meaning: Said } => ({
  word: t.say(`${K}.word.${key}`),
  meaning: t.say(`${K}.word.${key}.meaning`),
})

export const summary = defineSummary({
  topic: 'qty.time',
  blocks: (t) => {
    const unit = (key: 'h' | 'min' | 's' | 'd') => `\\,\\text{${t.unit(key).text}}`
    return [
      { kind: 'heading', said: t.say(`${K}.h-clock`) },
      { kind: 'picture', scene: clock(3, 0), said: t.say(`${K}.hands`) },
      { kind: 'picture', scene: clock(3, 30), said: t.say(`${K}.half`) },
      { kind: 'picture', scene: clock(3, 45, { digital: true }), said: t.say(`${K}.quarters`) },
      {
        kind: 'rule',
        said: t.say(`${K}.afternoon`),
        math: t.latex(E.eq(E.add(n(3), n(12)), n(15))),
      },
      { kind: 'heading', said: t.say(`${K}.h-duration`) },
      { kind: 'text', said: t.say(`${K}.jump`) },
      {
        kind: 'example',
        generator: 'qty.time.duration.basic',
        level: 1,
        seed: 'summary',
        data: SWIM,
      },
      { kind: 'heading', said: t.say(`${K}.h-units`) },
      {
        kind: 'rule',
        said: t.say(`${K}.units`),
        math: [
          `1${unit('d')} = 24${unit('h')}`,
          `1${unit('h')} = 60${unit('min')}`,
          `1${unit('min')} = 60${unit('s')}`,
        ].join(' \\qquad '),
      },
      {
        kind: 'example',
        generator: 'qty.time.units.basic',
        level: 2,
        seed: 'summary',
        data: TWO_FIFTEEN,
      },
      {
        kind: 'words',
        items: [
          word(t, 'time'),
          word(t, 'duration'),
          word(t, 'short-hand'),
          word(t, 'long-hand'),
          word(t, 'quarter'),
          word(t, 'timetable'),
        ],
      },
    ]
  },
})
