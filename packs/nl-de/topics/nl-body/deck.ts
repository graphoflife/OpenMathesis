/**
 * The deck of nl.body (theory.md sections 4 and 7): body parts, clothes and
 * colours with a picture in the set. Names are Dutch (`lang`), nouns with
 * their article, colours bare; the facts are German. Colour cards use the
 * coloured circles (grey and pink: hearts), drawn in fixed colours: they are
 * pictures, not UI.
 */
import { vocabDeck } from '../../src/vocab.ts'
import { BODY } from './words.ts'

export const DECK = vocabDeck(BODY, (w) => [w.group])
