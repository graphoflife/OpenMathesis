/** Theory to look at for nl.passive (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.passive.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** Words of theory.md section 9 with their German meaning. */
const WORDS: readonly (readonly [string, string])[] = [
  ['ik word, het wordt, ze worden', 'ich werde, es wird, sie werden'],
  ['het is, ze zijn + deelwoord', 'es ist, sie sind … worden'],
  ['door', 'von, durch (wer es tut)'],
  ['er wordt …', 'es wird …'],
  ['de lijdende vorm', 'das Passiv'],
  ['het voltooid deelwoord', 'das Partizip'],
]

export const summary = defineSummary({
  topic: 'nl.passive',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-present`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.present`,
        dutch(t, {
          worden: 'worden',
          ex1: 'Het huis wordt gebouwd.',
          ex2: 'De huizen worden gebouwd.',
          door: 'door',
          ex3: 'Het boek wordt door de leraar gelezen.',
          ex4: 'Er wordt gedanst.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.passive.present.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-perfect`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.perfect`,
        dutch(t, {
          ex1: 'Het huis is gebouwd.',
          ex2: 'De huizen zijn gebouwd.',
          zijn: 'zijn',
          geworden: 'geworden',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.time`,
        dutch(t, { ex1: 'Het huis wordt gebouwd.', ex2: 'Het huis is gebouwd.' }),
      ),
    },
    { kind: 'example', generator: 'nl.passive.perfect.basic', level: 2, seed: 'summary' },
    {
      kind: 'words',
      items: WORDS.map(([nlWord, de]) => ({
        word: t.foreign(NL, nlWord),
        meaning: { text: de, spoken: de },
      })),
    },
  ],
})
