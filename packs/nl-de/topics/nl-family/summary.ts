/** Theory to look at for nl.family (PLAN.md section 12): pairs, bridges, traps, the word list. */
import { defineSummary, type SummaryBlock } from '@openmathesis/pack-sdk'
import { WORDS } from './words.ts'
import { NL, withArticle } from '../../src/dutch.ts'

const K = 'nl.family.summary'

export const summary = defineSummary({
  topic: 'nl.family',
  blocks: (t): SummaryBlock[] => {
    const nl = (s: string) => t.foreign(NL, s)
    return [
      { kind: 'heading', said: t.say(`${K}.h-cards`) },
      {
        kind: 'text',
        said: t.say(`${K}.pairs`, {
          de: nl('de'),
          het: nl('het'),
          ex1: nl('het kind'),
          ex2: nl('het meisje'),
          ex3: nl('het gezin'),
        }),
      },
      { kind: 'rule', said: t.say(`${K}.rule`, { ex1: nl('het gezin'), ex2: nl('de baby') }) },
      { kind: 'example', generator: 'nl.family.cards.cards', level: 0, seed: 'summary' },
      { kind: 'heading', said: t.say(`${K}.h-words`) },
      {
        kind: 'text',
        said: t.say(`${K}.bridges`, {
          ex1: nl('vader'),
          ex2: nl('dochter'),
          ex3: nl('vrouw'),
          ex4: nl('vriend'),
          ex5: nl('mens'),
        }),
      },
      {
        kind: 'text',
        said: t.say(`${K}.traps`, {
          ex1: nl('zus'),
          ex2: nl('zoon'),
          ex3: nl('Neef'),
          ex4: nl('nicht'),
          ex5: nl('Het gezin'),
          ex6: nl('de familie'),
        }),
      },
      { kind: 'text', said: t.say(`${K}.frame`, { ex1: nl('Dit is mijn moeder.') }) },
      { kind: 'example', generator: 'nl.family.words.translate', level: 1, seed: 'summary' },
      { kind: 'heading', said: t.say(`${K}.h-list`) },
      {
        kind: 'words',
        items: WORDS.map((w) => ({
          word: nl(withArticle(w)),
          meaning: { text: w.german, spoken: w.german },
        })),
      },
    ]
  },
})
