/**
 * Generators of nl.body (theory.md sections 4 and 7):
 * - nl.body.cards.cards: the deck's picture cards (`deckGenerator`): body parts, clothes and the
 *   coloured circles, Dutch names.
 * - nl.body.words.translate: "Schreib auf Niederländisch mit Artikel: «der Fuss»", typed (`text`);
 *   colours without article ("Schreib auf Niederländisch: «rot»"). Every word of section 1 is its
 *   own fact. Level 1 common nouns that look like German, level 2 the common colours, level 3 the
 *   common nouns that look Dutch, level 4 the less common nouns, level 5 the less common colours and
 *   the *het* words and article traps.
 *
 * Built by ../../src/vocab.ts.
 */
import { deckGenerator } from '@openmathesis/pack-sdk'
import { translateGenerator } from '../../src/vocab.ts'
import { DECK } from './deck.ts'
import { BODY } from './words.ts'

export const generators = [deckGenerator(DECK), translateGenerator(BODY)]
