import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import type { CollectData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const x = E.v('x')
const times = (k: number) => E.mul(E.num(k), x)

/** The worked example of theory.md section 1: 3x + 5 − x + 2y − 4 = 2x + 2y + 1. */
const THEORY_EXAMPLE: CollectData = {
  items: [
    { s: 1, f: [{ c: 3, v: 'x' }] },
    { s: 1, f: [{ c: 5, v: '' }] },
    { s: -1, f: [{ c: 1, v: 'x' }] },
    { s: 1, f: [{ c: 2, v: 'y' }] },
    { s: -1, f: [{ c: 4, v: '' }] },
  ],
}

export const lessons = [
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
]
