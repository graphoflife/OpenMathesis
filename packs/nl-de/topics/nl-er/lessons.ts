/**
 * Lessons of nl.er (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const U = 'nl.er.uses'
const P = 'nl.er.pronominal'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${U}.four`,
    skill: U,
    names: untranslated('Das kleine Wort er'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${U}.lesson.explain`,
          dutch(t, {
            er: 'er',
            ex1: 'Er is een probleem.',
            ex2: 'Ik heb er twee.',
            ex3: 'Ik woon er al tien jaar.',
            hij: 'hij',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${U}.lesson.more`,
          dutch(t, {
            er: 'er',
            ex1: 'Er is een kat in de tuin.',
            ex2: 'Er zijn twee winkels.',
            ex3: 'De fiets staat voor de deur.',
          }),
        ),
      },
      { kind: 'example', generator: `${U}.basic`, level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: `${U}.basic`,
        level: 0,
        said: t.say(`${U}.lesson.practice`, dutch(t, { erIs: 'er is', erZijn: 'er zijn' })),
      },
    ],
  }),
  defineLesson({
    id: `${P}.da`,
    skill: P,
    names: untranslated('erover, ermee: wie «darüber, damit»'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${P}.lesson.explain`,
          dutch(t, {
            er: 'er',
            ex1: 'erover',
            ex2: 'ervoor',
            ex3: 'ermee',
            met: 'met',
            mee: 'mee',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${P}.lesson.more`,
          dutch(t, { ex1: 'Ik praat met haar.', ex2: 'Ik ben er blij mee.' }),
        ),
      },
      { kind: 'example', generator: `${P}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${P}.basic`, level: 0, said: t.say(`${P}.lesson.practice`) },
    ],
  }),
]
