/** Theory to look at for nl.articles (PLAN.md section 12): de/het, the rules, dit/dat/deze/die. */
import { defineSummary } from '@openmathesis/pack-sdk'

const K = 'nl.articles.summary'

export const summary = defineSummary({
  topic: 'nl.articles',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-dehet`) },
    { kind: 'text', said: t.say(`${K}.dehet`) },
    { kind: 'rule', said: t.say(`${K}.pairs`) },
    { kind: 'text', said: t.say(`${K}.een`) },
    { kind: 'heading', said: t.say(`${K}.h-rules`) },
    { kind: 'rule', said: t.say(`${K}.rule-het`) },
    { kind: 'rule', said: t.say(`${K}.rule-de`) },
    { kind: 'example', generator: 'nl.articles.rules.choose', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-demonstratives`) },
    { kind: 'rule', said: t.say(`${K}.demonstratives`) },
    { kind: 'example', generator: 'nl.articles.demonstratives.choose', level: 3, seed: 'summary' },
    {
      kind: 'words',
      items: ['article', 'diminutive', 'plural'].map((w) => ({
        word: t.say(`${K}.w.${w}`),
        meaning: t.say(`${K}.w.${w}.meaning`),
      })),
    },
  ],
})
