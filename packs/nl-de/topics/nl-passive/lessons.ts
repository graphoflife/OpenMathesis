/**
 * Lessons of nl.passive (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const R = 'nl.passive.present'
const F = 'nl.passive.perfect'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${R}.worden`,
    skill: R,
    names: untranslated('Het huis wordt gebouwd'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${R}.lesson.explain`,
          dutch(t, { worden: 'worden', ex1: 'Het huis wordt gebouwd.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${R}.lesson.more`,
          dutch(t, {
            ex2: 'De huizen worden gebouwd.',
            door: 'door',
            ex3: 'Het boek wordt door de leraar gelezen.',
            er: 'er',
            ex4: 'Er wordt gedanst.',
          }),
        ),
      },
      { kind: 'example', generator: `${R}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${R}.basic`, level: 0, said: t.say(`${R}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${F}.zijn`,
    skill: F,
    names: untranslated('Het huis is gebouwd'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${F}.lesson.explain`, dutch(t, { ex1: 'Het huis is gebouwd.' })),
      },
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.more`,
          dutch(t, {
            zijn: 'zijn',
            is: 'is',
            ex1: 'Het huis is gebouwd.',
            ex2: 'De huizen zijn gebouwd.',
            ex3: 'Het huis wordt gebouwd.',
          }),
        ),
      },
      { kind: 'example', generator: `${F}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
]
