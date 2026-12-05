/**
 * The backgrounds a student can choose (styles/backgrounds.css): a tint of the
 * page colour and an abstract pattern that drifts slowly. Plain ids; the app
 * writes them onto <html> as `data-tint` and `data-pattern`.
 */
export const TINTS = ['neutral', 'sky', 'mint', 'sand', 'rose', 'lilac'] as const
export type Tint = (typeof TINTS)[number]

export const PATTERNS = [
  'waves',
  'grid',
  'dots',
  'stripes',
  'zigzag',
  'rings',
  'plus',
  'honeycomb',
  'bubbles',
  'confetti',
] as const
export type Pattern = (typeof PATTERNS)[number]
