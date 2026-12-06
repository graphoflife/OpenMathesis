/** Lessons of nl.articles (theory.md section 8): one per skill, German with Dutch examples. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

const D = 'nl.articles.dehet'
const R = 'nl.articles.rules'
const M = 'nl.articles.demonstratives'

export const lessons = [
  defineLesson({
    id: `${D}.pairs`,
    skill: D,
    names: untranslated('de oder het'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${D}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${D}.lesson.pairs`) },
      { kind: 'example', generator: `${D}.choose`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${D}.choose`, level: 0, said: t.say(`${D}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${R}.rules`,
    skill: R,
    names: untranslated('Regeln für de und het'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${R}.lesson.het`) },
      { kind: 'explain', said: t.say(`${R}.lesson.de`) },
      { kind: 'example', generator: `${R}.choose`, level: 2, seed: 'lesson' },
      { kind: 'practice', generator: `${R}.choose`, level: 0, said: t.say(`${R}.lesson.practice`) },
    ],
  }),
  defineLesson({
    id: `${M}.near-far`,
    skill: M,
    names: untranslated('dit, dat, deze, die'),
    cards: (t) => [
      { kind: 'explain', said: t.say(`${M}.lesson.explain`) },
      { kind: 'explain', said: t.say(`${M}.lesson.de`) },
      { kind: 'example', generator: `${M}.choose`, level: 1, seed: 'lesson' },
      { kind: 'practice', generator: `${M}.choose`, level: 0, said: t.say(`${M}.lesson.practice`) },
    ],
  }),
]
