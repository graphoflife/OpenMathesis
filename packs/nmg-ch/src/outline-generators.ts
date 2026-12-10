/**
 * The outline of every generator (levels, answer format), so the app starts without loading them.
 * And the card ids of every deck, for the overview pages (cards collected).
 * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.
 */
import type { DeckOutline, GeneratorOutline } from '@openmathesis/pack-sdk'

export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = [
  {
    id: 'nmg.farm-animals.names.cards',
    skill: 'nmg.farm-animals.names',
    levels: [
      {
        b: -1.2,
        extended: false,
        facts: [
          'nmg.card.cow',
          'nmg.card.hen',
          'nmg.card.sheep',
          'nmg.card.pig',
          'nmg.card.goat',
          'nmg.card.horse',
          'nmg.card.bee',
          'nmg.card.duck',
        ],
      },
      {
        b: -0.4,
        extended: false,
        facts: [
          'nmg.card.cow',
          'nmg.card.hen',
          'nmg.card.sheep',
          'nmg.card.pig',
          'nmg.card.goat',
          'nmg.card.horse',
          'nmg.card.bee',
          'nmg.card.duck',
        ],
      },
      {
        b: 0.4,
        extended: false,
        facts: [
          'nmg.card.cow',
          'nmg.card.hen',
          'nmg.card.sheep',
          'nmg.card.pig',
          'nmg.card.goat',
          'nmg.card.horse',
          'nmg.card.bee',
          'nmg.card.duck',
        ],
      },
    ],
    format: 'choice',
    choices: 3,
    facts: true,
  },
  {
    id: 'nmg.farm-animals.products.choose',
    skill: 'nmg.farm-animals.products',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
]

export const DECK_OUTLINE: readonly DeckOutline[] = [
  {
    id: 'nmg.farm-animals.deck',
    topic: 'nmg.farm-animals',
    skill: 'nmg.farm-animals.names',
    cards: [
      'nmg.card.cow',
      'nmg.card.hen',
      'nmg.card.sheep',
      'nmg.card.pig',
      'nmg.card.goat',
      'nmg.card.horse',
      'nmg.card.bee',
      'nmg.card.duck',
    ],
  },
]
