/**
 * The shapes the classifier tells apart (PLAN.md 9, Ink A: about 25 classes).
 * A shape is what a symbol looks like; what it means can depend on where it
 * is: a horizontal bar is a minus or a fraction bar, a dot is a decimal point
 * on the baseline or a times dot at mid height. The readers decide that.
 */
export const SHAPES = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '+',
  '-',
  '=',
  ':',
  'dot',
  'comma',
  '(',
  ')',
  'x',
  'y',
  'a',
  'b',
  '%',
  'root',
] as const

export type Shape = (typeof SHAPES)[number]

export const DIGITS: readonly Shape[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Letters the classifier knows; an expression may only use these as variables (see `inkVariables`). */
export const LETTERS: readonly Shape[] = ['x', 'y', 'a', 'b']

export function isShape(value: unknown): value is Shape {
  return typeof value === 'string' && (SHAPES as readonly string[]).includes(value)
}

export function shapeIndex(shape: Shape): number {
  return SHAPES.indexOf(shape)
}

export const isDigit = (shape: Shape) => DIGITS.includes(shape)
