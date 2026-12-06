/**
 * The sentences of nl.greetings (theory.md sections 5 and 7): curated, since
 * greetings are set phrases. Each with the accepted word orders, the German
 * distractor (the word a German speaker reaches for, a known mistake) and
 * further distractors. Netherlands Dutch; unreviewed by a native speaker.
 */

export interface Sentence {
  readonly id: string
  /** The German sentence the student translates. */
  readonly german: string
  /** Accepted word sequences, the usual one first. Case does not count. */
  readonly accept: readonly (readonly string[])[]
  /** The full Dutch sentence with its punctuation, for the solution. */
  readonly dutch: string
  /** The German word a student may put in, and the word of `accept[0]` it replaces. */
  readonly germanWord: { readonly word: string; readonly replaces: number }
  /** More distractors: other forms and false friends. */
  readonly others: readonly string[]
  /** One sentence on what to notice (German), the first step of the solution. */
  readonly note: string
}

export const SENTENCES: readonly Sentence[] = [
  {
    id: 'name',
    german: 'Ich heisse Anna.',
    accept: [['Ik', 'heet', 'Anna']],
    dutch: 'Ik heet Anna.',
    germanWord: { word: 'Ich', replaces: 0 },
    others: ['heten', 'ben'],
    note: '«Ich» heisst «ik», und «heissen» ist «heten»: ik heet.',
  },
  {
    id: 'bye',
    german: 'Auf Wiedersehen!',
    accept: [['Tot', 'ziens']],
    dutch: 'Tot ziens!',
    germanWord: { word: 'Auf', replaces: 0 },
    others: ['morgen'],
    note: 'Wörtlich: «bis zum Sehen».',
  },
  {
    id: 'how',
    german: 'Wie geht es dir?',
    accept: [
      ['Hoe', 'gaat', 'het', 'met', 'je'],
      ['Hoe', 'gaat', 'het'],
    ],
    dutch: 'Hoe gaat het met je?',
    germanWord: { word: 'Wie', replaces: 0 },
    others: ['gaan'],
    note: '«Wie» heisst «hoe»; «met je» (mit dir) darf man auch weglassen.',
  },
  {
    id: 'live',
    german: 'Ich wohne in Utrecht.',
    accept: [
      ['Ik', 'woon', 'in', 'Utrecht'],
      ['In', 'Utrecht', 'woon', 'ik'],
    ],
    dutch: 'Ik woon in Utrecht.',
    germanWord: { word: 'wohne', replaces: 1 },
    others: ['wonen', 'op'],
    note: 'Nach «ik» steht der Verbstamm ohne Endung: wonen → ik woon.',
  },
]

export function sentenceById(id: string): Sentence {
  const s = SENTENCES.find((x) => x.id === id)
  if (!s) throw new Error(`unknown sentence ${id}`)
  return s
}
