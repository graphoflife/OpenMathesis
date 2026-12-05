/**
 * Tones and their patterns. A scene never names a colour: tone a is solid,
 * tone b has stripes, tone c has dots, so colour is never the only cue
 * (docs/authoring/scene-catalog.md). Tone d (chance scenes only) is a check
 * of lines on the empty colour. Colours come from the theme tokens
 * --tone-a/b/c and --tone-pattern (packages/ui/src/styles/themes.css).
 */
import type { CSSProperties } from 'react'
import type { ChanceTone, Tone } from '@openmathesis/pack-sdk'

/** Pattern ids are scoped per SVG: React's useId keeps two scenes on a page apart. */
export function toneIds(id: string) {
  return { b: `${id}-tone-b`, c: `${id}-tone-c`, d: `${id}-tone-d` }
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
      {/* Tone d (chance scenes, a fourth outcome): a check of lines on the empty colour. */}
      <pattern id={ids.d} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" style={{ fill: 'var(--scene-empty)' }} />
        <path d="M0 0.5H8M0.5 0V8" style={{ stroke: 'var(--scene-line)', strokeWidth: 1.2 }} />
      </pattern>
    </defs>
  )
}

/** Fill style for a shape in a tone (d: the check pattern of chance scenes). */
export function toneFill(id: string, tone: ChanceTone = 'a'): CSSProperties {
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

/** The asked field ("?"): an empty box with a bold outline in tone a, clear in black and white too. */
export const ASK_BOX: CSSProperties = {
  fill: 'var(--scene-empty)',
  stroke: 'var(--tone-a)',
  strokeWidth: 3,
}

/** Text over a tone: a halo in the empty colour keeps it readable on stripes and dots. */
export const HALO: CSSProperties = {
  stroke: 'var(--scene-empty)',
  strokeWidth: 4,
  strokeLinejoin: 'round',
  paintOrder: 'stroke',
}

/** Text on shapes filled in these tones: --tone-on-a on solid tone a, else a halo over the pattern. */
export function toneText(tones: readonly ChanceTone[]): CSSProperties {
  return tones.length === 1 && tones[0] === 'a'
    ? { fill: 'var(--tone-on-a)' }
    : { ...TEXT, ...HALO }
}
