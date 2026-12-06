/**
 * The outline of every generator (levels, answer format), so the app starts without loading them.
 * And the card ids of every deck, for the overview pages (cards collected).
 * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.
 */
import type { DeckOutline, GeneratorOutline } from '@openmathesis/pack-sdk'

export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = [
  {
    id: 'nl.greetings.cards.cards',
    skill: 'nl.greetings.cards',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nl.greetings.words.translate',
    skill: 'nl.greetings.words',
    levels: [
      {
        b: -0.8,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
    ],
    format: 'text',
    facts: true,
  },
  {
    id: 'nl.greetings.sentences.build',
    skill: 'nl.greetings.sentences',
    levels: [
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'tiles',
    facts: false,
  },
]

export const DECK_OUTLINE: readonly DeckOutline[] = [
  {
    id: 'nl.greetings.deck',
    topic: 'nl.greetings',
    skill: 'nl.greetings.cards',
    cards: [
      'nl.card.huis',
      'nl.card.appel',
      'nl.card.school',
      'nl.card.melk',
      'nl.card.hond',
      'nl.card.kat',
      'nl.card.brood',
      'nl.card.fiets',
    ],
  },
]
