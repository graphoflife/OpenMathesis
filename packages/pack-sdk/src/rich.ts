/**
 * Rich text: plain text with inline math between dollar signs ("Berechne
 * $\frac{1}{4} + \frac{1}{6}$."). A literal dollar is written `\$`. The app
 * renders the math parts with KaTeX; the validator checks them.
 */

export type RichPart =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'math'; readonly latex: string }

export class RichSyntaxError extends Error {}

/** Splits rich text into text and math parts. Throws on an unclosed `$`. */
export function parseRich(rich: string): RichPart[] {
  const parts: RichPart[] = []
  let text = ''
  let i = 0
  while (i < rich.length) {
    const c = rich[i]!
    if (c === '\\' && rich[i + 1] === '$') {
      text += '$'
      i += 2
    } else if (c === '$') {
      const end = rich.indexOf('$', i + 1)
      if (end < 0) throw new RichSyntaxError(`unclosed $ at ${i}`)
      if (text) parts.push({ kind: 'text', text })
      text = ''
      const latex = rich.slice(i + 1, end)
      if (latex.trim() === '') throw new RichSyntaxError(`empty math at ${i}`)
      parts.push({ kind: 'math', latex })
      i = end + 1
    } else {
      text += c
      i++
    }
  }
  if (text) parts.push({ kind: 'text', text })
  return parts
}

/** Escapes plain text for use inside rich text. */
export function escapeRich(text: string): string {
  return text.replace(/\$/g, '\\$')
}

/** Rich text from math only. */
export function mathRich(latex: string): string {
  return `$${latex}$`
}

/** A prompt split for display: the instruction, and the calculation on its own line. */
export interface PromptLayout {
  /** The instruction without the calculation; may be empty. */
  readonly lead: string
  /** The calculation or equation (LaTeX), shown on its own line under the instruction. */
  readonly math?: string
}

/** Math that is a calculation or an equation, not just a number or a name. */
const CALCULATION = /[+=<>:?]|-(?!\d+$)|\\(cdot|times|div|square|Box|le|ge|neq|approx)\b|\\_/

/** Text that ends a sentence, so the math after it stands on its own. */
const SENTENCE_END = /[.?!:]\s*$/

/**
 * Lifts the calculation out of a prompt ("Berechne $2/3 + 2/9$." becomes
 * "Berechne." with the sum on its own line): the last calculation when it ends
 * the prompt, or the only one when it ends a sentence or follows a finished
 * one. Otherwise ("Welche Zahl ist $100 + 2$?") the prompt stays as it is.
 */
export function layoutPrompt(rich: string): PromptLayout {
  let parts: RichPart[]
  try {
    parts = parseRich(rich)
  } catch {
    return { lead: rich }
  }
  const calcs = parts.flatMap((p, i) => (p.kind === 'math' && CALCULATION.test(p.latex) ? [i] : []))
  // Several calculations ("Du weisst: 5 − 3 = 2. Rechne 50 − 30."): the last one is the task.
  const at = calcs.at(-1)
  if (at === undefined) return { lead: rich }
  const before = parts[at - 1]
  const after = parts[at + 1]
  const endsPrompt =
    !after || (at === parts.length - 2 && /^[\s.!]*$/.test((after as { text: string }).text))
  const endsSentence = after?.kind === 'text' && /^[.!:]\s/.test(after.text)
  const ownSentence = !before || (before.kind === 'text' && SENTENCE_END.test(before.text))
  if (!(endsPrompt || ((endsSentence || ownSentence) && calcs.length === 1))) return { lead: rich }
  const lead = parts
    .filter((_, i) => i !== at)
    .map((p) => (p.kind === 'math' ? mathRich(p.latex) : escapeRich(p.text)))
    .join('')
    .replace(/\s+([.,])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return { lead: /^[.!]$/.test(lead) ? '' : lead, math: (parts[at] as { latex: string }).latex }
}
