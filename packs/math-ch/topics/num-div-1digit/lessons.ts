import { E } from '@openmathesis/core'
import { defineLesson } from '@openmathesis/pack-sdk'
import type { SemiData } from './generators.ts'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const n = (v: number) => E.num(v)
const divided = (a: number, d: number, q: number) => E.eq(E.divide(n(a), n(d)), n(q))

/** The example of theory.md section 8: three children share Fr. 456. */
const SHARE_456: SemiData = { a: 456, d: 3 }

export const lessons = [
  defineLesson({
    id: 'num.div1.semi.rounds',
    skill: 'num.div1.semi',
    names: names(
      'In Runden verteilen',
      'Partager en plusieurs tours',
      'Distribuire a turni',
      'Sharing in rounds',
      'Distribuir en rundas',
    ),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say('num.div1.semi.lesson.explain', {
          first: divided(300, 3, 100),
          second: divided(150, 3, 50),
          third: divided(6, 3, 2),
          sum: E.eq(E.add(n(100), n(50), n(2)), n(152)),
        }),
        scene: {
          type: 'number-line',
          min: 0,
          max: 456,
          tick: 1,
          labelEvery: 1,
          empty: true,
          marks: [
            { at: 300, tone: 'a' },
            { at: 450, tone: 'a' },
            { at: 456, tone: 'c' },
          ],
          jumps: [
            { from: 0, to: 300, label: t.plain(E.mul(n(100), n(3))) },
            { from: 300, to: 450, label: t.plain(E.mul(n(50), n(3))) },
            { from: 450, to: 456, label: t.plain(E.mul(n(2), n(3))) },
          ],
        },
      },
      {
        kind: 'example',
        generator: 'num.div1.semi.basic',
        level: 3,
        seed: 'lesson',
        data: SHARE_456,
      },
      {
        kind: 'practice',
        generator: 'num.div1.semi.basic',
        level: 2,
        said: t.say('common.your-turn'),
      },
    ],
  }),
]
