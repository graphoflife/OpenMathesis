/**
 * Auto-play of new target-language words (docs/architecture/dutch.md 5): a
 * language pack may ask (`PackDef.language.autoSpeak`) that a Dutch word or
 * sentence is spoken once by itself the first time it appears in a session;
 * after that a replay button is there, as everywhere. Pure apart from the
 * session's memory of what was heard.
 */
import type { AnswerSpec } from '@openmathesis/core'
import { foreignParts, inLanguage, spokenParts, type Problem } from '@openmathesis/pack-sdk'

/** Words heard in this session, as `lang|text` in lower case. */
const heard = new Set<string>()

/** A new session: every word is new again. */
export function resetHeard(): void {
  heard.clear()
}

const key = (lang: string, text: string) => `${lang}|${text.trim().toLowerCase()}`

/**
 * The marked words of `text` not heard in this session yet, as spoken text
 * with their marks (`⟦nl-NL|het huis⟧`); they count as heard from now on.
 * Empty when everything was heard.
 */
export function takeNewWords(text: string): string {
  const fresh = foreignParts(text).filter((p) => !heard.has(key(p.lang, p.text)))
  for (const p of fresh) heard.add(key(p.lang, p.text))
  return fresh.map((p) => inLanguage(p.lang, p.text)).join(' ')
}

/** The target-language words in a text, marked, without remembering them (the replay button). */
export function foreignWords(text: string): string {
  return foreignParts(text)
    .map((p) => inLanguage(p.lang, p.text))
    .join(' ')
}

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
