/** Theory to look at for nl.subordinate (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { CONJ_MEANING } from './data.ts'
import { NL } from '../../src/dutch.ts'

const K = 'nl.subordinate.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** The conjunctions to know first (theory.md section 1.1). */
const FIRST = ['dat', 'omdat', 'als', 'toen', 'of', 'terwijl', 'wanneer', 'zodat']

export const summary = defineSummary({
  topic: 'nl.subordinate',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    {
      kind: 'words',
      items: FIRST.map((w) => ({
        word: t.foreign(NL, w),
        meaning: { text: CONJ_MEANING[w]!, spoken: CONJ_MEANING[w]! },
      })),
    },
    {
      kind: 'rule',
      said: t.say(
        `${K}.als-toen`,
        dutch(t, {
          toen: 'toen',
          als: 'als',
          of: 'of',
          ex1: 'Toen ik thuiskwam, was het donker.',
          ex2: 'Als het regent, blijf ik thuis.',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.want`,
        dutch(t, {
          want: 'want',
          maar: 'maar',
          en: 'en',
          dus: 'dus',
          ex: 'Ik blijf thuis, want ik ben ziek.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.subordinate.conjunctions.basic', level: 1, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-order`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.order`,
        dutch(t, {
          ex1: 'Ik weet dat hij morgen in Delft werkt.',
          ex2: 'Omdat ik moe ben, ga ik naar bed.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.subordinate.order.basic', level: 3, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-clusters`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.clusters`,
        dutch(t, {
          ex1: 'dat ik moet werken.',
          ex2: 'dat hij heeft gewerkt, dat hij gewerkt heeft.',
          ex3: 'dat ik heb moeten werken.',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.subordinate.clusters.basic', level: 0, seed: 'summary' },
  ],
})
