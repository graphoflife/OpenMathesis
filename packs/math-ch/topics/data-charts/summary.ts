/** Theory to look at for data.charts (PLAN.md section 12): tally, bar charts, tables, line graphs. */
import { defineSummary } from '@openmathesis/pack-sdk'
import {
  barPicture,
  BUS,
  FRUIT_TALLY,
  LIBRARY,
  linePicture,
  MAY_DAY,
  SCHOOL_WAY,
  tablePicture,
  tallyPicture,
  TRIP_VOTES,
} from './examples.ts'

const K = 'data.charts.summary'

export const summary = defineSummary({
  topic: 'data.charts',
  blocks: (t) => [
    { kind: 'text', said: t.say(`${K}.intro`) },
    { kind: 'heading', said: t.say(`${K}.h-tally`) },
    { kind: 'picture', scene: tallyPicture(t, FRUIT_TALLY), said: t.say(`${K}.tally`) },
    { kind: 'heading', said: t.say(`${K}.h-bar`) },
    { kind: 'picture', scene: barPicture(t, SCHOOL_WAY), said: t.say(`${K}.more`) },
    { kind: 'rule', said: t.say(`${K}.axis`) },
    {
      kind: 'example',
      generator: 'data.bar.read.basic',
      level: 2,
      seed: 'summary',
      data: TRIP_VOTES,
    },
    { kind: 'heading', said: t.say(`${K}.h-table`) },
    { kind: 'picture', scene: tablePicture(t, LIBRARY), said: t.say(`${K}.table`) },
    { kind: 'example', generator: 'data.table.read.basic', level: 3, seed: 'summary', data: BUS },
    { kind: 'heading', said: t.say(`${K}.h-line`) },
    { kind: 'picture', scene: linePicture(t, MAY_DAY), said: t.say(`${K}.line`) },
    {
      kind: 'words',
      items: ['tally', 'bundle', 'column', 'pictogram', 'axis', 'line', 'frequency'].map((w) => ({
        word: t.say(`${K}.word.${w}`),
        meaning: t.say(`${K}.meaning.${w}`),
      })),
    },
  ],
})
