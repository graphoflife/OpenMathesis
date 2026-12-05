/**
 * Lessons of num.written-mul-div (theory.md section 8): the Malkreuz squeezed
 * into rows (A), and for written division, the key skill, sharing notes in
 * rounds (B) and the estimate with the digit count (D); two-digit divisors
 * with the multiples of the divisor and the rounded divisor (C).
 */
import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { crossScene } from '../num-mul-semi/shared.ts'
import { n } from '../num-round-estimate/shared.ts'
import { DIV2_GENERATOR, DIV_GENERATOR, withRest, type DivData } from './div.ts'
import { divScene, mulScene } from './long.ts'
import { MUL_GENERATOR, mulEstimate, type MulData } from './mul.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const M = 'num.mul.written.lesson'
const D = 'num.div.written.lesson'
const T = 'num.div2.lesson'

/** Theory.md sections 1 and 8: 347 · 26, 7452 : 6, 6318 : 6 and 1653 : 29. */
const MUL_347: MulData = { form: 'column', a: 347, b: 26 }
const DIV_7452: DivData = { form: 'column', a: 7452, d: 6 }
const DIV_6318: DivData = { form: 'column', a: 6318, d: 6 }
const DIV2_1653: DivData = { form: 'column', a: 1653, d: 29 }

const mul = (a: number, b: number) => E.mul(n(a), n(b))
const div = (a: number, b: number) => E.divide(n(a), n(b))

export const lessons = [
  // Theory.md section 8 A: the Malkreuz, squeezed into columns.
  defineLesson({
    id: 'num.mul.written.rows',
    skill: 'num.mul.written',
    names: names(
      'Schriftlich multiplizieren: eine Zeile pro Ziffer',
      'La multiplication en colonnes : une ligne par chiffre',
      'Moltiplicazione in colonna: una riga per cifra',
      'Long multiplication: one row per digit',
      'Multiplicaziun en scrit: ina lingia per cifra',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${M}.cross`, {
          split: E.eq(mul(347, 26), E.add(mul(347, 20), mul(347, 6))),
        }),
        scene: crossScene(t, [347], [20, 6], 2),
      },
      {
        kind: 'explain',
        said: t.say(`${M}.tens-row`, { eq: E.eq(mul(347, 2), n(694)) }),
        scene: mulScene(347, 26, [{ text: '694', shift: 1 }], undefined),
      },
      {
        kind: 'explain',
        said: t.say(`${M}.ones-row`, {
          f1: E.eq(mul(7, 6), n(42)),
          f2: E.eq(E.add(mul(4, 6), n(4)), n(28)),
          f3: E.eq(E.add(mul(3, 6), n(2)), n(20)),
        }),
        scene: mulScene(
          347,
          26,
          [
            { text: '694', shift: 1 },
            { text: '2082', shift: 0 },
          ],
          undefined,
        ),
      },
      {
        kind: 'explain',
        said: t.say(`${M}.add`, {
          sum: E.eq(E.add(n(6940), n(2082)), n(9022)),
          est: mulEstimate(t, 347, 26),
        }),
        scene: mulScene(
          347,
          26,
          [
            { text: '694', shift: 1 },
            { text: '2082', shift: 0 },
          ],
          '9022',
        ),
      },
      { kind: 'example', generator: MUL_GENERATOR, level: 1, seed: 'lesson', data: MUL_347 },
      { kind: 'practice', generator: MUL_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  // Key skill, variant B: sharing notes in rounds (theory.md section 8 B).
  defineLesson({
    id: 'num.div.written.sharing',
    skill: 'num.div.written',
    names: names(
      'Schriftlich dividieren: Noten verteilen',
      'La division en colonnes : partager des billets',
      'Divisione in colonna: distribuire banconote',
      'Long division: sharing notes',
      'Divisiun en scrit: repartir bancnotas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${D}.thousands`),
        scene: {
          type: 'place-value-table',
          places: [3, 2, 1, 0],
          rows: [{ digits: [7, 4, 5, 2] }],
        },
      },
      {
        kind: 'explain',
        said: t.say(`${D}.hundreds`),
        scene: { type: 'base-ten-blocks', groups: [{ hundreds: 14, tens: 5, ones: 2 }] },
      },
      {
        kind: 'explain',
        said: t.say(`${D}.tens`),
        scene: { type: 'base-ten-blocks', groups: [{ hundreds: 0, tens: 25, ones: 2 }] },
      },
      {
        kind: 'explain',
        said: t.say(`${D}.written`, { check: E.eq(mul(1242, 6), n(7452)) }),
        scene: divScene(7452, 6, 4),
      },
      { kind: 'example', generator: DIV_GENERATOR, level: 0, seed: 'lesson', data: DIV_7452 },
      { kind: 'practice', generator: DIV_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Key skill, variant D: estimate, then count the digits (theory.md section 8 D).
  defineLesson({
    id: 'num.div.written.digits',
    skill: 'num.div.written',
    names: names(
      'Schriftlich dividieren: Wie viele Stellen?',
      'La division en colonnes : combien de chiffres ?',
      'Divisione in colonna: quante cifre?',
      'Long division: how many digits?',
      'Divisiun en scrit: quantas cifras?',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${D}.estimate`, {
          div: div(7452, 6),
          low: E.eq(div(6000, 6), n(1000)),
        }),
        scene: divScene(7452, 6, 0),
      },
      {
        kind: 'explain',
        said: t.say(`${D}.start`, { div: div(1476, 6), first: div(1, 6), part: div(14, 6) }),
        scene: divScene(1476, 6, 0),
      },
      {
        kind: 'explain',
        said: t.say(`${D}.zero`, { eq: E.eq(div(6318, 6), n(1053)) }),
        scene: divScene(6318, 6, 4),
      },
      {
        kind: 'explain',
        said: t.say(`${D}.check`, {
          check: E.eq(mul(1053, 6), n(6318)),
          rest: withRest(t, 7453, 6),
          back: E.eq(E.add(mul(1242, 6), n(1)), n(7453)),
        }),
      },
      { kind: 'example', generator: DIV_GENERATOR, level: 2, seed: 'lesson', data: DIV_6318 },
      { kind: 'practice', generator: DIV_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  // Theory.md section 8 C: how often does it fit?
  defineLesson({
    id: 'num.div2.multiples',
    skill: 'num.div2',
    names: names(
      'Durch zweistellige Zahlen dividieren',
      'Diviser par un nombre à deux chiffres',
      'Dividere per un numero di due cifre',
      'Dividing by a two-digit number',
      'Divider tras in dumber da duas cifras',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${T}.multiples`, {
          div: div(1653, 29),
          part: div(165, 29),
          fit: E.eq(n(145), mul(5, 29)),
        }),
        scene: divScene(1653, 29, 1),
      },
      {
        kind: 'explain',
        said: t.say(`${T}.down`, {
          fit: E.eq(n(203), mul(7, 29)),
          res: E.eq(div(1653, 29), n(57)),
        }),
        scene: divScene(1653, 29, 2),
      },
      {
        kind: 'explain',
        said: t.say(`${T}.round`, {
          g1: div(165, 30),
          g2: div(203, 30),
          wrong: E.eq(mul(6, 29), n(174)),
        }),
      },
      { kind: 'example', generator: DIV2_GENERATOR, level: 2, seed: 'lesson', data: DIV2_1653 },
      { kind: 'practice', generator: DIV2_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
]
