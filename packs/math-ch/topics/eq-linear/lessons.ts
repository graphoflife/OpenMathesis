import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { bPart, nPart, xPart, type Part, type Sides } from './equation.ts'
import type { WordData } from './word.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const x = E.v('x')
const times = (k: number) => E.mul(E.num(k), x)
const fraction = (p: number, n: number, m = 0, s: 1 | -1 = 1): Part => ({ t: 'f', s, p, m, n })

/** Way A of theory.md section 8: 5x + 3 = 2x + 21, so 3x = 18 and x = 6. */
export const BALANCE_EXAMPLE: Sides = {
  l: [xPart(5), nPart(3)],
  r: [xPart(2), nPart(21)],
}

/** Way C: 4(x − 3) = 2x + 6, the bracket, then x on one side. */
const CLEAR_EXAMPLE: Sides = { l: [bPart(4, -3)], r: [xPart(2), nPart(6)] }

/** Way F: 3x − (x + 4) = 10 (theory.md section 4). */
const MINUS_EXAMPLE: Sides = { l: [xPart(3), bPart(-1, 4)], r: [nPart(10)] }

/** Way H: x/3 + x/4 = 7 and (x + 1)/2 = (x + 4)/3. */
export const THIRDS_QUARTERS: Sides = { l: [fraction(1, 3), fraction(1, 4)], r: [nPart(7)] }
const TWO_NUMERATORS: Sides = { l: [fraction(1, 2, 1)], r: [fraction(1, 3, 4)] }

/** Way G: two shares of 92 Fr., one 12 Fr. more; the class camp 600 + 45x = 1680. */
const SHARES_EXAMPLE: WordData = {
  tpl: 'shares',
  kind: 'more',
  d: 12,
  total: 92,
  ask: 'large',
  people: [
    { name: 'Lena', gender: 'f' },
    { name: 'Arben', gender: 'm' },
  ],
}
export const CAMP_EXAMPLE: WordData = {
  tpl: 'fixed',
  ctx: 'camp',
  f: 600,
  r: 45,
  total: 1680,
  person: { name: 'Nora', gender: 'f' },
  choose: false,
  order: 0,
}

export const lessons = [
  defineLesson({
    id: 'eq.try.table',
    skill: 'eq.try',
    names: names(
      'Probieren mit System',
      'Essayer avec méthode',
      'Provare con metodo',
      'Trying with a system',
      'Empruvar cun sistem',
    ),
    cards: (t) => {
      const at = (v: number) => E.add(E.mul(E.num(3), E.num(v)), E.num(4))
      return [
        {
          kind: 'explain',
          said: t.say('eq.try.lesson.explain', {
            x,
            eq: E.eq(E.add(times(3), E.num(4)), E.num(25)),
            low: E.eq(at(5), E.num(19)),
            high: E.eq(at(8), E.num(28)),
            hit: E.eq(at(7), E.num(25)),
          }),
        },
        {
          kind: 'explain',
          said: t.say('eq.try.lesson.undo', {
            x,
            eq: E.eq(E.add(times(3), E.num(4)), E.num(25)),
            first: E.eq(E.sub(E.num(25), E.num(4)), E.num(21)),
            second: E.eq(E.divide(E.num(21), E.num(3)), E.num(7)),
          }),
        },
        { kind: 'example', generator: 'eq.try.basic', level: 1, seed: 'lesson' },
        { kind: 'practice', generator: 'eq.try.basic', level: 0, said: t.say('common.your-turn') },
      ]
    },
  }),
  defineLesson({
    id: 'eq.onestep.balance',
    skill: 'eq.onestep',
    names: names(
      'Die Waage im Gleichgewicht',
      'La balance en équilibre',
      'La bilancia in equilibrio',
      'The balanced scale',
      'La stadera en equiliber',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.onestep.lesson.explain', {
          eq: E.eq(E.add(x, E.num(7)), E.num(12)),
          n: 7,
          sol: E.eq(x, E.num(5)),
        }),
        scene: {
          type: 'balance-scale',
          variable: 'x',
          left: { x: 1, units: 7 },
          right: { x: 0, units: 12 },
        },
      },
      { kind: 'example', generator: 'eq.onestep.basic', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'eq.onestep.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.linear.balance',
    skill: 'eq.linear',
    names: names(
      'Auf beiden Seiten das Gleiche tun',
      'Faire la même chose des deux côtés',
      'Fare la stessa cosa da entrambe le parti',
      'Do the same to both sides',
      'Far il medem sin omaduas varts',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.linear.lesson.explain', {
          eq: E.eq(E.add(times(5), E.num(3)), E.add(times(2), E.num(21))),
          boxes: 2,
          weights: 3,
          left: 3,
          right: 18,
          sol: 6,
          solEq: E.eq(x, E.num(6)),
        }),
        scene: {
          type: 'balance-scale',
          variable: 'x',
          left: { x: 5, units: 3 },
          right: { x: 2, units: 21 },
        },
      },
      {
        kind: 'example',
        generator: 'eq.linear.basic',
        level: 1,
        seed: 'lesson',
        data: BALANCE_EXAMPLE,
      },
      { kind: 'practice', generator: 'eq.linear.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'eq.linear.clear-the-way',
    skill: 'eq.linear',
    names: names(
      'Den Weg zu x frei machen',
      'Libérer le chemin vers x',
      'Liberare la strada verso x',
      'Clearing the way to x',
      'Liberar la via tar x',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('eq.linear.lesson.clear', { x }) },
      {
        kind: 'example',
        generator: 'eq.linear.basic',
        level: 3,
        seed: 'lesson',
        data: CLEAR_EXAMPLE,
      },
      { kind: 'explain', said: t.say('eq.linear.lesson.check', { x }) },
      { kind: 'practice', generator: 'eq.linear.basic', level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'eq.brackets.minus-one',
    skill: 'eq.brackets',
    names: names(
      'Das Minus ist ein −1',
      'Le signe moins est un −1',
      'Il segno meno è un −1',
      'The minus is a −1',
      'Il minus è in −1',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.brackets.lesson.explain', {
          minus: E.eq(E.neg(E.group(E.sub(x, E.num(2)))), E.add(E.neg(x), E.num(2))),
          factor: E.eq(E.mul(E.num(-3), E.group(E.sub(x, E.num(4)))), E.add(times(-3), E.num(12))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.brackets.lesson.order', {
          term: E.sub(E.num(10), E.mul(E.num(2), E.group(E.sub(x, E.num(4))))),
          k: 2,
          eq: E.eq(
            E.sub(E.num(10), E.mul(E.num(2), E.group(E.sub(x, E.num(4))))),
            E.add(E.num(10), E.neg(times(2)), E.num(8)),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.brackets.basic',
        level: 0,
        seed: 'lesson',
        data: MINUS_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.brackets.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.word.steps',
    skill: 'eq.word',
    names: names(
      'Vom Text zur Gleichung',
      'Du texte à l’équation',
      'Dal testo all’equazione',
      'From the text to the equation',
      'Dal text a l’equaziun',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('eq.word.lesson.explain', { x }) },
      {
        kind: 'example',
        generator: 'eq.word.basic',
        level: 2,
        seed: 'lesson',
        data: SHARES_EXAMPLE,
      },
      { kind: 'explain', said: t.say('eq.word.lesson.check') },
      {
        kind: 'example',
        generator: 'eq.word.basic',
        level: 1,
        seed: 'lesson',
        data: CAMP_EXAMPLE,
      },
      { kind: 'practice', generator: 'eq.word.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'eq.fractions.common-denominator',
    skill: 'eq.fractions',
    names: names(
      'Die Brüche verschwinden lassen',
      'Faire disparaître les fractions',
      'Far sparire le frazioni',
      'Making the fractions disappear',
      'Far svanir las fracziuns',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.fractions.lesson.explain', {
          x,
          eq: E.eq(E.add(E.frac(x, E.num(3)), E.frac(x, E.num(4))), E.num(7)),
          third: 4,
          quarter: 3,
          both: 7,
          L: 12,
          sol: E.eq(x, E.num(12)),
        }),
        scene: {
          type: 'fraction-bars',
          bars: [
            { parts: 12, shaded: 4 },
            { parts: 12, shaded: 3 },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('eq.fractions.lesson.multiply', {
          L: 12,
          eq: E.eq(E.add(E.frac(x, E.num(3)), E.frac(x, E.num(4))), E.num(7)),
          after: E.eq(E.add(times(4), times(3)), E.num(84)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.fractions.basic',
        level: 1,
        seed: 'lesson',
        data: THIRDS_QUARTERS,
      },
      {
        kind: 'example',
        generator: 'eq.fractions.basic',
        level: 3,
        seed: 'lesson',
        data: TWO_NUMERATORS,
      },
      {
        kind: 'practice',
        generator: 'eq.fractions.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
