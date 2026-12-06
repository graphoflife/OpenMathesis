/**
 * Lessons of fn.exp-log (theory.md section 8): way A (the same factor each
 * step) and the table with a ×b column for the key skill fn.exp.growth, way B
 * (count the half-lives) for fn.exp.halflife and way C (the mirror) for
 * fn.log.graph.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, localized, type Point } from '@openmathesis/pack-sdk'
import { SAVINGS, TABLE_EXAMPLE, TWO_VALUES } from './growth.ts'
import { AMOUNT_80, HALVING_80 } from './halflife.ts'
import { INVERSE_2 } from './loggraph.ts'
import { fx, x } from './notation.ts'

/** Points of f for x from `from` to `to` in steps of 0.1. */
function curve(f: (v: number) => number, from: number, to: number): Point[] {
  const points: Point[] = []
  for (let i = Math.round(from * 10); i <= Math.round(to * 10); i++) {
    const px = i / 10
    points.push([px, Math.round(f(px) * 1000) / 1000])
  }
  return points
}

/** y = 2ˣ, y = log₂ x and the mirror line y = x. */
export const MIRROR_SCENE = {
  type: 'plane',
  x: [-4, 6],
  y: [-4, 6],
  points: [
    { x: 0, y: 1, label: 'A', tone: 'a' },
    { x: 1, y: 0, label: "A'", tone: 'b' },
    { x: 2, y: 4, label: 'B', tone: 'a' },
    { x: 4, y: 2, label: "B'", tone: 'b' },
  ],
  lines: [
    { kind: 'curve', points: curve((v) => 2 ** v, -4, 2.5), tone: 'a', label: 'f' },
    { kind: 'curve', points: curve((v) => Math.log2(v), 0.1, 6), tone: 'b', label: 'g' },
    { kind: 'line', m: 1, q: 0, tone: 'c' },
  ],
} as const

/** 80 g with T = 5 years: 80, 40, 20, 10. */
export const HALVING_TABLE = {
  type: 'table',
  rows: [
    ['t', 0, 5, 10, 15],
    ['m', 80, 40, 20, 10],
  ],
  firstColumnHeader: true,
} as const

/** Linear (+4) against exponential (×1.5) for x = 0 … 3. */
export const COMPARE_TABLE = {
  type: 'table',
  rows: [
    ['x', 0, 1, 2, 3],
    ['+4', 8, 12, 16, 20],
    ['×1.5', 8, 12, 18, 27],
  ],
  firstColumnHeader: true,
} as const

export const lessons = [
  defineLesson({
    id: 'fn.exp.growth.factor',
    skill: 'fn.exp.growth',
    names: localized(
      'Gleicher Faktor bei jedem Schritt',
      'Le même facteur à chaque étape',
      'Lo stesso fattore a ogni passo',
      'The same factor each step',
      'Il medem factur mintga pass',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.exp.growth.lesson.linear-vs-exp') },
      {
        kind: 'explain',
        said: t.say('fn.exp.growth.lesson.percent', {
          up: E.eq(E.v('b'), E.num(rat(1015, 1000))),
          down: E.eq(E.v('b'), E.num(rat(8, 10))),
        }),
      },
      {
        kind: 'explain',
        said: t.say('fn.exp.growth.lesson.term', {
          f: E.eq(fx, E.mul(E.v('a'), E.pow(E.v('b'), x))),
        }),
      },
      { kind: 'example', generator: 'fn.exp.growth.basic', level: 1, seed: 'fixed', data: SAVINGS },
      {
        kind: 'practice',
        generator: 'fn.exp.growth.basic',
        level: 0,
        said: t.say('fn.exp.growth.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.exp.growth.table',
    skill: 'fn.exp.growth',
    names: localized(
      'Tabelle mit Faktor',
      'Tableau avec un facteur',
      'Tabella con un fattore',
      'A table with a factor',
      'Tabella cun in factur',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.exp.growth.lesson.table'), scene: COMPARE_TABLE },
      {
        kind: 'example',
        generator: 'fn.exp.growth.basic',
        level: 4,
        seed: 'fixed',
        data: TABLE_EXAMPLE,
      },
      { kind: 'explain', said: t.say('fn.exp.growth.lesson.two-values') },
      {
        kind: 'example',
        generator: 'fn.exp.growth.basic',
        level: 2,
        seed: 'fixed',
        data: TWO_VALUES,
      },
      {
        kind: 'practice',
        generator: 'fn.exp.growth.basic',
        level: 2,
        said: t.say('fn.exp.growth.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.exp.halflife.count',
    skill: 'fn.exp.halflife',
    names: localized(
      'Halbwertszeiten zählen',
      'Compter les demi-vies',
      'Contare i tempi di dimezzamento',
      'Counting half-lives',
      'Dumbrar ils temps da mesa valur',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.exp.halflife.lesson.halve'), scene: HALVING_TABLE },
      {
        kind: 'example',
        generator: 'fn.exp.halflife.basic',
        level: 0,
        seed: 'fixed',
        data: HALVING_80,
      },
      {
        kind: 'explain',
        said: t.say('fn.exp.halflife.lesson.formula', {
          half: E.mul(
            E.v('a'),
            E.pow(E.group(E.frac(E.num(1), E.num(2))), E.frac(E.v('t'), E.v('T'))),
          ),
          double: E.mul(E.v('a'), E.pow(E.num(2), E.frac(E.v('t'), E.v('T')))),
        }),
      },
      {
        kind: 'example',
        generator: 'fn.exp.halflife.basic',
        level: 2,
        seed: 'fixed',
        data: AMOUNT_80,
      },
      { kind: 'explain', said: t.say('fn.exp.halflife.lesson.time') },
      {
        kind: 'practice',
        generator: 'fn.exp.halflife.basic',
        level: 0,
        said: t.say('fn.exp.halflife.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'fn.log.graph.mirror',
    skill: 'fn.log.graph',
    names: localized(
      'Der Spiegel an y = x',
      'Le miroir en y = x',
      'Lo specchio in y = x',
      'The mirror at y = x',
      'Il spievel vi da y = x',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('fn.log.graph.lesson.mirror'), scene: MIRROR_SCENE },
      { kind: 'explain', said: t.say('fn.log.graph.lesson.properties') },
      {
        kind: 'example',
        generator: 'fn.log.graph.basic',
        level: 1,
        seed: 'fixed',
        data: INVERSE_2,
      },
      { kind: 'explain', said: t.say('fn.log.graph.lesson.shift') },
      {
        kind: 'practice',
        generator: 'fn.log.graph.basic',
        level: 0,
        said: t.say('fn.log.graph.lesson.practice'),
      },
    ],
  }),
]
