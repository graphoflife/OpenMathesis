/**
 * Rich text (plain text with inline math between dollars, pack-sdk rich.ts)
 * rendered with KaTeX; words marked in a target language get their `lang`. KaTeX output is HTML for sight plus MathML for screen
 * readers; when a Said is read aloud, its `spoken` form is used instead.
 *
 * KaTeX builds the DOM itself (`katex.render`) instead of returning an HTML
 * string: its layout needs inline styles, and the app's Content Security
 * Policy (style-src 'self') blocks style attributes parsed from HTML but not
 * styles set through the DOM.
 */
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { memo, useLayoutEffect, useRef, type ElementType } from 'react'
import { parseRich } from '@openmathesis/pack-sdk'

/** Render LaTeX into an element; errors show as red source text rather than throwing. */
export function renderLatexInto(element: HTMLElement, latex: string, display = false): void {
  // Inline fractions in text style are too small for children: always display style.
  katex.render(display ? latex : `\\displaystyle ${latex}`, element, {
    displayMode: display,
    throwOnError: false,
    strict: 'ignore',
    output: 'htmlAndMathml',
  })
}

function InlineMath({ latex }: { latex: string }) {
  const element = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (element.current) renderLatexInto(element.current, latex)
  }, [latex])
  return <span ref={element} />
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
          // Words in a target language carry their language (screen readers, hyphenation).
          <span key={i} lang={part.lang}>
            {part.text}
          </span>
        ) : (
          <InlineMath key={i} latex={part.latex} />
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
  const element = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (element.current) renderLatexInto(element.current, latex, true)
  }, [latex])
  return <div ref={element} className={className} />
})
