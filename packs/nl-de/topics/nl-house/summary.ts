/** Theory to look at for nl.house (PLAN.md section 12): pairs, bridges, compounds, the word list. */
import { defineSummary, type SummaryBlock } from '@openmathesis/pack-sdk'
import { WORDS } from './words.ts'
import { NL, withArticle } from '../../src/dutch.ts'

const K = 'nl.house.summary'

export const summary = defineSummary({
  topic: 'nl.house',
  blocks: (t): SummaryBlock[] => {
    const nl = (s: string) => t.foreign(NL, s)
    return [
      { kind: 'heading', said: t.say(`${K}.h-cards`) },
      {
        kind: 'text',
        said: t.say(`${K}.pairs`, {
          de: nl('de'),
          het: nl('het'),
          ex1: nl('het huis'),
          ex2: nl('het raam'),
          ex3: nl('het bed'),
        }),
      },
      { kind: 'rule', said: t.say(`${K}.gender`, { ex1: nl('de kamer'), ex2: nl('het balkon') }) },
      { kind: 'example', generator: 'nl.house.cards.cards', level: 0, seed: 'summary' },
      { kind: 'heading', said: t.say(`${K}.h-words`) },
      {
        kind: 'text',
        said: t.say(`${K}.bridges`, {
          ex1: nl('huis'),
          ex2: nl('deur'),
          ex3: nl('stoel'),
          ex4: nl('muur'),
        }),
      },
      {
        kind: 'rule',
        said: t.say(`${K}.compounds`, {
          ex1: nl('slaap'),
          ex2: nl('de kamer'),
          ex3: nl('de slaapkamer'),
        }),
      },
      {
        kind: 'text',
        said: t.say(`${K}.false-friends`, { ex1: nl('Raam'), ex2: nl('kamer') }),
      },
      {
        kind: 'text',
        said: t.say(`${K}.frame`, { ex1: nl('Dit is de keuken.'), ex2: nl('Waar is de sleutel?') }),
      },
      { kind: 'example', generator: 'nl.house.words.translate', level: 2, seed: 'summary' },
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
