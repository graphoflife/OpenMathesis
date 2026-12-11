/**
 * Lessons of qty.time (theory.md section 8): two hands, two jobs (A) and
 * "halb vier" (B) for the key skill qty.clock.hours; counting by fives;
 * jumping to the full hour (C); saying the bundle for conversions.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import type { ClockHoursData } from './clock-hours.ts'
import type { ClockMinutesData } from './clock-minutes.ts'
import { clock, time, timeAt } from './common.ts'
import { timeLine, type DurationData } from './duration.ts'
import type { UnitsData } from './units.ts'

const SEVEN: ClockHoursData = { form: 'read', h: 7, m: 0, shift: 0 }
const HALF_FIVE: ClockHoursData = { form: 'words', h: 4, m: 30, shift: 1 }
const TWENTY_PAST: ClockMinutesData = { form: 'past', h: 3, m: 20, shift: 0 }
const SWIM: DurationData = { form: 'span', context: 'swim', start: 9 * 60 + 45, d: 30, shift: 0 }
const FILM: DurationData = { form: 'span', context: 'film', start: 14 * 60 + 50, d: 100, shift: 0 }
const TWO_FIFTEEN: UnitsData = { form: 'hm-min', a: 2, b: 15 }

export const lessons = [
  defineLesson({
    id: 'qty.clock.hours.hands',
    skill: 'qty.clock.hours',
    names: localized('Zwei Zeiger', 'Deux aiguilles', 'Due lancette', 'Two hands', 'Duas mustras'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.clock.hours.lesson.hands'),
        scene: clock(3, 0),
      },
      {
        kind: 'explain',
        said: t.say('qty.clock.hours.lesson.full'),
        scene: clock(3, 0, { digital: true }),
      },
      {
        kind: 'example',
        generator: 'qty.clock.hours.basic',
        level: 0,
        seed: 'lesson',
        data: SEVEN,
      },
      {
        kind: 'practice',
        generator: 'qty.clock.hours.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.clock.hours.halb',
    skill: 'qty.clock.hours',
    names: localized(
      'Halb vier',
      'Trois heures et demie',
      'Le tre e mezza',
      'Half past three',
      'Las trais e mesa',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.clock.hours.lesson.halb'),
        scene: clock(3, 30),
      },
      {
        kind: 'explain',
        said: t.say('qty.clock.hours.lesson.halb-later'),
        scene: clock(4, 0),
      },
      {
        kind: 'example',
        generator: 'qty.clock.hours.basic',
        level: 1,
        seed: 'lesson',
        data: HALF_FIVE,
      },
      {
        kind: 'practice',
        generator: 'qty.clock.hours.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.clock.minutes.fives',
    skill: 'qty.clock.minutes',
    names: localized(
      'In Fünferschritten',
      'De cinq en cinq',
      'Di cinque in cinque',
      'Counting in fives',
      'En pass da tschintg',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.clock.minutes.lesson.fives', {
          eq: E.eq(E.mul(E.num(4), E.num(5)), E.num(20)),
        }),
        scene: clock(3, 20),
      },
      {
        kind: 'explain',
        said: t.say('qty.clock.minutes.lesson.quarters'),
        scene: clock(3, 45, { digital: true }),
      },
      {
        kind: 'example',
        generator: 'qty.clock.minutes.basic',
        level: 1,
        seed: 'lesson',
        data: TWENTY_PAST,
      },
      {
        kind: 'practice',
        generator: 'qty.clock.minutes.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.time.duration.jump',
    skill: 'qty.time.duration',
    names: localized(
      'Sprung zur vollen Stunde',
      'Sauter à l’heure pleine',
      'Salto all’ora intera',
      'Jump to the full hour',
      'Siglir a l’ura entira',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.time.duration.lesson.jump', {
          start: time(t, 9, 45),
          full: time(t, 10, 0),
          end: time(t, 10, 15),
        }),
        scene: timeLine(t, SWIM.start, SWIM.d),
      },
      {
        kind: 'explain',
        said: t.say('qty.time.duration.lesson.not-hundred'),
      },
      {
        kind: 'example',
        generator: 'qty.time.duration.basic',
        level: 2,
        seed: 'lesson',
        data: FILM,
        intro: t.say('qty.time.duration.lesson.film', {
          start: timeAt(t, FILM.start),
          end: timeAt(t, FILM.start + FILM.d),
        }),
      },
      {
        kind: 'practice',
        generator: 'qty.time.duration.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.time.units.bundle',
    skill: 'qty.time.units',
    names: localized(
      'Bündel von 60',
      'Paquets de 60',
      'Gruppi di 60',
      'Bundles of 60',
      'Fasch da 60',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('qty.time.units.lesson.bundle', {
          eq: E.eq(E.mul(E.num(3), E.num(60)), E.num(180)),
        }),
        scene: clock(4, 0),
      },
      {
        kind: 'example',
        generator: 'qty.time.units.basic',
        level: 2,
        seed: 'lesson',
        data: TWO_FIFTEEN,
      },
      {
        kind: 'practice',
        generator: 'qty.time.units.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
