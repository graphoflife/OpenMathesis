/**
 * The first words of nl.greetings (theory.md sections 1 and 9): eight nouns
 * with their article, German gloss and picture. One list for the deck and the
 * typing skill. Netherlands Dutch; unreviewed by a native speaker (gate in
 * PLAN.md phase 15).
 */
import { byId, type Article } from '../../src/dutch.ts'

export interface Word {
  /** Stable id, also the card id's last part and the fact key. */
  readonly id: string
  readonly article: Article
  readonly noun: string
  /** German with its article, as a Swiss reader says it. */
  readonly german: string
  /** Picture name from the picture set. */
  readonly picture: string
  /** A German one-sentence fact for the card (ends in a full stop). */
  readonly fact: string
}

export const WORDS: readonly Word[] = [
  {
    id: 'huis',
    article: 'het',
    noun: 'huis',
    german: 'das Haus',
    picture: 'house',
    fact: '«Ui» klingt etwa wie «öi».',
  },
  {
    id: 'appel',
    article: 'de',
    noun: 'appel',
    german: 'der Apfel',
    picture: 'apple',
    fact: 'Fast wie im Deutschen, aber mit doppeltem p.',
  },
  {
    id: 'school',
    article: 'de',
    noun: 'school',
    german: 'die Schule',
    picture: 'school',
    fact: '«Sch» spricht man «s» und «ch» getrennt aus.',
  },
  {
    id: 'melk',
    article: 'de',
    noun: 'melk',
    german: 'die Milch',
    picture: 'milk',
    fact: 'Wo das Deutsche «i» hat, steht hier oft «e».',
  },
  {
    id: 'hond',
    article: 'de',
    noun: 'hond',
    german: 'der Hund',
    picture: 'dog',
    fact: 'Das deutsche «u» wird hier oft zu «o».',
  },
  {
    id: 'kat',
    article: 'de',
    noun: 'kat',
    german: 'die Katze',
    picture: 'cat',
    fact: 'Kurz und ohne «z» am Ende.',
  },
  {
    id: 'brood',
    article: 'het',
    noun: 'brood',
    german: 'das Brot',
    picture: 'bread',
    fact: 'Doppeltes «o» bedeutet ein langes o.',
  },
  {
    id: 'fiets',
    article: 'de',
    noun: 'fiets',
    german: 'das Velo',
    picture: 'bicycle',
    fact: 'Ein Wort ohne deutsche Verwandte, also gut merken.',
  },
]

export const wordById = (id: string) => byId(WORDS, id)
