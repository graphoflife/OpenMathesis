import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import type { Sides } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const x = E.v('x')
const times = (k: number) => E.mul(E.num(k), x)

/** Way A of theory.md section 8: 5x + 3 = 2x + 21, so 3x = 18 and x = 6. */
const BALANCE_EXAMPLE: Sides = {
  l: [
    { t: 'x', c: 5 },
    { t: 'n', c: 3 },
  ],
  r: [
    { t: 'x', c: 2 },
    { t: 'n', c: 21 },
  ],
}

export const lessons = [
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
]
