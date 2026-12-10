/** Theory to look at for nl.past (PLAN.md section 12, theory.md sections 1, 5 and 9). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.past.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

const WORDS: readonly (readonly [string, string])[] = [
  ['de verleden tijd', 'past'],
  ['de voltooide tijd', 'perfect'],
  ['gisteren', 'yesterday'],
  ['vroeger', 'earlier'],
  ['toen', 'then'],
  ['net', 'just'],
  ['ooit', 'ever'],
]

export const summary = defineSummary({
  topic: 'nl.past',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-when`) },
    {
      kind: 'text',
      said: t.say(
        `${K}.when`,
        dutch(t, { example: 'Gisteren ging ik naar de markt. Ik kocht kaas en brood.' }),
      ),
    },
    { kind: 'heading', said: t.say(`${K}.h-weak`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.weak`,
        dutch(t, { werkte: 'ik werkte', woonde: 'ik woonde', werkten: 'wij werkten' }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.weak-special`,
        dutch(t, {
          praatte: 'praatte',
          antwoordde: 'antwoordde',
          leefde: 'leefde',
          reisde: 'reisde',
        }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.past.weak.basic',
      level: 2,
      seed: 'summary',
      data: { verb: 'wachten', subject: 'ik' },
    },
    { kind: 'heading', said: t.say(`${K}.h-strong`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.strong`,
        dutch(t, {
          was: 'was',
          waren: 'waren',
          had: 'had',
          hadden: 'hadden',
          ging: 'ging',
          kwam: 'kwam',
          zag: 'zag',
          las: 'las',
          lazen: 'lazen',
          kocht: 'kocht',
          dacht: 'dacht',
          kon: 'kon',
          moest: 'moest',
          mocht: 'mocht',
          wilde: 'wilde',
        }),
      ),
    },
    { kind: 'heading', said: t.say(`${K}.h-use`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.use`,
        dutch(t, {
          was: 'was',
          had: 'had',
          vroeger: 'vroeger',
          toen: 'toen',
          al: 'al',
          net: 'net',
          ooit: 'ooit',
          nooit: 'nog nooit',
        }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.past.use.basic',
      level: 1,
      seed: 'summary',
      data: {
        item: 'net',
        options: ['Nee, dank je, ik at net', 'Nee, dank je, ik heb net gegeten'],
      },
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
