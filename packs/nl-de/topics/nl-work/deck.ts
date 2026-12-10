/**
 * The deck of nl.work (theory.md sections 4 and 7): every work and free-time
 * word with a picture in the set, each picture once. The names are Dutch with
 * their article (`lang`), marked for the Dutch voice; the facts are German.
 * Card ids carry the topic, since other decks may have cards for *boek* or
 * *computer* too.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { WORK } from './words.ts'

export const DECK = vocabDeck(WORK)
