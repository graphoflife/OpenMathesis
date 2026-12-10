/**
 * The deck of nl.house (theory.md sections 4 and 7): the words the picture set
 * has, one picture per card (no picture twice: the couch is *de bank*,
 * the bathtub *het bad*, the bed *het bed*; the rest are gloss-only words). The names are
 * Dutch (`lang`), marked for the Dutch voice; the facts are German.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { markedNote, WORDS, type Word } from './words.ts'
import { NL, withArticle } from '../../src/dutch.ts'

const pictured = WORDS.filter((w): w is Word & { picture: string } => w.picture !== undefined)

export const DECK = defineDeck({
  id: 'nl.house.deck',
  topic: 'nl.house',
  skill: 'nl.house.cards',
  lang: NL,
  cards: pictured.map((w) => ({
    id: `nl.house.card.${w.id}`,
    picture: w.picture,
    names: untranslated(withArticle(w)),
    fact: untranslated(markedNote(w)),
  })),
})
