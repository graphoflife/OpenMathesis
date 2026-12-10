/** Theory to look at for nl.time (theory.md sections 1, 5 and 9). */
import { defineSummary } from '@openmathesis/pack-sdk'
import { DAYS, MONTHS, sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const S = 'nl.time.summary'

/** Dutch word, German meaning (theory.md section 9). */
const WORDS = [
  ['vandaag', 'vandaag'],
  ['morgen', 'morgen'],
  ['gisteren', 'gisteren'],
  ['het uur', 'uur'],
  ['het kwart', 'kwart'],
  ['over', 'over'],
  ['voor', 'voor'],
  ['de klok', 'klok'],
] as const

export const summary = defineSummary({
  topic: 'nl.time',
  blocks: (t) => [
    { kind: 'heading', said: sayNl(t, `${S}.h-days`) },
    {
      kind: 'text',
      said: sayNl(t, `${S}.days`, { days: t.foreign(NL, DAYS.map((d) => d.id).join(', ')) }),
    },
    {
      kind: 'text',
      said: sayNl(t, `${S}.months`, { months: t.foreign(NL, MONTHS.map((d) => d.id).join(', ')) }),
    },
    { kind: 'rule', said: sayNl(t, `${S}.morgen`) },
    { kind: 'heading', said: sayNl(t, `${S}.h-clock`) },
    { kind: 'text', said: sayNl(t, `${S}.clock`, { hetIs: t.foreign(NL, 'Het is …') }) },
    {
      kind: 'rule',
      said: sayNl(t, `${S}.half`, { example: t.foreign(NL, 'half vier') }),
    },
    {
      kind: 'picture',
      scene: { type: 'clock', hours: 3, minutes: 30, digital: true },
    },
    {
      kind: 'text',
      said: sayNl(t, `${S}.five`, { example: t.foreign(NL, 'vijf voor half vier') }),
    },
    {
      kind: 'example',
      generator: 'nl.time.clock.basic',
      level: 3,
      seed: 'summary',
      data: { form: 'write', h: 5, m: 45 },
    },
    { kind: 'heading', said: sayNl(t, `${S}.h-words`) },
    {
      kind: 'words',
      items: WORDS.map(([dutch, key]) => ({
        word: t.foreign(NL, dutch),
        meaning: sayNl(t, `${S}.w-${key}`),
      })),
    },
  ],
})
