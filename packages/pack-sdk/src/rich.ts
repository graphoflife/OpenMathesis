/**
 * Rich text: plain text with inline math between dollar signs ("Berechne
 * $\frac{1}{4} + \frac{1}{6}$."). A literal dollar is written `\$`. The app
 * renders the math parts with KaTeX; the validator checks them.
 *
 * Words in a target language (a language pack's Dutch) are marked
 * `⟦nl-NL|het huis⟧`: the language tag (BCP 47), a bar, the words. The app
 * shows them with their `lang` attribute and the device voice reads them in
 * that language. The same marks may appear in a Said's `spoken` text
 * (`spokenParts`). Build them with `inLanguage` or the toolkit's `t.foreign`,
 * never by hand. Inside a mark there is no math.
 */

export type RichPart =
  /** Text; `lang` for words in a target language (BCP 47, e.g. `nl-NL`). */
  | { readonly kind: 'text'; readonly text: string; readonly lang?: string }
  | { readonly kind: 'math'; readonly latex: string }

export class RichSyntaxError extends Error {}

/** Opens and closes a span in a target language: `⟦nl-NL|het huis⟧`. */
export const LANG_OPEN = '⟦'
export const LANG_CLOSE = '⟧'
const LANG_TAG = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/

/** Marks `text` as words in the language `lang` (BCP 47), for rich text and spoken text alike. */
export function inLanguage(lang: string, text: string): string {
  if (!LANG_TAG.test(lang)) throw new RichSyntaxError(`not a language tag: ${lang}`)
  if (/[⟦⟧]/.test(text)) throw new RichSyntaxError('words in a language cannot contain ⟦ or ⟧')
  return `${LANG_OPEN}${lang}|${text}${LANG_CLOSE}`
}

/** Reads a language span starting at `i` (at ⟦); returns the part and the index after ⟧. */
function readLangSpan(s: string, i: number): { part: RichPart; end: number } {
  const close = s.indexOf(LANG_CLOSE, i + 1)
  if (close < 0) throw new RichSyntaxError(`unclosed ${LANG_OPEN} at ${i}`)
  const inner = s.slice(i + 1, close)
  const bar = inner.indexOf('|')
  const lang = bar < 0 ? '' : inner.slice(0, bar)
  if (!LANG_TAG.test(lang)) throw new RichSyntaxError(`no language tag after ${LANG_OPEN} at ${i}`)
  const text = inner.slice(bar + 1)
  if (text.trim() === '') throw new RichSyntaxError(`empty words in a language at ${i}`)
  if (text.includes(LANG_OPEN)) throw new RichSyntaxError(`${LANG_OPEN} inside a language span`)
  return { part: { kind: 'text', text, lang }, end: close + 1 }
}

/** Splits rich text into text and math parts. Throws on an unclosed `$` or `⟦`. */
export function parseRich(rich: string): RichPart[] {
  const parts: RichPart[] = []
  let text = ''
  let i = 0
  while (i < rich.length) {
    const c = rich[i]!
    if (c === '\\' && rich[i + 1] === '$') {
      text += '$'
      i += 2
    } else if (c === LANG_OPEN) {
      if (text) parts.push({ kind: 'text', text })
      text = ''
      const span = readLangSpan(rich, i)
      parts.push(span.part)
      i = span.end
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

/** A part of spoken text: words to say, in `lang` when they are in a target language. */
export interface SpokenPart {
  readonly text: string
  readonly lang?: string
}

/**
 * Spoken text split by language: the marked spans with their language, the
 * rest without (the voice of the text's own locale). Unreadable marks stay text.
 */
export function spokenParts(spoken: string): SpokenPart[] {
  const parts: SpokenPart[] = []
  let text = ''
  let i = 0
  while (i < spoken.length) {
    if (spoken[i] === LANG_OPEN) {
      try {
        const span = readLangSpan(spoken, i)
        if (text.trim()) parts.push({ text: text.trim() })
        text = ''
        const part = span.part as { text: string; lang: string }
        parts.push({ text: part.text, lang: part.lang })
        i = span.end
        continue
      } catch {
        // Not a span: read on as text.
      }
    }
    text += spoken[i]
    i++
  }
  if (text.trim()) parts.push({ text: text.trim() })
  return parts
}

/** Spoken or rich text without its language marks (for logs, review sheets, screen-reader text). */
export function withoutLanguageMarks(text: string): string {
  return spokenParts(text)
    .map((p) => p.text)
    .join(' ')
}

/** The words of a rich or spoken text in a target language, in order: `[{ lang, text }]`. */
export function foreignParts(text: string): { readonly lang: string; readonly text: string }[] {
  return spokenParts(text).flatMap((p) => (p.lang ? [{ lang: p.lang, text: p.text }] : []))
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
    .map((p) =>
      p.kind === 'math'
        ? mathRich(p.latex)
        : p.lang
          ? inLanguage(p.lang, p.text)
          : escapeRich(p.text),
    )
    .join('')
    .replace(/\s+([.,])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
  return { lead: /^[.!]$/.test(lead) ? '' : lead, math: (parts[at] as { latex: string }).latex }
}
