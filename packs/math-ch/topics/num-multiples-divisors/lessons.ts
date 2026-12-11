/**
 * Lessons of num.multiples-divisors (theory.md sections 3, 4 and 8): the times
 * row continued, divisor pairs as rectangles, the divisibility rules, the
 * sieve, factor trees, and kgV and ggT (kgV with lists and with two frogs).
 */
import { E } from '@openmathesis/core'
import { defineLesson, type HundredChartScene, localized } from '@openmathesis/pack-sdk'
import { DIVISIBILITY_GENERATOR, type DivisibilityData } from './divisibility.ts'
import { DIVISORS_GENERATOR, type DivisorsData } from './divisors.ts'
import {
  factorEq,
  PRIME_FACTORS_GENERATOR,
  splitTree,
  treeScene,
  type PrimeFactorsData,
  type Split,
} from './factors.ts'
import { divisorsOf, listSaid, mathList, primesBetween } from './helpers.ts'
import { MULTIPLES_GENERATOR } from './multiples.ts'
import { PRIMES_GENERATOR, type PrimesData } from './primes.ts'

/** Section 3, step 2: all divisors of 36, with the square pair 6 · 6. */
const COUNT_36: DivisorsData = { form: 'count', n: 36 }
/** Section 1: 372 is divisible by 3 (digit sum 12). */
const SUM_372: DivisibilityData = { form: 'yesno', n: 372, d: 3 }
/** Section 7: the trap 91 = 7 · 13. */
const PRIME_91: PrimesData = { form: 'yesno', n: 91 }
/** The factor tree of 45 = 5 · 9 with one prime asked (section 3, level 1). */
const TREE_45: PrimeFactorsData = { form: 'tree', n: 45, ask: [1, 0] }

/** 60 = 4 · 15, the second tree of section 8 E. */
const TREE_60_4_15: Split = {
  value: 60,
  children: [
    { value: 4, children: [{ value: 2 }, { value: 2 }] },
    { value: 15, children: [{ value: 3 }, { value: 5 }] },
  ],
}

/** Multiples of k on the hundred chart. */
function multiplesChart(k: number): HundredChartScene {
  const marks: { at: number; tone: 'a' }[] = []
  for (let m = k; m <= 100; m += k) marks.push({ at: m, tone: 'a' })
  return { type: 'hundred-chart', start: 1, marks }
}

/** The primes up to 100 on the hundred chart. */
const PRIMES_CHART: HundredChartScene = {
  type: 'hundred-chart',
  start: 1,
  marks: primesBetween(2, 100).map((at) => ({ at, tone: 'a' as const })),
}

/** Section 8 B: two frogs jumping 6 and 8 from 0 meet at 24. */
const jumps = (step: number, to: number) =>
  Array.from({ length: to / step }, (_, i) => ({ from: i * step, to: (i + 1) * step }))

export const lessons = [
  defineLesson({
    id: 'num.lcm.lists',
    skill: 'num.lcm',
    names: localized(
      'Zwei Reihen, ein gemeinsames Vielfaches',
      'Deux suites, un multiple commun',
      'Due successioni, un multiplo comune',
      'Two lists, one common multiple',
      'Duas retschas, in multipel cuminaivel',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.lcm.lesson.explain'),
        scene: {
          type: 'number-line',
          min: 0,
          max: 24,
          tick: 1,
          labelEvery: 2,
          marks: [
            { at: 4, tone: 'b' },
            { at: 6, tone: 'a' },
            { at: 8, tone: 'b' },
            { at: 12, tone: 'c' },
            { at: 16, tone: 'b' },
            { at: 18, tone: 'a' },
            { at: 20, tone: 'b' },
            { at: 24, tone: 'c' },
          ],
        },
      },
      { kind: 'example', generator: 'num.lcm.basic', level: 2, seed: 'lesson' },
      { kind: 'practice', generator: 'num.lcm.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Second variant of the key skill: two frogs on the number line (section 8 B).
  defineLesson({
    id: 'num.lcm.frogs',
    skill: 'num.lcm',
    names: localized(
      'Zwei Frösche treffen sich',
      'Deux grenouilles se rencontrent',
      'Due rane si incontrano',
      'Two frogs meet',
      'Duas ranas s’entaupan',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.lcm.lesson.frogs'),
        scene: {
          type: 'number-line',
          min: 0,
          max: 24,
          tick: 1,
          labelEvery: 2,
          marks: [
            { at: 6, tone: 'a' },
            { at: 8, tone: 'b' },
            { at: 12, tone: 'a' },
            { at: 16, tone: 'b' },
            { at: 18, tone: 'a' },
            { at: 24, tone: 'c' },
          ],
          jumps: [...jumps(6, 24), ...jumps(8, 24)],
        },
      },
      { kind: 'explain', said: t.say('num.lcm.lesson.shortcut') },
      { kind: 'example', generator: 'num.lcm.basic', level: 2, seed: 'frogs' },
      { kind: 'practice', generator: 'num.lcm.basic', level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.gcd.lists',
    skill: 'num.gcd',
    names: localized(
      'Der grösste gemeinsame Teiler',
      'Le plus grand diviseur commun',
      'Il massimo comune divisore',
      'The greatest common divisor',
      'Il pli grond divisur cuminaivel',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('num.gcd.lesson.explain') },
      { kind: 'example', generator: 'num.gcd.basic', level: 1, seed: 'lesson' },
      { kind: 'practice', generator: 'num.gcd.basic', level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.multiples.row',
    skill: 'num.multiples',
    names: localized(
      'Vielfache: die Reihe geht weiter',
      'Les multiples : la suite continue',
      'I multipli: la successione continua',
      'Multiples: the row goes on',
      'Multipels: la retscha va vinavant',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.multiples.lesson.row', {
          row: listSaid(t, [6, 12, 18, 24, 30]),
          more: listSaid(t, [66, 72, 78]),
        }),
        scene: multiplesChart(6),
      },
      {
        kind: 'explain',
        said: t.say('num.multiples.lesson.test', {
          q: E.eq(E.divide(E.num(84), E.num(6)), E.num(14)),
          eq: E.eq(E.num(84), E.mul(E.num(14), E.num(6))),
        }),
      },
      { kind: 'example', generator: MULTIPLES_GENERATOR, level: 1, seed: 'lesson' },
      {
        kind: 'practice',
        generator: MULTIPLES_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.divisors.pairs',
    skill: 'num.divisors',
    names: localized(
      'Teilerpaare finden',
      'Trouver les paires de diviseurs',
      'Trovare le coppie di divisori',
      'Finding divisor pairs',
      'Chattar pèrs da divisurs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.divisors.lesson.dots', { eq: E.eq(E.num(24), E.mul(E.num(4), E.num(6))) }),
        scene: { type: 'dot-field', rows: 4, cols: 6 },
      },
      {
        kind: 'explain',
        said: t.say('num.divisors.lesson.pairs', {
          pairs: mathList(
            t,
            [
              [1, 24],
              [2, 12],
              [3, 8],
              [4, 6],
            ].map(([a, b]) => E.mul(E.num(a!), E.num(b!))),
          ),
          list: listSaid(t, divisorsOf(24)),
        }),
      },
      { kind: 'example', generator: DIVISORS_GENERATOR, level: 2, seed: 'lesson', data: COUNT_36 },
      {
        kind: 'practice',
        generator: DIVISORS_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.divisibility.rules',
    skill: 'num.divisibility',
    names: localized(
      'Teilbarkeitsregeln',
      'Les critères de divisibilité',
      'I criteri di divisibilità',
      'Divisibility rules',
      'Reglas da divisibilitad',
    ),
    cards: (t) => [
      { kind: 'explain', said: t.say('num.divisibility.lesson.ends', { n: 4738 }) },
      {
        kind: 'explain',
        said: t.say('num.divisibility.lesson.sum', {
          split: E.eq(
            E.num(372),
            E.add(E.mul(E.num(3), E.num(100)), E.mul(E.num(7), E.num(10)), E.num(2)),
          ),
          h: E.add(E.num(99), E.num(1)),
          z: E.add(E.num(9), E.num(1)),
          sum: E.eq(E.add(E.num(3), E.num(7), E.num(2)), E.num(12)),
        }),
      },
      {
        kind: 'example',
        generator: DIVISIBILITY_GENERATOR,
        level: 2,
        seed: 'lesson',
        data: SUM_372,
      },
      {
        kind: 'practice',
        generator: DIVISIBILITY_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.primes.sieve',
    skill: 'num.primes',
    names: localized(
      'Primzahlen und das Sieb',
      'Les nombres premiers et le crible',
      'I numeri primi e il crivello',
      'Primes and the sieve',
      'Dumbers primars ed il crivel',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.primes.lesson.two', { eq: E.eq(E.num(8), E.mul(E.num(2), E.num(4))) }),
        scene: { type: 'dot-field', rows: 1, cols: 7 },
      },
      {
        kind: 'explain',
        said: t.say('num.primes.lesson.sieve', { eq: E.eq(E.num(91), E.mul(E.num(7), E.num(13))) }),
        scene: PRIMES_CHART,
      },
      { kind: 'example', generator: PRIMES_GENERATOR, level: 2, seed: 'lesson', data: PRIME_91 },
      { kind: 'practice', generator: PRIMES_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.prime-factors.tree',
    skill: 'num.prime-factors',
    names: localized(
      'Der Faktorbaum',
      'L’arbre de facteurs',
      'L’albero dei fattori',
      'The factor tree',
      'La planta da facturs',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.prime-factors.lesson.tree', {
          first: E.eq(E.num(60), E.mul(E.num(6), E.num(10))),
          a: E.eq(E.num(6), E.mul(E.num(2), E.num(3))),
          b: E.eq(E.num(10), E.mul(E.num(2), E.num(5))),
          eq: factorEq(60, false),
        }),
        scene: treeScene(t, splitTree(60)),
      },
      {
        kind: 'explain',
        said: t.say('num.prime-factors.lesson.same', {
          first: E.eq(E.num(60), E.mul(E.num(4), E.num(15))),
          eq: factorEq(60, true),
        }),
        scene: treeScene(t, TREE_60_4_15),
      },
      {
        kind: 'example',
        generator: PRIME_FACTORS_GENERATOR,
        level: 0,
        seed: 'lesson',
        data: TREE_45,
      },
      {
        kind: 'practice',
        generator: PRIME_FACTORS_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
