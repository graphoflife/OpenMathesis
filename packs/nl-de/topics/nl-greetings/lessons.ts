/**
 * Lessons of nl.greetings, one per skill: the theory the autopilot shows when
 * the skill is new. Dutch examples are marked for the Dutch voice.
 */
import { defineLesson, untranslated, type Toolkit } from '@openmathesis/pack-sdk'
import { NL } from '../../src/dutch.ts'

/** Each argument's text as Dutch, marked for the Dutch voice. */
const dutch = (t: Toolkit, words: Record<string, string>) =>
  Object.fromEntries(Object.entries(words).map(([k, w]) => [k, t.foreign(NL, w)]))

export const lessons = [
  defineLesson({
    id: 'nl.greetings.cards.first-words',
    skill: 'nl.greetings.cards',
    names: untranslated('Die ersten Wörter'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.cards.lesson.explain',
          dutch(t, { huis: 'huis', hond: 'hond', appel: 'appel' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.cards.lesson.articles',
          dutch(t, { de: 'de', het: 'het', hetHuis: 'het huis', deAppel: 'de appel' }),
        ),
      },
    ],
  }),
  defineLesson({
    id: 'nl.greetings.words.articles',
    skill: 'nl.greetings.words',
    names: untranslated('Wort und Artikel'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.words.lesson.explain',
          dutch(t, { de: 'de', het: 'het', deHond: 'de hond', hetHuis: 'het huis' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.words.lesson.bridge',
          dutch(t, { huis: 'huis', hond: 'hond', melk: 'melk', brood: 'brood' }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.greetings.words.translate',
        level: 1,
        seed: 'lesson',
        data: { word: 'hond' },
      },
      {
        kind: 'practice',
        generator: 'nl.greetings.words.translate',
        level: 0,
        said: t.say('nl.greetings.words.lesson.practice'),
      },
    ],
  }),
  defineLesson({
    id: 'nl.greetings.sentences.phrases',
    skill: 'nl.greetings.sentences',
    names: untranslated('Kurze Sätze'),
    cards: (t) => [
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.sentences.lesson.explain',
          dutch(t, { name: 'Ik heet Anna.', live: 'Ik woon in Utrecht.', bye: 'Tot ziens!' }),
        ),
      },
      {
        kind: 'explain',
        said: t.say(
          'nl.greetings.sentences.lesson.order',
          dutch(t, { ik: 'ik', woon: 'woon', inUtrecht: 'In Utrecht woon ik.' }),
        ),
      },
      {
        kind: 'example',
        generator: 'nl.greetings.sentences.build',
        level: 1,
        seed: 'lesson',
        data: { sentence: 'live' },
      },
      {
        kind: 'practice',
        generator: 'nl.greetings.sentences.build',
        level: 0,
        said: t.say('nl.greetings.sentences.lesson.practice'),
      },
    ],
  }),
]
