/**
 * Tones and their patterns. A scene never names a colour: tone a is solid,
 * tone b has stripes, tone c has dots, so colour is never the only cue
 * (docs/authoring/scene-catalog.md). Colours come from the theme tokens
 * --tone-a/b/c and --tone-pattern (packages/ui/src/styles/themes.css).
 */
import type { CSSProperties } from 'react'
import type { Tone } from '@openmathesis/pack-sdk'

/** Pattern ids are scoped per SVG: React's useId keeps two scenes on a page apart. */
export function toneIds(id: string) {
  return { b: `${id}-tone-b`, c: `${id}-tone-c` }
}

/** <defs> with the stripe and dot patterns for one SVG. */
export function ToneDefs({ id }: { id: string }) {
  const ids = toneIds(id)
  return (
    <defs>
      <pattern
        id={ids.b}
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="8" height="8" style={{ fill: 'var(--tone-b)' }} />
        <rect width="3" height="8" style={{ fill: 'var(--tone-pattern)' }} />
      </pattern>
      <pattern id={ids.c} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" style={{ fill: 'var(--tone-c)' }} />
        <circle cx="4" cy="4" r="1.8" style={{ fill: 'var(--tone-pattern)' }} />
      </pattern>
    </defs>
  )
}

/** Fill style for a shape in a tone. */
export function toneFill(id: string, tone: Tone = 'a'): CSSProperties {
  if (tone === 'a') return { fill: 'var(--tone-a)' }
  return { fill: `url(#${toneIds(id)[tone]})` }
}

/** Stroke style in the plain tone colour (lines and arrows). */
export function toneStroke(tone: Tone = 'a'): CSSProperties {
  return { stroke: `var(--tone-${tone})` }
}

export const LINE: CSSProperties = { stroke: 'var(--scene-line)' }
export const EMPTY: CSSProperties = { fill: 'var(--scene-empty)' }
export const TEXT: CSSProperties = { fill: 'var(--color-text)' }
