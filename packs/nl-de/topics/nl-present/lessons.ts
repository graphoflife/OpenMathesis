/**
 * Lessons of nl.present (theory.md section 8), one per skill: the theory the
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
    id: 'nl.present.stem.recipe',
    skill: 'nl.present.stem',
    names: untranslated('Der Stamm'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.present.stem.lesson.explain',
          dutch(t, { werken: 'werken', werk: 'werk', ikWerk: 'ik werk' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.present.stem.lesson.rules',
          dutch(t, {
            lopen: 'lopen',
            loop: 'loop',
            zitten: 'zitten',
            zit: 'zit',
            schrijven: 'schrijven',
            schrijf: 'schrijf',
            gaan: 'gaan',
            doen: 'doen',
            zien: 'zien',
            ga: 'ga',
            doe: 'doe',
            zie: 'zie',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.present.stem.basic',
        level: 1,
        seed: 'lesson',
        data: { verb: 'lopen' },
      },
      {
        kind: 'practice',
        generator: 'nl.present.stem.basic',
        level: 0,
        said: t.say('nl.present.stem.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.present.endings.table',
    skill: 'nl.present.endings',
    names: untranslated('Ein Stamm, drei Formen'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.present.endings.lesson.explain',
          dutch(t, {
            ikWerk: 'ik werk',
            jijWerkt: 'jij werkt',
            uWerkt: 'u werkt',
            hijWerkt: 'hij werkt',
            wijWerken: 'wij werken',
            jullieWerken: 'jullie werken',
            zijWerken: 'zij werken',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.present.endings.lesson.german',
          dutch(t, { hijWerkt: 'hij werkt', jullieWerken: 'jullie werken' }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.present.endings.basic',
        level: 2,
        seed: 'lesson',
        data: { frame: 'werken-amsterdam', person: 'jij' },
      },
      {
        kind: 'practice',
        generator: 'nl.present.endings.basic',
        level: 0,
        said: t.say('nl.present.endings.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.present.inversion.question',
    skill: 'nl.present.inversion',
    names: untranslated('Werk jij? Fragen'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.present.inversion.lesson.explain',
          dutch(t, {
            jij: 'jij',
            je: 'je',
            jijWerkt: 'Jij werkt.',
            werkJij: 'Werk jij?',
            werkJe: 'Werk je?',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.present.inversion.lesson.others',
          dutch(t, { werktU: 'Werkt u?', werktHij: 'Werkt hij?', werktZij: 'Werkt zij?' }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.present.inversion.basic',
        level: 3,
        seed: 'lesson',
        data: { frame: 'werken-amsterdam', person: 'jij' },
      },
      {
        kind: 'practice',
        generator: 'nl.present.inversion.basic',
        level: 0,
        said: t.say('nl.present.inversion.lesson.practice'),
      },
    ],
  }),
]
