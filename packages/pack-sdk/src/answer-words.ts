/**
 * The right answer of a problem as marked words of a target language, for
 * hearing it: read by the app after an answer, and by the voice tool that
 * records a pack's phrases (tools/voice).
 */
import type { AnswerSpec } from '@openmathesis/core'
import type { Problem } from './instance.ts'
import { foreignParts, inLanguage, spokenParts } from './rich.ts'

const GAP = '___'

/** The right answer as `{ lang, text }`, when it is in a target language. */
function answerPart(problem: Pick<Problem, 'answer' | 'prompt'>) {
  const answer: AnswerSpec = problem.answer
  const input = problem.prompt.input
  if (answer.kind === 'text' && input.kind === 'text' && answer.accept[0])
    return { lang: input.lang, text: answer.accept[0] }
  if (answer.kind === 'tiles' && input.kind === 'tiles' && answer.accept[0])
    return { lang: input.lang, text: answer.accept[0].join(' ') }
  if (answer.kind === 'choice' && input.kind === 'choice') {
    const parts = foreignParts(input.options[answer.correct] ?? '')
    if (parts[0]) return { lang: parts[0].lang, text: parts.map((p) => p.text).join(' ') }
  }
  return undefined
}

/**
 * The right answer as marked words, when it is in a target language: the
 * first accepted text or tile sentence (in the input's `lang`), or the words
 * of the right option. A prompt with a gap (`___`) gets it filled, so the
 * student hears the whole phrase: «___ school» with «de» is «de school».
 * Empty otherwise.
 */
export function answerWords(problem: Pick<Problem, 'answer' | 'prompt'>): string {
  const answer = answerPart(problem)
  if (!answer) return ''
  // The shown prompt: a spoken version may say the gap differently or not at all.
  const parts = spokenParts(problem.prompt.text)
  for (const [i, part] of parts.entries()) {
    // The gap inside the marked words: «⟦nl-NL|ik ___ naar huis.⟧».
    if (part.lang === answer.lang && part.text.includes(GAP))
      return inLanguage(answer.lang, part.text.replace(GAP, answer.text))
    // The gap just before them: «___ ⟦nl-NL|school⟧».
    const next = parts[i + 1]
    if (!part.lang && part.text.endsWith(GAP) && next?.lang === answer.lang)
      return inLanguage(answer.lang, `${answer.text} ${next.text}`)
  }
  return inLanguage(answer.lang, answer.text)
}
