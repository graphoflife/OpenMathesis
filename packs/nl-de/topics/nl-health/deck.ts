/**
 * The deck of nl.health (theory.md sections 4 and 7): every health word with
 * a picture in the set. The names are Dutch with their article (`lang`),
 * marked for the Dutch voice; the facts are German. Card ids carry the topic,
 * since other decks may name the same thing.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { HEALTH } from './words.ts'

export const DECK = vocabDeck(HEALTH)
