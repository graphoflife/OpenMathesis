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
