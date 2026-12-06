/**
 * The deck of nl.body (theory.md sections 4 and 7): body parts, clothes and
 * colours with a picture in the set. Names are Dutch (`lang`), nouns with
 * their article, colours bare; the facts are German. Colour cards use the
 * coloured circles (grey and pink: hearts), drawn in fixed colours: they are
 * pictures, not UI.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { BODY_WORDS, NL, quoteDutch, withArticle } from './words.ts'

export const DECK = defineDeck({
  id: 'nl.body.deck',
  topic: 'nl.body',
  skill: 'nl.body.cards',
  lang: NL,
  cards: BODY_WORDS.flatMap((w) =>
    w.picture
      ? [
          {
            id: `nl.body.card.${w.id}`,
            picture: w.picture,
            names: untranslated(withArticle(w)),
            fact: untranslated(quoteDutch(w.fact)),
            tags: [w.group],
          },
        ]
      : [],
  ),
})
