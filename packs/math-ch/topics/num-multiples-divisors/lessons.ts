import { defineLesson } from '@openmathesis/pack-sdk'

const names = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

export const lessons = [
  defineLesson({
    id: 'num.lcm.lists',
    skill: 'num.lcm',
    names: names(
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
  defineLesson({
    id: 'num.gcd.lists',
    skill: 'num.gcd',
    names: names(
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
]
