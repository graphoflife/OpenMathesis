/** Theory to look at for nl.word-order (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary } from '@openmathesis/pack-sdk'
import { QUESTION_WORDS } from './data.ts'
import { NL } from '../../src/dutch.ts'

const K = 'nl.word-order.summary'

export const summary = defineSummary({
  topic: 'nl.word-order',
  blocks: (t) => {
    const nl = (s: string) => t.foreign(NL, s)
    return [
      { kind: 'heading', said: t.say(`${K}.h-v2`) },
      {
        kind: 'rule',
        said: t.say(`${K}.v2`, {
          ex1: nl('Ik werk vandaag.'),
          ex2: nl('Vandaag werk ik.'),
        }),
      },
      {
        kind: 'text',
        said: t.say(`${K}.v2-more`, {
          en: nl('en'),
          maar: nl('maar'),
          want: nl('want'),
          of: nl('of'),
          ex: nl('Ik ga morgen naar school.'),
        }),
      },
      { kind: 'example', generator: 'nl.word-order.v2.basic', level: 1, seed: 'summary' },
      { kind: 'heading', said: t.say(`${K}.h-qwords`) },
      {
        kind: 'words',
        items: [
          ...QUESTION_WORDS.map((w) => ({
            word: nl(w.accept[0]!),
            meaning: { text: w.german, spoken: w.german },
          })),
          { word: nl('waar … vandaan'), meaning: { text: 'woher', spoken: 'woher' } },
          { word: nl('waar … naartoe'), meaning: { text: 'wohin', spoken: 'wohin' } },
        ],
      },
      {
        kind: 'rule',
        said: t.say(`${K}.qwords`, {
          wie: nl('wie'),
          hoe: nl('hoe'),
          ex1: nl('Waar kom je vandaan?'),
          ex2: nl('Waar ga je naartoe?'),
        }),
      },
      { kind: 'heading', said: t.say(`${K}.h-questions`) },
      {
        kind: 'rule',
        said: t.say(`${K}.questions`, { ex1: nl('Woon je in Utrecht?'), ex2: nl('Waar woon je?') }),
      },
      { kind: 'example', generator: 'nl.word-order.questions.basic', level: 2, seed: 'summary' },
    ]
  },
})
