/**
 * Lessons of qty.speed (theory.md section 8): A "how far in one hour" on the double number line,
 * B "minutes are not decimals" with the minute route, D converting with 3.6.
 */
import { rat } from '@openmathesis/core'
import {
  defineLesson,
  type DoubleLineScene,
  type TableScene,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'
import type { CalcData } from './calc.ts'
import { qty, time, unitText } from './common.ts'
import type { ConvertData } from './convert.ts'

/** 80 km/h on the double number line: 30 min, 1 h, 2 h (theory.md section 1). */
export function perHourLine(t: Toolkit): DoubleLineScene {
  return {
    type: 'double-line',
    marks: [
      { at: 0, top: '0', bottom: '0' },
      { at: 0.25, top: t.num(40), bottom: time(t, 30).text },
      { at: 0.5, top: t.num(80), bottom: time(t, 60).text, tone: 'b' },
      { at: 1, top: t.num(160), bottom: time(t, 120).text, tone: 'a' },
    ],
    topUnit: unitText(t, 'km'),
  }
}

/** One hour in quarters: minutes below, decimal hours above. */
export function quarterLine(t: Toolkit): DoubleLineScene {
  const q = [0, 15, 30, 45, 60]
  return {
    type: 'double-line',
    bar: true,
    marks: q.map((m) => ({ at: m / 60, top: t.num(rat(m, 60)), bottom: t.num(m) })),
    topUnit: unitText(t, 'h'),
    bottomUnit: unitText(t, 'min'),
  }
}

/** m/s above, km/h below: 5, 10, 20 m/s. */
export function factorLine(t: Toolkit): DoubleLineScene {
  return {
    type: 'double-line',
    marks: [0, 5, 10, 20].map((ms) => ({
      at: ms / 20,
      top: t.num(ms),
      bottom: t.num(rat(ms * 18, 5)),
      ...(ms === 10 ? { tone: 'a' as const } : {}),
    })),
    topUnit: unitText(t, 'ms'),
    bottomUnit: unitText(t, 'kmh'),
  }
}

/** 24 km in 1 h 20 min, through 20 min (the minute route). */
export function minuteTable(t: Toolkit): TableScene {
  return {
    type: 'table',
    firstColumnHeader: true,
    rows: [
      [
        t.msg('qty.speed.calc.word.distance'),
        qty(t, 'km', 24).text,
        qty(t, 'km', 6).text,
        qty(t, 'km', 18).text,
      ],
      [t.msg('qty.speed.calc.word.time'), time(t, 80).text, time(t, 20).text, time(t, 60).text],
    ],
  }
}

export const MINUTE_EXAMPLE: CalcData = { ask: 'speed', ctx: 'bike', v: 18, T: 80 }

export const lessons = [
  defineLesson({
    id: 'qty.speed.calc.per-hour',
    skill: 'qty.speed.calc',
    names: localized(
      'Wie weit in einer Stunde?',
      `Quelle distance en une heure${NNBSP}?`,
      'Quanta strada in un’ora?',
      'How far in one hour?',
      'Quant lunsch en in’ura?',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.speed.lesson.per-hour'), scene: perHourLine(t) },
      { kind: 'explain', said: t.say('qty.speed.lesson.formulas') },
      {
        kind: 'example',
        generator: 'qty.speed.calc.basic',
        level: 0,
        seed: 'lesson',
        data: { ask: 'distance', ctx: 'car', v: 80, T: 120 } satisfies CalcData,
      },
      {
        kind: 'example',
        generator: 'qty.speed.calc.basic',
        level: 1,
        seed: 'lesson',
        data: { ask: 'speed', ctx: 'bike', v: 16, T: 90 } satisfies CalcData,
      },
      {
        kind: 'practice',
        generator: 'qty.speed.calc.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.speed.calc.minutes',
    skill: 'qty.speed.calc',
    names: localized(
      'Minuten sind keine Dezimalen',
      'Les minutes ne sont pas des décimales',
      'I minuti non sono decimali',
      'Minutes are not decimals',
      'Minutas n’èn betg decimalas',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.speed.lesson.minutes'), scene: quarterLine(t) },
      {
        kind: 'explain',
        said: t.say('qty.speed.lesson.minute-route'),
        scene: minuteTable(t),
      },
      {
        kind: 'example',
        generator: 'qty.speed.calc.basic',
        level: 2,
        seed: 'lesson',
        data: MINUTE_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'qty.speed.calc.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'qty.speed.convert.factor',
    skill: 'qty.speed.convert',
    names: localized(
      'km/h und m/s: der Faktor 3.6',
      `km/h et m/s${NBSP}: le facteur 3,6`,
      'km/h e m/s: il fattore 3,6',
      'km/h and m/s: the factor 3.6',
      'km/h e m/s: il factur 3.6',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('qty.speed.lesson.factor'), scene: factorLine(t) },
      {
        kind: 'example',
        generator: 'qty.speed.convert.basic',
        level: 0,
        seed: 'lesson',
        data: { form: 'ms-kmh', x: 10 } satisfies ConvertData,
      },
      {
        kind: 'example',
        generator: 'qty.speed.convert.basic',
        level: 1,
        seed: 'lesson',
        data: { form: 'kmh-ms', x: 72 } satisfies ConvertData,
      },
      {
        kind: 'practice',
        generator: 'qty.speed.convert.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
