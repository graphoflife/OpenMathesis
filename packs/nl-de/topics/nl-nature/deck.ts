/**
 * The deck of nl.nature (theory.md sections 4 and 7): every nature word with
 * a picture in the set. The names are Dutch with their article, marked for
 * the Dutch voice; the facts are German.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { NATURE } from './words.ts'

export const DECK = vocabDeck(NATURE)
