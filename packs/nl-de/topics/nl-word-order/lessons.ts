/** Lessons of nl.word-order (theory.md section 8): one per skill, German, Dutch examples spoken. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

const V = 'nl.word-order.v2'
const Q = 'nl.word-order.qwords'
const F = 'nl.word-order.questions'

export const lessons = [
  defineLesson({
    id: `${V}.main`,
    skill: V,
    names: untranslated('Das Verb an zweiter Stelle'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${V}.lesson.explain`, { ex: t.foreign(NL, 'Ik woon in Utrecht.') }),
      },
      {
        kind: 'explain',
        said: t.say(`${V}.lesson.fronted`, {
          ex1: t.foreign(NL, 'Wij eten vandaag pizza.'),
          ex2: t.foreign(NL, 'Vandaag eten wij pizza.'),
          en: t.foreign(NL, 'en'),
          maar: t.foreign(NL, 'maar'),
        }),
      },
      { kind: 'example', generator: `${V}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${V}.basic`, level: 0, said: t.say(`${V}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${Q}.main`,
    skill: Q,
    names: untranslated('Fragewörter'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${Q}.lesson.explain`, {
          wat: t.foreign(NL, 'wat'),
          waar: t.foreign(NL, 'waar'),
          wanneer: t.foreign(NL, 'wanneer'),
          waarom: t.foreign(NL, 'waarom'),
          hoeveel: t.foreign(NL, 'hoeveel'),
          welke: t.foreign(NL, 'welke'),
        }),
      },
      {
        kind: 'explain',
        said: t.say(`${Q}.lesson.false-friends`, {
          wie: t.foreign(NL, 'wie'),
          hoe: t.foreign(NL, 'hoe'),
          ex1: t.foreign(NL, 'Wie is dat?'),
          ex2: t.foreign(NL, 'Hoe heet je?'),
        }),
      },
      { kind: 'example', generator: `${Q}.basic`, level: 2, seed: 'lesson' },
      { kind: 'practice', generator: `${Q}.basic`, level: 0, said: t.say(`${Q}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${F}.main`,
    skill: F,
    names: untranslated('Fragen bilden'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(`${F}.lesson.explain`, { ex: t.foreign(NL, 'Woon je in Utrecht?') }),
      },
      {
        kind: 'explain',
        said: t.say(`${F}.lesson.wh`, {
          ex1: t.foreign(NL, 'Waar woon je?'),
          ex2: t.foreign(NL, 'je woont → woon je?'),
        }),
      },
      { kind: 'example', generator: `${F}.basic`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${F}.basic`, level: 0, said: t.say(`${F}.lesson.practice`) },
    ],
  }),
]
