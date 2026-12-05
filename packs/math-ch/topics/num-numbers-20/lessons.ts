import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { relation, type Compare20Data, type Count20Data } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The focus examples of theory.md: 13 counters, and 12 against 9. */
const THIRTEEN: Count20Data = { form: 'frame', n: 13 }
const TWELVE_NINE_SIGN: Compare20Data = { form: 'sign', a: 12, b: 9, picture: 'line' }
const TWELVE_NINE_MORE: Compare20Data = { form: 'more', top: 12, bottom: 9, ask: 'more' }

export const lessons = [
  defineLesson({
    id: 'num.count20.full-row',
    skill: 'num.count20',
    names: names(
      'Die volle Reihe ist 10',
      'La rangée pleine, c’est 10',
      'La fila piena sono 10',
      'A full row is 10',
      'La retscha plaina èn 10',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.count20.lesson.five'),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 5, tone: 'a' },
            { count: 3, tone: 'b' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.count20.lesson.ten'),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 10, tone: 'a' },
            { count: 3, tone: 'b' },
          ],
        },
      },
      { kind: 'example', generator: 'num.count20.basic', level: 1, seed: 'lesson', data: THIRTEEN },
      {
        kind: 'practice',
        generator: 'num.count20.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.order20.jumps',
    skill: 'num.order20',
    names: names(
      'Sprünge auf dem Zahlenstrahl',
      'Des sauts sur la droite numérique',
      'Salti sulla retta dei numeri',
      'Jumps on the number line',
      'Sigls sin la lingia da dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.order20.lesson.jumps'),
        scene: {
          type: 'number-line',
          min: 0,
          max: 20,
          tick: 1,
          labelEvery: 5,
          marks: [
            { at: 10, tone: 'a' },
            { at: 13, tone: 'b' },
          ],
          jumps: [
            { from: 10, to: 11, label: '+1' },
            { from: 11, to: 12, label: '+1' },
            { from: 12, to: 13, label: '+1' },
          ],
        },
      },
      { kind: 'example', generator: 'num.order20.basic', level: 0, seed: 'lesson' },
      { kind: 'example', generator: 'num.order20.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'num.order20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.compare20.ten-first',
    skill: 'num.compare20',
    names: names(
      'Vergleichen: zuerst der Zehner',
      `Comparer${NBSP}: d’abord la dizaine`,
      'Confrontare: prima la decina',
      'Comparing: the ten first',
      'Cumparegliar: l’emprim la dieschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.compare20.lesson.ten'),
        scene: { type: 'twenty-frame', counters: [{ count: 12, tone: 'a' }] },
      },
      {
        kind: 'explain',
        said: t.say('num.compare20.lesson.sign', {
          gt: relation(t, 12, 9),
          lt: relation(t, 9, 12),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 20,
          tick: 1,
          labelEvery: 5,
          marks: [
            { at: 9, tone: 'b' },
            { at: 12, tone: 'a' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.compare20.basic',
        level: 2,
        seed: 'lesson',
        data: TWELVE_NINE_SIGN,
      },
      {
        kind: 'practice',
        generator: 'num.compare20.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.compare20.pairs',
    skill: 'num.compare20',
    names: names(
      'Vergleichen mit Paaren',
      'Comparer avec des paires',
      'Confrontare con le coppie',
      'Comparing with pairs',
      'Cumparegliar cun pèrs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.compare20.lesson.pairs'),
        scene: {
          type: 'dot-field',
          rows: 2,
          cols: 12,
          fill: [
            { count: 12, tone: 'a' },
            { count: 9, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.compare20.basic',
        level: 3,
        seed: 'lesson',
        data: TWELVE_NINE_MORE,
      },
      {
        kind: 'practice',
        generator: 'num.compare20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
