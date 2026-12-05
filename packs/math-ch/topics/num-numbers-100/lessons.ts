/** Lessons of num.numbers-100 (theory.md section 8: A, C for the key skill; B; D). */
import { defineLesson, localized } from '@openmathesis/pack-sdk'
import { relation } from '../num-numbers-20/generators.ts'
import { blocks, chart, line, table } from './common.ts'
import type { Compare100Data } from './compare100.ts'
import type { Order100Data } from './order100.ts'
import type { Place100Data } from './place100.ts'

/** The focus examples of theory.md: 34 in blocks and in words, below 34, 39 against 41. */
const BLOCKS_34: Place100Data = { form: 'blocks', t: 3, u: 4 }
const WORD_34: Place100Data = { form: 'word', t: 3, u: 4 }
const BELOW_34: Order100Data = { form: 'chart', c: 34, dir: 'down', show: [] }
const AFTER_39: Order100Data = { form: 'after', n: 39 }
const SIGN_39_41: Compare100Data = { form: 'sign', a: 39, b: 41, picture: 'blocks' }

const CHART_WINDOW = { start: 21, rows: 4 }

export const lessons = [
  defineLesson({
    id: 'num.place100.bundles',
    skill: 'num.place100',
    names: localized(
      'Zehnerstangen und Einerwürfel',
      'Barres de dix et cubes',
      'Barrette e cubetti',
      'Tens rods and unit cubes',
      'Stangas da diesch e cubets',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.place100.lesson.rod'),
        scene: blocks([
          [1, 0, 'a'],
          [0, 10, 'b'],
        ]),
      },
      { kind: 'explain', said: t.say('num.place100.lesson.count'), scene: blocks([[3, 4]]) },
      { kind: 'explain', said: t.say('num.place100.lesson.digits'), scene: table(3, 4) },
      {
        kind: 'example',
        generator: 'num.place100.basic',
        level: 0,
        seed: 'lesson',
        data: BLOCKS_34,
      },
      {
        kind: 'practice',
        generator: 'num.place100.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.place100.say-write',
    skill: 'num.place100',
    names: localized(
      'Hören und schreiben',
      'Entendre et écrire',
      'Ascoltare e scrivere',
      'Hearing and writing',
      'Tadlar e scriver',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('num.place100.lesson.say'), scene: table(3, 4) },
      { kind: 'explain', said: t.say('num.place100.lesson.listen'), scene: blocks([[3, 4]]) },
      { kind: 'example', generator: 'num.place100.basic', level: 2, seed: 'lesson', data: WORD_34 },
      {
        kind: 'practice',
        generator: 'num.place100.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.order100.hundred-chart',
    skill: 'num.order100',
    names: localized(
      'Die Hundertertafel',
      'Le tableau des nombres',
      'La tabella del cento',
      'The hundred chart',
      'La tavla da tschient',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.order100.lesson.chart'),
        scene: chart(CHART_WINDOW, {
          marks: [
            { at: 34, tone: 'a' },
            { at: 44, tone: 'b' },
            { at: 54, tone: 'b' },
          ],
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.order100.lesson.right'),
        scene: chart(CHART_WINDOW, {
          marks: [
            { at: 34, tone: 'a' },
            { at: 35, tone: 'b' },
            { at: 36, tone: 'b' },
          ],
        }),
      },
      {
        kind: 'example',
        generator: 'num.order100.basic',
        level: 1,
        seed: 'lesson',
        data: BELOW_34,
      },
      {
        kind: 'example',
        generator: 'num.order100.basic',
        level: 0,
        seed: 'lesson',
        data: AFTER_39,
      },
      {
        kind: 'practice',
        generator: 'num.order100.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.compare100.tens-first',
    skill: 'num.compare100',
    names: localized(
      'Zuerst die Zehner',
      'D’abord les dizaines',
      'Prima le decine',
      'The tens first',
      'L’emprim las dieschinas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.compare100.lesson.tens'),
        scene: blocks([
          [3, 9, 'b'],
          [4, 1, 'a'],
        ]),
      },
      {
        kind: 'explain',
        said: t.say('num.compare100.lesson.ones', { rel: relation(t, 39, 41) }),
        scene: line(30, 50, 1, 10, [
          { at: 39, tone: 'b' },
          { at: 40, tone: 'c' },
          { at: 41, tone: 'a' },
        ]),
      },
      {
        kind: 'example',
        generator: 'num.compare100.basic',
        level: 0,
        seed: 'lesson',
        data: SIGN_39_41,
      },
      {
        kind: 'practice',
        generator: 'num.compare100.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
