import { E, type Equation } from '@openmathesis/core'
import { defineLesson, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import {
  exprOf,
  moveScene,
  placeScene,
  type IntAddSubData,
  type IntOrderData,
} from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The thermometer example of theory.md section 8 A: −7 + 3 = −4. */
const WARMER: IntAddSubData = { first: -7, moves: [{ op: 'add', n: 3 }] }

/** The debt example of theory.md section 8 B: −5 − (−8) = 3. */
const DEBT_CANCELLED: IntAddSubData = { first: -5, moves: [{ op: 'sub', n: -8 }] }

/** The order example of theory.md section 1: −3 > −8. */
const ORDER_EXAMPLE: IntOrderData = { form: 'rank', nums: [-3, 5, -8, 1, 2], k: 2, from: 'small' }

/** Equations joined by commas, as text and speech. */
export function equationList(t: Toolkit, items: readonly Equation[]): Said {
  return {
    text: items.map((e) => t.math(e)).join(', '),
    spoken: items.map((e) => t.speak(e)).join(', '),
  }
}

/** The pattern of theory.md section 8 C: 5 − 2 = 3, …, 5 − (−2) = 7. */
export function subtractionPattern(t: Toolkit): Said {
  return equationList(
    t,
    [2, 1, 0, -1, -2].map((b) =>
      E.eq(E.add(E.num(5), E.neg(b < 0 ? E.group(E.num(b)) : E.num(b))), E.num(5 - b)),
    ),
  )
}

/** "−8 < −3" as text and speech. */
function lessThan(t: Toolkit, a: number, b: number): Said {
  return {
    text: `${t.num(a)} < ${t.num(b)}`,
    spoken: `${t.speak(a)} ${t.msg('int.order.word.less')} ${t.speak(b)}`,
  }
}

export const lessons = [
  defineLesson({
    id: 'int.order.number-line',
    skill: 'int.order',
    names: names(
      'Weiter rechts ist grösser',
      'Plus à droite, c’est plus grand',
      'Più a destra è più grande',
      'Further right is larger',
      'Pli a dretga è pli grond',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.order.lesson.explain', {
          ineq: lessThan(t, -8, -3),
          a: -8,
          b: -3,
          ma: 8,
          mb: 3,
        }),
        scene: placeScene([-8, -3]),
      },
      {
        kind: 'example',
        generator: 'int.order.basic',
        level: 2,
        seed: 'lesson',
        data: ORDER_EXAMPLE,
      },
      { kind: 'practice', generator: 'int.order.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'int.addsub.number-line',
    skill: 'int.addsub',
    names: names(
      'Auf der Zahlengeraden gehen',
      'Avancer sur la droite numérique',
      'Muoversi sulla retta numerica',
      'Moving on the number line',
      'Ir sin la lingia da numers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.addsub.lesson.explain', {
          a: -7,
          m: 3,
          eq: E.eq(exprOf(WARMER), E.num(-4)),
        }),
        scene: moveScene(t, -7, 3),
      },
      { kind: 'example', generator: 'int.addsub.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'int.addsub.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'int.addsub.pattern',
    skill: 'int.addsub',
    names: names(
      'Minus minus: die Reihe zeigt es',
      `Moins moins${NBSP}: la suite le montre`,
      'Meno meno: la serie lo mostra',
      'Minus a minus: the pattern shows it',
      'Minus minus: la retscha mussa quai',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('int.addsub.lesson.pattern', { list: subtractionPattern(t) }),
      },
      {
        kind: 'example',
        generator: 'int.addsub.basic',
        level: 3,
        seed: 'lesson',
        data: DEBT_CANCELLED,
      },
      { kind: 'example', generator: 'int.addsub.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'int.addsub.basic',
        level: 3,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
