/**
 * The deck of nl.health (theory.md sections 4 and 7): every health word with
 * a picture in the set. The names are Dutch with their article (`lang`),
 * marked for the Dutch voice; the facts are German. Card ids carry the topic,
 * since other decks may name the same thing.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { NL, PICTURED, quoteDutch, withArticle } from './words.ts'

/** The card id of a pictured word. */
export const cardId = (id: string) => `nl.health.card.${id}`

export const DECK = defineDeck({
  id: 'nl.health.deck',
  topic: 'nl.health',
  skill: 'nl.health.cards',
  lang: NL,
  cards: PICTURED.map((w) => ({
    id: cardId(w.id),
    picture: w.picture!,
    names: untranslated(withArticle(w)),
    fact: untranslated(quoteDutch(w.fact)),
  })),
})
