import { E, rat, substitute, type Expr } from '@openmathesis/core'
import { defineLesson, type Scene } from '@openmathesis/pack-sdk'
import type { EvalData } from './evaluate.ts'
import type { CollectData } from './generators.ts'
import type { MulData } from './mul.ts'
import type { WriteData } from './write.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const x = E.v('x')
const y = E.v('y')
const a = E.v('a')
const b = E.v('b')
const n = E.v('n')
const times = (k: number, v = x) => E.mul(E.num(k), v)
const plus = (e: Expr, c: number) => E.add(e, E.num(c))

/** The worked example of theory.md section 1: 3x + 5 − x + 2y − 4 = 2x + 2y + 1. */
export const THEORY_EXAMPLE: CollectData = {
  items: [
    { s: 1, f: [{ c: 3, v: 'x' }] },
    { s: 1, f: [{ c: 5, v: '' }] },
    { s: -1, f: [{ c: 1, v: 'x' }] },
    { s: 1, f: [{ c: 2, v: 'y' }] },
    { s: -1, f: [{ c: 4, v: '' }] },
  ],
}

/** Section 4: the rectangle 3a by 4b holds 12 rectangles a by b. */
export const MUL_RECTANGLE: Scene = {
  type: 'area-model',
  rows: ['a', 'a', 'a'],
  cols: ['b', 'b', 'b', 'b'],
  cells: [
    ['ab', 'ab', 'ab', 'ab'],
    ['ab', 'ab', 'ab', 'ab'],
    ['ab', 'ab', 'ab', 'ab'],
  ],
}

/** 2a by a: two squares a by a. */
const SQUARES: Scene = {
  type: 'area-model',
  rows: ['a'],
  cols: ['a', 'a'],
  cells: [['a²', 'a²']],
}

const WORDS_EXAMPLE: WriteData = { form: 'words', phrase: 'less', x: 'x', k: 0, d: 5 }
const STICKS_EXAMPLE: WriteData = { form: 'sequence', ctx: 'sticks', d: 3, c: 1, ask: 0 }
const EVAL_EXAMPLE: EvalData = { form: 'plain', term: plus(times(3), 2), values: { x: rat(4) } }
const EVAL_NEGATIVE: EvalData = {
  form: 'plain',
  term: E.add(E.pow(x, 2), E.neg(x)),
  values: { x: rat(-3) },
}
const MUL_EXAMPLE: MulData = {
  f: [
    { c: 3, v: 'a' },
    { c: 4, v: 'b' },
  ],
}
const POWER_EXAMPLE: MulData = {
  f: [
    { c: 2, v: 'a' },
    { c: 1, v: 'a' },
  ],
}

export const lessons = [
  defineLesson({
    id: 'term.write.number-first',
    skill: 'term.write',
    names: names(
      'Zuerst mit einer Zahl',
      'D’abord avec un nombre',
      'Prima con un numero',
      'With a number first',
      'L’emprim cun in dumber',
    ),
    // Ways E and F of theory.md section 8.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.write.lesson.number-first', {
          x,
          eq: E.eq(plus(E.num(10), -5), E.num(5)),
          term: plus(x, -5),
          check: E.eq(x, E.num(10)),
        }),
      },
      {
        kind: 'example',
        generator: 'term.write.basic',
        level: 0,
        seed: 'lesson',
        data: WORDS_EXAMPLE,
      },
      {
        kind: 'explain',
        said: t.say('term.write.lesson.structure', {
          a: E.add(E.num(4), E.mul(E.num(3), E.group(plus(n, -1)))),
          b: E.add(E.num(1), times(3, n)),
        }),
      },
      {
        kind: 'example',
        generator: 'term.write.basic',
        level: 2,
        seed: 'lesson',
        data: STICKS_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'term.write.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.evaluate.brackets',
    skill: 'term.evaluate',
    names: names(
      'Einsetzen mit Klammern',
      'Remplacer avec des parenthèses',
      'Sostituire con le parentesi',
      'Substituting with brackets',
      'Remplazzar cun parantesas',
    ),
    // Section 5: always write the substitution with brackets first.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.evaluate.lesson.brackets', {
          term: plus(times(3), 2),
          v1: E.eq(x, E.num(4)),
          eq1: E.eq(plus(E.mul(E.num(3), E.group(E.num(4))), 2), E.num(14)),
          v2: E.eq(x, E.num(-2)),
          eq2: E.eq(plus(E.mul(E.num(3), E.group(E.num(-2))), 2), E.num(-4)),
        }),
      },
      {
        kind: 'example',
        generator: 'term.evaluate.basic',
        level: 0,
        seed: 'lesson',
        data: EVAL_EXAMPLE,
      },
      {
        kind: 'example',
        generator: 'term.evaluate.basic',
        level: 2,
        seed: 'lesson',
        data: EVAL_NEGATIVE,
      },
      {
        kind: 'practice',
        generator: 'term.evaluate.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.collect.same-number',
    skill: 'term.collect',
    names: names(
      'Die gleiche unbekannte Zahl',
      'Le même nombre inconnu',
      'Lo stesso numero sconosciuto',
      'The same unknown number',
      'Il medem dumber nunenconuschent',
    ),
    // Way A of theory.md section 8: a letter is a number, here the price of a ticket.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.collect.lesson.explain', {
          x,
          three: times(3),
          five: times(5),
          eq1: E.eq(E.add(times(3), times(5)), times(8)),
          price: 3,
          eq2: E.eq(E.add(times(3), times(5), E.num(3)), E.add(times(8), E.num(3))),
        }),
      },
      {
        kind: 'example',
        generator: 'term.collect.basic',
        level: 2,
        seed: 'lesson',
        data: THEORY_EXAMPLE,
      },
      {
        kind: 'practice',
        generator: 'term.collect.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'term.collect.test-number',
    skill: 'term.collect',
    names: names(
      'Mit einer Zahl testen',
      'Vérifier avec un nombre',
      'Verificare con un numero',
      'Testing with a number',
      'Emprovar cun in dumber',
    ),
    // Way C of theory.md section 8: one value where two terms differ proves a mistake.
    cards: (t) => {
      const values = { x: rat(3), y: rat(5) }
      const joined = E.mul(E.num(5), x, y)
      const sum = E.add(times(2), times(3, y))
      const own = E.add(times(3), E.num(5), E.neg(x))
      const ownResult = plus(times(2), 5)
      const put = (e: Expr, v: Record<string, number>) =>
        substitute(e, Object.fromEntries(Object.entries(v).map(([k, val]) => [k, rat(val)])))
      return [
        {
          kind: 'explain',
          said: t.say('term.collect.lesson.test', {
            left: sum,
            right: joined,
            values: t.say('term.evaluate.values-two', {
              a: E.eq(x, E.num(3)),
              b: E.eq(y, E.num(5)),
            }),
            eq1: E.eq(put(sum, { x: 3, y: 5 }), E.num(21)),
            eq2: E.eq(put(joined, { x: 3, y: 5 }), E.num(75)),
          }),
        },
        {
          kind: 'explain',
          said: t.say('term.collect.lesson.test-own', {
            eq: E.eq(own, ownResult),
            value: E.eq(x, E.num(3)),
            eq1: E.eq(put(own, { x: 3 }), E.num(11)),
            eq2: E.eq(put(ownResult, { x: 3 }), E.num(11)),
          }),
        },
        {
          kind: 'example',
          generator: 'term.evaluate.basic',
          level: 3,
          seed: 'lesson',
          data: {
            form: 'compare',
            items: [
              { s: 1, f: [{ c: 4, v: 'x' }] },
              { s: 1, f: [{ c: 3, v: '' }] },
              { s: 1, f: [{ c: 2, v: 'x' }] },
            ],
            values: { x: values.x },
            options: [E.mul(E.num(9), x), E.add(times(6), E.num(3)), E.add(times(6), E.num(3), x)],
          } satisfies EvalData,
        },
        {
          kind: 'practice',
          generator: 'term.collect.basic',
          level: 1,
          said: t.say('common.your-turn'),
        },
      ]
    },
  }),
  defineLesson({
    id: 'term.mul.write-out',
    skill: 'term.mul',
    names: names(
      'Jeden Faktor ausschreiben',
      'Écrire chaque facteur',
      'Scrivere ogni fattore',
      'Writing out every factor',
      'Scriver ora mintga factur',
    ),
    // Way G of theory.md section 8, with the rectangle of 12 cells.
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('term.mul.lesson.rectangle', {
          prod: E.mul(times(3, a), times(4, b)),
          nums: E.eq(E.mul(E.num(3), E.num(4)), E.num(12)),
          ab: E.mul(a, b),
          eq: E.eq(E.mul(times(3, a), times(4, b)), E.mul(E.num(12), a, b)),
        }),
        scene: MUL_RECTANGLE,
      },
      {
        kind: 'example',
        generator: 'term.mul.basic',
        level: 1,
        seed: 'lesson',
        data: MUL_EXAMPLE,
      },
      {
        kind: 'explain',
        said: t.say('term.mul.lesson.power', {
          sq: E.eq(E.mul(a, a), E.pow(a, 2)),
          long: times(2, a),
          short: a,
          eq: E.eq(E.mul(times(2, a), a), times(2, E.pow(a, 2))),
        }),
        scene: SQUARES,
      },
      {
        kind: 'example',
        generator: 'term.mul.basic',
        level: 2,
        seed: 'lesson',
        data: POWER_EXAMPLE,
      },
      { kind: 'practice', generator: 'term.mul.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
]
