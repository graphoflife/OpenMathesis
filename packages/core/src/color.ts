/**
 * Small colour helpers used to check that text on coloured surfaces stays
 * readable (WCAG 2 contrast). Pure functions; colours are `#rrggbb` strings.
 */

export interface Rgb {
  readonly r: number
  readonly g: number
  readonly b: number
}

const HEX = /^#([0-9a-f]{6})$/i

export function parseHex(hex: string): Rgb {
  const match = HEX.exec(hex)
  if (!match?.[1]) throw new Error(`Not a #rrggbb colour: ${hex}`)
  const n = Number.parseInt(match[1], 16)
  return { r: (n >> 16) & 0xff, g: (n >> 8) & 0xff, b: n & 0xff }
}

function channel(c: number): number {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

/** WCAG 2 relative luminance, 0 (black) to 1 (white). */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = parseHex(hex)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** WCAG 2 contrast ratio between two colours, 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** Light and dark text colours used on coloured surfaces. Kept in sync with the UI tokens. */
export const ON_COLOR_LIGHT = '#ffffff'
export const ON_COLOR_DARK = '#16181d'

/**
 * Text colour for a coloured surface: light text when it reaches `minRatio`,
 * otherwise whichever of light and dark has more contrast.
 */
export function textColorOn(background: string, minRatio = 4.5): string {
  const light = contrastRatio(background, ON_COLOR_LIGHT)
  if (light >= minRatio) return ON_COLOR_LIGHT
  const dark = contrastRatio(background, ON_COLOR_DARK)
  return dark > light ? ON_COLOR_DARK : ON_COLOR_LIGHT
}
