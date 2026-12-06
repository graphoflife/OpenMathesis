/**
 * The deck of nl.work (theory.md sections 4 and 7): every work and free-time
 * word with a picture in the set, each picture once. The names are Dutch with
 * their article (`lang`), marked for the Dutch voice; the facts are German.
 * Card ids carry the topic, since other decks may have cards for *boek* or
 * *computer* too.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { NL, quoteDutch, withArticle, WORK_WORDS } from './words.ts'

export const DECK = defineDeck({
  id: 'nl.work.deck',
  topic: 'nl.work',
  skill: 'nl.work.cards',
  lang: NL,
  cards: WORK_WORDS.flatMap((w) =>
    w.picture
      ? [
          {
            id: `nl.work.card.${w.id}`,
            picture: w.picture,
            names: untranslated(withArticle(w)),
            fact: untranslated(quoteDutch(w.fact)),
          },
        ]
      : [],
  ),
})
