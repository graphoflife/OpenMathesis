/**
 * Lessons of nl.separable (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const P = 'nl.separable.present'
const Q = 'nl.separable.perfect'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${P}.split`,
    skill: P,
    names: untranslated('Die Vorsilbe ans Ende'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${P}.lesson.explain`,
          dutch(t, { inf: 'opbellen', ex: 'Ik bel je morgen op.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${P}.lesson.more`,
          dutch(t, {
            ex1: 'Kom je mee?',
            gaan: 'gaan',
            ex2: 'Ik wil je graag opbellen.',
            opbellen: 'opbellen',
            uitnodigen: 'uitnodigen',
          }),
        ),
      },
      { kind: 'example', generator: `${P}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${P}.basic`, level: 0, said: t.say(`${P}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${Q}.sandwich`,
    skill: Q,
    names: untranslated('ge- in der Mitte'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${Q}.lesson.explain`,
          dutch(t, { ge: 'ge', ex1: 'opgebeld', ex2: 'opgeruimd', ex3: 'meegenomen' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${Q}.lesson.more`,
          dutch(t, {
            hebben: 'hebben',
            zijn: 'zijn',
            ge: 'ge',
            insep: 'be-, ver-, ont-',
            ex4: 'Ik heb je opgebeld.',
            ex5: 'De trein is aangekomen.',
            ex6: 'begrijpen – begrepen',
          }),
        ),
      },
      { kind: 'example', generator: `${Q}.basic`, level: 0, seed: 'lesson' },
      { kind: 'practice', generator: `${Q}.basic`, level: 0, said: t.say(`${Q}.lesson.practice`) },
    ],
  }),
]
