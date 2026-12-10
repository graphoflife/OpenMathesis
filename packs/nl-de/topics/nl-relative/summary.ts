/** Theory to look at for nl.relative (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.relative.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** The waar- forms with their German counterpart (theory.md section 1.2). */
const FORMS: readonly [string, string][] = [
  ['waarmee', 'womit, mit dem'],
  ['waarover', 'worüber, über das'],
  ['waarvoor', 'wofür, für das'],
  ['waarop', 'worauf, auf dem'],
  ['waarin', 'worin, in dem'],
  ['waaraan', 'woran, an dem'],
  ['waarvan', 'wovon, von dem'],
  ['waar', 'wo'],
]

export const summary = defineSummary({
  topic: 'nl.relative',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-diedat`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.diedat`,
        dutch(t, {
          de: 'de',
          het: 'het',
          die: 'die',
          dat: 'dat',
          ex1: 'de man die hier woont',
          ex2: 'de man die ik ken',
          ex3: 'het huis dat ik koop',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(`${K}.verb`, dutch(t, { ex: 'Het boek dat ik gisteren heb gelezen, was mooi.' })),
    },
    {
      kind: 'text',
      said: t.say(`${K}.german`, dutch(t, { ex1: 'de auto die', ex2: 'het werk dat' })),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.wat`,
        dutch(t, {
          alles: 'alles, iets, niets',
          wat: 'wat',
          ex1: 'Alles wat ik weet, heb ik van hem geleerd.',
          ex2: 'Hij is te laat, wat mij verbaast.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.relative.diedat.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-waar`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.waar`,
        dutch(t, {
          waar: 'waar',
          ex1: 'het mes waarmee ik snij',
          ex2: 'het boek waarover ik praat',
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
    {
      kind: 'text',
      said: t.say(
        `${K}.wie`,
        dutch(t, {
          wie: 'wie',
          waar: 'waar',
          ex1: 'de man met wie ik werk',
          ex2: 'de stad waar ik woon',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.relative.waar.basic', level: 2, seed: 'summary' },
  ],
})
