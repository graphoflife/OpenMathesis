/**
 * Lessons of num.add-sub-100 (theory.md section 8): whole tens by analogy, the
 * stepwise way without crossing, two lessons for the key skill
 * `num.add100.cross` (A: Rechenstrich; C: bundling with blocks), A for
 * subtracting with crossing, and E: fill the hundred.
 */
import { E } from '@openmathesis/core'
import { defineLesson, localized, NBSP } from '@openmathesis/pack-sdk'
import { MINUS } from '../num-add-sub-20/generators.ts'
import { blocks } from '../num-numbers-100/common.ts'
import type { Add100CrossData } from './add-cross.ts'
import { countUpLine, stops } from './common.ts'
import type { Sub100Data } from './generators.ts'
import type { Missing100Data } from './missing100.ts'
import type { Add100NoCrossData, Sub100NoCrossData } from './nocross.ts'
import type { Tens100Data } from './tens.ts'

/** The focus examples of theory.md and of the lesson texts. */
const FORTY_PLUS_THIRTY: Tens100Data = { a: 40, b: 30, op: 'add', form: 'picture' }
const FORTY_SEVEN_PLUS_THIRTY: Tens100Data = { a: 47, b: 30, op: 'add', form: 'picture' }
const FORTY_THREE_PLUS_TWENTY_FIVE: Add100NoCrossData = { a: 43, b: 25, form: 'calc' }
const SIXTY_SEVEN_MINUS_TWENTY_FIVE: Sub100NoCrossData = { m: 67, s: 25, form: 'calc' }
const THIRTY_EIGHT_PLUS_TWENTY_SEVEN_LINE: Add100CrossData = { a: 38, b: 27, form: 'line' }
const THIRTY_EIGHT_PLUS_TWENTY_SEVEN_BLOCKS: Add100CrossData = { a: 38, b: 27, form: 'blocks' }
const SIXTY_THREE_MINUS_TWENTY_SEVEN: Sub100Data = { m: 63, s: 27, missing: 'diff' }
const THIRTY_EIGHT_TO_HUNDRED: Missing100Data = {
  op: 'add',
  a: 38,
  b: 62,
  box: 'second',
  picture: 'line',
}

export const lessons = [
  defineLesson({
    id: 'num.addsub100.tens.analogy',
    skill: 'num.addsub100.tens',
    names: localized(
      'Rechnen mit Zehnern wie mit Einern',
      'Calculer avec les dizaines comme avec les unités',
      'Calcolare con le decine come con le unità',
      'Working with tens as with ones',
      'Quintar cun dieschinas sco cun unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.addsub100.tens.lesson.analogy', {
          fact: E.eq(E.add(E.num(4), E.num(3)), E.num(7)),
          eq: E.eq(E.add(E.num(40), E.num(30)), E.num(70)),
        }),
        scene: blocks([
          [4, 0, 'a'],
          [3, 0, 'b'],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.addsub100.tens.lesson.plus-tens', {
          eq: E.eq(E.add(E.num(47), E.num(30)), E.num(77)),
        }),
        scene: blocks([
          [4, 7, 'a'],
          [3, 0, 'b'],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.addsub100.tens.basic',
        level: 0,
        seed: 'lesson',
        data: FORTY_PLUS_THIRTY,
      },
      {
        kind: 'example',
        generator: 'num.addsub100.tens.basic',
        level: 1,
        seed: 'lesson',
        data: FORTY_SEVEN_PLUS_THIRTY,
      },
      {
        kind: 'practice',
        generator: 'num.addsub100.tens.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add100.nocross.tens-ones',
    skill: 'num.add100.nocross',
    names: localized(
      'Zuerst die Zehner, dann die Einer',
      'D’abord les dizaines, puis les unités',
      'Prima le decine, poi le unità',
      'Tens first, then the ones',
      'L’emprim las dieschinas, lura las unitads',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add100.nocross.lesson.ones', {
          eq: E.eq(E.add(E.num(43), E.num(5)), E.num(48)),
        }),
        scene: blocks([
          [4, 3, 'a'],
          [0, 5, 'b'],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.add100.nocross.lesson.split', {
          eq: E.eq(E.add(E.num(43), E.num(25)), E.num(68)),
        }),
        scene: stops(43, 63, 68),
      },
      {
        kind: 'example',
        generator: 'num.add100.nocross.basic',
        level: 1,
        seed: 'lesson',
        data: FORTY_THREE_PLUS_TWENTY_FIVE,
      },
      {
        kind: 'practice',
        generator: 'num.add100.nocross.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sub100.nocross.stepwise',
    skill: 'num.sub100.nocross',
    names: localized(
      'Schrittweise minus',
      'Moins, par étapes',
      'Meno, per passi',
      'Minus, step by step',
      'Minus, pass per pass',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub100.nocross.lesson.steps', {
          eq: E.eq(E.sub(E.num(67), E.num(25)), E.num(42)),
        }),
        scene: stops(67, 47, 42),
      },
      {
        kind: 'explain',
        said: t.say('num.sub100.nocross.lesson.check', {
          eq: E.eq(E.add(E.num(42), E.num(25)), E.num(67)),
        }),
      },
      {
        kind: 'example',
        generator: 'num.sub100.nocross.basic',
        level: 1,
        seed: 'lesson',
        data: SIXTY_SEVEN_MINUS_TWENTY_FIVE,
      },
      {
        kind: 'practice',
        generator: 'num.sub100.nocross.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add100.cross.stepwise',
    skill: 'num.add100.cross',
    names: localized(
      'Schrittweise über den Zehner',
      'Par étapes, en passant la dizaine',
      'Per passi, oltre la decina',
      'Step by step through the ten',
      'Pass per pass sur la dieschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add100.cross.lesson.tens'),
        scene: stops(38, 58),
      },
      {
        kind: 'explain',
        said: t.say('num.add100.cross.lesson.ten', {
          eq: E.eq(E.add(E.num(38), E.num(27)), E.num(65)),
        }),
        scene: stops(38, 58, 60, 65),
      },
      {
        kind: 'example',
        generator: 'num.add100.cross.basic',
        level: 1,
        seed: 'lesson',
        data: THIRTY_EIGHT_PLUS_TWENTY_SEVEN_LINE,
      },
      {
        kind: 'practice',
        generator: 'num.add100.cross.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add100.cross.bundle',
    skill: 'num.add100.cross',
    names: localized(
      '10 Einer werden ein Zehner',
      '10 unités font une dizaine',
      '10 unità fanno una decina',
      '10 ones become a ten',
      '10 unitads daventan ina dieschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add100.cross.lesson.blocks'),
        scene: blocks([
          [3, 8, 'a'],
          [2, 7, 'b'],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.add100.cross.lesson.bundle', {
          eq: E.eq(E.add(E.num(38), E.num(27)), E.num(65)),
        }),
        scene: blocks([
          [5, 5],
          [1, 0, 'b'],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.add100.cross.lesson.size', {
          eq: E.eq(E.add(E.num(38), E.num(20)), E.num(58)),
        }),
        scene: stops(38, 58),
      },
      {
        kind: 'example',
        generator: 'num.add100.cross.basic',
        level: 1,
        seed: 'lesson',
        data: THIRTY_EIGHT_PLUS_TWENTY_SEVEN_BLOCKS,
      },
      {
        kind: 'practice',
        generator: 'num.add100.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sub100.cross.stepwise',
    skill: 'num.sub100.cross',
    names: localized(
      'Schrittweise: zuerst die Zehner, dann über den Zehner',
      `Par étapes${NBSP}: d’abord les dizaines, puis passer la dizaine`,
      'Per passi: prima le decine, poi oltre la decina',
      'Step by step: tens first, then through the ten',
      'Pass per pass: l’emprim las dieschinas, lura sur la dieschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub100.cross.lesson.explain', {
          eq: E.eq(E.sub(E.num(63), E.num(27)), E.num(36)),
        }),
        scene: {
          type: 'number-line',
          min: 36,
          max: 63,
          tick: 1,
          labelEvery: 1,
          empty: true,
          marks: [
            { at: 63, tone: 'a' },
            { at: 43, tone: 'b' },
            { at: 40, tone: 'b' },
            { at: 36, tone: 'c' },
          ],
          jumps: [
            { from: 63, to: 43, label: `${MINUS}20` },
            { from: 43, to: 40, label: `${MINUS}3` },
            { from: 40, to: 36, label: `${MINUS}4` },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.sub100.cross.basic',
        level: 1,
        seed: 'lesson',
        data: SIXTY_THREE_MINUS_TWENTY_SEVEN,
      },
      {
        kind: 'practice',
        generator: 'num.sub100.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.missing100.fill-hundred',
    skill: 'num.missing100',
    names: localized(
      'Bis 100 ergänzen',
      'Compléter à 100',
      'Completare a 100',
      'Filling up to 100',
      'Cumplettar fin 100',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.missing100.lesson.fill', {
          eq: E.eq(E.add(E.num(2), E.num(60)), E.num(62)),
        }),
        scene: countUpLine(
          [
            [38, 40],
            [40, 100],
          ],
          false,
        ),
      },
      {
        kind: 'explain',
        said: t.say('num.missing100.lesson.check', {
          eq: E.eq(E.add(E.num(38), E.num(62)), E.num(100)),
        }),
        scene: blocks([
          [3, 8, 'a'],
          [6, 2, 'b'],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.missing100.basic',
        level: 2,
        seed: 'lesson',
        data: THIRTY_EIGHT_TO_HUNDRED,
      },
      {
        kind: 'practice',
        generator: 'num.missing100.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
