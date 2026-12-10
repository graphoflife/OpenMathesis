/** Theory to look at for nl.reflexive (PLAN.md section 12): every skill, in teaching order. */
import { defineSummary, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const K = 'nl.reflexive.summary'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

/** Reflexive in both languages (theory.md section 1.2 A). */
const REFLEXIVE: readonly (readonly [string, string])[] = [
  ['zich haasten', 'sich beeilen'],
  ['zich vergissen', 'sich irren'],
  ['zich schamen', 'sich schämen'],
  ['zich vervelen', 'sich langweilen'],
  ['zich herinneren', 'sich erinnern (ohne aan)'],
  ['zich verslapen', 'verschlafen'],
]

/** Reflexive in German only (theory.md section 1.2 C). */
const NOT_REFLEXIVE: readonly (readonly [string, string])[] = [
  ['blij zijn', 'sich freuen'],
  ['gaan zitten', 'sich setzen'],
  ['uitrusten', 'sich ausruhen'],
  ['bedanken', 'sich bedanken'],
  ['verdwalen', 'sich verlaufen'],
  ['te laat komen', 'sich verspäten'],
]

const words = (t: Toolkit, list: readonly (readonly [string, string])[]) =>
  list.map(([nl, de]) => ({ word: t.foreign(NL, nl), meaning: { text: de, spoken: de } }))

export const summary = defineSummary({
  topic: 'nl.reflexive',
  blocks: (t) => [
    { kind: 'heading', said: t.say(`${K}.h-forms`) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.forms`,
        dutch(t, {
          ik: 'ik',
          me: 'me',
          jij: 'jij',
          je: 'je',
          wij: 'wij',
          ons: 'ons',
          jullie: 'jullie',
          hij: 'hij',
          zij: 'zij',
          u: 'u',
          zich: 'zich',
        }),
      ),
    },
    {
      kind: 'text',
      said: t.say(
        `${K}.position`,
        dutch(t, {
          ex1: 'Ik voel me goed.',
          ex2: 'Ik heb me vergist.',
          ex3: 'dat ik me haast.',
          ex4: 'Voel jij je goed?',
        }),
      ),
    },
    { kind: 'example', generator: 'nl.reflexive.forms.basic', level: 2, seed: 'summary' },
    { kind: 'heading', said: t.say(`${K}.h-verbs`) },
    { kind: 'text', said: t.say(`${K}.refl`, dutch(t, { hebben: 'hebben' })) },
    { kind: 'words', items: words(t, REFLEXIVE) },
    { kind: 'text', said: t.say(`${K}.not`) },
    { kind: 'words', items: words(t, NOT_REFLEXIVE) },
    {
      kind: 'rule',
      said: t.say(
        `${K}.body`,
        dutch(t, { ex1: 'Ik was mijn handen.', ex2: 'Hij poetst zijn tanden.' }),
      ),
    },
    { kind: 'example', generator: 'nl.reflexive.verbs.basic', level: 0, seed: 'summary' },
  ],
})
