/** Lessons of nl.society (theory.md section 8): one per skill, the theory shown when a skill is new. */
import { defineLesson, untranslated } from '@openmathesis/pack-sdk'

export const lessons = [
  defineLesson({
    id: 'nl.society.words.articles',
    skill: 'nl.society.words',
    names: untranslated('Gesellschaft, Politik und Wohnen schreiben'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.society.words.lesson.explain') },
      { kind: 'explain', said: t.say('nl.society.words.lesson.het') },
      { kind: 'explain', said: t.say('nl.society.words.lesson.false-friends') },
      { kind: 'example', generator: 'nl.society.words.translate', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.society.words.translate',
        level: 0,
        said: t.say('nl.society.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.society.phrases.opinion',
    skill: 'nl.society.phrases',
    names: untranslated('Meinung sagen und begründen'),
    cards: (t) => [
      { kind: 'explain', said: t.say('nl.society.phrases.lesson.explain') },
      { kind: 'explain', said: t.say('nl.society.phrases.lesson.reason') },
      { kind: 'explain', said: t.say('nl.society.phrases.lesson.agree') },
      { kind: 'example', generator: 'nl.society.phrases.build', level: 0, seed: 'lesson' },
      {
        kind: 'practice',
        generator: 'nl.society.phrases.build',
        level: 0,
        said: t.say('nl.society.phrases.lesson.practice'),
      },
    ],
  }),
]
