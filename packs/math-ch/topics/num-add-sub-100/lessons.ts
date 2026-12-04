import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'
import { MINUS } from '../num-add-sub-20/generators.ts'
import type { Sub100Data } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/** The focus example of theory.md: 63 − 27, stepwise. */
const SIXTY_THREE_MINUS_TWENTY_SEVEN: Sub100Data = { m: 63, s: 27, missing: 'diff' }

export const lessons = [
  defineLesson({
    id: 'num.sub100.cross.stepwise',
    skill: 'num.sub100.cross',
    names: names(
      'Schrittweise: zuerst die Zehner, dann über den Zehner',
      `Par étapes${NBSP}: d’abord les dizaines, puis passer la dizaine`,
      'Per passi: prima le decine, poi oltre la decina',
      'Step by step: tens first, then through the ten',
      'Pass per pass: l’emprim las dieschinas, lura sur la dieschina',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.sub100.cross.lesson.explain', {
          eq: E.eq(E.sub(E.num(63), E.num(27)), E.num(36)),
        }),
        scene: {
          type: 'number-line',
          min: 36,
          max: 63,
          tick: 1,
          labelEvery: 1,
          empty: true,
          marks: [
            { at: 63, tone: 'a' },
            { at: 43, tone: 'b' },
            { at: 40, tone: 'b' },
            { at: 36, tone: 'c' },
          ],
          jumps: [
            { from: 63, to: 43, label: `${MINUS}20` },
            { from: 43, to: 40, label: `${MINUS}3` },
            { from: 40, to: 36, label: `${MINUS}4` },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.sub100.cross.basic',
        level: 1,
        seed: 'lesson',
        data: SIXTY_THREE_MINUS_TWENTY_SEVEN,
      },
      {
        kind: 'practice',
        generator: 'num.sub100.cross.basic',
        level: 0,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
