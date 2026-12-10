/**
 * Lessons of nl.relative (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const D = 'nl.relative.diedat'
const W = 'nl.relative.waar'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: `${D}.two`,
    skill: D,
    names: untranslated('Zwei Wörter statt sieben'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${D}.lesson.explain`,
          dutch(t, {
            die: 'die',
            dat: 'dat',
            de: 'de',
            het: 'het',
            ex1: 'de man die hier woont',
            ex2: 'het huis dat ik koop',
            ex3: 'de huizen die ik ken',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${D}.lesson.more`,
          dutch(t, {
            ex1: 'De man die naast mij woont, is aardig.',
            ex2: 'De man die ik ken, is aardig.',
            auto: 'de auto',
            ex3: 'de auto die voor de deur staat',
          }),
        ),
      },
      { kind: 'example', generator: `${D}.basic`, level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: `${D}.basic`,
        level: 0,
        said: t.say(`${D}.lesson.practice`, dutch(t, { die: 'die', dat: 'dat' })),
      },
    ],
  }),
  defineLesson({
    id: `${W}.womit`,
    skill: W,
    names: untranslated('waarmee wie «womit»'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${W}.lesson.explain`,
          dutch(t, {
            waar: 'waar',
            ex1: 'Het mes waarmee ik snij, is scherp.',
            ex2: 'Het boek waarover ik praat, is nieuw.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${W}.lesson.more`,
          dutch(t, {
            wie: 'wie',
            waar: 'waar',
            ex1: 'De man met wie ik werk, is mijn baas.',
            ex2: 'De stad waar ik woon, is klein.',
          }),
        ),
      },
      { kind: 'example', generator: `${W}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${W}.basic`, level: 0, said: t.say(`${W}.lesson.practice`) },
    ],
  }),
]
