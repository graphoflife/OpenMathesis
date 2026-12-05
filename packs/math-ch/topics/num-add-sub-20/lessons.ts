import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import type { AddSub10Data } from './addsub10.ts'
import { frame, jumpLabel, plates, rechenstrich, twoRows } from './common.ts'
import type { Doubles20Data, Halves20Data } from './doubles.ts'
import { boxed, type Add20Data } from './generators.ts'
import type { Missing20Data } from './missing20.ts'
import type { Add20NoCrossData, Sub20NoCrossData } from './nocross.ts'
import type { Sub20CrossData } from './sub20-cross.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const num = E.num

/** The focus example of theory.md: 8 + 5, filling up to ten. */
const EIGHT_PLUS_FIVE: Add20Data = { a: 8, b: 5, missing: 'sum' }
const FIVE_PLUS_THREE: AddSub10Data = { a: 5, b: 3, op: 'add' }
const SEVEN_PLUS_SEVEN: Doubles20Data = { a: 7, form: 'rows' }
const HALF_OF_FOURTEEN: Halves20Data = { n: 14, form: 'share' }
const THIRTEEN_PLUS_FOUR: Add20NoCrossData = { a: 13, b: 4, form: 'frame' }
const SEVENTEEN_MINUS_THREE: Sub20NoCrossData = { a: 17, b: 3, form: 'frame' }
const THIRTEEN_MINUS_FIVE: Sub20CrossData = { m: 13, s: 5, missing: 'diff', up: false }
const SEVEN_PLUS_BOX: Missing20Data = {
  op: 'add',
  a: 7,
  b: 6,
  box: 'second',
  flip: false,
  picture: true,
}

/** A near double as two rows: `a` dots in each, the extra dot of the larger addend in tone b. */
const nearDouble = (a: number) =>
  ({
    type: 'dot-field',
    rows: 2,
    cols: a + 1,
    fill: [
      { count: a, tone: 'a' },
      { count: 1, tone: 'b' },
      { count: a, tone: 'a' },
    ],
  }) as const

export const lessons = [
  defineLesson({
    id: 'num.addsub10.five',
    skill: 'num.addsub10',
    names: names(
      'Plus und minus mit der Fünf',
      'Plus et moins avec le cinq',
      'Più e meno con il cinque',
      'Plus and minus with five',
      'Plus e minus cun il tschintg',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.addsub10.lesson.explain', { eq: E.eq(E.add(num(5), num(3)), num(8)) }),
        scene: frame([
          [5, 'a'],
          [3, 'b'],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.addsub10.basic',
        level: 1,
        seed: 'lesson',
        data: FIVE_PLUS_THREE,
      },
      {
        kind: 'practice',
        generator: 'num.addsub10.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.bonds10.row',
    skill: 'num.bonds10',
    names: names(
      'Zehnerpartner',
      'Les compléments à 10',
      'Gli amici del 10',
      'Partners of ten',
      'Ils partenaris da diesch',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.bonds10.lesson.explain', {
          eq: E.eq(E.add(E.num(7), E.num(3)), E.num(10)),
        }),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 7, tone: 'a' },
            { count: 3, tone: 'b' },
          ],
        },
      },
      { kind: 'example', generator: 'num.bonds10.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'num.bonds10.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.doubles20.two-rows',
    skill: 'num.doubles20',
    names: names(
      'Verdoppeln: zwei gleiche Reihen',
      `Doubler${NBSP}: deux rangées pareilles`,
      'Raddoppiare: due file uguali',
      'Doubling: two equal rows',
      'Dublar: duas retschas eguals',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.doubles20.lesson.explain', { eq: E.eq(E.add(num(6), num(6)), num(12)) }),
        scene: twoRows(6),
      },
      {
        kind: 'example',
        generator: 'num.doubles20.basic',
        level: 1,
        seed: 'lesson',
        data: SEVEN_PLUS_SEVEN,
      },
      {
        kind: 'practice',
        generator: 'num.doubles20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add20.nocross.same-ones',
    skill: 'num.add20.nocross',
    names: names(
      'Der Zehner bleibt',
      'La dizaine reste',
      'La decina resta',
      'The ten stays',
      'La diesch resta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add20.nocross.lesson.explain', {
          small: E.eq(E.add(num(3), num(4)), num(7)),
          big: E.eq(E.add(num(13), num(4)), num(17)),
        }),
        scene: frame([
          [13, 'a'],
          [4, 'b'],
        ]),
      },
      {
        kind: 'example',
        generator: 'num.add20.nocross.basic',
        level: 1,
        seed: 'lesson',
        data: THIRTEEN_PLUS_FOUR,
      },
      {
        kind: 'practice',
        generator: 'num.add20.nocross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sub20.nocross.same-ones',
    skill: 'num.sub20.nocross',
    names: names(
      'Minus: der Zehner bleibt',
      `Moins${NBSP}: la dizaine reste`,
      'Meno: la decina resta',
      'Minus: the ten stays',
      'Minus: la diesch resta',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add20.nocross.lesson.explain', {
          small: E.eq(E.sub(num(7), num(3)), num(4)),
          big: E.eq(E.sub(num(17), num(3)), num(14)),
        }),
        scene: frame([[17, 'a']], 3),
      },
      {
        kind: 'example',
        generator: 'num.sub20.nocross.basic',
        level: 1,
        seed: 'lesson',
        data: SEVENTEEN_MINUS_THREE,
      },
      {
        kind: 'practice',
        generator: 'num.sub20.nocross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.halves20.share',
    skill: 'num.halves20',
    names: names(
      'Halbieren: gerecht teilen',
      `Prendre la moitié${NBSP}: partager équitablement`,
      'Dimezzare: dividere in parti uguali',
      'Halving: sharing fairly',
      'Mesadar: partir gistamain',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.halves20.lesson.explain', { eq: E.eq(E.add(num(7), num(7)), num(14)) }),
        scene: plates(7),
      },
      {
        kind: 'example',
        generator: 'num.halves20.basic',
        level: 1,
        seed: 'lesson',
        data: HALF_OF_FOURTEEN,
      },
      {
        kind: 'practice',
        generator: 'num.halves20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.add20.cross.fill-ten',
    skill: 'num.add20.cross',
    names: names(
      'Über den Zehner: zuerst die 10 voll machen',
      `Passage de la dizaine${NBSP}: d’abord compléter à 10`,
      'Passaggio della decina: prima completare a 10',
      'Crossing ten: make ten first',
      'Sur la diesch: l’emprim cumplettar fin 10',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add20.cross.lesson.explain', {
          task: E.add(E.num(8), E.num(5)),
          eq: E.eq(E.add(E.num(8), E.num(5)), E.num(13)),
        }),
        scene: {
          type: 'twenty-frame',
          counters: [
            { count: 8, tone: 'a' },
            { count: 5, tone: 'b' },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.add20.cross.basic',
        level: 0,
        seed: 'lesson',
        data: EIGHT_PLUS_FIVE,
      },
      {
        kind: 'practice',
        generator: 'num.add20.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  // Second variant of the key skill: near doubles (theory.md section 5 and 8 B).
  defineLesson({
    id: 'num.add20.cross.near-double',
    skill: 'num.add20.cross',
    names: names(
      'Über den Zehner: fast verdoppeln',
      `Passage de la dizaine${NBSP}: presque des doubles`,
      'Passaggio della decina: quasi doppi',
      'Crossing ten: near doubles',
      'Sur la diesch: quasi dubel',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.add20.cross.lesson.near-double', {
          double: E.eq(E.add(num(6), num(6)), num(12)),
          task: E.add(num(6), num(7)),
          eq: E.eq(E.add(num(6), num(7)), num(13)),
        }),
        scene: nearDouble(6),
      },
      {
        kind: 'explain',
        said: t.say('num.add20.cross.lesson.near-double-more', {
          task: E.add(num(8), num(7)),
          double: E.eq(E.add(num(7), num(7)), num(14)),
          eq: E.eq(E.add(num(8), num(7)), num(15)),
        }),
        scene: nearDouble(7),
      },
      {
        kind: 'practice',
        generator: 'num.add20.cross.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.sub20.cross.down-to-ten',
    skill: 'num.sub20.cross',
    names: names(
      'Minus über den Zehner: zuerst bis 10',
      `Moins avec passage de la dizaine${NBSP}: d’abord jusqu’à 10`,
      'Meno con passaggio della decina: prima fino a 10',
      'Subtracting across ten: down to 10 first',
      'Minus sur la diesch: l’emprim fin 10',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub20.cross.lesson.explain', {
          task: E.sub(num(13), num(5)),
          eq: E.eq(E.sub(num(13), num(5)), num(8)),
        }),
        scene: frame([[13, 'a']], 5),
      },
      {
        kind: 'example',
        generator: 'num.sub20.cross.basic',
        level: 1,
        seed: 'lesson',
        data: THIRTEEN_MINUS_FIVE,
      },
      {
        kind: 'practice',
        generator: 'num.sub20.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.missing20.count-up',
    skill: 'num.missing20',
    names: names(
      'Die fehlende Zahl: ergänzen',
      `Le nombre manquant${NBSP}: compléter`,
      'Il numero mancante: completare',
      'The missing number: count up',
      'Il dumber mancant: cumplettar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.missing20.lesson.explain', { eq: boxed(t, [7, '+', null, '=', 13]) }),
        scene: rechenstrich(
          [
            { at: 7, tone: 'a' },
            { at: 10, tone: 'b' },
            { at: 13, tone: 'a' },
          ],
          [
            { from: 7, to: 10, label: jumpLabel(3) },
            { from: 10, to: 13, label: jumpLabel(3) },
          ],
        ),
      },
      {
        kind: 'example',
        generator: 'num.missing20.basic',
        level: 1,
        seed: 'lesson',
        data: SEVEN_PLUS_BOX,
      },
      {
        kind: 'practice',
        generator: 'num.missing20.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
