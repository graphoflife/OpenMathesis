/** Theory to look at for nl.present (PLAN.md section 12, theory.md sections 1, 4 and 9). */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.present.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

const PRONOUNS = {
  ik: 'ik',
  jij: 'jij',
  je: 'je',
  u: 'u',
  hij: 'hij',
  zij: 'zij',
  wij: 'wij',
  jullie: 'jullie',
}

const WORDS: readonly (readonly [string, string])[] = [
  ['het werkwoord', 'verb'],
  ['de infinitief', 'infinitive'],
  ['de stam', 'stem'],
  ['de uitgang', 'ending'],
  ['de tegenwoordige tijd', 'present'],
  ['de vraag', 'question'],
]

export const summary = defineSummary({
  topic: 'nl.present',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-stem`) },
    { kind: 'text', said: t.say(`${K}.stem`, dutch(t, { werken: 'werken', werk: 'werk' })) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.stem-rules`,
        dutch(t, {
          lopen: 'lopen',
          loop: 'loop',
          zitten: 'zitten',
          zit: 'zit',
          schrijven: 'schrijven',
          schrijf: 'schrijf',
          reizen: 'reizen',
          reis: 'reis',
          gaan: 'gaan',
          ga: 'ga',
          doen: 'doen',
          doe: 'doe',
        }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.present.stem.basic',
      level: 2,
      seed: 'summary',
      data: { verb: 'schrijven' },
    },
    { kind: 'heading', said: t.say(`${K}.h-endings`) },
    { kind: 'rule', said: t.say(`${K}.endings`, dutch(t, PRONOUNS)) },
    { kind: 'text', said: t.say(`${K}.german`, dutch(t, { jullieWerken: 'jullie werken' })) },
    {
      kind: 'text',
      said: t.say(`${K}.td`, dutch(t, { hijPraat: 'hij praat', hijVindt: 'hij vindt' })),
    },
    {
      kind: 'example',
      generator: 'nl.present.endings.basic',
      level: 2,
      seed: 'summary',
      data: { frame: 'wonen-utrecht', person: 'hij' },
    },
    { kind: 'heading', said: t.say(`${K}.h-inversion`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.inversion`,
        dutch(t, { ...PRONOUNS, werkJij: 'Werk jij?', werktHij: 'Werkt hij?', werktU: 'Werkt u?' }),
      ),
    },
    {
      kind: 'example',
      generator: 'nl.present.inversion.basic',
      level: 3,
      seed: 'summary',
      data: { frame: 'wonen-utrecht', person: 'je' },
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
