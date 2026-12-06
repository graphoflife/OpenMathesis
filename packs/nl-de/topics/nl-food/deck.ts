/**
 * The deck of nl.food (theory.md sections 4 and 7): every food word with a
 * picture in the set. The names are Dutch with their article (`lang`), marked
 * for the Dutch voice; the facts are German. Card ids carry the topic, since
 * nl.greetings has cards for *appel*, *brood* and *melk* too.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { FOOD_WORDS, NL, quoteDutch, withArticle } from './words.ts'

export const DECK = defineDeck({
  id: 'nl.food.deck',
  topic: 'nl.food',
  skill: 'nl.food.cards',
  lang: NL,
  cards: FOOD_WORDS.flatMap((w) =>
    w.picture
      ? [
          {
            id: `nl.food.card.${w.id}`,
            picture: w.picture,
            names: untranslated(withArticle(w)),
            fact: untranslated(quoteDutch(w.fact)),
          },
        ]
      : [],
  ),
})
