/**
 * Rich text (plain text with inline math between dollars, pack-sdk rich.ts)
 * rendered with KaTeX. KaTeX output is HTML for sight plus MathML for screen
 * readers; when a Said is read aloud, its `spoken` form is used instead.
 */
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { memo, type ElementType } from 'react'
import { parseRich } from '@openmathesis/pack-sdk'

const cache = new Map<string, string>()

/** KaTeX HTML for a LaTeX string; errors render as red source text rather than throwing. */
export function renderLatex(latex: string, display = false): string {
  const key = `${display ? 'D' : 'I'}${latex}`
  let html = cache.get(key)
  if (html === undefined) {
    // Inline fractions in text style are too small for children: always display style.
    html = katex.renderToString(display ? latex : `\\displaystyle ${latex}`, {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      output: 'htmlAndMathml',
    })
    if (cache.size > 500) cache.clear()
    cache.set(key, html)
  }
  return html
}

export interface RichTextProps {
  text: string
  as?: ElementType
  className?: string
}

/** One rich string; math parts become KaTeX spans. */
export const RichText = memo(function RichText({
  text,
  as: Tag = 'span',
  className,
}: RichTextProps) {
  const parts = parseRich(text)
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        part.kind === 'text' ? (
          <span key={i}>{part.text}</span>
        ) : (
          <span key={i} dangerouslySetInnerHTML={{ __html: renderLatex(part.latex) }} />
        ),
      )}
    </Tag>
  )
})

/** Displayed math (a step's `math`), centred on its own line. */
export const MathBlock = memo(function MathBlock({
  latex,
  className,
}: {
  latex: string
  className?: string
}) {
  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: renderLatex(latex, true) }} />
  )
})
