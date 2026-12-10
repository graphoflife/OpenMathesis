/**
 * The deck of nl.greetings (theory.md sections 4 and 7): the eight first
 * words with their pictures. The names are Dutch (`lang`), marked for the
 * Dutch voice; the facts are German.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { WORDS } from './words.ts'
import { NL, withArticle } from '../../src/dutch.ts'

export const DECK = defineDeck({
  id: 'nl.greetings.deck',
  topic: 'nl.greetings',
  skill: 'nl.greetings.cards',
  lang: NL,
  cards: WORDS.map((w) => ({
    id: `nl.card.${w.id}`,
    picture: w.picture,
    names: untranslated(withArticle(w)),
    fact: untranslated(w.fact),
  })),
})
