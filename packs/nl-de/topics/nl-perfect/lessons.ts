/**
 * Lessons of nl.perfect (theory.md section 8), one per skill: the theory the
 * autopilot shows when the skill is new. Dutch examples are marked for the
 * Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: 'nl.perfect.weak.kofschip',
    skill: 'nl.perfect.weak',
    names: untranslated("Regelmässige Partizipien und 't kofschip"),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.weak.lesson.explain',
          dutch(t, { gewerkt: 'Ik heb gisteren gewerkt.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.weak.lesson.kofschip',
          dutch(t, { werken: 'werken', werkt: 'gewerkt', wonen: 'wonen', woond: 'gewoond' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.weak.lesson.special',
          dutch(t, { praat: 'gepraat', reizen: 'reizen', gereisd: 'gereisd', besteld: 'besteld' }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.perfect.weak.basic',
        level: 1,
        seed: 'lesson',
        data: { verb: 'maken' },
      },
      {
        kind: 'practice',
        generator: 'nl.perfect.weak.basic',
        level: 0,
        said: t.say('nl.perfect.weak.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.perfect.strong.cognates',
    skill: 'nl.perfect.strong',
    names: untranslated('Unregelmässige Partizipien'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.strong.lesson.explain',
          dutch(t, { gegeten: 'gegeten', gedronken: 'gedronken', gevonden: 'gevonden' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.strong.lesson.vowel',
          dutch(t, {
            geschreven: 'geschreven',
            genomen: 'genomen',
            gekocht: 'gekocht',
            gebracht: 'gebracht',
            begonnen: 'begonnen',
            vergeten: 'vergeten',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.perfect.strong.basic',
        level: 1,
        seed: 'lesson',
        data: { verb: 'drinken' },
      },
      {
        kind: 'practice',
        generator: 'nl.perfect.strong.basic',
        level: 0,
        said: t.say('nl.perfect.strong.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.perfect.auxiliary.movement',
    skill: 'nl.perfect.auxiliary',
    names: untranslated('hebben oder zijn'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.auxiliary.lesson.explain',
          dutch(t, {
            hebben: 'hebben',
            zijn: 'zijn',
            gelezen: 'Ik heb een boek gelezen.',
            gegaan: 'Ik ben naar huis gegaan.',
            geworden: 'Hij is ziek geworden.',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.perfect.auxiliary.lesson.posture',
          dutch(t, {
            hebben: 'hebben',
            gezeten: 'ik heb gezeten',
            fietsenZijn: 'Ik ben naar school gefietst.',
            fietsenHebben: 'Ik heb een uur gefietst.',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.perfect.auxiliary.basic',
        level: 1,
        seed: 'lesson',
        data: { sentence: 'raam', options: ['heeft', 'is', 'hebt'] },
      },
      {
        kind: 'practice',
        generator: 'nl.perfect.auxiliary.basic',
        level: 0,
        said: t.say('nl.perfect.auxiliary.lesson.practice'),
      },
    ],
  }),
]
