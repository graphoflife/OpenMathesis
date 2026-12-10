/**
 * Lessons of nl.te (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const O = 'nl.te.omte'
const P = 'nl.te.positional'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${O}.purpose`,
    skill: O,
    names: untranslated('um … zu: om … te'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${O}.lesson.explain`,
          dutch(t, { om: 'om … te', te: 'te', ex1: 'Ik ga naar de winkel om brood te kopen.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${O}.lesson.more`,
          dutch(t, {
            om: 'om',
            te: 'te',
            ex2: 'Het is leuk om samen te koken.',
            ex3: 'Ik probeer vroeg op te staan.',
            ex4: 'Je hoeft niet te komen.',
          }),
        ),
      },
      { kind: 'example', generator: `${O}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${O}.basic`, level: 0, said: t.say(`${O}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${P}.posture`,
    skill: P,
    names: untranslated('Hij zit te lezen'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${P}.lesson.explain`, dutch(t, { te: 'te', ex1: 'Hij zit te lezen.' })),
      },
      {
        kind: 'explain',
        said: t.say(
          `${P}.lesson.more`,
          dutch(t, { ex2: 'Zij staat te koken.', ex3: 'Wij liggen op het strand te lezen.' }),
        ),
      },
      { kind: 'example', generator: `${P}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${P}.basic`, level: 0, said: t.say(`${P}.lesson.practice`) },
    ],
  }),
]
