/**
 * Lessons of pct.calc (theory.md section 8): the percent bar and the hundred
 * square (A), then the rule of three via 1 % and the factor (B, C) for the key
 * skill `pct.of`; hundredths for `pct.rate`; from the part back to the whole
 * for `pct.base`; the factor and the old value as the base (C, D) for
 * `pct.change`; interest for a year and for months for `pct.interest`.
 */
import { E, rat, toRappen } from '@openmathesis/core'
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { fracExpr, NBSP } from '../../src/lib.ts'
import { barScene, divEq, eq, fieldScene, mulEq, pct, say } from './common.ts'
import type { PctOfData } from './of.ts'
import type { PctRateData } from './rate.ts'
import type { PctBaseData } from './base.ts'
import { VAT, type PctChangeData } from './change.ts'
import type { PctInterestData } from './interest.ts'

export const lessons = [
  defineLesson({
    id: 'pct.of.bar',
    skill: 'pct.of',
    names: localized(
      'Prozente am Streifen',
      'Pourcentages sur la bande',
      'Percentuali sulla striscia',
      'Percentages on the bar',
      'Procents sin la strivla',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.of.lesson.hundred', { p: pct(t, 35), frac: fracExpr(35, 100) }),
        scene: fieldScene(100, 35, false),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.of.lesson.bar', { calc: divEq(240, 10) }),
        scene: barScene(
          t,
          [
            { p: 10, top: 24 },
            { p: 100, top: 240 },
          ],
          false,
          10,
        ),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.of.lesson.compose', {
          p: pct(t, 35),
          calc: eq(E.add(E.mul(E.num(3), E.num(24)), E.num(12)), E.num(84)),
        }),
        scene: barScene(
          t,
          [
            { p: 35, top: 84 },
            { p: 100, top: 240 },
          ],
          false,
          35,
        ),
      },
      {
        kind: 'example',
        generator: 'pct.of.basic',
        level: 1,
        seed: 'lesson-bar',
        data: { form: 'bar', G: rat(360), p: 45 } satisfies PctOfData,
      },
      { kind: 'practice', generator: 'pct.of.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'pct.of.factor',
    skill: 'pct.of',
    names: localized(
      `Über 1${NBSP}% oder mit dem Faktor`,
      `Par 1${String.fromCharCode(0x202f)}% ou avec le facteur`,
      'Passando per l’1% o con il fattore',
      'Via 1% or with the factor',
      `Sur 1${NBSP}% u cun il factur`,
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.of.lesson.one', {
          p: pct(t, 35),
          a: divEq(240, 100),
          b: mulEq(35, rat(24, 10)),
        }),
        scene: barScene(
          t,
          [
            { p: 1, top: rat(24, 10) },
            { p: 35, top: 84 },
            { p: 100, top: 240 },
          ],
          false,
        ),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.of.lesson.factor', {
          p: pct(t, 35),
          f: rat(35, 100),
          calc: mulEq(240, rat(35, 100)),
        }),
      },
      {
        kind: 'example',
        generator: 'pct.of.basic',
        level: 2,
        seed: 'lesson-factor',
        data: { form: 'discount', G: rat(45), p: 8 } satisfies PctOfData,
      },
      { kind: 'practice', generator: 'pct.of.basic', level: 2, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'pct.rate.hundredths',
    skill: 'pct.rate',
    names: localized(
      'Den Prozentsatz finden',
      'Trouver le pourcentage',
      'Trovare la percentuale',
      'Finding the percentage',
      'Chattar il procent',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.rate.lesson.idea', {
          calc: eq(fracExpr(7, 20), fracExpr(35, 100)),
          p: pct(t, 35),
        }),
        scene: fieldScene(20, 7, false),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.rate.lesson.divide', { calc: divEq(7, 8), p: pct(t, rat(875, 10)) }),
      },
      {
        kind: 'example',
        generator: 'pct.rate.basic',
        level: 1,
        seed: 'lesson-hundredths',
        data: { form: 'class', P: 18, G: 24 } satisfies PctRateData,
      },
      { kind: 'practice', generator: 'pct.rate.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'pct.base.backwards',
    skill: 'pct.base',
    names: localized(
      'Vom Teil zum Ganzen',
      'De la partie au tout',
      'Dalla parte al tutto',
      'From the part to the whole',
      'Da la part al tut',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.base.lesson.idea', { p: pct(t, 30) }),
        scene: barScene(
          t,
          [
            { p: 30, top: 24 },
            { p: 100, top: '?' },
          ],
          false,
          30,
        ),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.base.lesson.steps', { a: divEq(24, 3), b: mulEq(10, 8) }),
        scene: barScene(
          t,
          [
            { p: 10, top: 8 },
            { p: 30, top: 24 },
            { p: 100, top: 80 },
          ],
          false,
          30,
        ),
      },
      {
        kind: 'example',
        generator: 'pct.base.basic',
        level: 2,
        seed: 'lesson-backwards',
        data: { form: 'goal', G: rat(240), p: 35 } satisfies PctBaseData,
      },
      { kind: 'practice', generator: 'pct.base.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'pct.change.factor',
    skill: 'pct.change',
    names: localized(
      'Mehr oder weniger in Prozent',
      'Plus ou moins en pour cent',
      'Più o meno in percentuale',
      'More or less in percent',
      'Dapli u main en procents',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.change.lesson.two-steps', {
          p: pct(t, 25),
          G: t.money(toRappen(80)),
          a: divEq(80, 4),
          b: eq(E.sub(E.num(80), E.num(20)), E.num(60)),
        }),
        scene: barScene(
          t,
          [
            { p: 75, top: 60 },
            { p: 100, top: 80 },
          ],
          true,
          75,
        ),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.change.lesson.factor', {
          p: pct(t, 25),
          share: pct(t, 75),
          f: rat(75, 100),
          calc: mulEq(80, rat(75, 100)),
          vat: pct(t, VAT),
          vatShare: pct(t, rat(1081, 10)),
          vf: rat(1081, 1000),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.change.lesson.old', {
          a: t.money(toRappen(80)),
          b: t.money(toRappen(100)),
          d: t.money(toRappen(20)),
          up: pct(t, 25),
          down: pct(t, 20),
        }),
        scene: barScene(
          t,
          [
            { p: 100, top: 80 },
            { p: 125, top: 100 },
          ],
          true,
          100,
        ),
      },
      {
        kind: 'example',
        generator: 'pct.change.basic',
        level: 1,
        seed: 'lesson-factor',
        data: { form: 'new', G: rat(50), p: VAT, ctx: 'vat' } satisfies PctChangeData,
      },
      {
        kind: 'practice',
        generator: 'pct.change.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'pct.interest.year',
    skill: 'pct.interest',
    names: localized(
      'Zins für ein Jahr und für Monate',
      'Intérêt pour un an et pour des mois',
      'Interesse per un anno e per mesi',
      'Interest for a year and for months',
      'Tschains per in onn e per mais',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: say(t, 'pct.interest.lesson.year', {
          p: pct(t, 2),
          K: t.money(toRappen(3600)),
          calc: mulEq(3600, rat(2, 100)),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.interest.lesson.months', {
          months: say(t, 'pct.interest.months', { m: 5 }),
          calc: eq(E.divide(E.mul(E.num(72), E.num(5)), E.num(12)), E.num(30)),
        }),
      },
      {
        kind: 'explain',
        said: say(t, 'pct.interest.lesson.honest', {
          p: pct(t, rat(1, 10)),
          K: t.money(toRappen(2000)),
          Z: t.money(toRappen(2)),
        }),
      },
      {
        kind: 'example',
        generator: 'pct.interest.basic',
        level: 2,
        seed: 'lesson-months',
        data: { form: 'months', K: 6000, p: 5, m: 2, ctx: 'late' } satisfies PctInterestData,
      },
      {
        kind: 'practice',
        generator: 'pct.interest.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
