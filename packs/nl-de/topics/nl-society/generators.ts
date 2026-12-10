/**
 * Generators of nl.society (theory.md sections 4 and 7), built by ../../src/vocab.ts.
 * There is no cards skill: the words are abstract.
 * - nl.society.words.translate: "Schreib auf Niederländisch mit Artikel: «die Steuer»", typed
 *   (`text`), every word its own fact. Level 1 the common look-alikes, level 2 the other common
 *   words, level 3 the rarer ones, level 4 the *het* words and the words whose German article misleads.
 * - nl.society.words.plural: the plural typed (`text`): level 1 the common words, level 2 the rarer
 *   ones, level 3 the plurals that change the spelling (*wetten*, *lonen*, *vrijheden*).
 * - nl.society.words.meaning: a Dutch word, its German meaning among three or four (`choice`);
 *   levels 1 and 2 the false friends with their look-alike (*belasting* «Belastung»), level 3 all
 *   rarer words.
 * - nl.society.phrases.build: a German opinion built in Dutch from tiles (`tiles`). Level 1
 *   *Ik vind dat …* with the German word as the only distractor, level 2 *omdat* and *want* with one
 *   more (*want*, *dass*), level 3 *hoewel*, *als* and verb clusters, level 4 the long sentences.
 * - nl.society.phrases.write: the same sentences typed (`text`): stage 1, stage 2, then 3 and 4.
 */
import {
  buildGenerator,
  meaningGenerator,
  pluralGenerator,
  translateGenerator,
  writeGenerator,
} from '../../src/vocab.ts'
import { SOCIETY_SENTENCES } from './sentences.ts'
import { SOCIETY } from './words.ts'

export const generators = [
  translateGenerator(SOCIETY),
  pluralGenerator(SOCIETY),
  meaningGenerator(SOCIETY),
  buildGenerator({ topic: 'nl.society', sentences: SOCIETY_SENTENCES }, [
    { b: -0.6, stages: [1], others: 0, name: 'Meinung mit «dat», ein falsches Wort' },
    { b: 0.0, stages: [1, 2], others: 1, name: '«omdat» und «want», zwei falsche Wörter' },
    {
      b: 0.6,
      stages: [2, 3],
      others: 2,
      name: '«hoewel», «als» und zwei Verben, drei falsche Wörter',
    },
    { b: 1.1, stages: [3, 4], others: 2, name: 'Lange Sätze, drei falsche Wörter' },
  ]),
  writeGenerator({ topic: 'nl.society', sentences: SOCIETY_SENTENCES }, [
    { b: 0.3, stages: [1], others: 0, name: 'Meinungen mit «dat» schreiben' },
    { b: 0.9, stages: [2], others: 0, name: 'Gründe mit «omdat» und «want» schreiben' },
    { b: 1.4, stages: [3, 4], others: 0, name: 'Lange Sätze schreiben' },
  ]),
]
