/**
 * The deck of nl.feelings (theory.md sections 4 and 7): the faces, *lachen*
 * and *de traan*. The names are Dutch (`lang`), marked for the Dutch voice;
 * the facts are German. *huilen* has no card: its picture would be the same
 * crying face as *verdrietig*.
 */
import { pictureDeck } from '../../src/vocab.ts'
import { FEEL_WORDS } from './words.ts'

export const DECK = pictureDeck('nl.feelings', FEEL_WORDS, (w) => w.dutch)
