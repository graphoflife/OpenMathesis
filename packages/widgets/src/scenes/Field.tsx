import { ASKED } from '@openmathesis/pack-sdk'
import { ASK_BOX, EMPTY, HALO, LINE, TEXT } from './tones.tsx'

/** Rough width of a label in the scene font: digits are about 0.6 em wide. */
export function textWidth(text: string, fontSize: number): number {
  return [...text].length * fontSize * 0.6
}

/** Baseline that centres text of this size vertically on `middle`. */
export function baseline(middle: number, fontSize: number): number {
  return middle + fontSize * 0.35
}

/**
 * A box (brick, cell, node) that shows a value, nothing (null) or the asked "?" (bold, with
 * the asked outline).
 */
export function FieldBox({
  x,
  y,
  width,
  height,
  value,
  fontSize = 20,
  bold = false,
}: {
  x: number
  y: number
  width: number
  height: number
  value: string | null
  fontSize?: number
  bold?: boolean
}) {
  const asked = value === ASKED
  return (
    <g data-field={asked ? 'asked' : value === null ? 'empty' : 'value'}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={3}
        style={asked ? ASK_BOX : { ...EMPTY, ...LINE, strokeWidth: 1.5 }}
      />
      {value !== null && (
        <text
          x={x + width / 2}
          y={baseline(y + height / 2, fontSize)}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={asked || bold ? 700 : 400}
          style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
        >
          {value}
        </text>
      )}
    </g>
  )
}

/**
 * A short label at (x, y) (its centre): author text drawn as given, with a halo so grid lines do
 * not cross it, or the asked "?" as a small asked box.
 */
export function Label({
  x,
  y,
  text,
  fontSize = 16,
  anchor = 'middle',
  bold = false,
}: {
  x: number
  y: number
  text: string
  fontSize?: number
  anchor?: 'start' | 'middle' | 'end'
  bold?: boolean
}) {
  if (text === ASKED) {
    const size = fontSize + 12
    const left = anchor === 'middle' ? x - size / 2 : anchor === 'end' ? x - size : x
    return (
      <FieldBox
        x={left}
        y={y - size / 2}
        width={size}
        height={size}
        value={ASKED}
        fontSize={fontSize}
      />
    )
  }
  return (
    <text
      data-label
      x={x}
      y={baseline(y, fontSize)}
      textAnchor={anchor}
      fontSize={fontSize}
      fontWeight={bold ? 700 : 400}
      style={{ ...TEXT, ...HALO }}
    >
      {text}
    </text>
  )
}

/** Width and height a label takes (for layout and viewBoxes). */
export function labelSize(text: string, fontSize = 16): [number, number] {
  return text === ASKED ? [fontSize + 12, fontSize + 12] : [textWidth(text, fontSize), fontSize]
}
