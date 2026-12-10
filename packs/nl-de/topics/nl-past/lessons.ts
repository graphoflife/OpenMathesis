/**
 * Lessons of nl.past (theory.md section 8), one per skill: the theory the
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
    id: 'nl.past.weak.kofschip',
    skill: 'nl.past.weak',
    names: untranslated("Regelmässiges Imperfekt und 't kofschip"),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.past.weak.lesson.explain',
          dutch(t, { ging: 'Gisteren ging ik naar de markt. Ik kocht kaas.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.past.weak.lesson.kofschip',
          dutch(t, { werkte: 'ik werkte', woonde: 'ik woonde', werkten: 'wij werkten' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.past.weak.lesson.special',
          dutch(t, {
            praatte: 'praatte',
            antwoordde: 'antwoordde',
            reizen: 'reizen',
            reisde: 'reisde',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.past.weak.basic',
        level: 1,
        seed: 'lesson',
        data: { verb: 'maken', subject: 'wij' },
      },
      {
        kind: 'practice',
        generator: 'nl.past.weak.basic',
        level: 0,
        said: t.say('nl.past.weak.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.past.strong.cognates',
    skill: 'nl.past.strong',
    names: untranslated('Unregelmässiges Imperfekt'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.past.strong.lesson.explain',
          dutch(t, {
            kwam: 'kwam',
            kwamen: 'kwamen',
            zag: 'zag',
            zagen: 'zagen',
            gaf: 'gaf',
            gaven: 'gaven',
          }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.past.strong.lesson.was',
          dutch(t, { was: 'was', waren: 'waren', had: 'had', hadden: 'hadden' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.past.strong.lesson.more',
          dutch(t, {
            las: 'las',
            lazen: 'lazen',
            schreef: 'schreef',
            schreven: 'schreven',
            kocht: 'kocht',
            dacht: 'dacht',
            kon: 'kon',
            moest: 'moest',
            mocht: 'mocht',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.past.strong.basic',
        level: 1,
        seed: 'lesson',
        data: { verb: 'komen', subject: 'ik' },
      },
      {
        kind: 'practice',
        generator: 'nl.past.strong.basic',
        level: 0,
        said: t.say('nl.past.strong.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.past.use.story',
    skill: 'nl.past.use',
    names: untranslated('Imperfekt oder Perfekt'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.past.use.lesson.explain',
          dutch(t, { story: 'Er was eens een koning. Hij woonde in een groot kasteel.' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.past.use.lesson.perfect',
          dutch(t, {
            al: 'al',
            net: 'net',
            ooit: 'ooit',
            nooit: 'nog nooit',
            news: 'Ik heb net gegeten.',
            was: 'was',
            had: 'had',
            moe: 'Ik was gisteren erg moe.',
          }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.past.use.basic',
        level: 0,
        seed: 'lesson',
        data: {
          item: 'water',
          options: ['Het water is erg koud geweest', 'Het water was erg koud'],
        },
      },
      {
        kind: 'practice',
        generator: 'nl.past.use.basic',
        level: 0,
        said: t.say('nl.past.use.lesson.practice'),
      },
    ],
  }),
]
