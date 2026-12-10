/**
 * Lessons of fn.concept (theory.md section 8). fn.inverse, the key skill, has two: way A (the machine
 * runs backwards) and ways B and C (solve the equation, mirror in y = x). The others take way A.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, localized, type PlaneScene } from '@openmathesis/pack-sdk'
import { LESSON_PAIR } from './compose.ts'
import { constant, point, poly, ruleEq, termOf, x } from './shared.ts'

/** f(x) = 2x + 1, its inverse (x − 1)/2 and the mirror line y = x, with (1 | 3) and (3 | 1). */
export const MIRROR_PICTURE: PlaneScene = {
  type: 'plane',
  x: [-6, 6],
  y: [-6, 6],
  points: [
    { x: 1, y: 3, label: 'P', tone: 'a' },
    { x: 3, y: 1, label: 'P′', tone: 'b' },
  ],
  lines: [
    { kind: 'line', m: 2, q: 1, tone: 'a', label: 'f' },
    { kind: 'line', m: 0.5, q: -0.5, tone: 'b', label: 'f⁻¹' },
    { kind: 'line', m: 1, q: 0, tone: 'c', label: 'y = x' },
    { kind: 'segment', from: [1, 3], to: [3, 1], tone: 'c' },
  ],
}

const SQUARE_MINUS = poly(0, -2, 1)
const f3 = poly(-6, 3)

export const lessons = [
  defineLesson({
    id: 'fn.notation.machine',
    skill: 'fn.notation',
    names: localized(
      'Die Funktion als Maschine',
      'La fonction comme une machine',
      'La funzione come una macchina',
      'The function as a machine',
      'La funcziun sco maschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.notation.lesson.machine', {
          rule: ruleEq('f', SQUARE_MINUS),
          eq: E.eq(E.apply('f', E.num(-3)), termOf(SQUARE_MINUS, E.num(-3))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.notation.lesson.term', {
          eq: E.eq(
            E.apply('f', E.sum([E.v('a'), constant(1)])),
            termOf(SQUARE_MINUS, E.sum([E.v('a'), constant(1)])),
          ),
        }),
      },
      { kind: 'example', generator: 'fn.notation.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.notation.basic',
        level: 0,
        said: t.say('fn.notation.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.domain.dangers',
    skill: 'fn.domain',
    names: localized(
      'Wo die Regel keinen Sinn hat',
      'Là où la règle n’a pas de sens',
      'Dove la regola non ha senso',
      'Where the rule makes no sense',
      'Nua che la regla n’ha nagin senn',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.domain.lesson.dangers', {
          frac: E.eq(E.apply('f', x), E.frac(E.num(1), E.sum([x, constant(-2)]))),
          r: E.rel(x, '≠', E.num(2)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.domain.lesson.root', {
          root: E.eq(E.apply('f', x), E.fn('sqrt', E.sum([E.mul(E.num(2), x), constant(-6)]))),
          r1: E.rel(E.sum([E.mul(E.num(2), x), constant(-6)]), '≥', E.num(0)),
          r2: E.rel(x, '≥', E.num(3)),
        }),
      },
      { kind: 'example', generator: 'fn.domain.basic', level: 2, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.domain.basic',
        level: 0,
        said: t.say('fn.domain.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.inverse.backwards',
    skill: 'fn.inverse',
    names: localized(
      'Die Maschine rückwärts',
      'La machine à l’envers',
      'La macchina all’indietro',
      'The machine backwards',
      'La maschina enavos',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.inverse.lesson.backwards', {
          rule: ruleEq('f', f3),
          inv: E.eq(E.apply('f', x, { inverse: true }), E.frac(E.sum([x, constant(6)]), E.num(3))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.inverse.lesson.check', {
          eq1: E.eq(E.apply('f', E.num(5)), E.num(9)),
          eq2: E.eq(E.apply('f', E.num(9), { inverse: true }), E.num(5)),
          recip: E.frac(E.num(1), termOf(f3)),
        }),
      },
      { kind: 'example', generator: 'fn.inverse.basic', level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.inverse.basic',
        level: 0,
        said: t.say('fn.inverse.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.inverse.mirror',
    skill: 'fn.inverse',
    names: localized(
      'Gleichung und Spiegelbild',
      'Équation et image miroir',
      'Equazione e immagine speculare',
      'Equation and mirror image',
      'Equaziun e maletg spievlà',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.inverse.lesson.equation', {
          q: E.eq(E.apply('f', E.num(7), { inverse: true }), E.v('?')),
          eq: E.eq(termOf(poly(1, 2)), E.num(7)),
          inv: E.eq(
            E.apply('f', x, { inverse: true }),
            E.sum([E.term(rat(1, 2), x), constant(rat(-1, 2))]),
          ),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.inverse.lesson.mirror', {
          line: E.eq(E.v('y'), x),
          a: point(t, 1, 3),
          b: point(t, 3, 1),
        }),
        scene: MIRROR_PICTURE,
      },
      { kind: 'example', generator: 'fn.inverse.basic', level: 3, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'fn.inverse.basic',
        level: 1,
        said: t.say('fn.inverse.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.compose.inside-out',
    skill: 'fn.compose',
    names: localized(
      'Von innen nach aussen',
      'De l’intérieur vers l’extérieur',
      'Dall’interno verso l’esterno',
      'From the inside out',
      'Da l’intern a l’extern',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('fn.compose.lesson.chain', {
          f: ruleEq('f', poly(1, 2)),
          g: ruleEq('g', poly(0, 0, 1)),
          eq1: E.eq(E.apply('f', E.apply('g', E.num(3))), E.apply('f', E.num(9))),
          v1: 19,
          eq2: E.eq(E.apply('g', E.apply('f', E.num(3))), E.apply('g', E.num(7))),
          v2: 49,
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.compose.lesson.term', {
          eq: E.eq(E.apply('f', E.apply('g', x)), E.sum([E.term(2, E.pow(x, 2)), constant(1)])),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.compose.basic',
        level: 1,
        seed: 'lesson',
        data: LESSON_PAIR,
      },
      {
        kind: 'practice',
        generator: 'fn.compose.basic',
        level: 0,
        said: t.say('fn.compose.lesson.practice'),
      },
    ],
  }),
]
