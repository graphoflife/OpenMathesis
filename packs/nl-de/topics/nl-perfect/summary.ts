/** Theory to look at for nl.perfect (PLAN.md section 12, theory.md sections 1, 5 and 9). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.perfect.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

const WORDS: readonly (readonly [string, string])[] = [
  ['het voltooid deelwoord', 'participle'],
  ['het hulpwerkwoord', 'auxiliary'],
  ['het zwakke werkwoord', 'weak'],
  ['het sterke werkwoord', 'strong'],
  ['gisteren', 'yesterday'],
  ['al', 'already'],
  ['vorige week', 'last-week'],
]

export const summary = defineSummary({
  topic: 'nl.perfect',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-frame`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.frame`,
        dutch(t, { hebben: 'hebben', zijn: 'zijn', example: 'Gisteren heb ik gewerkt.' }),
      ),
    },
    { kind: 'heading', said: t.say(`${K}.h-weak`) },
    {
      kind: 'rule',
      said: t.say(`${K}.weak`, dutch(t, { gewerkt: 'gewerkt', gewoond: 'gewoond' })),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.weak-special`,
        dutch(t, {
          gepraat: 'gepraat',
          gereisd: 'gereisd',
          geleefd: 'geleefd',
          besteld: 'besteld',
          verhuisd: 'verhuisd',
        }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.perfect.weak.basic',
      level: 2,
      seed: 'summary',
      data: { verb: 'reizen' },
    },
    { kind: 'heading', said: t.say(`${K}.h-strong`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.strong`,
        dutch(t, {
          gegeten: 'gegeten',
          gedronken: 'gedronken',
          geschreven: 'geschreven',
          gegaan: 'gegaan',
          geweest: 'geweest',
          gehad: 'gehad',
          gekocht: 'gekocht',
          gebracht: 'gebracht',
          gedacht: 'gedacht',
          begonnen: 'begonnen',
          vergeten: 'vergeten',
        }),
      ),
    },
    { kind: 'heading', said: t.say(`${K}.h-aux`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.aux`,
        dutch(t, {
          hebben: 'hebben',
          zijn: 'zijn',
          gegaan: 'ik ben gegaan',
          gebleven: 'ik ben gebleven',
          gezeten: 'ik heb gezeten',
        }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.perfect.auxiliary.basic',
      level: 2,
      seed: 'summary',
      data: { sentence: 'school' },
    },
    { kind: 'heading', said: t.say(`${K}.h-words`) },
    {
      kind: 'words',
      items: WORDS.map(([word, key]) => ({
        word: t.foreign(NL, word),
        meaning: t.say(`${K}.w.${key}`),
      })),
    },
  ],
})
