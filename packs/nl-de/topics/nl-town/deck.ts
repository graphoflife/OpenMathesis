/**
 * The deck of nl.town (theory.md sections 4 and 7): every town word with a
 * picture in the set. The names are Dutch with their article (`lang`), marked
 * for the Dutch voice; the facts are German. Card ids carry the topic, since
 * other decks may name the same thing.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { TOWN_WORDS, NL, quoteDutch, withArticle } from './words.ts'

export const DECK = defineDeck({
  id: 'nl.town.deck',
  topic: 'nl.town',
  skill: 'nl.town.cards',
  lang: NL,
  cards: TOWN_WORDS.flatMap((w) =>
    w.picture
      ? [
          {
            id: `nl.town.card.${w.id}`,
            picture: w.picture,
            names: untranslated(withArticle(w)),
            fact: untranslated(quoteDutch(w.fact)),
          },
        ]
      : [],
  ),
})
