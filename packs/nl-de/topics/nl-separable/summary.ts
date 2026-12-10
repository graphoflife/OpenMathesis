/** Theory to look at for nl.separable (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { verbByInf } from './data.ts'
import { NL } from '../../src/dutch.ts'

const K = 'nl.separable.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** The verbs to learn first, with their German meaning (theory.md section 9). */
const FIRST = [
  'opbellen',
  'opstaan',
  'aankomen',
  'uitnodigen',
  'meenemen',
  'opruimen',
  'afwassen',
  'terugkomen',
]

export const summary = defineSummary({
  topic: 'nl.separable',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-present`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.present`,
        dutch(t, {
          ex1: 'Ik bel je morgen op.',
          ex2: 'Morgen bel ik je op.',
          gaan: 'gaan',
          ex3: 'Ik wil je opbellen.',
        }),
      ),
    },
    {
      kind: 'words',
      items: FIRST.map((inf) => {
        const verb = verbByInf(inf)
        return {
          word: t.foreign(NL, `${verb.inf}: ik ${verb.stem} ${verb.prefix}`),
          meaning: { text: verb.german, spoken: verb.german },
        }
      }),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.prefix`,
        dutch(t, { insep: 'be-, ge-, her-, ver-, ont-, er-', ex: 'Ik begrijp het.' }),
      ),
    },
    { kind: 'example', generator: 'nl.separable.present.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-perfect`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.perfect`,
        dutch(t, {
          ge: 'ge',
          ex1: 'op-ge-beld',
          ex2: 'aan-ge-komen',
          ex3: 'Ik heb je opgebeld.',
          ex4: 'De trein is aangekomen.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.separable.perfect.basic', level: 3, seed: 'summary' },
  ],
})
