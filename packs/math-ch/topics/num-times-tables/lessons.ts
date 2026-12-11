import { E } from '@openmathesis/core'
import { defineLesson, localized, NBSP } from '@openmathesis/pack-sdk'
import { DIV_FACTS_GENERATOR, type DivFactData } from './division.ts'
import { CORE_GENERATOR, FACTS_GENERATOR, type FactData } from './generators.ts'
import { boxedSentence, repeatedSum } from './helpers.ts'
import {
  divIdeaGenerator,
  jumps,
  mulIdeaGenerator,
  type DivIdeaData,
  type MulIdeaData,
} from './idea.ts'
import { TENS_GENERATOR, type TensData } from './tens.ts'

const times = (a: number, b: number) => E.mul(E.num(a), E.num(b))
const divided = (a: number, b: number) => E.divide(E.num(a), E.num(b))

/** The classic example of theory.md section 8: 7 · 8 = 5 · 8 + 2 · 8. */
const SEVEN_EIGHT: FactData = { a: 7, b: 8, missing: 'none' }

/** The examples of theory.md section 8 E, F, C and D. */
const FOUR_THREE: MulIdeaData = {
  form: 'picture',
  groups: 4,
  each: 3,
  context: 'plates',
  odd: 0,
  shift: 0,
}
const SHARE_TWELVE: DivIdeaData = {
  form: 'share',
  a: 12,
  d: 3,
  kind: 'share',
  context: 'strawberries',
  shift: 0,
}
const FORTY_TWO: DivFactData = { a: 42, d: 7, missing: 'none' }
const THREE_FORTY: TensData = { k: 3, m: 4, tensFirst: false, inverse: false }
const SIX_EIGHT: FactData = { a: 6, b: 8, missing: 'none' }

export const lessons = [
  defineLesson({
    id: 'num.mul.idea.groups',
    skill: 'num.mul.idea',
    names: localized(
      'Mal heisst: gleich grosse Gruppen',
      'Fois, c’est des groupes égaux',
      'Per vuol dire: gruppi uguali',
      'Times means equal groups',
      'Giadas munta: gruppas tuttina grondas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.idea.lesson.explain', {
          groups: 4,
          each: 3,
          sum: E.eq(repeatedSum(4, 3), E.num(12)),
          fact: E.eq(times(4, 3), E.num(12)),
        }),
        scene: { type: 'equal-groups', groups: 4, each: 3 },
      },
      {
        kind: 'example',
        generator: mulIdeaGenerator.id,
        level: 0,
        seed: 'lesson',
        data: FOUR_THREE,
      },
      {
        kind: 'practice',
        generator: mulIdeaGenerator.id,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.mul.core.anchors',
    skill: 'num.mul.core',
    names: localized(
      'Kernaufgaben: verdoppeln, Zehner, Hälfte',
      `Calculs de base${NBSP}: doubler, dizaines, moitié`,
      'Calcoli di base: doppio, decine, metà',
      'Core facts: doubling, tens, halving',
      'Quints da basa: dublar, dieschers, mesadad',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.core.lesson.explain', {
          ten: E.eq(times(10, 8), E.num(80)),
          five: E.eq(times(5, 8), E.num(40)),
          square: E.eq(times(6, 6), E.num(36)),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 80,
          tick: 8,
          labelEvery: 1,
          marks: [
            { at: 40, tone: 'a' },
            { at: 80, tone: 'c' },
          ],
          jumps: [
            { from: 0, to: 40, label: t.plain(times(5, 8)) },
            { from: 40, to: 80, label: t.plain(times(5, 8)) },
          ],
        },
      },
      { kind: 'example', generator: CORE_GENERATOR, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: CORE_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.mul.facts.derive',
    skill: 'num.mul.facts',
    names: localized(
      'Schwierige Aufgaben ableiten',
      'Déduire les calculs difficiles',
      'Ricavare i calcoli difficili',
      'Working out hard facts',
      'Deducir quints difficils',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.facts.lesson.explain', {
          fact: times(7, 8),
          first: E.eq(times(5, 8), E.num(40)),
          second: E.eq(times(2, 8), E.num(16)),
          sum: E.eq(E.add(E.num(40), E.num(16)), E.num(56)),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 56,
          tick: 8,
          labelEvery: 1,
          marks: [
            { at: 40, tone: 'a' },
            { at: 56, tone: 'c' },
          ],
          jumps: [
            { from: 0, to: 40, label: t.plain(times(5, 8)) },
            { from: 40, to: 56, label: t.plain(times(2, 8)) },
          ],
        },
      },
      { kind: 'example', generator: FACTS_GENERATOR, level: 2, seed: 'lesson', data: SEVEN_EIGHT },
      { kind: 'practice', generator: FACTS_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
  // Second variant of the key skill: the dot field instead of jumps (theory.md section 8 A and B).
  defineLesson({
    id: 'num.mul.facts.dot-field',
    skill: 'num.mul.facts',
    names: localized(
      'Schwierige Aufgaben im Punktefeld',
      'Les calculs difficiles dans le champ de points',
      'I calcoli difficili nel campo di punti',
      'Hard facts in the dot field',
      'Quints difficils en il champ da puncts',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.facts.lesson.dot-field', {
          fact: times(7, 8),
          rows: 7,
          cols: 8,
          anchor: 5,
          rest: 2,
          first: E.eq(times(5, 8), E.num(40)),
          second: E.eq(times(2, 8), E.num(16)),
          sum: E.eq(E.add(E.num(40), E.num(16)), E.num(56)),
        }),
        scene: {
          type: 'dot-field',
          rows: 7,
          cols: 8,
          splitRow: 5,
          fill: [
            { count: 40, tone: 'a' },
            { count: 16, tone: 'b' },
          ],
        },
      },
      {
        kind: 'explain',
        said: t.say('num.mul.facts.lesson.dot-field-minus', {
          fact: times(9, 7),
          cols: 7,
          ten: E.eq(times(10, 7), E.num(70)),
          eq: E.eq(E.sub(E.num(70), E.num(7)), E.num(63)),
        }),
        scene: {
          type: 'dot-field',
          rows: 10,
          cols: 7,
          splitRow: 9,
          fill: [{ count: 63, tone: 'a' }],
        },
      },
      { kind: 'example', generator: FACTS_GENERATOR, level: 2, seed: 'lesson', data: SIX_EIGHT },
      { kind: 'practice', generator: FACTS_GENERATOR, level: 1, said: t.say('common.your-turn') },
    ],
  }),
  defineLesson({
    id: 'num.div.idea.share-group',
    skill: 'num.div.idea',
    names: localized(
      'Verteilen und aufteilen',
      'Partager et faire des groupes',
      'Distribuire e raggruppare',
      'Sharing and grouping',
      'Distribuir e gruppar',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div.idea.lesson.share', {
          a: 12,
          d: 3,
          q: 4,
          eq: E.eq(divided(12, 3), E.num(4)),
        }),
        scene: { type: 'equal-groups', groups: 3, each: 4 },
      },
      {
        kind: 'explain',
        said: t.say('num.div.idea.lesson.group', {
          a: 12,
          d: 3,
          q: 4,
          eq: E.eq(divided(12, 3), E.num(4)),
        }),
        scene: jumps(4, 3, true),
      },
      {
        kind: 'example',
        generator: divIdeaGenerator.id,
        level: 0,
        seed: 'lesson',
        data: SHARE_TWELVE,
      },
      {
        kind: 'practice',
        generator: divIdeaGenerator.id,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.div.facts.think-mul',
    skill: 'num.div.facts',
    names: localized(
      'Teilen: an die Malrechnung denken',
      `Diviser${NBSP}: penser à la multiplication`,
      'Dividere: pensare alla moltiplicazione',
      'Dividing: think of the multiplication',
      'Divider: pensar a la multiplicaziun',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div.facts.lesson.explain', {
          div: divided(42, 7),
          a: 42,
          d: 7,
          think: boxedSentence(t, 'mul', null, 7, 42),
          fact: E.eq(times(6, 7), E.num(42)),
          eq: E.eq(divided(42, 7), E.num(6)),
        }),
        scene: { type: 'dot-field', rows: 6, cols: 7 },
      },
      {
        kind: 'example',
        generator: DIV_FACTS_GENERATOR,
        level: 2,
        seed: 'lesson',
        data: FORTY_TWO,
      },
      {
        kind: 'practice',
        generator: DIV_FACTS_GENERATOR,
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
  defineLesson({
    id: 'num.mul.tens.units',
    skill: 'num.mul.tens',
    names: localized(
      'In Zehnern rechnen',
      'Calculer en dizaines',
      'Calcolare in decine',
      'Working in tens',
      'Quintar en dieschers',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.mul.tens.lesson.explain', {
          T: 40,
          m: 4,
          k: 3,
          s: 12,
          p: 120,
          small: E.eq(times(3, 4), E.num(12)),
          eq: E.eq(times(3, 40), E.num(120)),
        }),
        scene: {
          type: 'base-ten-blocks',
          groups: [
            { hundreds: 0, tens: 4, ones: 0 },
            { hundreds: 0, tens: 4, ones: 0 },
            { hundreds: 0, tens: 4, ones: 0 },
          ],
        },
      },
      { kind: 'example', generator: TENS_GENERATOR, level: 1, seed: 'lesson', data: THREE_FORTY },
      { kind: 'practice', generator: TENS_GENERATOR, level: 0, said: t.say('common.your-turn') },
    ],
  }),
]
