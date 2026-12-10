/**
 * The deck of nl.travel (theory.md sections 4 and 7): every travel and weather
 * word with a picture in the set. The names are Dutch with their article
 * (`lang`), marked for the Dutch voice; the facts are German. Card ids carry
 * the topic, since other decks may have cards for *trein* or *zon* too.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { TRAVEL } from './words.ts'

export const DECK = vocabDeck(TRAVEL)
