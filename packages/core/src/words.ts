/**
 * Checking typed words and sentences in a target language (answer kinds `text`
 * and `tiles`, docs/specs/answers.md). Lenient where it does not matter, honest
 * where it does:
 *
 * - case, surrounding and doubled spaces, and punctuation at the end do not count;
 * - missing (or extra) accents are accepted, with a note naming the right spelling;
 * - one letter off in a word of five letters or more is a typo: the student is
 *   shown where and tries again; it is never accepted silently;
 * - a noun without its article, or with the wrong one, is a near miss.
 *
 * Pure: no locale-dependent case mapping (`toLowerCase`, not `toLocaleLowerCase`).
 */

/** Shortest word in which one letter off counts as a typo (shorter words: wrong). */
export const TYPO_MIN_LETTERS = 5

const APOSTROPHES = /[’‘`´]/g
const FINAL_PUNCTUATION = /[\s.!?…;:,]+$/

/**
 * A typed answer as compared: NFC, one kind of apostrophe, single spaces, no
 * punctuation at the end, lower case. Accents are kept.
 */
export function normalizeWords(text: string): string {
  return text
    .normalize('NFC')
    .replace(APOSTROPHES, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(FINAL_PUNCTUATION, '')
    .toLowerCase()
}

/** The letters of a normalized text without accents, one entry per character (positions stay). */
function baseLetters(text: string): string[] {
  return [...text].map((c) => c.normalize('NFD').replace(/\p{M}/gu, '') || c)
}

/** True if the two texts differ at most in their accents. */
export function sameBaseLetters(a: string, b: string): boolean {
  return baseLetters(a).join('') === baseLetters(b).join('')
}

/**
 * Where `typed` differs from `expected` by exactly one letter (one substituted,
 * extra or missing character), as the position in `typed`; undefined when the
 * distance is not exactly 1. For a missing letter the position is where it
 * belongs (it may be `typed.length`). Compares character arrays.
 */
export function oneEditAt(
  typed: readonly string[],
  expected: readonly string[],
): { readonly typed: number; readonly expected: number } | undefined {
  const n = typed.length
  const m = expected.length
  let i = 0
  while (i < n && i < m && typed[i] === expected[i]) i++
  if (n === m) {
    if (i === n) return undefined
    for (let k = i + 1; k < n; k++) if (typed[k] !== expected[k]) return undefined
    return { typed: i, expected: i }
  }
  if (n === m + 1) {
    // An extra character in typed at i.
    for (let k = i; k < m; k++) if (typed[k + 1] !== expected[k]) return undefined
    return { typed: i, expected: Math.min(i, m - 1) }
  }
  if (n + 1 === m) {
    // A character of expected missing in typed at i.
    for (let k = i; k < n; k++) if (typed[k] !== expected[k + 1]) return undefined
    return { typed: i, expected: i }
  }
  return undefined
}

/** Length of the word of `text` around position `at` (a space belongs to the word before it). */
function wordLengthAt(text: readonly string[], at: number): number {
  let start = Math.min(at, text.length - 1)
  if (text[start] === ' ' && start > 0) start--
  let from = start
  while (from > 0 && text[from - 1] !== ' ') from--
  let to = start
  while (to < text.length && text[to] !== ' ') to++
  return to - from
}

/** A typo: the student's text (spaces tidied, case kept) and where the letter is off. */
export interface TypoSpot {
  readonly typed: string
  readonly at: number
}

/**
 * The typo spot if `typed` is one letter off one of the `accepted` answers in
 * a word of at least `TYPO_MIN_LETTERS` letters (accents ignored).
 */
export function findTypo(typed: string, accepted: readonly string[]): TypoSpot | undefined {
  // Same tidying as normalizeWords, but the case is kept for display.
  const shown = typed
    .normalize('NFC')
    .replace(APOSTROPHES, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(FINAL_PUNCTUATION, '')
  const letters = baseLetters(shown.toLowerCase())
  for (const answer of accepted) {
    const expected = baseLetters(normalizeWords(answer))
    const edit = oneEditAt(letters, expected)
    if (edit && wordLengthAt(expected, edit.expected) >= TYPO_MIN_LETTERS) {
      return { typed: shown, at: edit.typed }
    }
  }
  return undefined
}

/** A noun with its article (`het huis`) in a `text` answer. */
export interface TextArticle {
  /** The right article, e.g. `het`. */
  readonly article: string
  /** The word without its article, e.g. `huis`. */
  readonly word: string
  /**
   * The articles of the language (`de`, `het`): one of these before the word
   * is a wrong article. Without the list any single word before it counts.
   */
  readonly articles?: readonly string[]
  /** Bug tag the near miss is recorded under: `<skill id>.<description>`. */
  readonly tag: string
}

/**
 * True if `typed` is the word without its article, or with another article
 * (accents ignored): the near miss of a `text` answer with an article.
 */
export function isArticleMiss(typed: string, article: TextArticle): boolean {
  const words = normalizeWords(typed).split(' ')
  const word = normalizeWords(article.word)
  const right = normalizeWords(article.article)
  if (words.length === 1) return sameBaseLetters(words[0]!, word)
  if (words.length !== 2 || !sameBaseLetters(words[1]!, word)) return false
  const before = words[0]!
  if (sameBaseLetters(before, right)) return false
  return article.articles === undefined
    ? true
    : article.articles.some((a) => sameBaseLetters(normalizeWords(a), before))
}
