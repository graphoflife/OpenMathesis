/**
 * The deck of nl.travel (theory.md sections 4 and 7): every travel and weather
 * word with a picture in the set. The names are Dutch with their article
 * (`lang`), marked for the Dutch voice; the facts are German. Card ids carry
 * the topic, since other decks may have cards for *trein* or *zon* too.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { NL, quoteDutch, TRAVEL_WORDS, withArticle } from './words.ts'

export const DECK = defineDeck({
  id: 'nl.travel.deck',
  topic: 'nl.travel',
  skill: 'nl.travel.cards',
  lang: NL,
  cards: TRAVEL_WORDS.flatMap((w) =>
    w.picture
      ? [
          {
            id: `nl.travel.card.${w.id}`,
            picture: w.picture,
            names: untranslated(withArticle(w)),
            fact: untranslated(quoteDutch(w.fact)),
          },
        ]
      : [],
  ),
})
