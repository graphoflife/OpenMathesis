/**
 * Lessons of nl.modals (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const F = 'nl.modals.forms'
const S = 'nl.modals.sentence'
const Z = 'nl.modals.future'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries({ ...COMMON, ...words }).map(([k, w]) => [k, t.foreign(NL, w)]))

/** Dutch words the German texts name. */
const COMMON: Record<string, string> = {
  ik: 'ik',
  hij: 'hij',
  jij: 'jij',
  u: 'u',
  je: 'je',
  kunnen: 'kunnen',
  moeten: 'moeten',
  willen: 'willen',
  mogen: 'mogen',
  zullen: 'zullen',
  gaan: 'gaan',
}

export const lessons = [
  defineLesson({
    id: `${F}.table`,
    skill: F,
    names: untranslated('Die Formen der Modalverben'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.explain`,
          dutch(t, {
            kunnen: 'kunnen',
            moeten: 'moeten',
            willen: 'willen',
            mogen: 'mogen',
            zullen: 'zullen',
            ikKan: 'ik kan',
            hijKan: 'hij kan',
            wijKunnen: 'wij kunnen',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.jij`,
          dutch(t, {
            jijKunt: 'jij kunt',
            jijWilt: 'jij wilt',
            jijKan: 'jij kan',
            kunJe: 'Kun je mij helpen?',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${F}.lesson.mogen`,
          dutch(t, { mogen: 'mogen', magIk: 'Mag ik?', kaas: 'Ik vind kaas lekker.' }),
        ),
      },
      { kind: 'example', generator: `${F}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${S}.frame`,
    skill: S,
    names: untranslated('Der Infinitiv am Satzende'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${S}.lesson.explain`, dutch(t, { ex: 'Ik wil morgen fietsen.' })),
      },
      {
        kind: 'explain',
        said: t.say(
          `${S}.lesson.more`,
          dutch(t, { ex1: 'Morgen wil ik fietsen.', ex2: 'Kun je morgen komen?', te: 'te' }),
        ),
      },
      { kind: 'example', generator: `${S}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${S}.basic`, level: 0, said: t.say(`${S}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${Z}.gaan`,
    skill: Z,
    names: untranslated('Die Zukunft mit gaan'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          `${Z}.lesson.explain`,
          dutch(t, { worden: 'worden', gaan: 'gaan', ex1: 'Ik ga morgen koken.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          `${Z}.lesson.more`,
          dutch(t, {
            gaan: 'gaan',
            forms: 'ik ga, jij gaat, hij gaat, wij gaan',
            ex2: 'Het gaat regenen.',
            ex3: 'Ga je morgen werken?',
          }),
        ),
      },
      { kind: 'example', generator: `${Z}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${Z}.basic`, level: 0, said: t.say(`${Z}.lesson.practice`) },
    ],
  }),
]
