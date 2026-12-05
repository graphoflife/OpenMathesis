/**
 * Lessons of num.round-estimate (theory.md section 8): the number line and
 * the deciding digit for num.round (the key skill), reading large numbers in
 * groups, the estimate as a safety check, rounding decimals.
 */
import { E, rat } from '@openmathesis/core'
import { defineLesson, type Toolkit } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'
import { DEC_ROUND_GENERATOR, decLine, type DecRoundData } from './decimal.ts'
import { ESTIMATE_GENERATOR, type EstimateData } from './estimate.ts'
import { ROUND_GENERATOR, ROUND_LARGE_GENERATOR, type RoundData } from './round.ts'
import { approxSaid, fixedLatex, fixedSaid, mathPart, n, neighboursLine } from './shared.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** "a ≈ b" for whole numbers. */
const approx = (t: Toolkit, a: number, b: number) =>
  approxSaid(t, mathPart(t, n(a)), mathPart(t, n(b)))

/** "a ≈ b" for decimals as written (b may keep a final zero: 5.0). */
const approxDec = (t: Toolkit, a: [number, number], b: [number, number]) =>
  approxSaid(
    t,
    { latex: fixedLatex(t, a[0], a[1]), spoken: E.num(rat(a[0], 10 ** a[1])) },
    { latex: fixedLatex(t, b[0], b[1]), spoken: E.num(rat(b[0], 10 ** b[1])) },
  )

/** Theory.md section 8 A and B: 368 to hundreds. */
const ROUND_368: RoundData = { form: 'round', n: 368, k: 2, line: false }
/** Section 6: rounding twice, 349 to hundreds. */
const ROUND_349: RoundData = { form: 'round', n: 349, k: 2, line: false }
/** Section 6: 347'812 to ten thousands. */
const ROUND_347812: RoundData = { form: 'round', n: 347_812, k: 4, line: false }
/** Section 8 C: 368 + 275, rounded to hundreds. */
const EST_368: EstimateData = { form: 'rounded', op: 'add', a: 368, b: 275, k: 2 }
/** Section 6 / 7: 3.47 to tenths. */
const DEC_347: DecRoundData = {
  form: 'round',
  nums: [{ m: 347, q: 2 }],
  op: 'add',
  keep: 1,
  money: false,
}

export const lessons = [
  defineLesson({
    id: 'num.round.number-line',
    skill: 'num.round',
    names: names(
      'Runden am Zahlenstrahl',
      'Arrondir sur la droite numérique',
      'Arrotondare sulla retta dei numeri',
      'Rounding on the number line',
      'Arrundar sin la lingia da dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.round.lesson.line', {
          n: 368,
          low: 300,
          high: 400,
          mid: 350,
          approx: approx(t, 368, 400),
        }),
        scene: neighboursLine(300, 100, [{ at: 368 }, { at: 350, tone: 'b' }]),
      },
      {
        kind: 'explain',
        said: t.say('num.round.lesson.middle', {
          n: 345,
          low: 340,
          high: 350,
          approx: approx(t, 345, 350),
        }),
        scene: neighboursLine(340, 10, [{ at: 345, tone: 'b' }]),
      },
      { kind: 'example', generator: ROUND_GENERATOR, level: 2, seed: 'lesson', data: ROUND_368 },
      { kind: 'practice', generator: ROUND_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Second variant of the key skill: the deciding digit (theory.md section 8 B).
  defineLesson({
    id: 'num.round.digit',
    skill: 'num.round',
    names: names(
      'Die Ziffer rechts entscheidet',
      'Le chiffre de droite décide',
      'Decide la cifra a destra',
      'The digit on the right decides',
      'La cifra a dretga decida',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.round.lesson.digit', { d: 3, next: 6, approx: approx(t, 368, 400) }),
        scene: {
          type: 'place-value-table',
          places: [2, 1, 0],
          rows: [{ digits: [3, 6, 8] }, { digits: [4, 0, 0] }],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.round.lesson.once', {
          n: 349,
          right: approx(t, 349, 300),
          tens: 350,
          wrong: 400,
        }),
        scene: neighboursLine(300, 100, [{ at: 349 }, { at: 350, tone: 'b' }]),
      },
      {
        kind: 'example',
        generator: ROUND_GENERATOR,
        level: 2,
        seed: 'lesson-digit',
        data: ROUND_349,
      },
      { kind: 'practice', generator: ROUND_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.round.large.groups',
    skill: 'num.round.large',
    names: names(
      'Grosse Zahlen in Gruppen lesen und runden',
      'Lire et arrondir les grands nombres par groupes',
      'Leggere e arrotondare i grandi numeri a gruppi',
      'Reading and rounding large numbers in groups',
      'Leger ed arrundar gronds dumbers en gruppas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.round.large.lesson.groups', {
          n: 347_812,
          d: 4,
          next: 7,
          approx: approx(t, 347_812, 350_000),
        }),
        scene: {
          type: 'place-value-table',
          places: [5, 4, 3, 2, 1, 0],
          rows: [{ digits: [3, 4, 7, 8, 1, 2] }, { digits: [3, 5, 0, 0, 0, 0] }],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.round.large.lesson.check', {
          n: 347_812,
          low: 340_000,
          high: 350_000,
          mid: 345_000,
        }),
        scene: neighboursLine(340_000, 10_000, [{ at: 347_812 }, { at: 345_000, tone: 'b' }]),
      },
      {
        kind: 'example',
        generator: ROUND_LARGE_GENERATOR,
        level: 1,
        seed: 'lesson',
        data: ROUND_347812,
      },
      {
        kind: 'practice',
        generator: ROUND_LARGE_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.estimate.check',
    skill: 'num.estimate',
    names: names(
      'Überschlagen: Kann das stimmen?',
      `Estimer${NBSP}: est-ce que ça peut être juste${NNBSP}?`,
      'Stimare: può essere giusto?',
      'Estimating: can that be right?',
      'Stimar: po quai esser endretg?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.estimate.lesson.check', {
          approx: approxSaid(
            t,
            mathPart(t, E.add(n(368), n(275))),
            mathPart(t, E.eq(E.add(n(400), n(300)), n(700))),
          ),
          wrong: 533,
          exact: E.eq(E.add(n(368), n(275)), n(643)),
        }),
      },
      {
        kind: 'explain',
        said: t.say('num.estimate.lesson.zeros', {
          approx: approxSaid(
            t,
            mathPart(t, E.mul(n(38), n(47))),
            mathPart(t, E.eq(E.mul(n(40), n(50)), n(2000))),
          ),
          fact: E.eq(E.mul(n(4), n(5)), n(20)),
        }),
      },
      { kind: 'example', generator: ESTIMATE_GENERATOR, level: 0, seed: 'lesson', data: EST_368 },
      {
        kind: 'practice',
        generator: ESTIMATE_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'dec.round.number-line',
    skill: 'dec.round',
    names: names(
      'Dezimalzahlen am Zahlenstrahl runden',
      'Arrondir des nombres décimaux sur la droite numérique',
      'Arrotondare numeri decimali sulla retta dei numeri',
      'Rounding decimals on the number line',
      'Arrundar dumbers decimals sin la lingia da dumbers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('dec.round.lesson.line', {
          n: fixedSaid(t, 347, 2),
          low: fixedSaid(t, 34, 1),
          high: fixedSaid(t, 35, 1),
          mid: fixedSaid(t, 345, 2),
          approx: approxDec(t, [347, 2], [35, 1]),
        }),
        scene: decLine(340, 10, 2, [347, 345]),
      },
      {
        kind: 'explain',
        said: t.say('dec.round.lesson.zero', {
          n: fixedSaid(t, 496, 2),
          approx: approxDec(t, [496, 2], [50, 1]),
        }),
        scene: decLine(490, 10, 2, [496, 495]),
      },
      {
        kind: 'explain',
        said: t.say('dec.round.lesson.money', {
          approx: approxSaid(
            t,
            {
              latex: [490, 235, 780].map((m) => fixedLatex(t, m, 2)).join(' + '),
              spoken: E.add(E.num(rat(49, 10)), E.num(rat(47, 20)), E.num(rat(39, 5))),
            },
            mathPart(t, E.eq(E.add(n(5), n(2), n(8)), n(15))),
          ),
        }),
      },
      {
        kind: 'example',
        generator: DEC_ROUND_GENERATOR,
        level: 1,
        seed: 'lesson',
        data: DEC_347,
      },
      {
        kind: 'practice',
        generator: DEC_ROUND_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
