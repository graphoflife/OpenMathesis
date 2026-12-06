/**
 * The deck of nl.feelings (theory.md sections 4 and 7): the faces, *lachen*
 * and *de traan*. The names are Dutch (`lang`), marked for the Dutch voice;
 * the facts are German. *huilen* has no card: its picture would be the same
 * crying face as *verdrietig*.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { NL, PICTURED, quoteDutch } from './words.ts'

/** The card id of a pictured word. */
export const cardId = (id: string) => `nl.feelings.card.${id}`

export const DECK = defineDeck({
  id: 'nl.feelings.deck',
  topic: 'nl.feelings',
  skill: 'nl.feelings.cards',
  lang: NL,
  cards: PICTURED.map((w) => ({
    id: cardId(w.id),
    picture: w.picture!,
    names: untranslated(w.dutch),
    fact: untranslated(quoteDutch(w.fact)),
  })),
})
