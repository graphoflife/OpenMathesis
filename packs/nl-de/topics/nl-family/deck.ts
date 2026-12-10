/**
 * The deck of nl.family (theory.md sections 4 and 7): the words a person
 * icon can carry, one picture per card (no picture twice, so *zoon*, *dochter*,
 * *man* and *vrouw* stay gloss-only words of the typing skill). The names are
 * Dutch (`lang`), marked for the Dutch voice; the facts are German.
 */
import { defineDeck, untranslated } from '@openmathesis/pack-sdk'
import { markedNote, WORDS, type Word } from './words.ts'
import { NL, withArticle } from '../../src/dutch.ts'

const pictured = WORDS.filter((w): w is Word & { picture: string } => w.picture !== undefined)

export const DECK = defineDeck({
  id: 'nl.family.deck',
  topic: 'nl.family',
  skill: 'nl.family.cards',
  lang: NL,
  cards: pictured.map((w) => ({
    id: `nl.family.card.${w.id}`,
    picture: w.picture,
    names: untranslated(withArticle(w)),
    fact: untranslated(markedNote(w)),
  })),
})
