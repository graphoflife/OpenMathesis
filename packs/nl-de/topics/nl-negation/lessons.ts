/** Lessons of nl.negation (theory.md section 8): one per skill, German, Dutch examples spoken. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const C = 'nl.negation.choice'
const P = 'nl.negation.position'

export const lessons = [
  defineLesson({
    id: `${C}.main`,
    skill: C,
    names: untranslated('niet oder geen'),
    cards: (t) => {
      const nl = (s: string) => t.foreign(NL, s)
      return [
        {
          kind: 'explain',
          said: t.say(`${C}.lesson.explain`, {
            geen: nl('geen'),
            niet: nl('niet'),
            ex1: nl('Ik heb geen tijd.'),
            ex2: nl('Ik werk niet.'),
          }),
        },
        {
          kind: 'explain',
          said: t.say(`${C}.lesson.test`, {
            geen: nl('geen'),
            niet: nl('niet'),
            ex: nl('Ik ken de man niet'),
          }),
        },
        { kind: 'example', generator: `${C}.basic`, level: 2, seed: 'lesson' },
        {
          kind: 'practice',
          generator: `${C}.basic`,
          level: 0,
          said: t.say(`${C}.lesson.practice`),
        },
      ]
    },
  }),
  defineLesson({
    id: `${P}.main`,
    skill: P,
    names: untranslated('Wo niet steht'),
    cards: (t) => {
      const nl = (s: string) => t.foreign(NL, s)
      return [
        {
          kind: 'explain',
          said: t.say(`${P}.lesson.explain`, {
            niet: nl('niet'),
            ex1: nl('Ik werk niet.'),
            ex2: nl('Ik ken de man niet.'),
          }),
        },
        {
          kind: 'explain',
          said: t.say(`${P}.lesson.before`, {
            niet: nl('niet'),
            ex1: nl('Ik ben niet moe.'),
            ex2: nl('Ik woon niet in Utrecht.'),
            ex3: nl('Ik ga morgen niet naar school.'),
          }),
        },
        { kind: 'example', generator: `${P}.basic`, level: 1, seed: 'lesson' },
        {
          kind: 'practice',
          generator: `${P}.basic`,
          level: 0,
          said: t.say(`${P}.lesson.practice`),
        },
      ]
    },
  }),
]
