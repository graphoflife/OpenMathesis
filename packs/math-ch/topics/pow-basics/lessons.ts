import { E, rat } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import type { PowEvalData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The example of theory.md section 8 A: 3⁴ is not 12 but 81. */
const THREE_TO_FOUR: PowEvalData = { form: 'power', base: rat(3), exp: 4, shown: 'integer' }

const three = E.num(3)

export const lessons = [
  defineLesson({
    id: 'pow.eval.shorthand',
    skill: 'pow.eval',
    names: names(
      'Potenzen: gleiche Faktoren',
      'Puissances : des facteurs égaux',
      'Potenze: fattori uguali',
      'Powers: equal factors',
      'Potenzas: facturs egals',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('pow.eval.lesson.explain', {
          sum: E.eq(E.add(three, three, three, three), E.mul(E.num(4), three)),
          prod: E.eq(E.mul(three, three, three, three), E.pow(three, 4)),
          p: E.pow(three, 4),
          wrong: 12,
          value: 81,
        }),
      },
      {
        kind: 'example',
        generator: 'pow.eval.basic',
        level: 1,
        seed: 'lesson',
        data: THREE_TO_FOUR,
      },
      {
        kind: 'practice',
        generator: 'pow.eval.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
