/** Theory to look at for nl.er (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.er.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** The fused forms with their German counterpart (theory.md section 1.2). */
const FORMS: readonly [string, string][] = [
  ['ermee', 'damit'],
  ['erover', 'darüber'],
  ['ervoor', 'dafür, davor'],
  ['erop', 'darauf'],
  ['erin', 'darin'],
  ['eraan', 'daran'],
  ['ervan', 'davon'],
  ['eruit', 'daraus'],
  ['erom', 'darum'],
  ['ertegen', 'dagegen'],
  ['ernaar', 'danach'],
]

export const summary = defineSummary({
  topic: 'nl.er',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-uses`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.exist`,
        dutch(t, {
          erIs: 'er is',
          erZijn: 'er zijn',
          ex1: 'Er is een probleem.',
          ex2: 'Er zijn twee winkels in de straat.',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.place`,
        dutch(t, { er: 'er', daar: 'daar', ex1: 'Ik woon er al tien jaar.', ex2: 'Daar woon ik.' }),
      ),
    },
    {
      kind: 'rule',
      said: t.say(
        `${K}.quantity`,
        dutch(t, { er: 'er', ex1: 'Heb je broers? – Ja, ik heb er twee.', ex2: 'Ik heb er geen.' }),
      ),
    },
    {
      kind: 'text',
      said: t.say(`${K}.definite`, dutch(t, { er: 'er', ex: 'De fiets staat voor de deur.' })),
    },
    { kind: 'example', generator: 'nl.er.uses.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-pronominal`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.pronominal`,
        dutch(t, {
          er: 'er',
          met: 'met',
          mee: 'mee',
          ex1: 'Ik praat over het examen → Ik praat erover.',
          ex2: 'Ik werk met de computer → Ik werk ermee.',
        }),
      ),
    },
    {
      kind: 'words',
      items: FORMS.map(([nl, de]) => ({
        word: t.foreign(NL, nl),
        meaning: { text: de, spoken: de },
      })),
    },
    { kind: 'text', said: t.say(`${K}.person`, dutch(t, { ex: 'Ik praat met haar.' })) },
    {
      kind: 'text',
      said: t.say(
        `${K}.split`,
        dutch(t, { er: 'er', ex1: 'Ik ben er blij mee.', ex2: 'Wij zijn er trots op.' }),
      ),
    },
    { kind: 'example', generator: 'nl.er.pronominal.basic', level: 2, seed: 'summary' },
  ],
})
