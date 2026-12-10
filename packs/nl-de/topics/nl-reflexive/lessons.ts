/**
 * Lessons of nl.reflexive (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const F = 'nl.reflexive.forms'
const W = 'nl.reflexive.verbs'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${F}.mirror`,
    skill: F,
    names: untranslated('me, je, zich, ons'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.explain`,
          dutch(t, {
            ik: 'ik',
            me: 'me',
            jij: 'jij',
            jullie: 'jullie',
            je: 'je',
            wij: 'wij',
            ons: 'ons',
            zich: 'zich',
            ex1: 'Ik haast me.',
            ex2: 'Hij haast zich.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.more`,
          dutch(t, {
            ex3: 'Ik voel me goed.',
            ex4: 'Ik heb me vergist.',
            hem: 'hem',
            ex5: 'Hij wast zich. Hij wast hem.',
          }),
        ),
      },
      { kind: 'example', generator: `${F}.basic`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${W}.two-lists`,
    skill: W,
    names: untranslated('Reflexiv oder nicht?'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${W}.lesson.explain`,
          dutch(t, {
            ex1: 'Ik haast me.',
            ex2: 'Hij vergist zich.',
            ex3: 'Ik heb me verslapen.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${W}.lesson.more`,
          dutch(t, {
            ex4: 'Ik ben blij.',
            ex5: 'Ik ga zitten.',
            ex6: 'Ik rust uit.',
            ex7: 'Ik was mijn handen.',
          }),
        ),
      },
      { kind: 'example', generator: `${W}.basic`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${W}.basic`, level: 0, said: t.say(`${W}.lesson.practice`) },
    ],
  }),
]
