/**
 * Lessons for systems of equations (theory.md section 8): way D (two lists
 * of pairs) and way A (two baskets, the addition method); way B (put in what
 * you know, substitution) with the multiplied equation of level 4.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, type Said, type Toolkit } from '@openmathesis/pack-sdk'
import type { Pair, SystemData } from './generator.ts'
import { X, Y, pairSaid, stdEq } from './system.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const std = (a: number, b: number, c: number) => ({ t: 'std', a, b, c }) as const
const pair = (x: number, y: number): Pair => [rat(x), rat(y)]

/** Level 3: 3x + 2y = 18 and x + 2y = 10, subtract (theory.md section 3). */
const SUBTRACT_EXAMPLE: SystemData = {
  form: 'sub',
  one: std(3, 2, 18),
  two: std(1, 2, 10),
  ask: 'pair',
  options: [pair(2, 4), pair(4, 3), pair(3, 4), pair(6, 0)],
}

/** Way B: 2x + 3y = 19 and x = y + 2. */
const PUT_IN_EXAMPLE: SystemData = {
  form: 'substitute',
  one: std(2, 3, 19),
  two: { t: 'solved', v: 'x', m: 1, q: 2 },
  ask: 'y',
}

/** Level 4: 2x + 3y = 19 and x − y = 2, II · 3. */
export const MULTIPLY_EXAMPLE: SystemData = {
  form: 'multiply',
  one: std(2, 3, 19),
  two: std(1, -1, 2),
  ask: 'x',
}

/** Pairs as one line of text: "(1 | 8), (2 | 7), …". */
function pairList(t: Toolkit, pairs: readonly Pair[]): Said {
  const said = pairs.map((p) => pairSaid(t, p))
  return {
    text: `${said.map((s) => s.text).join(', ')}, …`,
    spoken: said.map((s) => s.spoken).join(', '),
  }
}

const sum = (a: number, b: number) =>
  E.add(a === 1 ? X : E.mul(E.num(a), X), b === 1 ? Y : E.mul(E.num(b), Y))

export const lessons = [
  defineLesson({
    id: 'eq.system.two-baskets',
    skill: 'eq.system',
    names: names(
      'Zwei Einkäufe vergleichen',
      'Comparer deux achats',
      'Confrontare due acquisti',
      'Comparing two purchases',
      'Cumparegliar duas cumpras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.system.lesson.pair', {
          one: stdEq({ a: 1, b: 1, c: 9 }),
          two: stdEq({ a: 1, b: -1, c: 3 }),
          listOne: pairList(t, [pair(1, 8), pair(2, 7), pair(5, 4), pair(6, 3)]),
          listTwo: pairList(t, [pair(4, 1), pair(5, 2), pair(6, 3)]),
          pair: pairSaid(t, pair(6, 3)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.system.lesson.baskets', {
          coffee: { text: t.num(rat(9, 2), { minFractionDigits: 2 }), spoken: t.speak(rat(9, 2)) },
        }),
      },
      {
        kind: 'explain',
        said: t.say('eq.system.lesson.subtract', {
          one: E.eq(sum(3, 2), E.num(15)),
          two: E.eq(sum(1, 2), E.num(11)),
          diff: E.eq(E.mul(E.num(2), X), E.num(4)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.system.basic',
        level: 2,
        seed: 'lesson',
        data: SUBTRACT_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.system.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'eq.system.put-in',
    skill: 'eq.system',
    names: names(
      'Einsetzen, was man weiss',
      'Remplacer ce que l’on sait',
      'Sostituire ciò che si sa',
      'Put in what you know',
      'Remplazzar quai ch’ins sa',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('eq.system.lesson.put-in', {
          two: E.eq(X, E.add(Y, E.num(2))),
          one: E.eq(sum(2, 3), E.num(19)),
          x: X,
          term: E.group(E.add(Y, E.num(2))),
          eq: E.eq(
            E.add(E.mul(E.num(2), E.group(E.add(Y, E.num(2)))), E.mul(E.num(3), Y)),
            E.num(19),
          ),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.system.basic',
        level: 1,
        seed: 'lesson',
        data: PUT_IN_EXAMPLE,
      },
      {
        kind: 'explain',
        said: t.say('eq.system.lesson.multiply', {
          two: stdEq({ a: 1, b: -1, c: 2 }),
          mult: stdEq({ a: 3, b: -3, c: 6 }),
          sum: E.eq(E.mul(E.num(5), X), E.num(25)),
        }),
      },
      {
        kind: 'example',
        generator: 'eq.system.basic',
        level: 3,
        seed: 'lesson',
        data: MULTIPLY_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'eq.system.basic',
        level: 1,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
