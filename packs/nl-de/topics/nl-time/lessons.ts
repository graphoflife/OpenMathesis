/** Lessons of nl.time (theory.md section 8): the calendar bridge and "halb = half". */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { DAYS, MONTHS, sayNl } from './words.ts'
import { NL } from '../../src/dutch.ts'

const D = 'nl.time.days'
const C = 'nl.time.clock'

export const lessons = [
  defineLesson({
    id: `${D}.main`,
    skill: D,
    names: untranslated('Wochentage und Monate'),
    cards: (t) => [
      {
        kind: 'explain',
        said: sayNl(t, `${D}.lesson.days`, {
          days: t.foreign(NL, DAYS.map((d) => d.id).join(', ')),
          woensdag: t.foreign(NL, 'woensdag'),
        }),
      },
      {
        kind: 'explain',
        said: sayNl(t, `${D}.lesson.months`, {
          months: t.foreign(NL, MONTHS.map((d) => d.id).join(', ')),
          traps: t.foreign(NL, 'maart, mei, augustus'),
        }),
      },
      {
        kind: 'example',
        generator: `${D}.basic`,
        level: 1,
        seed: 'lesson',
        data: { form: 'translate', word: 'woensdag' },
      },
      { kind: 'explain', said: sayNl(t, `${D}.lesson.words`) },
      {
        kind: 'practice',
        generator: `${D}.basic`,
        level: 0,
        said: sayNl(t, `${D}.lesson.practice`),
      },
    ],
  }),
  defineLesson({
    id: `${C}.main`,
    skill: C,
    names: untranslated('Die Uhrzeit'),
    cards: (t) => [
      {
        kind: 'explain',
        said: sayNl(t, `${C}.lesson.explain`),
        scene: { type: 'clock', hours: 3, minutes: 15, digital: true },
      },
      {
        kind: 'explain',
        said: sayNl(t, `${C}.lesson.half`, {
          halfExample: t.foreign(NL, 'half vier'),
          beforeHalf: t.foreign(NL, 'tien voor half vier'),
        }),
        scene: { type: 'clock', hours: 3, minutes: 30, digital: true },
      },
      {
        kind: 'example',
        generator: `${C}.basic`,
        level: 5,
        seed: 'lesson',
        data: { form: 'write', h: 3, m: 20 },
      },
      {
        kind: 'practice',
        generator: `${C}.basic`,
        level: 0,
        said: sayNl(t, `${C}.lesson.practice`),
      },
    ],
  }),
]
