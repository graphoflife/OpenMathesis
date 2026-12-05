/**
 * Hints and feedback for school years 1–2 (docs/authoring/young-learners.md):
 * children who are just learning to read. Short sentences, few words, one
 * idea. Math between dollars counts as one word.
 */
import { parseRich } from '@openmathesis/pack-sdk'

/** Skills below this school year get the young-reader check. */
export const YOUNG_BEFORE_YEAR = 3
/** Words in one sentence. */
export const YOUNG_SENTENCE_WORDS = 9
/** Words in one hint or feedback. */
export const YOUNG_TOTAL_WORDS = 16

/** Words of a rich text, sentence by sentence (math is one word). */
export function sentencesOf(rich: string): string[][] {
  let text: string
  try {
    text = parseRich(rich)
      .map((p) => (p.kind === 'math' ? ' M ' : p.text))
      .join('')
  } catch {
    text = rich
  }
  return text
    .split(/(?<=[.!?:;])\s+/)
    .map((s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)))
    .filter((words) => words.length > 0)
}

/** What makes a text too hard for a young reader, or undefined when it is fine. */
export function youngReaderIssue(rich: string): string | undefined {
  const sentences = sentencesOf(rich)
  const total = sentences.reduce((n, s) => n + s.length, 0)
  const longest = Math.max(0, ...sentences.map((s) => s.length))
  if (longest > YOUNG_SENTENCE_WORDS) {
    return `a sentence of ${longest} words (at most ${YOUNG_SENTENCE_WORDS} for years 1–2)`
  }
  if (total > YOUNG_TOTAL_WORDS) {
    return `${total} words (at most ${YOUNG_TOTAL_WORDS} for years 1–2)`
  }
  return undefined
}
