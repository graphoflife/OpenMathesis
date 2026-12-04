import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { CORE_GENERATOR, FACTS_GENERATOR, type FactData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (v: number) => E.num(v)
const times = (a: number, b: number) => E.mul(n(a), n(b))

/** The classic example of theory.md section 8: 7 · 8 = 5 · 8 + 2 · 8. */
const SEVEN_EIGHT: FactData = { a: 7, b: 8, missing: 'none' }

export const lessons = [
  defineLesson({
    id: 'num.mul.core.anchors',
    skill: 'num.mul.core',
    names: names(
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
          ten: E.eq(times(10, 8), n(80)),
          five: E.eq(times(5, 8), n(40)),
          square: E.eq(times(6, 6), n(36)),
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
    names: names(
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
          first: E.eq(times(5, 8), n(40)),
          second: E.eq(times(2, 8), n(16)),
          sum: E.eq(E.add(n(40), n(16)), n(56)),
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
]
