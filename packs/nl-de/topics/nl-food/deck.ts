/**
 * The deck of nl.food (theory.md sections 4 and 7): every food word with a
 * picture in the set. The names are Dutch with their article (`lang`), marked
 * for the Dutch voice; the facts are German. Card ids carry the topic, since
 * nl.greetings has cards for *appel*, *brood* and *melk* too.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { FOOD } from './words.ts'

export const DECK = vocabDeck(FOOD)
